"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export type CarteProjet = {
  link: string
  nom: string
  type: string
  resume: string
  thumbnail: string
  technologies: string[]
  enCours: boolean
  categorie: "vitrine" | "landing" | "apps"
}

const FILTRES = [
  { id: "all", label: "Tous" },
  { id: "vitrine", label: "Sites vitrines" },
  { id: "landing", label: "Landing pages" },
  { id: "apps", label: "Apps & outils" },
] as const

/**
 * Barre de filtres collante et grille des projets.
 *
 * Le filtre par défaut est « Tous » : le HTML du serveur contient donc tous les
 * liens vers les pages projet (aucun projet orphelin pour les moteurs).
 */
export default function ProjetsFiltres({ projets }: { projets: CarteProjet[] }) {
  const [filtre, setFiltre] = useState<(typeof FILTRES)[number]["id"]>("all")
  const visibles = projets.filter((p) => filtre === "all" || p.categorie === filtre)

  return (
    <>
      <div className="bar">
        <div className="wrap filters" role="group" aria-label="Filtrer les projets" style={{ display: "flex", gap: 10, flexWrap: "wrap", paddingTop: 16, paddingBottom: 16 }}>
          {FILTRES.map((f) => {
            const n = f.id === "all" ? projets.length : projets.filter((p) => p.categorie === f.id).length
            return (
              <button key={f.id} type="button" className={`chip${filtre === f.id ? " sel" : ""}`} onClick={() => setFiltre(f.id)} aria-pressed={filtre === f.id}>
                {f.label}
                <b>{n}</b>
              </button>
            )
          })}
        </div>
      </div>

      <section className="wrap" style={{ paddingTop: 48, paddingBottom: 140 }}>
        {/* La clé relance l'animation d'apparition à chaque changement de filtre. */}
        <div className="pgrid" key={filtre}>
          {visibles.map((p, i) => (
            <Link key={p.link} href={p.link} className={`pcard${i === 0 && filtre === "all" ? " big" : ""}`} style={{ animationDelay: `${(i % 6) * 90}ms` }}>
              <div className="pimg">
                <Image src={p.thumbnail} alt={`Aperçu du projet ${p.nom}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" style={{ objectFit: "cover", objectPosition: "top" }} />
                <span className="view">
                  Voir le projet <ArrowRight size={16} aria-hidden="true" />
                </span>
                {p.enCours && (
                  <span className="live">
                    <span className="dot" />
                    En cours
                  </span>
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "22px 24px 26px" }}>
                <span className="mono" style={{ fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--e-primary)" }}>
                  {p.type}
                </span>
                <span className="hd" style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.015em", lineHeight: 1.25 }}>
                  {p.nom}
                </span>
                <span style={{ fontSize: 15, lineHeight: 1.55, color: "var(--e-muted)" }}>{p.resume}</span>
                <span style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
                  {p.technologies.slice(0, 3).map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
