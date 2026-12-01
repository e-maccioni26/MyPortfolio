import { Metadata } from 'next';
import { OG_PAR_DEFAUT } from "@/lib/partage";

export const metadata: Metadata = {
  title: "Contact | Elone Maccioni — Développeur Freelance React/Next.js",
  description: "Contactez Elone Maccioni. Discutons de vos projets web et des solutions digitales adaptées à vos besoins.",
  keywords: ["contact développeur", "freelance web", "développeur full stack", "Elone Maccioni", "devis projet web", "contact", "freelance developpeur"],
  openGraph: {
    ...OG_PAR_DEFAUT,
    title: "Contact | Elone Maccioni — Développeur Freelance React/Next.js",
    description: "Contactez Elone Maccioni. Discutons de vos projets web et des solutions digitales adaptées à vos besoins.",
    url: "https://elonemaccioni.fr/contact",
  },
  alternates: {
    canonical: "https://elonemaccioni.fr/contact"
  }
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
    </>
  );
}