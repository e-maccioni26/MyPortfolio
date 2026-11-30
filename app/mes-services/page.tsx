import { Fragment } from "react"
import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { Metadata } from "next"
import { faqs } from "@/components/faq-data"
import TitreAnime from "@/components/titre-anime"
import FaqAccordion from "@/components/faq-accordion"
import EtapesMethode from "@/components/etapes-methode"
import EnteteSection from "@/components/entete-section"
import ProjetsBento from "@/components/home/projets-bento"
import { projects } from "@/components/projects-data"
import { services } from "@/components/services-data"

export const metadata: Metadata = {
  title: "Mes services | Elone Maccioni - Développeur Freelance React/Next.js",
  description: "Création de site vitrine, refonte de site web, application web et mobile et optimisation des performances. React, Next.js et WordPress à Paris.",
  keywords: [
    "création application web",
    "développeur react freelance",
    "expert next.js",
    "expert wordpress",
    "refonte site internet",
    "développement saas",
    "audit technique web",
    "Elone Maccioni"
  ],
  openGraph: {
    description: "Accompagnement sur-mesure pour vos projets digitaux : création d'applications web (SaaS), refonte de sites vitrines et optimisation de performance.",
    url: "https://elonemaccioni.fr/mes-services",
  },
  alternates: {
    canonical: "https://elonemaccioni.fr/mes-services"
  }
};

const CALENDLY = "https://calendly.com/elonemacc/appel-gratuit"

/** Habillage des cartes, dans l’ordre de `services`. */
const HABILLAGES: {
  /** Position collante de la carte, aussi utilisée par son ancre. */
  haut: number
  fond: string
  texte?: string
  texteSecondaire: string
  bordure?: string
  ligne: string
  coche: { fond: string; couleur: string }
  tag?: { fond: string; couleur: string }
  numero: React.CSSProperties
  bouton: "btn-acc" | "btn-white"
}[] = [
  { haut: 110, fond: "var(--e-card)", texteSecondaire: "var(--e-muted)", ligne: "var(--e-surface)", coche: { fond: "var(--e-btn)", couleur: "#FFFFFF" }, numero: {}, bouton: "btn-acc" },
  { haut: 134, fond: "var(--e-tint)", texteSecondaire: "var(--e-muted)", ligne: "var(--e-card)", coche: { fond: "var(--e-btn)", couleur: "#FFFFFF" }, tag: { fond: "var(--e-card)", couleur: "var(--e-primary)" }, numero: { color: "var(--e-primary)", opacity: 0.25 }, bouton: "btn-acc" },
  { haut: 158, fond: "#5048E5", texte: "#FFFFFF", texteSecondaire: "#E4E2FB", bordure: "#5048E5", ligne: "rgba(255,255,255,0.1)", coche: { fond: "#FFFFFF", couleur: "#5048E5" }, tag: { fond: "rgba(255,255,255,0.16)", couleur: "#FFFFFF" }, numero: { opacity: 0.3 }, bouton: "btn-white" },
  { haut: 182, fond: "#14122B", texte: "#FAFAFA", texteSecondaire: "#B5B3CC", bordure: "#282640", ligne: "#1E1C38", coche: { fond: "#9370F5", couleur: "#14122B" }, tag: { fond: "#22203C", couleur: "#B9A6FA" }, numero: { color: "#9370F5", opacity: 0.45 }, bouton: "btn-white" },
]

const ETAPES = [
  { titre: "Premier échange", texte: "Un appel de 30 minutes à 1 heure pour cadrer votre besoin." },
  { titre: "Proposition et devis", texte: "Une proposition détaillée avec périmètre et budget. Acompte de 30 % à la signature." },
  { titre: "Développement par jalons", texte: "Chaque étape est validée avec vous et facturée selon les jalons définis ensemble." },
  { titre: "Mise en ligne", texte: "Solde à la livraison, formation de prise en main incluse. Suivi possible en formule mensuelle." },
]

export default function MesServicesPage() {
  return (
    <main className="em-page pg-services">
      <section style={{ position: "relative", padding: "110px 0 120px" }}>
        <div className="gridbg" />
        <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 28 }}>
          <span className="eyebrow mono fadein">Mes services</span>
          <TitreAnime texte="Des solutions adaptées à vos besoins." accent={["adaptées"]} delai={100} pas={80} />
          <p className="fadein" style={{ animationDelay: "700ms", margin: 0, maxWidth: 620, fontSize: 20, lineHeight: 1.6, color: "var(--e-muted)" }}>
            Gagnez du temps et de l’argent. Soyez crédible auprès de vos clients.
          </p>
          <div className="fadein" style={{ animationDelay: "850ms", display: "flex", flexWrap: "wrap", gap: 10 }}>
            {services.map((o) => (
              <span key={o.id} className="tag">{o.titre}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 160 }}>
        <div className="stack">
          {services.map((o, i) => {
            const h = HABILLAGES[i]
            return (
            <Fragment key={o.id}>
            {/* Ancre non collante : viser la carte elle-même ne remonte pas quand elle est déjà empilée. */}
            <span id={o.id} className="ancre" style={{ scrollMarginTop: h.haut }} />
            <article
              className="scard"
              style={{ top: h.haut, background: h.fond, color: h.texte, borderColor: h.bordure }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <span className="bignum hd" aria-hidden="true" style={h.numero}>
                  0{i + 1}
                </span>
                <h2 className="hd" style={{ margin: 0, fontSize: "clamp(34px, 4vw, 52px)", letterSpacing: "-0.03em", fontWeight: 600 }}>
                  {o.titre}
                </h2>
                <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: h.texteSecondaire }}>{o.description}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {o.tags.map((t) => (
                    <span key={t} className="tag" style={h.tag ? { background: h.tag.fond, color: h.tag.couleur } : undefined}>
                      {t}
                    </span>
                  ))}
                </div>
                <Link className={`btn ${h.bouton}`} href="/contact" style={{ alignSelf: "flex-start", marginTop: "auto" }}>
                  Discutons de votre projet <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </div>
              <ul>
                {o.points.map((p) => (
                  <li key={p} style={{ background: h.ligne }}>
                    <span className="ck" style={{ background: h.coche.fond, color: h.coche.couleur }}>
                      <Check size={14} strokeWidth={3} aria-hidden="true" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </article>
            </Fragment>
            )
          })}
        </div>
      </section>

      <section style={{ background: "var(--e-surface)", padding: "140px 0" }}>
        <div className="wrap">
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 72 }}>
            <EnteteSection eyebrow="Méthode">
              Comment on travaille <span className="acc">ensemble.</span>
            </EnteteSection>
          </div>
          <EtapesMethode etapes={ETAPES} />
        </div>
      </section>

      <section className="wrap" style={{ padding: "140px 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 56 }}>
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <EnteteSection eyebrow="FAQ">
              Questions <span className="acc">fréquentes</span>
            </EnteteSection>
            <p style={{ margin: 0, color: "var(--e-muted)", fontSize: 17, lineHeight: 1.6 }}>Tout ce qu’il faut savoir avant de démarrer un projet.</p>
          </div>
          <div className="reveal" style={{ gridColumn: "span 2", minWidth: 0 }}>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 140 }}>
        <div className="reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 48 }}>
          <EnteteSection eyebrow="Réalisations">
            Projets <span className="acc">récents.</span>
          </EnteteSection>
          <Link className="btn btn-ghost" href="/projets">
            Tous les projets <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ProjetsBento projets={[...projects].reverse().slice(0, 5)} restants={projects.length - 5} />
      </section>

      <section className="wrap reveal" style={{ paddingBottom: 140 }}>
        <div className="ctaband">
          <div className="orb spin" aria-hidden="true" style={{ width: 520, height: 520, right: -140, top: -180, borderStyle: "dashed" }} />
          <div className="orb" aria-hidden="true" style={{ width: 340, height: 340, right: -50, top: -90 }} />
          <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 16, maxWidth: 640 }}>
            <h2 className="hd" style={{ margin: 0, fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
              Pas sûr de ce dont vous avez besoin ?
            </h2>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.6, color: "#E4E2FB" }}>
              Réservez un appel gratuit de 15 minutes. On discute de vos objectifs et je vous oriente vers la bonne solution.
            </p>
          </div>
          <a className="btn btn-white" href={CALENDLY} target="_blank" rel="noopener noreferrer" style={{ position: "relative" }}>
            Réserver un appel de 15 min <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  )
}
