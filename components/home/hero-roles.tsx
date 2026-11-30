"use client"

import { useEffect, useState } from "react"

// Le premier rôle est celui que lisent les moteurs et les IA : il porte le
// métier et la ville, et il est déjà affiché dans le HTML du serveur.
const ROLES = [
  "Développeur web freelance sur Paris",
  "Chef de projet digital",
  "React · Next.js · React Native",
  "Performance & SEO",
]

/** Ligne de rôles « tapée » en boucle. */
export default function HeroRoles() {
  const [texte, setTexte] = useState(ROLES[0])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let r = 0
    let i = ROLES[0].length
    let efface = false
    const id = setInterval(() => {
      const mot = ROLES[r]
      if (!efface) {
        i++
        if (i > mot.length + 14) efface = true
      } else {
        i -= 2
        if (i <= 0) {
          i = 0
          efface = false
          r = (r + 1) % ROLES.length
        }
      }
      setTexte(ROLES[r].slice(0, Math.min(i, ROLES[r].length)))
    }, 60)
    return () => clearInterval(id)
  }, [])

  return (
    <p className="fadein mono" style={{ animationDelay: "900ms", margin: 0, fontSize: 18, color: "var(--e-fg)", minHeight: "1.6em" }}>
      <span className="acc" aria-hidden="true">&gt;</span> {texte}
      <span className="caret" aria-hidden="true" />
    </p>
  )
}
