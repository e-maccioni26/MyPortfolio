import { projects } from "@/components/projects-data"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Metadata } from "next"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import Breadcrumb from "@/components/breadcrumb"
import TitreAnime from "@/components/titre-anime"
import { StructuredData } from "@/app/components/structured-data"

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.link.split("/").pop(),
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = projects.find((p) => p.link.endsWith(slug))
  
  if (!project) {
    return {
      title: "Projet non trouvé",
      description: "Le projet que vous recherchez n'existe pas."
    }
  }
  
  return {
    title: `${project.title} | Portfolio Elone Maccioni`,
    description: project.longDescription?.substring(0, 160) || project.description,
    keywords: [...project.technologies, "projet", "portfolio", "développement web"],
    alternates: {
      canonical: `https://elonemaccioni.fr${project.link}`,
    },
    openGraph: {
      title: project.title,
      description: project.longDescription?.substring(0, 160) || project.description,
      url: `https://elonemaccioni.fr${project.link}`,
      images: [
        {
          url: project.thumbnail,
          width: 1200,
          height: 630,
          alt: project.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.longDescription?.substring(0, 160) || project.description,
      images: [project.thumbnail]
    }
  }
}

/** Compare deux intitulés sans tenir compte de la casse ni de la ponctuation. */
const normaliser = (t: string) => t.toLowerCase().replace(/[^a-z0-9à-ÿ]+/g, " ").trim()

/** Regroupe les phrases deux par deux : les descriptions sont écrites d'un seul bloc. */
function enParagraphes(texte: string): string[] {
  const phrases = texte.split(/(?<=[.!?])\s*(?=[A-ZÀ-ÝÉ])/).filter(Boolean)
  const blocs: string[] = []
  for (let i = 0; i < phrases.length; i += 2) blocs.push(phrases.slice(i, i + 2).join(" "))
  return blocs
}

/** « Titre : détail » devient un titre et un texte ; une phrase sans « : » reste un texte seul. */
function separer(point: string): { titre?: string; texte: string } {
  const i = point.indexOf(" : ")
  return i > 0 && i < 70 ? { titre: point.slice(0, i), texte: point.slice(i + 3) } : { texte: point }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.link.endsWith(slug))

  if (index === -1) {
    notFound()
  }

  const project = projects[index]
  const suivant = projects[(index + 1) % projects.length]
  const statut = project.enCours ? "En cours" : project.perso ? "Projet personnel" : "Livré"
  const accentDernierMot = project.nom.split(" ").slice(-1)

  return (
    <main className="em-page pg-detail">
      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 64, display: "flex", flexDirection: "column", gap: 36 }}>
        <Breadcrumb
          items={[
            { name: "Accueil", path: "/" },
            { name: "Projets", path: "/projets" },
            { name: project.title, path: project.link },
          ]}
        />
        <div className="fadein" style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          {project.enCours && (
            <span className="tag" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span className="dot" />
              En cours
            </span>
          )}
          <span className="tag">{project.type}</span>
        </div>
        <TitreAnime
          texte={project.nom}
          accent={accentDernierMot}
          delai={100}
          pas={100}
          suffixe={
            // L'intitulé complet (mots-clés techniques et métier) reste dans le <h1> : les moteurs le lisent, le grand titre reste court.
            normaliser(project.title) !== normaliser(project.nom) && (
              <span className="mono fadein" style={{ display: "block", marginTop: 24, maxWidth: 820, fontSize: 15, fontWeight: 400, lineHeight: 1.5, letterSpacing: 0, color: "var(--e-muted)", animationDelay: "600ms" }}>
                {project.title}
              </span>
            )
          }
        />
        <p className="fadein" style={{ animationDelay: "500ms", margin: 0, maxWidth: 700, fontSize: 22, lineHeight: 1.5, color: "var(--e-muted)" }}>
          {project.resume}
        </p>
        <dl className="meta fadein" style={{ animationDelay: "700ms", margin: 0 }}>
          {[
            ["Nature", project.type],
            ...(project.technologies.length ? [["Stack", project.technologies.slice(0, 3).join(", ")]] : []),
            ["Rôle", "Conception et développement"],
            ["Statut", statut],
          ].map(([label, valeur]) => (
            <div key={label}>
              <dt className="mono" style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--e-muted)" }}>
                {label}
              </dt>
              <dd className="hd" style={{ margin: 0, fontSize: 20, fontWeight: 600 }}>
                {valeur}
              </dd>
            </div>
          ))}
        </dl>
        {(project.demoLink || project.githubLink) && (
          <div className="fadein" style={{ animationDelay: "800ms", display: "flex", flexWrap: "wrap", gap: 14 }}>
            {project.demoLink && (
              <a className="btn btn-acc" href={project.demoLink} target="_blank" rel="noopener noreferrer">
                Voir le site <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
            {project.githubLink && (
              <a className="btn btn-ghost" href={project.githubLink} target="_blank" rel="noopener noreferrer">
                Code sur GitHub <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </section>

      <section className="wrap" style={{ paddingBottom: 140 }}>
        <div className="shot">
          {/* Une vraie image et non un background-image : elle porte un alt que Google indexe. */}
          <div style={{ position: "relative", aspectRatio: "16 / 10" }}>
            <Image
              src={project.thumbnail}
              alt={`Aperçu du projet ${project.title}`}
              fill
              preload
              sizes="(max-width: 1240px) 100vw, 1240px"
              style={{ objectFit: "cover", objectPosition: "top" }}
            />
          </div>
        </div>
      </section>

      {project.longDescription && (
        <section className="wrap" style={{ paddingBottom: 140 }}>
          <div className="duo">
            <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <span className="eyebrow mono">À propos du projet</span>
              <h2 className="h2 hd">
                {project.type.split(" · ")[0]}
                <br />
                <span className="acc">en détail.</span>
              </h2>
            </div>
            <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 22, fontSize: 19, lineHeight: 1.7, color: "var(--e-muted)" }}>
              {enParagraphes(project.longDescription).map((bloc, i) => (
                <p key={i} style={{ margin: 0 }}>
                  {bloc}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.features && project.features.length > 0 && (
        <section style={{ background: "var(--e-surface)", padding: "120px 0" }}>
          <div className="wrap">
            <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: 18, marginBottom: 56 }}>
              <span className="eyebrow mono">Points clés</span>
              <h2 className="h2 hd">
                Ce qui fait <span className="acc">la différence.</span>
              </h2>
            </div>
            <ul className="reveal" style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
              {project.features.map((f) => {
                const { titre, texte } = separer(f)
                return (
                  <li key={f} className="hl">
                    <span className="ico" aria-hidden="true">
                      <Check size={22} />
                    </span>
                    {titre && (
                      <h3 className="hd" style={{ margin: 0, fontSize: 24 }}>
                        {titre}
                      </h3>
                    )}
                    <p style={{ margin: 0, color: "var(--e-muted)", lineHeight: 1.6 }}>{texte}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>
      )}

      {project.technologies.length > 0 && (
        <section className="wrap" style={{ paddingTop: 120, paddingBottom: 140 }}>
          <div className="reveal" style={{ marginBottom: 40 }}>
            <span className="eyebrow mono">Technologies utilisées</span>
          </div>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: 14 }}>
            {project.technologies.map((t, i) => (
              <li key={t} className="st" style={{ animationDelay: `${300 + i * 90}ms` }}>
                {t}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Sans section « Technologies », rien ne sépare « Projet suivant » du bloc précédent. */}
      <section className="wrap reveal" style={{ paddingTop: project.technologies.length ? 0 : 120, paddingBottom: 140 }}>
        <span className="eyebrow mono" style={{ display: "block", marginBottom: 24 }}>
          Projet suivant
        </span>
        <Link className="next" href={suivant.link}>
          <div style={{ padding: "clamp(28px, 5vw, 56px)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 40 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <span className="mono" style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "#B9A6FA" }}>
                {suivant.type}
              </span>
              <span className="hd" style={{ fontSize: "clamp(34px, 4vw, 56px)", fontWeight: 600, lineHeight: 1, letterSpacing: "-0.03em" }}>
                {suivant.nom}
              </span>
            </div>
            <span className="arr" aria-hidden="true">
              <ArrowRight size={28} />
            </span>
          </div>
          <div style={{ position: "relative", minHeight: 360, overflow: "hidden" }}>
            <Image src={suivant.thumbnail} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" style={{ objectFit: "cover", objectPosition: "top" }} />
          </div>
        </Link>
      </section>

      <StructuredData
        type="Project"
        data={{
          title: project.title,
          description: project.longDescription || project.description,
          image: project.thumbnail,
          url: `https://elonemaccioni.fr${project.link}`,
          author: "Elone Maccioni",
          keywords: project.technologies.join(", ") || undefined,
        }}
      />
    </main>
  )
}
