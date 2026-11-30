import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { rendreArticle } from "./article-html"
import { articlesLies, minutesDeLecture, texteAppel, type BlogPost } from "./blog-utils"

const exemple = `Un chapô.

Un second paragraphe avec \`php -v\`.

## Ce qu'il faut vérifier

1. Premier
2. Second

\`\`\`bash
php -v
\`\`\`

\`\`\`inconnu
x < y
\`\`\`

![Schéma](/blog/a.png "Légende du schéma")

## À retenir

• Un point.

-> Un autre.

Une phrase ordinaire.
`

async function main() {
  const { html, titres } = await rendreArticle(exemple)
  assert.deepEqual(titres.map((t) => t.texte), ["Ce qu'il faut vérifier", "À retenir"])
  assert.equal(titres[0].id, "ce-quil-faut-vérifier")
  assert.equal(html.match(/class="lede"/g)?.length, 1)
  assert.match(html, /<h2 id="à-retenir"><a class="anc" href="#à-retenir" aria-hidden="true" tabindex="-1">#<\/a>À retenir<\/h2>/)
  assert.match(html, /<ol class="steps">/)
  // Blocs de code : « Terminal » pour le shell, un langage inconnu ne casse rien.
  assert.equal(html.match(/data-copier/g)?.length, 2)
  assert.match(html, /<span>Terminal<\/span>/)
  assert.match(html, /<span>inconnu<\/span>/)
  assert.match(html, /<figure><img [^>]*loading="lazy"[^>]*><figcaption>Légende du schéma<\/figcaption><\/figure>/)
  // « À retenir » : en carte, puces tapées remplacées, phrase ordinaire sans coche.
  assert.match(html, /<div class="keep"><h2/)
  assert.equal(html.match(/class="point"/g)?.length, 2)
  assert.doesNotMatch(html, /[•]|-&#x3E;|->/)
  assert.match(html, /<p>Une phrase ordinaire\.<\/p>/)

  // La section n'est mise en carte que si elle termine l'article.
  const ailleurs = await rendreArticle("## À retenir\n\n• x\n\n## Sources\n\ny")
  assert.doesNotMatch(ailleurs.html, /keep|class="point"/)
  assert.deepEqual(await rendreArticle(""), { html: "", titres: [] })

  // Tous les articles du dépôt : rendus sans erreur, un titre de sommaire par H2, aucune puce oubliée.
  for (const f of readdirSync("content/blog")) {
    const brut = readFileSync(`content/blog/${f}`, "utf8").split(/^---$/m).slice(2).join("---")
    const r = await rendreArticle(brut)
    assert.equal(r.titres.length, brut.match(/^## /gm)?.length ?? 0, f)
    const carte = r.html.split('<div class="keep">')[1]
    if (carte) assert.doesNotMatch(carte, /(<p[^>]*>|\n)\s*(•|-&#x3E;|→)/, f)
  }

  assert.equal(minutesDeLecture("mot ".repeat(460)), 2)
  assert.equal(minutesDeLecture("Un."), 1)

  const post = (slug: string, category: string) => ({ slug, frontmatter: { category } }) as BlogPost
  const tous = [post("a", "IA"), post("b", "Web"), post("c", "Web"), post("d", "IA"), post("e", "IA")]
  assert.deepEqual(articlesLies(tous, tous[1]).map((p) => p.slug), ["c", "a", "d"])
  assert.deepEqual(articlesLies(tous.slice(0, 2), tous[0]).map((p) => p.slug), ["b"])

  assert.match(texteAppel("PHP : deux failles", "Développement Web"), /PHP ou WordPress/)
  assert.match(texteAppel("WordPress et Webflow", "x"), /PHP ou WordPress/)
  assert.equal(texteAppel("Next.js : une faille", "Développement Web"), "Un projet web en tête ? Parlons-en.")

  console.log("article : OK")
}

main()
