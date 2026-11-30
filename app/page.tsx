import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { StructuredData } from "./components/structured-data"
import { LocalBusinessSchema } from "./components/local-business-schema"
import { Metadata } from "next"
import { getAllPosts } from "@/lib/blog"
import { jourMois } from "@/lib/blog-utils"
import { projects } from "@/components/projects-data"
import { faqs } from "@/components/faq-data"
import { services } from "@/components/services-data"
import TitreAnime from "@/components/titre-anime"
import FaqAccordion from "@/components/faq-accordion"
import HeroRoles from "@/components/home/hero-roles"
import StatsGrid from "@/components/home/stats-grid"
import ServicesListe from "@/components/home/services-liste"
import ProjetsBento from "@/components/home/projets-bento"
import BlogAccueil from "@/components/home/blog-accueil"
import AvisDefilement from "@/components/home/avis-defilement"
import EnteteSection from "@/components/entete-section"
import Image from "next/image"

export const metadata: Metadata = {
  // ~60 caractères : au-delà, Google tronque le title dans les résultats.
  title: "Développeur web freelance Paris | React, Next.js, WordPress",
  description: "Développeur web freelance à Paris, spécialiste React, Next.js et WordPress. Sites vitrines, refontes et applications sur mesure. Devis gratuit sous 24 h.",
  keywords: ["développeur full stack", "développeur", "portfolio", "react", "next.js", "javascript", "développeur web", "Elone Maccioni", "Freelance", "freelance"],
  alternates: {
    canonical: "https://elonemaccioni.fr/"
  }
}

const STACK = ["React", "Next.js", "React Native", "WordPress", "SEO technique", "TypeScript"]

// La liste tourne dans le navigateur : l’icône (une fonction) ne peut pas lui être passée.
const SERVICES = services.map(({ titre, description }) => ({ titre, description }))

const STATS = [
  { val: 3, suf: " ans", label: "sur des projets digitaux au Crédit Agricole d’Île-de-France" },
  { val: 4, suf: "", label: "avis clients publiés sur Malt" },
  { val: 24, suf: "h", label: "pour recevoir votre devis, gratuit" },
  { val: 15, suf: "+", label: "projets livrés" },
]

const NB_TUILES = 5

export default function Home() {
  const posts = getAllPosts()
  const recents = [...projects].reverse().slice(0, NB_TUILES)

  return (
    <main className="em-page pg-home">
      <section id="top" className="hero">
        <div className="gridbg" />
        <div className="wrap herogrid" style={{ position: "relative", display: "grid", gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)", gap: 56, alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <TitreAnime
              texte="Des sites et des apps qui font avancer votre activité."
              accent={["apps"]}
              accent2={["avancer"]}
              delai={120}
              prefixe={
                // La pastille est dans le <h1> : le métier et la ville y sont lus par les moteurs et les IA.
                <span className="fadein mono" style={{ display: "flex", width: "fit-content", maxWidth: "100%", alignItems: "center", gap: 10, padding: "8px 14px", border: "1px solid var(--e-line)", background: "var(--e-card)", borderRadius: 999, fontSize: 13, lineHeight: 1.4, letterSpacing: 0, fontWeight: 400, color: "var(--e-muted)", marginBottom: 32 }}>
                  <span className="dot" style={{ flex: "none" }} />
                  Développeur web freelance à Paris · Disponible pour de nouveaux projets
                </span>
              }
            />
            <HeroRoles />
            <p className="fadein" style={{ animationDelay: "1050ms", margin: 0, maxWidth: 560, fontSize: 19, lineHeight: 1.6, color: "var(--e-muted)" }}>
              Je conçois et développe des sites vitrines, des applications métier et des apps mobiles pour les entreprises et les indépendants. Du cahier des charges à la mise en ligne, avec un œil sur le SEO.
            </p>
            <div className="fadein hero-ctas" style={{ animationDelay: "1200ms", display: "flex", flexWrap: "wrap", gap: 14 }}>
              <a className="btn btn-acc" href="#projets">
                Voir mes projets <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="btn btn-ghost" href="#services">
                Mes services
              </a>
            </div>
          </div>

          <div className="term fadein" style={{ animationDelay: "700ms" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "14px 18px", borderBottom: "1px solid #282640" }}>
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FF5F57" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#FEBC2E" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28C840" }} />
              <span className="mono" style={{ marginLeft: 10, fontSize: 13, color: "#9A98B3" }}>~/veille.log</span>
            </div>
            <div className="mono" style={{ padding: "22px 22px 26px", display: "flex", flexDirection: "column", gap: 18, fontSize: 13, lineHeight: 1.6 }}>
              <div className="tline" style={{ animationDelay: "1300ms", color: "#9A98B3" }}>$ tail -n 3 veille.log</div>
              {posts.slice(0, 3).map((p, i) => (
                <Link key={p.slug} className="tline" href={`/blog/${p.slug}`} style={{ animationDelay: `${1600 + i * 300}ms`, textDecoration: "none", display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ color: "#A78BFA" }}>
                    [{jourMois(p.frontmatter.date)}] {p.frontmatter.category}
                  </span>
                  <span style={{ color: "#FAFAFA", fontSize: 15 }}>{p.frontmatter.title}</span>
                </Link>
              ))}
              <div className="tline" style={{ animationDelay: "2600ms", color: "#9A98B3" }} aria-hidden="true">
                $ <span className="caret" style={{ height: 14, width: 8 }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ padding: "40px 0 100px", overflow: "hidden" }}>
        <div className="marq hd" aria-hidden="true">
          <div className="marq-in">
            {[0, 1].map((k) => (
              <span key={k}>
                {STACK.map((t) => (
                  <span key={t}>
                    {t} <b>✦</b>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="wrap reveal" style={{ paddingBottom: 140 }}>
        <StatsGrid stats={STATS} />
      </section>

      <section id="a-propos" className="wrap" style={{ paddingBottom: 160 }}>
        <div className="apropos">
          <div className="reveal" style={{ position: "relative", aspectRatio: "1 / 1", width: "100%", maxWidth: 320, justifySelf: "center" }}>
            <Image src="/profil-pic.png" alt="Elone Maccioni, développeur web freelance à Paris" fill sizes="(max-width: 900px) 240px, 320px" style={{ objectFit: "contain" }} />
          </div>
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 640 }}>
            <EnteteSection eyebrow="À propos">
              Elone Maccioni,
              <br />
              <span className="acc">développeur web freelance.</span>
            </EnteteSection>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.7, color: "var(--e-muted)" }}>
              Je conçois et développe des sites et applications web sur mesure pour des entreprises et des indépendants. Moi c’est Elone, développeur web freelance sur Paris. Mon point de départ est de connaître le besoin de mon client avant tout, la clef d’un bon projet est la communication et la confiance. Je prends le temps de vous comprendre avant de commencer quoi que ce soit. Sinon le reste du temps, je veille sur la tech et l’IA, et je partage ce que j’apprends sur le blog.
            </p>
            <p style={{ margin: 0, fontSize: 18, lineHeight: 1.7, color: "var(--e-muted)" }}>
              En parallèle, je documente ma veille Tech &amp; IA chaque semaine. C’est ce qui me permet de rester à jour sur des technologies qui évoluent vite, et d’en faire bénéficier directement mes clients.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="wrap" style={{ paddingBottom: 160 }}>
        <div className="reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 56 }}>
          <EnteteSection eyebrow="01 — Services">
              Ce que je fais
              <br />
              <span className="acc">pour vous.</span>
            </EnteteSection>
          <Link className="btn btn-ghost" href="/mes-services">
            Tous les services <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ServicesListe services={SERVICES} />
      </section>

      <section id="projets" className="wrap" style={{ paddingBottom: 160 }}>
        <div className="reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 48 }}>
          <EnteteSection eyebrow="02 — Projets récents">
              Livré, en ligne,
              <br />
              <span className="acc">et ça tourne.</span>
            </EnteteSection>
          <Link className="btn btn-ghost" href="/projets">
            Tous les projets <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ProjetsBento projets={recents} restants={projects.length - NB_TUILES} />
      </section>

      <BlogAccueil posts={posts} />

      <AvisDefilement />

      <section id="faq" style={{ background: "var(--e-surface)", padding: "140px 0", marginBottom: 120 }}>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 56 }}>
          <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <EnteteSection eyebrow="05 — FAQ">
              Questions <span className="acc">fréquentes</span>
            </EnteteSection>
            <p style={{ margin: 0, color: "var(--e-muted)", fontSize: 17, lineHeight: 1.6 }}>Tout ce qu’il faut savoir avant de démarrer un projet.</p>
            <Link className="btn btn-acc" href="/contact" style={{ alignSelf: "flex-start", marginTop: 8 }}>
              Une autre question ? <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <div className="reveal" style={{ gridColumn: "span 2", minWidth: 0 }}>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <LocalBusinessSchema />

      <StructuredData
        type="Person"
        data={{
          name: "Elone Maccioni",
          jobTitle: "Développeur web freelance",
          description: "Expert React / Next.js et WordPress à Paris. J'accompagne les entreprises dans la création d'applications web performantes et sur-mesure. Devis gratuit sous 24h.",
          url: "https://elonemaccioni.fr",
          socialLinks: [
            "https://linkedin.com/in/elone-maccioni",
            "https://www.malt.fr/profile/elonemaccioni",
            "https://github.com/e-maccioni26",
          ],
          image: "https://elonemaccioni.fr/avatar.png",
          email: "elonemacc@gmail.com",
          skills: ["JavaScript", "TypeScript", "React", "Next.js", "Node.js", "CSS", "HTML", "API REST", "PHP", "SQL", "Git", "Docker", "Linux", "SEO", "WordPress", "SEO", "IA"]
        }}
      />  
      
      <StructuredData
        type="WebSite"
        data={{
          name: "Elone Maccioni - Développeur Freelance React/Next.js",
          url: "https://elonemaccioni.fr",
          author: "Elone Maccioni",
          language: "fr-FR"
        }}
      />
    </main>
  )
}
