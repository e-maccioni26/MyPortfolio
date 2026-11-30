"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Project } from "@/components/projects-data"
import { services } from "@/components/services-data"
import { courant, rang } from "./commun"

export type ProjetNav = Pick<Project, "nom" | "type" | "link" | "thumbnail">

/**
 * Panneau déroulant sous la barre. Il reste dans le HTML même fermé : ses liens
 * sont lus par les moteurs, et `aria-controls` pointe sur un élément réel.
 */
export function MegaPanel({ id, ouvert, children }: { id: string; ouvert: boolean; children: React.ReactNode }) {
  return (
    <div id={id} className="sn-panel" hidden={!ouvert}>
      {children}
    </div>
  )
}

export function PanneauServices({ dernier, pathname }: { dernier: ProjetNav; pathname: string }) {
  return (
    <div className="wrap sn-grid">
      <div>
        <p className="sn-lbl">Ce que je fais</p>
        <div className="sn-svcs">
          {services.map((s, i) => (
            <Link key={s.id} className="sn-svc sn-it" href={`/mes-services#${s.id}`} style={rang(i)}>
              <span className="sn-ic">
                <s.icone size={22} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>
                <span className="sn-t">
                  {s.titre} <ArrowRight size={16} aria-hidden="true" />
                </span>
                <span className="sn-d">{s.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
      <Link className="sn-feat sn-it" href={dernier.link} style={rang(4)} aria-current={courant(pathname, dernier.link)}>
        <Image src={dernier.thumbnail} alt="" fill sizes="460px" />
        <span className="sn-fi">
          <span className="sn-chip">Dernier projet</span>
          <span className="sn-fn">{dernier.nom}</span>
          <span className="sn-fs">{dernier.type}</span>
        </span>
      </Link>
    </div>
  )
}

export function PanneauProjets({ projets, total, pathname }: { projets: ProjetNav[]; total: number; pathname: string }) {
  return (
    <div className="wrap sn-grid sn-grid-prj">
      <div>
        <p className="sn-lbl">Projets récents</p>
        <div className="sn-prj">
          {projets.map((p, i) => (
            <Link key={p.link} className="sn-p sn-it" href={p.link} style={rang(i)} aria-current={courant(pathname, p.link)}>
              <span className="sn-fig">
                <Image src={p.thumbnail} alt="" fill sizes="300px" />
              </span>
              <b>
                {p.nom} <ArrowRight size={16} aria-hidden="true" />
              </b>
              <small>{p.type}</small>
            </Link>
          ))}
        </div>
      </div>
      <Link className="sn-more sn-it" href="/projets" style={rang(3)} aria-current={pathname === "/projets" ? "page" : undefined}>
        <span className="sn-more-lbl">Portfolio</span>
        <span>
          <span className="sn-big">{total}</span>
          <span className="sn-more-cta">
            Voir tous les projets <ArrowRight size={16} aria-hidden="true" />
          </span>
        </span>
      </Link>
    </div>
  )
}
