"use client"

import { useEffect, useRef, useState } from "react"

export type Stat = { val: number; suf: string; label: string }

/**
 * Chiffres clés. Le HTML du serveur contient les vraies valeurs : le compteur
 * ne repart de zéro qu'une fois la page chargée, et seulement si l'utilisateur
 * n'a pas demandé de réduire les animations.
 */
export default function StatsGrid({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const [valeurs, setValeurs] = useState(stats.map((s) => s.val))

  useEffect(() => {
    const zone = ref.current
    if (!zone || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    setValeurs(stats.map(() => 0))
    let raf = 0
    const observer = new IntersectionObserver(
      ([entree]) => {
        if (!entree.isIntersecting) return
        observer.disconnect()
        const debut = performance.now()
        const pas = (t: number) => {
          const k = Math.min((t - debut) / 1200, 1)
          const eased = 1 - Math.pow(1 - k, 3)
          setValeurs(stats.map((s) => Math.round(s.val * eased)))
          if (k < 1) raf = requestAnimationFrame(pas)
        }
        raf = requestAnimationFrame(pas)
      },
      { threshold: 0.3 }
    )
    observer.observe(zone)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [stats])

  return (
    <div className="stats" ref={ref}>
      {stats.map((s, i) => (
        <div key={s.label} className="stat" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="hd" style={{ fontSize: "clamp(44px, 5vw, 64px)", fontWeight: 600, letterSpacing: "-0.04em", lineHeight: 1 }}>
            {valeurs[i]}
            <span className="acc">{s.suf}</span>
          </div>
          <div style={{ fontSize: 15, color: "var(--e-muted)", lineHeight: 1.5 }}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}
