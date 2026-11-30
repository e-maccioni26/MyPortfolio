"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown } from "lucide-react"
import { services } from "@/components/services-data"
import { BoutonTheme, courant, rang } from "./commun"

const LIENS = [
  { nom: "Projets", href: "/projets" },
  { nom: "Blog", href: "/blog" },
]

/** Menu plein écran sous la barre, en dessous de 1024 px. Monté seulement quand il est ouvert. */
export default function MobileMenu({ pathname }: { pathname: string }) {
  const [deplie, setDeplie] = useState(true)

  return (
    <div id="menu-mobile" className="sn-menu">
      <nav className="sn-menu-in" aria-label="Navigation principale">
        <div className={`sn-acc sn-it${deplie ? " on" : ""}`} style={rang(0)}>
          <button type="button" className="sn-acc-h" aria-expanded={deplie} aria-controls="menu-services" onClick={() => setDeplie((d) => !d)}>
            Services
            <span className="sn-acc-c">
              <ChevronDown size={14} strokeWidth={2.2} aria-hidden="true" />
            </span>
          </button>
          <div id="menu-services" className="sn-acc-b" hidden={!deplie}>
            {services.map((s, i) => (
              <Link key={s.id} className="sn-sv sn-it" href={`/mes-services#${s.id}`} style={rang(i)}>
                <span className="sn-ic">
                  <s.icone size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span>
                  <b>{s.titre}</b>
                  <small>{s.courte}</small>
                </span>
              </Link>
            ))}
            <Link className="sn-tous sn-it" href="/mes-services" style={rang(services.length)} aria-current={courant(pathname, "/mes-services")}>
              Tous les services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {LIENS.map((l, i) => (
          <div key={l.href} className="sn-acc sn-it" style={rang(i + 1)}>
            <Link className="sn-acc-h" href={l.href} aria-current={courant(pathname, l.href)}>
              {l.nom}
              <span className="sn-acc-c sn-vers">
                <ChevronDown size={14} strokeWidth={2.2} aria-hidden="true" />
              </span>
            </Link>
          </div>
        ))}

        <div className="sn-pied sn-it" style={rang(3)}>
          <span className="sn-statut">
            <span className="dot" />
            Disponible · devis gratuit sous 24h
          </span>
          <Link className="sn-grand" href="/contact">
            Me contacter <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <div className="sn-rang">
            <a className="sn-mail" href="mailto:contact@elonemaccioni.fr">
              contact@elonemaccioni.fr
            </a>
            <BoutonTheme />
          </div>
        </div>
      </nav>
    </div>
  )
}
