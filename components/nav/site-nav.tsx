"use client"

import { Fragment, useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, ChevronDown } from "lucide-react"
import Logo from "@/components/Logo"
import { BoutonTheme, courant } from "./commun"
import { MegaPanel, PanneauProjets, PanneauServices, type ProjetNav } from "./mega-panel"
import MobileMenu from "./mobile-menu"

const DECLENCHEURS = [
  { id: "services", nom: "Services", href: "/mes-services" },
  { id: "projets", nom: "Projets", href: "/projets" },
] as const

type Panneau = (typeof DECLENCHEURS)[number]["id"]

/** Barre de navigation commune : méga-menu à partir de 1024 px, menu plein écran en dessous. */
export default function SiteNav({ projets, total }: { projets: ProjetNav[]; total: number }) {
  const pathname = usePathname()
  const [panneau, setPanneau] = useState<Panneau | null>(null)
  const [menu, setMenu] = useState(false)
  const header = useRef<HTMLElement>(null)
  const burger = useRef<HTMLButtonElement>(null)
  // Panneau ouvert au survol : le clic qui suit le garde ouvert au lieu de le refermer.
  const parSurvol = useRef(false)

  const fermer = useCallback(() => {
    setPanneau(null)
    setMenu(false)
  }, [])

  useEffect(() => fermer(), [pathname, fermer])

  // Changer de version (ordinateur ou mobile) referme tout.
  useEffect(() => {
    const large = window.matchMedia("(min-width: 1024px)")
    large.addEventListener("change", fermer)
    return () => large.removeEventListener("change", fermer)
  }, [fermer])

  useEffect(() => {
    if (!panneau && !menu) return
    const auClavier = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      const retour = menu ? burger.current : header.current?.querySelector<HTMLElement>(`[aria-controls="panneau-${panneau}"]`)
      fermer()
      retour?.focus()
    }
    const dehors = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setPanneau(null)
    }
    document.addEventListener("keydown", auClavier)
    document.addEventListener("pointerdown", dehors)
    return () => {
      document.removeEventListener("keydown", auClavier)
      document.removeEventListener("pointerdown", dehors)
    }
  }, [panneau, menu, fermer])

  // Menu ouvert : la page derrière ne défile plus et sort du parcours au clavier.
  useEffect(() => {
    const barre = header.current
    if (!menu || !barre?.parentElement) return
    const racine = document.documentElement
    const avant = racine.style.overflow
    racine.style.overflow = "hidden"
    const autres = Array.from(barre.parentElement.children).filter(
      (el): el is HTMLElement => el instanceof HTMLElement && el !== barre && !el.inert,
    )
    autres.forEach((el) => (el.inert = true))
    return () => {
      racine.style.overflow = avant
      autres.forEach((el) => (el.inert = false))
    }
  }, [menu])

  return (
    <header
      ref={header}
      className={`sn${panneau || menu ? " open" : ""}${menu ? " menu-open" : ""}`}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPanneau(null)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setPanneau(null)
      }}
      // Un lien vers la page en cours ne change pas l'adresse : on referme au clic.
      onClick={(e) => {
        if ((e.target as Element).closest("a")) fermer()
      }}
    >
      {panneau && <div className="sn-dim" aria-hidden="true" />}
      <div className="sn-bar">
        <div className="wrap sn-in">
          <Link href="/" className="sn-logo" aria-label="elone. — accueil">
            <Logo />
          </Link>

          <nav className="sn-links" aria-label="Navigation principale">
            {DECLENCHEURS.map(({ id, nom, href }) => (
              <Fragment key={id}>
                <button
                  type="button"
                  className={`sn-lien${panneau === id ? " on" : ""}`}
                  aria-expanded={panneau === id}
                  aria-controls={`panneau-${id}`}
                  aria-current={courant(pathname, href) ? "true" : undefined}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return
                    if (panneau !== id) parSurvol.current = true
                    setPanneau(id)
                  }}
                  onClick={(e) => {
                    const garder = panneau === id && parSurvol.current && e.detail > 0
                    parSurvol.current = false
                    if (!garder) setPanneau(panneau === id ? null : id)
                  }}
                >
                  {nom} <ChevronDown size={14} strokeWidth={2.2} aria-hidden="true" />
                </button>
                {/* Juste après son bouton : Tab entre dans le panneau avant de passer au lien suivant. */}
                <MegaPanel id={`panneau-${id}`} ouvert={panneau === id}>
                  {id === "services" ? (
                    <PanneauServices dernier={projets[0]} pathname={pathname} />
                  ) : (
                    <PanneauProjets projets={projets} total={total} pathname={pathname} />
                  )}
                </MegaPanel>
              </Fragment>
            ))}
            <Link
              className="sn-lien"
              href="/blog"
              aria-current={courant(pathname, "/blog")}
              onPointerEnter={(e) => e.pointerType === "mouse" && setPanneau(null)}
            >
              Blog
            </Link>
          </nav>

          <div className="sn-actions">
            <BoutonTheme className="sn-large" />
            <Link className="btn btn-acc sn-cta sn-large" href="/contact" aria-current={courant(pathname, "/contact")}>
              Me contacter <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="sn-devis" href="/contact">
              Devis
            </Link>
            <button
              ref={burger}
              type="button"
              className="sn-burger"
              aria-expanded={menu}
              aria-controls={menu ? "menu-mobile" : undefined}
              aria-label={menu ? "Fermer le menu" : "Ouvrir le menu"}
              onClick={() => setMenu((o) => !o)}
            >
              <span className="sn-lignes" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
      </div>
      {menu && <MobileMenu pathname={pathname} />}
    </header>
  )
}
