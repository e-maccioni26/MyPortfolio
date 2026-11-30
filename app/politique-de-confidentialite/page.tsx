import type { Metadata } from "next"
import PageLegale, { EMAIL, type ArticleLegal } from "@/components/page-legale"

export const metadata: Metadata = {
  title: "Politique de confidentialité | Elone Maccioni",
  description: "Politique de confidentialité du site elonemaccioni.fr : données personnelles, cookies et droits des utilisateurs.",
  alternates: { canonical: "https://elonemaccioni.fr/politique-de-confidentialite" },
}

const ARTICLES: ArticleLegal[] = [
  {
    titre: "Responsable du traitement",
    contenu: (
      <p>
        Le site <a href="https://elonemaccioni.fr">https://elonemaccioni.fr</a> est édité par Elone Maccioni, qui est responsable du traitement des données collectées sur le site.
      </p>
    ),
  },
  {
    titre: "Données collectées",
    contenu: (
      <p>
        Aucune donnée personnelle n'est collectée à l'insu des visiteurs. Le formulaire de contact du site permet de saisir un nom, une adresse e-mail et un message afin d'envoyer une demande à Elone Maccioni. Ces informations sont uniquement utilisées pour répondre à la demande.
      </p>
    ),
  },
  {
    titre: "Utilisation des données",
    contenu: (
      <p>
        Les données transmises via le formulaire de contact ne sont utilisées que pour répondre à votre demande. Elles ne sont ni cédées, ni vendues, ni communiquées à des tiers, et ne sont pas conservées au-delà de la durée nécessaire au traitement de votre demande.
      </p>
    ),
  },
  {
    titre: "Cookies et mesure d'audience",
    contenu: (
      <p>
        Avec votre accord, ce site utilise Google Tag Manager et Google Analytics pour mesurer la fréquentation et améliorer l'expérience utilisateur. Ces outils déposent des cookies et ne sont chargés qu'après votre acceptation. Vercel Analytics et Speed Insights mesurent la fréquentation et les performances sans cookie. Votre choix est conservé 6 mois sur votre appareil et vous pouvez le modifier à tout moment avec « Gérer les cookies », en bas de page. Aucune donnée personnelle identifiable n'est vendue ni partagée à des fins publicitaires.
      </p>
    ),
  },
  {
    titre: "Hébergement des données",
    contenu: (
      <p>
        Le site est hébergé par Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723). Les données transitant par le site peuvent donc être traitées sur des serveurs situés hors de l'Union européenne, dans le respect des garanties prévues par le RGPD.
      </p>
    ),
  },
  {
    titre: "Vos droits",
    contenu: (
      <p>
        Conformément au Règlement Général sur la Protection des Données (RGPD), vous disposez d'un droit d'accès, de rectification, d'opposition et de suppression des données vous concernant. Vous pouvez exercer ces droits à tout moment en écrivant à : {EMAIL}
      </p>
    ),
  },
  {
    titre: "Contact",
    contenu: (
      <p>
        Pour toute question relative à cette politique de confidentialité, vous pouvez envoyer un message à : {EMAIL}
      </p>
    ),
  },
]

export default function PolitiqueConfidentialite() {
  return <PageLegale titre="Politique de confidentialité" accent={["confidentialité"]} articles={ARTICLES} />
}
