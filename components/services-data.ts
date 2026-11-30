import { Box, Monitor, Smartphone, TrendingUp, type LucideIcon } from "lucide-react"

/** Source unique des services : panneau de la navigation et page /mes-services. */
export type Service = {
  /** Ancre de la carte sur /mes-services. */
  id: string
  titre: string
  description: string
  /** Version courte pour le menu mobile. */
  courte: string
  icone: LucideIcon
  tags: string[]
  points: string[]
}

export const services: Service[] = [
  {
    id: "site-vitrine",
    titre: "Sites vitrines",
    description: "Un site rapide et bien référencé qui transforme les visites en contacts.",
    courte: "Rapides, bien référencés, faits pour convertir.",
    icone: Monitor,
    tags: ["≈ 2 semaines", "React · WordPress"],
    points: ["Création ou refonte complète", "Design moderne et responsive", "SEO optimisé dès la conception", "Migration sécurisée"],
  },
  {
    id: "application-sur-mesure",
    titre: "Applications sur mesure",
    description: "CRM, back-offices, outils internes pensés pour votre métier.",
    courte: "CRM, back-offices, outils internes.",
    icone: Box,
    tags: ["6 à 12 semaines", "Next.js · Supabase"],
    points: ["Sur mesure", "Évolutif", "Sécurisé", "Support continu"],
  },
  {
    id: "application-mobile",
    titre: "Apps iOS & Android",
    description: "Des apps mobiles fluides avec React Native et Expo.",
    courte: "React Native et Expo.",
    icone: Smartphone,
    tags: ["iOS · Android", "React Native · Expo"],
    points: ["Une seule base de code pour iOS et Android", "Interface fluide, pensée pour le tactile", "Connexion à vos données et à votre back-office", "Validation à chaque étape"],
  },
  {
    id: "performance-seo",
    titre: "Performance & SEO",
    description: "Vitesse, SEO technique et Core Web Vitals au vert.",
    courte: "Vitesse et Core Web Vitals au vert.",
    icone: TrendingUp,
    tags: ["Audit", "Core Web Vitals"],
    points: ["Audit de vitesse et de SEO technique", "Optimisation des Core Web Vitals", "Balisage, sitemap et données structurées", "Images et chargements allégés"],
  },
]
