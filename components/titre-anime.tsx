import { Fragment, type ElementType, type ReactNode } from "react"

/**
 * Titre dont les mots montent un à un (CSS seul, pas de JS).
 *
 * Les mots restent du vrai texte, séparés par de vraies espaces : un robot qui
 * lit le HTML y trouve la phrase entière. Les mots listés dans `accent` /
 * `accent2` prennent la couleur primaire / secondaire.
 */
export default function TitreAnime({
  as: Balise = "h1",
  texte,
  accent = [],
  accent2 = [],
  delai = 100,
  pas = 70,
  className = "h1 hd",
  prefixe,
  suffixe,
}: {
  as?: ElementType
  texte: string
  accent?: string[]
  accent2?: string[]
  delai?: number
  pas?: number
  className?: string
  /** Contenu lu avant le titre (même <h1>) : étiquette ou métier. */
  prefixe?: ReactNode
  /** Contenu lu après le titre (même <h1>) : intitulé complet pour les moteurs. */
  suffixe?: ReactNode
}) {
  const mots = texte.split(" ")
  return (
    <Balise className={className}>
      {prefixe}
      {mots.map((mot, i) => (
        <Fragment key={i}>
          <span className="word">
            <span
              className={accent.includes(mot) ? "acc" : accent2.includes(mot) ? "acc2" : undefined}
              style={{ animationDelay: `${delai + i * pas}ms` }}
            >
              {mot}
            </span>
          </span>
          {i < mots.length - 1 ? " " : null}
        </Fragment>
      ))}
      {suffixe}
    </Balise>
  )
}
