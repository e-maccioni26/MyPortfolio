import type { ReactNode } from "react"
import TitreAnime from "@/components/titre-anime"

export type ArticleLegal = { titre: string; contenu: ReactNode }

export const EMAIL = <a href="mailto:contact@elonemaccioni.fr">contact@elonemaccioni.fr</a>

/** Gabarit commun des pages légales : l’en-tête du reste du site, puis des articles numérotés. */
export default function PageLegale({ titre, accent, articles }: { titre: string; accent: string[]; articles: ArticleLegal[] }) {
  return (
    <main className="em-page pg-legal">
      <section style={{ position: "relative", padding: "110px 0 80px" }}>
        <div className="gridbg" />
        <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 28 }}>
          <span className="eyebrow mono fadein">Informations légales</span>
          <TitreAnime texte={titre} accent={accent} />
        </div>
      </section>

      <div className="wrap legal">
        {articles.map((a, i) => (
          <section key={a.titre} className="legal-art reveal">
            <span className="legal-num mono" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="hd">{a.titre}</h2>
            <div className="legal-txt">{a.contenu}</div>
          </section>
        ))}
      </div>
    </main>
  )
}
