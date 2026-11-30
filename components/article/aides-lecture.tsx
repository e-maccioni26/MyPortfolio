"use client"

import { useEffect, useState } from "react"

/**
 * Deux aides à la lecture : les boutons « Copier » des blocs de code (dans le HTML
 * de l'article) et la barre de progression là où le CSS ne sait pas suivre le défilement.
 */
export default function AidesLecture() {
  const [annonce, setAnnonce] = useState("")

  useEffect(() => {
    const retours = new Set<ReturnType<typeof setTimeout>>()
    async function copier(e: MouseEvent) {
      const bouton = (e.target as Element).closest<HTMLButtonElement>("[data-copier]")
      const code = bouton?.closest(".codeb")?.querySelector("pre")?.textContent
      if (!bouton || !code) return
      try {
        await navigator.clipboard.writeText(code)
      } catch {
        setAnnonce("Copie impossible : sélectionnez le code à la main")
        return
      }
      bouton.textContent = "Copié"
      setAnnonce("Code copié")
      retours.add(
        setTimeout(() => {
          bouton.textContent = "Copier"
          setAnnonce("")
        }, 1800),
      )
    }
    document.addEventListener("click", copier)
    return () => {
      document.removeEventListener("click", copier)
      retours.forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    if (CSS.supports("animation-timeline: scroll()")) return
    const barre = document.querySelector<HTMLElement>(".progress")
    if (!barre) return
    const suivre = () => {
      const reste = document.documentElement.scrollHeight - window.innerHeight
      barre.style.transform = `scaleX(${reste > 0 ? Math.min(window.scrollY / reste, 1) : 0})`
    }
    barre.style.display = "block"
    suivre()
    window.addEventListener("scroll", suivre, { passive: true })
    return () => {
      window.removeEventListener("scroll", suivre)
      barre.removeAttribute("style")
    }
  }, [])

  return (
    <span className="sr-only-em" aria-live="polite">
      {annonce}
    </span>
  )
}
