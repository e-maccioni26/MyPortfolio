export type Choix = "accepte" | "refuse"

/** La CNIL recommande de redemander après 6 mois, que la réponse ait été oui ou non. */
export const DUREE = 183 * 24 * 60 * 60 * 1000

/** Relit la réponse gardée dans le navigateur : `null` si elle est absente, illisible ou périmée. */
export function choixEnregistre(brut: string | null, maintenant: number): Choix | null {
  try {
    const { choix, date } = JSON.parse(brut ?? "null") ?? {}
    if ((choix !== "accepte" && choix !== "refuse") || typeof date !== "number") return null
    return maintenant - date < DUREE ? choix : null
  } catch {
    return null
  }
}

/** Parmi les cookies du navigateur, les noms de ceux que pose Google Analytics. */
export function cookiesGoogle(cookies: string): string[] {
  return cookies
    .split(";")
    .map((c) => c.split("=")[0].trim())
    .filter((nom) => /^_(ga|gid|gat|gcl)/.test(nom))
}

/** Domaines sur lesquels un cookie a pu être posé : l’hôte et ses parents. */
export function domaines(hote: string): string[] {
  const parties = hote.split(".")
  return parties.slice(0, -1).map((_, i) => `.${parties.slice(i).join(".")}`)
}
