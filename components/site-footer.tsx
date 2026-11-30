import Link from "next/link"
import { ArrowRight } from "lucide-react"
import Logo from "@/components/Logo"
import { GererCookies } from "@/components/consentement"

/**
 * Pied de page commun à toutes les pages.
 *
 * Le grand titre est un <p> et non un <h2> : un titre répété dans le pied de
 * chaque page brouille le découpage en passages que font les moteurs et les IA.
 */
export default function SiteFooter() {
  const annee = new Date().getFullYear()

  return (
    <footer className="ft" id="contact">
      <div className="ft-wrap">
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <p className="ft-h">
            Un projet en tête ?
            <br />
            <span className="ft-outline">Parlons-en.</span>
          </p>
          <div className="ft-ctas">
            <Link className="ft-btn" href="/contact">
              Demander un devis gratuit <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a className="ft-mail" href="mailto:contact@elonemaccioni.fr">
              contact@elonemaccioni.fr
            </a>
          </div>
        </div>

        <Link href="/" className="ft-logo" aria-label="elone. — accueil">
          <Logo />
        </Link>

        <div className="ft-cols">
          <div className="ft-col">
            <span className="ft-lbl">Statut</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
              <span className="ft-dot" />
              Disponible
            </span>
            <span className="ft-txt">Devis gratuit sous 24h</span>
            <span className="ft-txt">Paris, France</span>
          </div>
          <nav className="ft-col" aria-label="Pied de page">
            <span className="ft-lbl">Pages</span>
            <Link href="/">Accueil</Link>
            <Link href="/mes-services">Services</Link>
            <Link href="/projets">Projets</Link>
            <Link href="/blog">Blog</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <div className="ft-col">
            <span className="ft-lbl">Réseaux</span>
            <a href="https://linkedin.com/in/elone-maccioni" target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href="https://www.malt.fr/profile/elonemaccioni" target="_blank" rel="noopener noreferrer">
              Malt ↗
            </a>
          </div>
          <div className="ft-col">
            <span className="ft-lbl">Contact</span>
            <a href="tel:+33695158073">+33 6 95 15 80 73</a>
            <a href="mailto:contact@elonemaccioni.fr">contact@elonemaccioni.fr</a>
          </div>
        </div>

        <div className="ft-bottom">
          <span>© {annee} Elone Maccioni · Développeur web freelance à Paris</span>
          <span style={{ display: "flex", flexWrap: "wrap", gap: "12px 24px" }}>
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/politique-de-confidentialite">Politique de confidentialité</Link>
            <GererCookies />
          </span>
        </div>
      </div>
    </footer>
  )
}
