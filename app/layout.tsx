import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";
import { LanguageProvider } from "@/lib/i18n/LanguageContext";

// Wordt bij het bouwen opgehaald en vanaf onze eigen site geserveerd, dus de
// browser van de bezoeker maakt geen verbinding met Google.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Phasr – Train smarter. Race faster.",
  description:
    "Phasr is the training app for runners, triathletes, cyclists and Hyrox athletes. Training plans that fit your week and adapt with you, with Garmin and Apple Health.",
  keywords: [
    "trainingsplan hardlopen app",
    "triathlon app garmin",
    "hyrox trainingsplan",
    "triathlon training app",
    "run training plan",
  ],
  metadataBase: new URL("https://www.gophasr.com"),
  openGraph: {
    title: "Phasr – Train smarter. Race faster.",
    description:
      "Training plans that fit your week and adapt with you. For running, triathlon, cycling and Hyrox.",
    url: "https://www.gophasr.com",
    siteName: "Phasr",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Phasr – Train smarter. Race faster.",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Phasr – Train smarter. Race faster.",
    description:
      "Training plans that fit your week and adapt with you. For running, triathlon, cycling and Hyrox.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MobileApplication",
              name: "Phasr",
              operatingSystem: "iOS 26.2 or later",
              applicationCategory: "HealthApplication",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "EUR",
              },
              description:
                "Training plans for runners, triathletes, cyclists and Hyrox athletes that fit your week and adapt with you. Works with Garmin and Apple Health.",
            }),
          }}
        />
      </head>
      <body>
        <LanguageProvider>
          {children}
          <CookieBanner />
        </LanguageProvider>
      </body>
    </html>
  );
}
