export interface BlogPostFrontmatter {
  title: string
  /** Titre de la balise <title> (50-60 car.). Absent : le titre de l'article. */
  seoTitle?: string
  category: string
  excerpt: string
  date: string
  author: string
  coverImage?: string
  sources?: string[]
}

export interface BlogPost {
  slug: string
  frontmatter: BlogPostFrontmatter
  content: string
}

/**
 * Parse une date de frontmatter de façon stricte et portable.
 *
 * `new Date("2026-06-31")` n'est pas fiable : V8 (Chrome/Node) fait déborder la
 * date sur le 1er juillet, tandis que WebKit (Safari) renvoie `Invalid Date`.
 * Passer cet `Invalid Date` à `Intl.DateTimeFormat.format()` lève un
 * `RangeError` qui fait planter tout le rendu React côté client.
 *
 * On valide donc le calendrier nous-mêmes et on renvoie `null` si la date
 * n'existe pas, au lieu de laisser le comportement dépendre du navigateur.
 */
export function parseBlogDate(date: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date.trim())
  if (!match) return null

  const [, year, month, day] = match
  const parsed = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)))

  // Un aller-retour permet de rejeter les dates inexistantes (31 juin, 30 février...)
  // que `Date.UTC` ferait silencieusement déborder sur le mois suivant.
  const isRealDate =
    parsed.getUTCFullYear() === Number(year) &&
    parsed.getUTCMonth() === Number(month) - 1 &&
    parsed.getUTCDate() === Number(day)

  return isRealDate ? parsed : null
}

/**
 * Coupe un texte à la dernière espace avant `max` caractères, points de suspension
 * compris. Une meta description trop longue est de toute façon tronquée par Google,
 * en plein mot : autant choisir où.
 */
export function tronquer(texte: string, max = 155): string {
  if (texte.length <= max) return texte
  return texte.slice(0, max - 1).replace(/\s+\S*$/, "") + "…"
}

export function formatBlogDate(date: string): string {
  const parsed = parseBlogDate(date)

  // Une date invalide ne doit jamais faire planter la page : on affiche la
  // valeur brute, le contenu de l'article reste lisible.
  if (!parsed) return date

  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed)
}

/** « 2026-09-16 » devient « 16.09 » : puces du terminal et du bandeau d'actualités. */
export function jourMois(date: string): string {
  return parseBlogDate(date) ? `${date.slice(8, 10)}.${date.slice(5, 7)}` : date
}

const HABILLAGE_CATEGORIE: Record<string, { classe: string; glyph: string }> = {
  "Développement Web": { classe: "c-dev", glyph: "</>" },
  "IA Générative": { classe: "c-ia", glyph: "AI" },
  "Veille Tech Quotidienne": { classe: "c-veille", glyph: ">_" },
}

/** Couleur et pictogramme de la couverture d'un article, selon sa catégorie. */
export function habillageCategorie(categorie: string): { classe: string; glyph: string } {
  return HABILLAGE_CATEGORIE[categorie] ?? HABILLAGE_CATEGORIE["Développement Web"]
}
