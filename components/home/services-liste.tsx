"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"

export type ServiceAccueil = { titre: string; description: string }

/** Liste de services : la ligne survolée (ou touchée) se remplit en violet et montre sa description. */
export default function ServicesListe({ services }: { services: ServiceAccueil[] }) {
  const [actif, setActif] = useState(0)

  return (
    <div className="reveal">
      {services.map((s, i) => (
        <div key={s.titre} className={`svc${actif === i ? " on" : ""}`} onMouseEnter={() => setActif(i)}>
          <button type="button" className="svc-row" onClick={() => setActif(i)} onFocus={() => setActif(i)} aria-expanded={actif === i}>
            <span className="svc-num mono">
              0{i + 1}
            </span>
            <span className="svc-title hd">{s.titre}</span>
            <span className="svc-desc">{s.description}</span>
            <span className="svc-ico" aria-hidden="true">
              <ArrowRight size={20} />
            </span>
          </button>
        </div>
      ))}
    </div>
  )
}
