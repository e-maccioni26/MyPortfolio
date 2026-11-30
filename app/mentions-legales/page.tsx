import type { Metadata } from "next"
import PageLegale, { EMAIL, type ArticleLegal } from "@/components/page-legale"

export const metadata: Metadata = {
  title: "Mentions légales | Elone Maccioni",
  description: "Mentions légales du site elonemaccioni.fr, développeur web freelance à Paris.",
  alternates: { canonical: "https://elonemaccioni.fr/mentions-legales" },
}

const ARTICLES: ArticleLegal[] = [
  {
    titre: "Éditeur du site",
    contenu: (
      <p>
        Le site <a href="https://elonemaccioni.fr">https://elonemaccioni.fr</a> est édité par :
        <br />
        <strong>Elone Maccioni</strong>
        <br />
        Responsable de la publication : Elone Maccioni
      </p>
    ),
  },
  {
    titre: "Hébergement",
    contenu: (
      <p>
        Le site est hébergé par :
        <br />
        <strong>Vercel Inc.</strong>
        <br />
        440 N Barranca Ave #4133, Covina, CA 91723
        <br />
        Site web : <a href="https://vercel.com">https://vercel.com</a>
      </p>
    ),
  },
  {
    titre: "Propriété intellectuelle",
    contenu: (
      <p>
        L'ensemble des contenus (textes, images, code source, projets présentés) figurant sur le site sont la propriété exclusive d'Elone Maccioni, sauf mention contraire. Toute reproduction ou utilisation sans autorisation écrite est interdite.
      </p>
    ),
  },
  {
    titre: "Données personnelles",
    contenu: (
      <p>
        Aucune donnée personnelle n'est collectée à l'insu des visiteurs. Le formulaire de contact permet d'envoyer une demande à Elone Maccioni. Les données ne sont utilisées que pour répondre et ne sont pas conservées au-delà de la durée nécessaire. Conformément au RGPD, vous pouvez exercer vos droits par e-mail à : {EMAIL}
      </p>
    ),
  },
  {
    titre: "Cookies",
    contenu: (
      <p>
        Avec votre accord, ce site utilise Google Tag Manager et Google Analytics pour mesurer la fréquentation et améliorer l'expérience utilisateur. Ces outils déposent des cookies et ne sont chargés qu'après votre acceptation. Vercel Analytics et Speed Insights mesurent la fréquentation et les performances sans cookie. Votre choix est conservé 6 mois sur votre appareil et vous pouvez le modifier à tout moment avec « Gérer les cookies », en bas de page. Aucune donnée personnelle identifiable n'est vendue ni partagée à des fins publicitaires.
      </p>
    ),
  },
  {
    titre: "Limitation de responsabilité",
    contenu: (
      <p>
        Le contenu du site est fourni à titre informatif. Malgré le soin apporté, l'éditeur ne peut être tenu responsable d'éventuelles erreurs ou dommages liés à l'utilisation du site.
      </p>
    ),
  },
  {
    titre: "Contact",
    contenu: (
      <p>
        Pour toute question, vous pouvez envoyer un message à : {EMAIL}
      </p>
    ),
  },
]

export default function MentionsLegales() {
  return <PageLegale titre="Mentions légales" accent={["légales"]} articles={ARTICLES} />
}
