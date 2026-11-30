"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

/** `page` sur la page elle-même, `true` sur une de ses sous-pages. */
export function courant(pathname: string, href: string) {
  if (pathname === href) return "page" as const
  return pathname.startsWith(`${href}/`) ? ("true" as const) : undefined
}

/** Rang d'un élément dans l'apparition en décalé. */
export const rang = (i: number) => ({ "--i": i }) as React.CSSProperties

export function BoutonTheme({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  // Le thème n'est connu qu'une fois monté : avant, l'icône reste celle du serveur.
  const [monte, setMonte] = useState(false)
  useEffect(() => setMonte(true), [])
  const sombre = monte && resolvedTheme === "dark"

  return (
    <button
      type="button"
      className={`toggle ${className}`}
      onClick={() => setTheme(sombre ? "light" : "dark")}
      aria-label={sombre ? "Passer en mode clair" : "Passer en mode sombre"}
    >
      {sombre ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
    </button>
  )
}
