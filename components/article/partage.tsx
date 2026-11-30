"use client"

import { useEffect, useRef, useState } from "react"
import { Check, Link2 } from "lucide-react"
import { IconeLinkedin, IconeX } from "./icones"

/**
 * Boutons de partage d'un article. `ligne` sous le titre, `colonne` à droite du texte,
 * `barre` flottante en bas de l'écran sur mobile.
 */
export default function Partage({ url, titre, variante }: { url: string; titre: string; variante: "ligne" | "colonne" | "barre" }) {
  const [copie, setCopie] = useState(false)
  // Le partage du téléphone n'est connu qu'une fois la page chargée.
  const [natif, setNatif] = useState(false)
  const retour = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => {
    setNatif(typeof navigator.share === "function")
    return () => clearTimeout(retour.current)
  }, [])

  async function copier() {
    try {
      await navigator.clipboard.writeText(url)
    } catch {
      // Presse-papiers refusé : on montre l'adresse à recopier.
      window.prompt("Copiez le lien de l’article", url)
      return
    }
    setCopie(true)
    clearTimeout(retour.current)
    retour.current = setTimeout(() => setCopie(false), 1800)
  }

  const boutons = (
    <div className="art-partage">
      <a className="art-sb" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" aria-label="Partager sur LinkedIn">
        <IconeLinkedin />
      </a>
      <a className="art-sb" href={`https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(titre)}`} target="_blank" rel="noopener noreferrer" aria-label="Partager sur X">
        <IconeX />
      </a>
      <button type="button" className={`art-sb${copie ? " ok" : ""}`} onClick={copier} aria-label="Copier le lien">
        {copie ? <Check size={18} strokeWidth={2.6} aria-hidden="true" /> : <Link2 size={18} aria-hidden="true" />}
      </button>
      <span className="sr-only-em" aria-live="polite">
        {copie ? "Lien copié" : ""}
      </span>
    </div>
  )

  if (variante !== "barre") return <div className={`art-partage-${variante}`}>{boutons}</div>

  return (
    <div className="art-barre">
      {natif ? (
        // L'annulation par l'utilisateur rejette la promesse : rien à signaler.
        <button type="button" className="art-natif" onClick={() => navigator.share({ title: titre, url }).catch(() => {})}>
          Partager l’article
        </button>
      ) : (
        <span>Partager l’article</span>
      )}
      {boutons}
    </div>
  )
}
