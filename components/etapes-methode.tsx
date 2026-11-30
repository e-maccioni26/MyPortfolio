"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Étapes de la méthode : la barre se remplit et les pastilles s'allument l'une
 * après l'autre, une seule fois, quand la section entre à l'écran.
 * (Une animation liée au défilement se rejouerait en remontant la page.)
 */
export default function EtapesMethode({ etapes }: { etapes: { titre: string; texte: string }[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [jouee, setJouee] = useState(false)

  useEffect(() => {
    const zone = ref.current
    if (!zone) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      setJouee(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entree]) => {
        if (!entree.isIntersecting) return
        setJouee(true)
        observer.disconnect()
      },
      { threshold: 0.25 }
    )
    observer.observe(zone)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`methode reveal${jouee ? " jouee" : ""}`} style={{ position: "relative" }}>
      <div className="line" aria-hidden="true">
        <i />
      </div>
      <ol className="steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {etapes.map((e, i) => (
          <li key={e.titre} className="step" style={{ "--i": i } as React.CSSProperties}>
            <span className="stepn hd" aria-hidden="true">
              {i + 1}
            </span>
            <h3 className="hd" style={{ margin: "8px 0 0", fontSize: 24 }}>
              {e.titre}
            </h3>
            <p style={{ margin: 0, color: "var(--e-muted)", lineHeight: 1.6 }}>{e.texte}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
