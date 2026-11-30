"use client"

import { useEffect, useState } from "react"
import { ChevronDown } from "lucide-react"
import type { Titre } from "@/lib/article-html"

/** Défile jusqu'à la section et garde son ancre dans l'adresse. */
function defiler(id: string) {
  const cible = document.getElementById(id)
  if (!cible) return
  const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  cible.scrollIntoView({ behavior: doux ? "smooth" : "auto", block: "start" })
  window.history.replaceState(null, "", `#${id}`)
}

/** Sommaire collant de la version ordinateur : la section en cours est surlignée. */
export function SommaireLateral({ titres }: { titres: Titre[] }) {
  const [actif, setActif] = useState(titres[0]?.id)

  useEffect(() => {
    const passes = new Set<string>()
    // La zone observée va bien au-dessus de l'écran : un titre y reste tant qu'il est
    // au-dessus du tiers haut, même après un saut direct au bas de la page.
    const observateur = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) {
          if (e.isIntersecting) passes.add(e.target.id)
          else passes.delete(e.target.id)
        }
        setActif([...titres].reverse().find((t) => passes.has(t.id))?.id ?? titres[0]?.id)
      },
      { rootMargin: "100000px 0px -65% 0px" },
    )
    titres.forEach((t) => {
      const el = document.getElementById(t.id)
      if (el) observateur.observe(el)
    })
    return () => observateur.disconnect()
  }, [titres])

  return (
    <>
      <p className="art-lbl">Sommaire</p>
      <nav className="art-toc" aria-label="Sommaire">
        {titres.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className={actif === t.id ? "on" : undefined}
            aria-current={actif === t.id ? "location" : undefined}
            onClick={(e) => {
              e.preventDefault()
              defiler(t.id)
            }}
          >
            {t.texte}
          </a>
        ))}
      </nav>
    </>
  )
}

/** Sommaire dépliable de la version mobile, fermé par défaut. */
export function SommaireMobile({ titres }: { titres: Titre[] }) {
  const [ouvert, setOuvert] = useState(false)

  return (
    <div className={`art-mtoc${ouvert ? " on" : ""}`}>
      <button type="button" aria-expanded={ouvert} aria-controls="sommaire-mobile" onClick={() => setOuvert((o) => !o)}>
        <span>
          <span className="art-lbl">Sommaire</span>
          {titres.length} {titres.length > 1 ? "parties" : "partie"}
        </span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <nav id="sommaire-mobile" aria-label="Sommaire" hidden={!ouvert}>
        {titres.map((t, i) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            onClick={(e) => {
              e.preventDefault()
              setOuvert(false)
              // Le bloc se referme d'abord, sinon la position visée se décale.
              requestAnimationFrame(() => defiler(t.id))
            }}
          >
            <b>{String(i + 1).padStart(2, "0")}</b>
            {t.texte}
          </a>
        ))}
      </nav>
    </div>
  )
}
