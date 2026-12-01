import type { Metadata } from "next"

/**
 * Aperçu de partage par défaut. Next remplace tout l'objet `openGraph` du layout dès
 * qu'une page en déclare un, image de `app/opengraph-image.png` comprise : ces pages
 * reprennent donc `OG_PAR_DEFAUT`.
 */
export const IMAGE_PARTAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  // Même texte que `app/opengraph-image.alt.txt`.
  alt: "elone. — Développeur web freelance : sites vitrines, applications sur mesure, apps mobiles",
}

export const OG_PAR_DEFAUT: Metadata["openGraph"] & object = { type: "website", locale: "fr_FR", siteName: "Elone Maccioni", images: [IMAGE_PARTAGE] }
