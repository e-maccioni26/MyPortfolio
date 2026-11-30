"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/components/projects-data"

/** Taille de chaque tuile dans la grille de 12 colonnes (la première est la grande). */
const DISPOSITION = [
  { col: "span 7", row: "span 2", taille: 48 },
  { col: "span 5", row: "span 1", taille: 30 },
  { col: "span 5", row: "span 1", taille: 30 },
  { col: "span 4", row: "span 1", taille: 28 },
  { col: "span 4", row: "span 1", taille: 28 },
]

/** Amplitude de l'inclinaison au survol, en degrés. */
const INCLINAISON = 6

function incliner(e: React.MouseEvent<HTMLAnchorElement>) {
  // Au doigt, l'inclinaison suivrait le dernier toucher et resterait figée.
  if (!window.matchMedia("(hover: hover)").matches) return
  const el = e.currentTarget
  const b = el.getBoundingClientRect()
  const x = e.clientX - b.left
  const y = e.clientY - b.top
  el.style.setProperty("--gx", `${Math.round(x)}px`)
  el.style.setProperty("--gy", `${Math.round(y)}px`)
  el.style.setProperty("--ry", `${((x / b.width - 0.5) * INCLINAISON).toFixed(2)}deg`)
  el.style.setProperty("--rx", `${((0.5 - y / b.height) * INCLINAISON).toFixed(2)}deg`)
}

function relacher(e: React.MouseEvent<HTMLAnchorElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg")
  e.currentTarget.style.setProperty("--ry", "0deg")
}

/** Grille « bento » des projets récents : cinq tuiles et une tuile « autres projets ». */
export default function ProjetsBento({ projets, restants }: { projets: Project[]; restants: number }) {
  return (
    <div className="bento reveal">
      {projets.map((p, i) => {
        const d = DISPOSITION[i]
        return (
          <Link
            key={p.link}
            href={p.link}
            className="tile"
            style={{ gridColumn: d.col, gridRow: d.row }}
            onMouseMove={incliner}
            onMouseLeave={relacher}
          >
            <Image src={p.thumbnail} alt={`Aperçu du projet ${p.nom}`} fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectFit: "cover", objectPosition: "top" }} />
            <span className="shade" />
            <span className="glare" />
            {p.enCours && (
              <span className="tlive">
                <span className="dot" />
                En cours
              </span>
            )}
            <span className="go" aria-hidden="true">
              <ArrowUpRight size={20} />
            </span>
            <span className="tinfo">
              <span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                {p.technologies.slice(0, 4).map((t) => (
                  <span key={t} className="tchip">
                    {t}
                  </span>
                ))}
              </span>
              <span className="hd" style={{ fontSize: d.taille, fontWeight: 600, letterSpacing: "-0.025em", lineHeight: 1.05 }}>
                {p.nom}
              </span>
              <span className="tdesc">{p.resume}</span>
            </span>
          </Link>
        )
      })}
      <Link href="/projets" className="bmore" style={{ gridColumn: "span 4" }}>
        <span className="bring" aria-hidden="true" />
        <span className="mono" style={{ fontSize: 13, letterSpacing: "0.12em", textTransform: "uppercase", color: "#D9D6FB" }}>
          Portfolio
        </span>
        <span style={{ display: "flex", flexDirection: "column", gap: 6, position: "relative" }}>
          <span className="big">+{restants}</span>
          <span className="hd" style={{ fontSize: 22, fontWeight: 600 }}>
            autres projets à découvrir →
          </span>
        </span>
      </Link>
    </div>
  )
}
