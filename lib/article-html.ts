import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkGfm from "remark-gfm"
import remarkRehype from "remark-rehype"
import rehypeSlug from "rehype-slug"
import rehypeStringify from "rehype-stringify"
import { bundledLanguages, codeToHast, type BundledLanguage } from "shiki"

/**
 * Markdown d'un article vers le HTML de la page : chapô, ancres des intertitres,
 * listes en étapes, blocs de code, légendes et carte « À retenir ».
 * Seule la présentation change : les fichiers et le texte des articles restent tels quels.
 */

export type Titre = { id: string; texte: string }

type Noeud = {
  type: string
  tagName?: string
  value?: string
  properties?: Record<string, unknown>
  children?: Noeud[]
}

const A_RETENIR = /^(à retenir|ce qu[’']il faut retenir|en résumé|en bref|l[’']essentiel)(?![\p{L}])/iu
/** Puces tapées à la main en début de paragraphe, remplacées par une coche. */
const PUCE = /^\s*(?:•|->|→)\s*/
const TERMINAL = ["bash", "sh", "shell", "zsh", "console", "terminal"]

const el = (tagName: string, properties: Record<string, unknown>, children: Noeud[] = []): Noeud => ({ type: "element", tagName, properties, children })
const txt = (value: string): Noeud => ({ type: "text", value })
const est = (n: Noeud, ...balises: string[]) => n.type === "element" && balises.includes(n.tagName ?? "")
const contenu = (n: Noeud): string => (n.type === "text" ? (n.value ?? "") : (n.children ?? []).map(contenu).join(""))
const classer = (n: Noeud, classe: string) => {
  const avant = (n.properties?.className as string[] | undefined) ?? []
  n.properties = { ...n.properties, className: [...avant, classe] }
}

/** Remplace chaque `<pre><code>` par une carte sombre : langage, bouton Copier, code coloré. */
async function habillerCode(parent: Noeud): Promise<void> {
  const enfants = parent.children ?? []
  for (let i = 0; i < enfants.length; i++) {
    const n = enfants[i]
    const code = est(n, "pre") ? n.children?.find((c) => est(c, "code")) : undefined
    if (!code) {
      await habillerCode(n)
      continue
    }
    const classes = (code.properties?.className as string[] | undefined) ?? []
    const langage = classes.find((c) => c.startsWith("language-"))?.slice("language-".length).toLowerCase() ?? ""
    const colore = await codeToHast(contenu(code).replace(/\n$/, ""), {
      lang: (langage in bundledLanguages ? langage : "text") as BundledLanguage,
      theme: "github-dark-default",
    })
    enfants[i] = el("div", { className: ["codeb"] }, [
      el("div", { className: ["codeb-h"] }, [
        el("span", {}, [txt(!langage || TERMINAL.includes(langage) ? "Terminal" : langage)]),
        el("button", { type: "button", dataCopier: "" }, [txt("Copier")]),
      ]),
      ...(colore.children as unknown as Noeud[]),
    ])
  }
}

/** Une image seule dans son paragraphe devient une figure, légendée par son titre ou son texte alternatif. */
function legender(n: Noeud): Noeud {
  if (!est(n, "p")) return n
  const utiles = (n.children ?? []).filter((c) => c.type !== "text" || c.value?.trim())
  if (utiles.length !== 1 || !est(utiles[0], "img")) return n
  const img = utiles[0]
  const legende = String(img.properties?.title || img.properties?.alt || "")
  img.properties = { ...img.properties, loading: "lazy" }
  return el("figure", {}, legende ? [img, el("figcaption", {}, [txt(legende)])] : [img])
}

function marquerPoints(n: Noeud) {
  if (est(n, "li")) classer(n, "point")
  if (est(n, "p")) {
    const debut = n.children?.[0]
    if (debut?.type === "text" && PUCE.test(debut.value ?? "")) {
      debut.value = debut.value!.replace(PUCE, "")
      classer(n, "point")
    }
  }
  if (est(n, "ul", "ol", "div")) n.children?.forEach(marquerPoints)
}

export async function rendreArticle(markdown: string): Promise<{ html: string; titres: Titre[] }> {
  const moteur = unified().use(remarkParse).use(remarkGfm).use(remarkRehype).use(rehypeSlug).use(rehypeStringify)
  const arbre = await moteur.run(moteur.parse(markdown))
  const racine = arbre as unknown as Noeud

  await habillerCode(racine)
  let blocs = (racine.children ?? []).map(legender)

  const premier = blocs.find((n) => n.type === "element")
  if (premier && est(premier, "p")) classer(premier, "lede")

  const titres: Titre[] = []
  let dernier = -1
  blocs.forEach((n, i) => {
    if (est(n, "ol")) classer(n, "steps")
    if (!est(n, "h2")) return
    dernier = i
    const id = String(n.properties?.id)
    titres.push({ id, texte: contenu(n).trim() })
    // Décoratif : le sommaire donne déjà ces liens au clavier et aux lecteurs d'écran.
    n.children = [el("a", { className: ["anc"], href: `#${id}`, ariaHidden: "true", tabIndex: -1 }, [txt("#")]), ...(n.children ?? [])]
  })

  if (dernier >= 0 && A_RETENIR.test(titres[titres.length - 1].texte)) {
    const section = blocs.slice(dernier)
    section.forEach(marquerPoints)
    blocs = [...blocs.slice(0, dernier), el("div", { className: ["keep"] }, section)]
  }

  racine.children = blocs
  return { html: moteur.stringify(arbre), titres }
}
