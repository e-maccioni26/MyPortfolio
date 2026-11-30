import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { minutesDeLecture, type BlogPost } from "@/lib/blog-utils"
import { IconeLinkedin } from "./icones"

const LINKEDIN = "https://linkedin.com/in/elone-maccioni"

export function CarteAuteur({ nom }: { nom: string }) {
  return (
    <div className="art-carte">
      <div className="art-carte-qui">
        <span className="art-av" aria-hidden="true">
          EM
        </span>
        <div>
          <p className="art-lbl">Écrit par</p>
          <p className="art-nom hd">{nom}</p>
        </div>
      </div>
      <p className="art-bio">Développeur web freelance. Je conçois des sites et des applications sur mesure, et je partage ici ma veille tech et IA.</p>
      <Link className="btn btn-acc" href="/contact">
        Discuter de votre projet <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  )
}

export function BandeauVeille() {
  return (
    <section className="wrap art-section">
      <div className="art-veille">
        <div>
          <h2 className="hd">Suivez ma veille Tech &amp; IA</h2>
          <p>Je partage chaque semaine mes analyses sur l’IA et le développement web. Rejoignez-moi sur LinkedIn.</p>
        </div>
        <a className="btn btn-acc" href={LINKEDIN} target="_blank" rel="noopener noreferrer">
          <IconeLinkedin /> Suivre sur LinkedIn
        </a>
      </div>
    </section>
  )
}

export function ALireAussi({ articles }: { articles: BlogPost[] }) {
  if (articles.length === 0) return null

  return (
    <section className="wrap art-section">
      <div className="art-lies-tete">
        <h2 className="hd">À lire aussi</h2>
        <Link className="btn btn-ghost" href="/blog">
          Tous les articles <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
      <div className="art-lies">
        {articles.map((p) => (
          <Link key={p.slug} className="art-rel" href={`/blog/${p.slug}`}>
            {p.frontmatter.coverImage && (
              <span className="art-rel-img">
                <Image src={p.frontmatter.coverImage} alt="" fill sizes="(max-width: 900px) 280px, 400px" />
              </span>
            )}
            <span className="art-rel-txt">
              <span className="art-rel-cat">{p.frontmatter.category}</span>
              <h3 className="hd">{p.frontmatter.title}</h3>
              <span className="art-rel-min">{minutesDeLecture(p.content)} min de lecture</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}

export function AppelFinal({ texte }: { texte: string }) {
  return (
    <section className="wrap art-section art-section-fin">
      <div className="art-appel">
        <p className="art-lbl">Développeur web freelance à Paris</p>
        <h2 className="hd">{texte}</h2>
        <Link className="btn btn-white" href="/contact">
          Demander un devis gratuit <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
