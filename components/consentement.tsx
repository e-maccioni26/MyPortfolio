"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Script from "next/script"
import { choixEnregistre, cookiesGoogle, domaines, type Choix } from "@/lib/consentement"

const GTM_ID = "GTM-TQJJNGZN"
const CLE = "consentement-mesure"
const OUVRIR = "ouvrir-consentement"

/** Lien du pied de page : rouvre le bandeau pour changer d’avis. */
export function GererCookies() {
  return (
    <button type="button" className="ft-cookies" onClick={() => window.dispatchEvent(new Event(OUVRIR))}>
      Gérer les cookies
    </button>
  )
}

function effacerCookiesGoogle() {
  for (const nom of cookiesGoogle(document.cookie)) {
    for (const domaine of ["", ...domaines(window.location.hostname).map((d) => `; domain=${d}`)]) {
      document.cookie = `${nom}=; Max-Age=0; path=/${domaine}`
    }
  }
}

/** Bandeau de consentement. Google Tag Manager n’est chargé qu’après un « Accepter ». */
export default function Consentement() {
  const [choix, setChoix] = useState<Choix | null>(null)
  const [ouvert, setOuvert] = useState(false)
  const boite = useRef<HTMLDivElement>(null)
  // Bouton qui a rouvert le bandeau : le focus y revient après la réponse.
  const origine = useRef<HTMLElement | null>(null)

  useEffect(() => {
    let garde: Choix | null = null
    try {
      garde = choixEnregistre(localStorage.getItem(CLE), Date.now())
    } catch {
      // Stockage bloqué : on redemande à chaque visite.
    }
    setChoix(garde)
    setOuvert(garde === null)

    const rouvrir = () => {
      origine.current = document.activeElement as HTMLElement
      setOuvert(true)
    }
    window.addEventListener(OUVRIR, rouvrir)
    return () => window.removeEventListener(OUVRIR, rouvrir)
  }, [])

  // Le focus ne bouge que si le visiteur a demandé le bandeau.
  useEffect(() => {
    if (ouvert && origine.current) boite.current?.focus()
  }, [ouvert])

  function repondre(reponse: Choix) {
    try {
      localStorage.setItem(CLE, JSON.stringify({ choix: reponse, date: Date.now() }))
    } catch {
      // Stockage bloqué : la réponse vaut pour cette visite.
    }
    if (reponse === "refuse") {
      effacerCookiesGoogle()
      // GTM tourne déjà : seul un rechargement l’arrête.
      if (choix === "accepte") return window.location.reload()
    }
    setChoix(reponse)
    setOuvert(false)
    origine.current?.focus()
    origine.current = null
  }

  return (
    <>
      {choix === "accepte" && (
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      )}

      {ouvert && (
        <div ref={boite} className="cc" role="dialog" aria-labelledby="cc-titre" aria-describedby="cc-texte" tabIndex={-1}>
          <p id="cc-titre" className="cc-titre hd">
            Mesure d’audience
          </p>
          <p id="cc-texte" className="cc-texte">
            Avec votre accord, j’utilise Google Analytics pour savoir quelles pages sont consultées. Ses cookies ne sont déposés que si vous acceptez.
            Vous pouvez changer d’avis avec « Gérer les cookies », en bas de page. <Link href="/politique-de-confidentialite">En savoir plus</Link>
          </p>
          {/* Deux boutons identiques : refuser doit être aussi simple qu’accepter. */}
          <div className="cc-choix">
            <button type="button" className="cc-btn" onClick={() => repondre("refuse")}>
              Refuser
            </button>
            <button type="button" className="cc-btn" onClick={() => repondre("accepte")}>
              Accepter
            </button>
          </div>
        </div>
      )}
    </>
  )
}
