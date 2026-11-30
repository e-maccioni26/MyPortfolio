import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import EnteteSection from "@/components/entete-section"
import { formatBlogDate, jourMois, type BlogPost } from "@/lib/blog-utils"

/** Bandeau défilant des derniers titres, puis les trois derniers articles en cartes. */
export default function BlogAccueil({ posts }: { posts: BlogPost[] }) {
  const bandeau = posts.slice(0, 6)
  const cartes = posts.slice(0, 3)

  return (
    <section id="blog-home" style={{ paddingBottom: 160 }}>
      <div className="wrap reveal" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, marginBottom: 48 }}>
        <EnteteSection eyebrow="03 — Blog">
          L’actu Tech &amp; IA,
          <br />
          <span className="acc">décryptée.</span>
        </EnteteSection>
        <Link className="btn btn-ghost" href="/blog">
          Voir tous les articles <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>

      <div className="ticker">
        <span className="tklive">
          <span className="tkdot" />
          Veille
        </span>
        <div className="tk">
          <div className="tk-in">
            {[...bandeau, ...bandeau].map((p, i) => (
              <Link key={`${p.slug}-${i}`} href={`/blog/${p.slug}`} aria-hidden={i >= bandeau.length ? true : undefined} tabIndex={i >= bandeau.length ? -1 : undefined}>
                <b>{jourMois(p.frontmatter.date)}</b>
                {p.frontmatter.title}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap bcards reveal">
        {cartes.map((p, i) => (
          <Link key={p.slug} className="bcard" href={`/blog/${p.slug}`}>
            <span className="bphoto">
              {p.frontmatter.coverImage && (
                <Image src={p.frontmatter.coverImage} alt={p.frontmatter.title} fill sizes="(max-width: 900px) 290px, 33vw" style={{ objectFit: "cover" }} />
              )}
              <span className="shade" aria-hidden="true" />
              <span className="bnum" aria-hidden="true">0{i + 1}</span>
            </span>
            <span className="tag">{p.frontmatter.category}</span>
            <span className="hd" style={{ fontSize: 26, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              {p.frontmatter.title}
            </span>
            <span className="bex">{p.frontmatter.excerpt}</span>
            <span className="bfoot">
              <span>{formatBlogDate(p.frontmatter.date)}</span>
              <span className="barr" aria-hidden="true">
                <ArrowRight size={18} />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
