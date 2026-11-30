"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Search } from "lucide-react"
import { formatBlogDate, habillageCategorie, type BlogPost } from "@/lib/blog-utils"

const PAR_PAGE = 6
const TOUS = "Tous les articles"

/**
 * Couverture d'un article : sa photo (`coverImage`) quand il en a une, sinon la
 * couverture colorée de la maquette selon sa catégorie.
 */
function Couverture({ post, featured }: { post: BlogPost; featured?: boolean }) {
  const { category, title, coverImage } = post.frontmatter
  const etiquette = featured ? `À la une · ${category}` : category
  const hauteur = featured ? { minHeight: 380 } : undefined

  if (coverImage) {
    return (
      <div className="cover cover-photo" style={hauteur}>
        <Image
          src={coverImage}
          alt={title}
          fill
          preload={featured}
          sizes={featured ? "(max-width: 1000px) 100vw, 45vw" : "(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"}
          style={{ objectFit: "cover" }}
        />
        <span className="shade" aria-hidden="true" />
        <span className="cat">{etiquette}</span>
      </div>
    )
  }

  const { classe, glyph } = habillageCategorie(category)
  return (
    <div className={`cover ${classe}`} style={hauteur}>
      <span className="glyph" aria-hidden="true">
        {glyph}
      </span>
      <span className="cat">{etiquette}</span>
    </div>
  )
}

/**
 * Recherche en direct, filtres par catégorie, article à la une, grille et pagination.
 *
 * Tous les articles sont dans le HTML du serveur : ceux des pages suivantes sont
 * simplement masqués, pour que les robots y trouvent chaque lien.
 */
export default function BlogList({ posts }: { posts: BlogPost[] }) {
  const categories = useMemo(() => Array.from(new Set(posts.map((p) => p.frontmatter.category))), [posts])
  const [categorie, setCategorie] = useState(TOUS)
  const [recherche, setRecherche] = useState("")
  const [page, setPage] = useState(1)
  const grilleRef = useRef<HTMLDivElement>(null)

  // Liens venus d'un article (?categorie=… ou ?recherche=…), lus après le chargement :
  // la page reste statique et le HTML du serveur contient tous les articles.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const demandee = params.get("categorie")
    if (demandee && categories.includes(demandee)) setCategorie(demandee)
    setRecherche(params.get("recherche") ?? "")
  }, [categories])

  const q = recherche.trim().toLowerCase()
  const filtres = posts.filter(
    (p) =>
      (categorie === TOUS || p.frontmatter.category === categorie) &&
      (!q || `${p.frontmatter.title} ${p.frontmatter.excerpt} ${p.frontmatter.tags?.join(" ") ?? ""}`.toLowerCase().includes(q))
  )

  // L'article à la une sort de la pagination : seuls les suivants défilent.
  const [featured, ...suite] = filtres
  const nbPages = Math.max(1, Math.ceil(suite.length / PAR_PAGE))
  // Changer de filtre peut réduire le nombre de pages sous la page courante.
  const pageCourante = Math.min(page, nbPages)
  const debut = (pageCourante - 1) * PAR_PAGE

  const changerPage = (n: number) => {
    setPage(n)
    grilleRef.current?.scrollIntoView({ block: "start" })
  }
  const filtrer = (fn: () => void) => {
    fn()
    setPage(1)
  }

  return (
    <>
      <section className="wrap" style={{ paddingBottom: 32 }}>
        <label className="search fadein" style={{ animationDelay: "800ms" }}>
          <Search size={20} aria-hidden="true" style={{ color: "var(--e-muted)", flex: "none" }} />
          <span className="sr-only-em">Rechercher un article</span>
          <input type="search" placeholder="grep « Next.js », « Claude »…" value={recherche} onChange={(e) => filtrer(() => setRecherche(e.target.value))} />
        </label>
      </section>

      <section className="wrap" style={{ paddingBottom: 48 }}>
        <div className="fadein filters" style={{ animationDelay: "900ms", display: "flex", gap: 10, flexWrap: "wrap" }} role="group" aria-label="Filtrer par catégorie">
          {[TOUS, ...categories].map((c) => (
            <button key={c} type="button" className={`chip${categorie === c ? " sel" : ""}`} aria-pressed={categorie === c} onClick={() => filtrer(() => setCategorie(c))}>
              {c}
            </button>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: 140, display: "flex", flexDirection: "column", gap: 40 }}>
        {featured && (
          <Link className="feat fadein" href={`/blog/${featured.slug}`} style={{ animationDelay: "1000ms" }}>
            <Couverture post={featured} featured />
            <div style={{ padding: "clamp(28px, 4vw, 48px)", display: "flex", flexDirection: "column", gap: 18, justifyContent: "center" }}>
              <span className="mono" style={{ fontSize: 13, color: "var(--e-muted)" }}>
                {formatBlogDate(featured.frontmatter.date)}
              </span>
              <h2 className="hd" style={{ margin: 0, fontSize: "clamp(30px, 3.2vw, 44px)", lineHeight: 1.08, letterSpacing: "-0.025em" }}>
                {featured.frontmatter.title}
              </h2>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.65, color: "var(--e-muted)" }}>{featured.frontmatter.excerpt}</p>
              <span className="read">
                Lire l’article <ArrowRight size={18} aria-hidden="true" />
              </span>
            </div>
          </Link>
        )}

        <div className="agrid" ref={grilleRef} key={`${categorie}-${q}-${pageCourante}`}>
          {suite.map((p, i) => {
            const surPage = i >= debut && i < debut + PAR_PAGE
            return (
              <Link key={p.slug} className="acard" href={`/blog/${p.slug}`} hidden={!surPage} style={{ animationDelay: `${(i - debut) * 90}ms` }}>
                <Couverture post={p} />
                <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
                  <span className="mono" style={{ fontSize: 12, color: "var(--e-muted)" }}>
                    {formatBlogDate(p.frontmatter.date)}
                  </span>
                  <h3 className="hd" style={{ margin: 0, fontSize: 22, lineHeight: 1.2, letterSpacing: "-0.015em" }}>
                    {p.frontmatter.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--e-muted)" }}>{p.frontmatter.excerpt}</p>
                  <span className="read" style={{ marginTop: "auto", fontSize: 15 }}>
                    Lire <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>

        {filtres.length === 0 && <p className="empty mono">$ grep : aucun article trouvé.</p>}

        {nbPages > 1 && (
          <nav className="pager" aria-label="Pagination des articles" style={{ marginTop: 24 }}>
            <span style={{ color: "var(--e-muted)", fontSize: 14, marginRight: 12 }}>
              Page {pageCourante} sur {nbPages} · {filtres.length} articles
            </span>
            {Array.from({ length: nbPages }, (_, i) => i + 1).map((n) => (
              <button key={n} type="button" className={n === pageCourante ? "sel" : undefined} aria-current={n === pageCourante ? "page" : undefined} onClick={() => changerPage(n)}>
                {n}
              </button>
            ))}
            {pageCourante < nbPages && (
              <button type="button" aria-label="Page suivante" onClick={() => changerPage(pageCourante + 1)}>
                →
              </button>
            )}
          </nav>
        )}
      </section>
    </>
  )
}
