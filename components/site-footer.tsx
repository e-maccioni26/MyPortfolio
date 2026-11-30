import Link from "next/link"
import { ArrowRight, ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react"
import Logo from "@/components/Logo"
import { GererCookies } from "@/components/consentement"
import { IconeLinkedin, IconeMalt, LINKEDIN, MALT } from "@/components/article/icones"

const PAGES = [
  ["/", "Accueil"],
  ["/mes-services", "Services"],
  ["/projets", "Projets"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
]

const RESEAUX = [
  { nom: "LinkedIn", url: LINKEDIN, Icone: IconeLinkedin },
  { nom: "Malt", url: MALT, Icone: IconeMalt },
]

const TEL = "tel:+33695158073"
const MAIL = "mailto:contact@elonemaccioni.fr"

const Fleche = () => <ArrowUpRight className="ft-m" size={14} strokeWidth={2.2} aria-hidden="true" />

/**
 * Pied de page commun à toutes les pages. `ft-m` ne s'affiche que sur mobile
 * (moins de 768 px), `ft-d` qu'au-dessus.
 *
 * Le grand titre est un <p> et non un <h2> : un titre répété dans le pied de
 * chaque page brouille le découpage en passages que font les moteurs et les IA.
 */
export default function SiteFooter() {
  const annee = new Date().getFullYear()

  return (
    <footer className="ft" id="contact">
      <div className="ft-wrap">
        <div className="ft-intro">
          <span className="ft-pastille ft-m">
            <span className="ft-dot" />
            Disponible · devis sous 24h
          </span>
          <p className="ft-h">
            Un projet
            <br className="ft-m" /> en tête&nbsp;?
            <br />
            <span className="ft-outline">Parlons-en.</span>
          </p>
          <div className="ft-ctas">
            <Link className="ft-btn" href="/contact">
              Demander un devis gratuit <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a className="ft-mail ft-d" href={MAIL}>
              contact@elonemaccioni.fr
            </a>
            <div className="ft-duo ft-m">
              <a href={TEL}>
                <Phone size={18} aria-hidden="true" /> Appeler
              </a>
              <a href={MAIL}>
                <Mail size={18} aria-hidden="true" /> Écrire
              </a>
            </div>
          </div>
        </div>

        <div className="ft-marque">
          <div>
            <Link href="/" className="ft-logo" aria-label="elone. — accueil">
              <Logo />
            </Link>
            <p className="ft-phrase ft-m">
              Développeur web freelance
              <br />
              Sites, apps et outils sur mesure.
            </p>
          </div>
          {/* « # » ramène en haut de page sans JavaScript (« #top » viserait le hero de l’accueil). */}
          <a className="ft-haut ft-m" href="#" aria-label="Revenir en haut de la page">
            <ArrowUp size={18} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>

        <div className="ft-cols">
          <div className="ft-col ft-d">
            <span className="ft-lbl">Statut</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
              <span className="ft-dot" />
              Disponible
            </span>
            <span className="ft-txt">Devis gratuit sous 24h</span>
            <span className="ft-txt">Paris, France</span>
          </div>
          <nav className="ft-col" aria-label="Pied de page">
            <span className="ft-lbl">
              <span className="ft-d">Pages</span>
              <span className="ft-m">Navigation</span>
            </span>
            {PAGES.map(([href, nom]) => (
              <Link key={href} href={href}>
                {nom}
                <Fleche />
              </Link>
            ))}
          </nav>
          <div className="ft-col">
            <span className="ft-lbl">
              <span className="ft-d">Réseaux</span>
              <span className="ft-m">Me suivre</span>
            </span>
            {RESEAUX.map(({ nom, url, Icone }) => (
              <a key={nom} href={url} target="_blank" rel="noopener noreferrer">
                <span className="ft-reseau">
                  <span className="ft-ic ft-m">
                    <Icone />
                  </span>
                  {nom}
                  <span className="ft-d"> ↗</span>
                </span>
                <Fleche />
              </a>
            ))}
          </div>
          <div className="ft-col ft-d">
            <span className="ft-lbl">Contact</span>
            <a href={TEL}>+33 6 95 15 80 73</a>
            <a href={MAIL}>contact@elonemaccioni.fr</a>
          </div>
        </div>

        <div className="ft-bottom">
          <span>
            © {annee} Elone Maccioni<span className="ft-d"> · Développeur web freelance à Paris</span>
          </span>
          <nav className="ft-legal" aria-label="Informations légales">
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/politique-de-confidentialite">Politique de confidentialité</Link>
            <GererCookies />
          </nav>
        </div>
      </div>
    </footer>
  )
}
