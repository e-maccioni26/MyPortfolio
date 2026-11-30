import type React from "react"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import Script from "next/script"
import "./globals.css"
import "./refonte.css"
import { ThemeProvider } from "@/components/theme-provider"
import SiteNav from "@/components/nav/site-nav"
import SiteFooter from "@/components/site-footer"
import { projects } from "@/components/projects-data"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from '@vercel/analytics/next';


// Polices variables hébergées dans le dépôt (sous-ensemble latin, licence OFL) :
// le build ne dépend plus de Google Fonts.
const inter = localFont({ src: "./fonts/inter-latin.woff2", weight: "100 900", variable: "--font-inter" })
const outfit = localFont({ src: "./fonts/outfit-latin.woff2", weight: "500 800", variable: "--font-outfit" })
const jetbrainsMono = localFont({ src: "./fonts/jetbrains-mono-latin.woff2", weight: "400 600", variable: "--font-jetbrains-mono" })

export const metadata: Metadata = {
  metadataBase: new URL("https://elonemaccioni.fr"),
  title: "Portfolio | Elone Maccioni",
  description: "Développeur web freelance à Paris, spécialiste React, Next.js et WordPress. Sites vitrines, refontes et applications sur mesure.",
  keywords: ["développeur full stack", "portfolio", "react", "next.js", "javascript", "développeur web", "Elone Maccioni", "freelance"],
  authors: [{ name: "Elone Maccioni" }],
  creator: "Elone Maccioni",
  publisher: "Elone Maccioni",
  // Autorise les grands visuels dans les résultats et dans Google Discover.
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://elonemaccioni.fr/",
    description: "Développeur web freelance à Paris, spécialiste React, Next.js et WordPress. Sites vitrines, refontes et applications sur mesure.",
    siteName: "Elone Maccioni",
    images: [
      {
        url: "https://elonemaccioni.fr/og-default.png",
        width: 1200,
        height: 630,
        alt: "Elone Maccioni, développeur web freelance à Paris"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    description: "Développeur web freelance à Paris, spécialiste React, Next.js et WordPress. Sites vitrines, refontes et applications sur mesure.",
    images: ["https://elonemaccioni.fr/og-default.png"]
  },
  // Pas de canonical ici : une valeur par défaut serait héritée par toute page
  // qui n'en définit pas, et la déclarerait copie de l'accueil.
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
}

export const viewport: Viewport = { themeColor: "#14122B" }

// La navigation tourne dans le navigateur : on ne lui passe que ce qu'elle affiche.
// Les derniers projets ajoutés sont en fin de liste.
const projetsRecents = projects
  .slice(-3)
  .reverse()
  .map(({ nom, type, link, thumbnail }) => ({ nom, type, link, thumbnail }))

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager */}
        {/* afterInteractive et non beforeInteractive : GTM n'a pas besoin de
            s'exécuter avant l'hydratation, et le charger plus tôt bloque le
            rendu et alourdit le thread principal. C'est la stratégie
            recommandée par Google pour GTM dans Next.js. */}
        <Script id="gtm-head" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-TQJJNGZN');`}
        </Script>
        {/* End Google Tag Manager */}
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} ${jetbrainsMono.variable} font-sans bg-background text-foreground flex flex-col min-h-screen`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TQJJNGZN"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="progress" aria-hidden="true" />
          <SiteNav projets={projetsRecents} total={projects.length} />
          <div className="flex-grow">{children}</div>
          <SiteFooter />
        </ThemeProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}