import { faqs } from "@/components/faq-data"
import { services } from "@/components/services-data"
import { serialiserJsonLd } from "@/lib/json-ld"

/**
 * Schémas destinés aux moteurs et aux LLM.
 *
 * `ProfessionalService` est le type qui correspond aux requêtes du genre
 * « développeur freelance paris » : il porte la prestation, la zone desservie et
 * le catalogue de services, là où `Person` ne décrit qu'un individu.
 * `FAQPage` reprend les questions déjà affichées sur la home — les moteurs
 * génératifs citent volontiers des paires question/réponse.
 */
export function LocalBusinessSchema() {
  const business = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": "https://elonemaccioni.fr/#business",
    name: "Elone Maccioni — Développeur web freelance",
    description:
      "Développeur web full stack freelance à Paris, spécialisé en React, Next.js et WordPress. Création de sites vitrines, refonte de sites web et développement d'applications sur mesure.",
    url: "https://elonemaccioni.fr",
    image: "https://elonemaccioni.fr/profil-pic.png",
    email: "contact@elonemaccioni.fr",
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Paris",
      addressCountry: "FR",
    },
    areaServed: [
      { "@type": "City", name: "Paris" },
      { "@type": "AdministrativeArea", name: "Île-de-France" },
      { "@type": "Country", name: "France" },
    ],
    knowsLanguage: ["fr", "en"],
    founder: { "@id": "https://elonemaccioni.fr/#person" },
    // Mêmes profils que dans le schéma Person : un moteur ou une IA doit
    // reconnaître une seule entité, pas deux.
    sameAs: [
      "https://linkedin.com/in/elone-maccioni",
      "https://www.malt.fr/profile/elonemaccioni",
      "https://github.com/e-maccioni26",
    ],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "WordPress",
      "PHP",
      "Développement web",
      "Refonte de site web",
      "SEO technique",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Prestations de développement web",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.titre,
          description: s.description,
          areaServed: { "@type": "City", name: "Paris" },
          provider: { "@id": "https://elonemaccioni.fr/#business" },
        },
      })),
    },
  }

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serialiserJsonLd(business) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serialiserJsonLd(faqPage) }}
      />
    </>
  )
}
