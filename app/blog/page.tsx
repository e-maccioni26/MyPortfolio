import { Metadata } from "next"
import { getAllPosts } from "@/lib/blog"
import BlogList from "@/components/blog-list"
import TitreAnime from "@/components/titre-anime"
import { OG_PAR_DEFAUT } from "@/lib/partage"

export const metadata: Metadata = {
  title: "Blog | Elone Maccioni - Développeur Freelance React/Next.js",
  description: "Retrouvez toutes les dernières actualités tech et IA sur mon blog.",
  keywords: ["blog développeur", "articles", "veille tech", "ia générative", "développement web", "Elone Maccioni", "freelance"],
  openGraph: {
    ...OG_PAR_DEFAUT,
    description: "Retrouvez toutes les dernières actualités tech et IA sur mon blog.",
    url: "https://elonemaccioni.fr/blog",
  },
  alternates: {
    canonical: "https://elonemaccioni.fr/blog"
  }
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <main className="em-page pg-blog">
      <section style={{ position: "relative", padding: "110px 0 40px" }}>
        <div className="gridbg" />
        <div className="wrap" style={{ position: "relative", display: "flex", flexDirection: "column", gap: 28 }}>
          <span className="eyebrow mono fadein">Blog · veille.log</span>
          <TitreAnime texte="Veille Tech & IA, documentée chaque semaine" accent={["Tech", "IA,"]} delai={100} pas={70} />
          <p className="fadein" style={{ animationDelay: "600ms", margin: 0, maxWidth: 600, fontSize: 19, lineHeight: 1.6, color: "var(--e-muted)" }}>
            Toute l’actualité de l’IA et de la tech au même endroit, documentée chaque semaine.
          </p>
        </div>
      </section>

      <BlogList posts={posts} />
    </main>
  )
}
