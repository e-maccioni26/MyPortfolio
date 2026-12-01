import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Metadata } from "next"
import { projects } from "@/components/projects-data"
import ProjetsFiltres, { type CarteProjet } from "@/components/projets-filtres"
import TitreAnime from "@/components/titre-anime"
import { OG_PAR_DEFAUT } from "@/lib/partage"

export const metadata: Metadata = {
  title: "Projets | Elone Maccioni — Développeur Freelance React/Next.js",
  description: "Découvrez mes projets en tant que développeur full stack. Consultez mon portefeuille comprenant des sites web, applications et solutions digitales.",
  keywords: ["projets web", "portfolio développeur", "développement web", "applications", "sites web", "Elone Maccioni", "freelance", "landing page"],
  openGraph: {
    ...OG_PAR_DEFAUT,
    description: "Découvrez mes projets de développement web en tant que développeur full stack. Consultez mon portefeuille comprenant des sites web, applications et solutions digitales.",
    url: "https://elonemaccioni.fr/projets",
  },
  alternates: {
    canonical: "https://elonemaccioni.fr/projets"
  }
}

const CLIENTS = [
  "Crédit Agricole d’Île-de-France",
  "EMD Destock",
  "Faster Club",
  "Thierry Zitoun",
  "Aaron Zitoun, ostéopathe",
  "Hervé Maccioni, psychanalyste",
]

export default function ProjetsPage() {
  // Du plus récent au plus ancien ; seules les données utiles aux cartes passent au client.
  const cartes: CarteProjet[] = [...projects].reverse().map((p) => ({
    link: p.link,
    nom: p.nom,
    type: p.type,
    resume: p.resume,
    thumbnail: p.thumbnail,
    technologies: p.technologies.slice(0, 3),
    enCours: Boolean(p.enCours),
    categorie: p.categorie,
  }))

  return (
    <main className="em-page pg-projets">
      <section style={{ position: "relative", padding: "110px 0 90px" }}>
        <div className="gridbg" />
        <div className="wrap" style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 40, flexWrap: "wrap" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 28, maxWidth: 820 }}>
            <span className="eyebrow mono fadein">Portfolio</span>
            <TitreAnime texte="Mes projets & réalisations" accent={["réalisations"]} delai={100} pas={90} />
            <p className="fadein" style={{ animationDelay: "600ms", margin: 0, maxWidth: 600, fontSize: 19, lineHeight: 1.6, color: "var(--e-muted)" }}>
              Chaque projet est un défi différent, relevé avec les technologies les plus adaptées.
            </p>
          </div>
          <div className="fadein hd" style={{ animationDelay: "800ms", display: "flex", alignItems: "baseline", gap: 12 }}>
            <span className="acc" style={{ fontSize: "clamp(72px, 9vw, 120px)", fontWeight: 700, lineHeight: 0.8, letterSpacing: "-0.06em" }}>
              {projects.length}
            </span>
            <span style={{ fontSize: 18, color: "var(--e-muted)" }}>
              projets
              <br />
              au portfolio
            </span>
          </div>
        </div>
      </section>

      <div className="clients hd" aria-hidden="true">
        <div className="clients-in">
          {[0, 1].map((k) => (
            <span key={k}>
              {CLIENTS.map((c) => (
                <span key={c}>
                  {c} <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <ProjetsFiltres projets={cartes} />

      <section className="wrap reveal" style={{ paddingBottom: 140 }}>
        <div style={{ borderRadius: 32, background: "var(--e-surface)", border: "1px solid var(--e-line)", padding: "clamp(40px, 6vw, 72px) clamp(24px, 5vw, 56px)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 32, flexWrap: "wrap" }}>
          <h2 className="hd" style={{ margin: 0, fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1.05, letterSpacing: "-0.03em", maxWidth: 640 }}>
            Le prochain projet <span className="acc">peut être le vôtre.</span>
          </h2>
          <Link className="btn btn-acc" href="/contact">
            Discutons de votre projet <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
