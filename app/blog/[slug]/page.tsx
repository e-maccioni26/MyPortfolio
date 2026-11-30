import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { notFound } from "next/navigation"
import { getAllPosts, getPostBySlug, getPostSlugs } from "@/lib/blog"
import { articlesLies, formatBlogDate, minutesDeLecture, texteAppel, tronquer } from "@/lib/blog-utils"
import { rendreArticle } from "@/lib/article-html"
import Breadcrumb from "@/components/breadcrumb"
import Partage from "@/components/article/partage"
import AidesLecture from "@/components/article/aides-lecture"
import { SommaireLateral, SommaireMobile } from "@/components/article/sommaire"
import { ALireAussi, AppelFinal, BandeauVeille, CarteAuteur } from "@/components/article/fin-article"
import { ArticleSchema } from "@/app/components/article-schema"
import "./article.css"

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const slugs = getPostSlugs()
  if (!slugs.includes(slug)) return {}

  const { frontmatter } = getPostBySlug(slug)

  return {
    // Pas de suffixe de marque : il ferait dépasser les ~60 caractères que Google affiche.
    title: frontmatter.seoTitle ?? frontmatter.title,
    description: tronquer(frontmatter.excerpt),
    alternates: {
      canonical: `https://elonemaccioni.fr/blog/${slug}`,
    },
    openGraph: {
      title: frontmatter.title,
      description: tronquer(frontmatter.excerpt),
      url: `https://elonemaccioni.fr/blog/${slug}`,
      type: "article",
      images: frontmatter.coverImage
        ? [{ url: `https://elonemaccioni.fr${frontmatter.coverImage}`, width: 1200, height: 630, alt: frontmatter.title }]
        : [{ url: "https://elonemaccioni.fr/og-default.png", width: 1200, height: 630, alt: frontmatter.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: frontmatter.title,
      description: tronquer(frontmatter.excerpt),
      images: frontmatter.coverImage ? [`https://elonemaccioni.fr${frontmatter.coverImage}`] : ["https://elonemaccioni.fr/og-default.png"],
    },
    authors: [{ name: frontmatter.author }],
    other: {
      "article:published_time": frontmatter.date,
    },
  }
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const slugs = getPostSlugs()
  if (!slugs.includes(slug)) notFound()

  const post = getPostBySlug(slug)
  const { title, category, date, author, coverImage, sources, tags } = post.frontmatter
  const { html, titres } = await rendreArticle(post.content)
  const url = `https://elonemaccioni.fr/blog/${slug}`
  const minutes = minutesDeLecture(post.content)

  return (
    <main className="em-page pg-article">
      <ArticleSchema slug={slug} frontmatter={post.frontmatter} />

      <article>
        <header className="wrap art-tete">
          <div className="art-col">
            <Breadcrumb
              className="art-fil"
              courant={category}
              items={[
                { name: "Accueil", path: "/" },
                { name: "Blog", path: "/blog" },
                { name: title, path: `/blog/${slug}` },
              ]}
            />
            <div className="art-meta">
              <Link className="art-cat" href={`/blog?categorie=${encodeURIComponent(category)}`}>
                {category}
              </Link>
              <time dateTime={date}>
                <span className="art-long">{formatBlogDate(date)}</span>
                <span className="art-court">{formatBlogDate(date, "short")}</span>
              </time>
              <i aria-hidden="true" />
              <span>
                {minutes} min<span className="art-long"> de lecture</span>
              </span>
            </div>
            <h1 className="art-h1 hd">{title}</h1>
            <div className="art-auteur">
              <div className="art-qui">
                <span className="art-av" aria-hidden="true">
                  EM
                </span>
                <span>
                  <span className="art-qui-nom">{author}</span>
                  <span className="art-qui-role">Développeur web freelance</span>
                </span>
              </div>
              <Partage variante="ligne" url={url} titre={title} />
            </div>
          </div>
        </header>

        {coverImage && (
          <div className="wrap">
            <div className="art-col art-couverture">
              <Image src={coverImage} alt={title} fill sizes="(max-width: 924px) 100vw, 860px" preload />
            </div>
          </div>
        )}

        <div className="wrap art-grille">
          <aside className="art-cote">{titres.length > 0 && <SommaireLateral titres={titres} />}</aside>

          <div className="art-corps">
            {titres.length > 0 && <SommaireMobile titres={titres} />}
            <div className="art-prose" dangerouslySetInnerHTML={{ __html: html }} />

            {sources && sources.length > 0 && (
              <section className="art-sources">
                <h2 className="hd">Sources</h2>
                <ul>
                  {sources.map((source) => {
                    let nom = source
                    try {
                      nom = new URL(source).hostname.replace(/^www\./, "")
                    } catch {
                      // Adresse invalide : on affiche la chaîne brute.
                    }
                    return (
                      <li key={source}>
                        <a href={source} target="_blank" rel="noopener noreferrer nofollow">
                          <ExternalLink size={16} aria-hidden="true" />
                          {nom}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )}

            {tags && tags.length > 0 && (
              <ul className="art-tags" aria-label="Mots-clés">
                {tags.map((tag) => (
                  <li key={tag}>
                    <Link href={`/blog?recherche=${encodeURIComponent(tag)}`}>#{tag}</Link>
                  </li>
                ))}
              </ul>
            )}

            <CarteAuteur nom={author} />
          </div>

          <aside className="art-cote">
            <p className="art-lbl">Me suivre</p>
            <Partage variante="colonne" url={url} titre={title} />
          </aside>
        </div>

        <Partage variante="barre" url={url} titre={title} />
      </article>

      <BandeauVeille />
      <ALireAussi articles={articlesLies(getAllPosts(), post)} />
      <AppelFinal texte={texteAppel(title, category)} />
      <AidesLecture />
    </main>
  )
}
