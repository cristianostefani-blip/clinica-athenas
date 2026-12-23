import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { LanguageProvider } from "./context/LanguageContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://athenasmassagem.com.br";

// ==========================================
// A FÁBRICA: METADADOS, SEO E FAVICONS
// ==========================================
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Clínica Athenas | Permita-se vivenciar protocolos exclusivos",
  description:
    "Uma experiência sensorial de alto padrão, projetada para desconectar sua mente e revitalizar seu corpo.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Clínica Athenas | Protocolos Exclusivos",
    description:
      "Uma experiência sensorial de alto padrão, projetada para desconectar sua mente e revitalizar seu corpo.",
    url: SITE_URL,
    siteName: "Clínica Athenas",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Clínica Athenas - Experiência Sensorial de Alto Padrão",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clínica Athenas | Protocolos Exclusivos",
    description:
      "Uma experiência sensorial de alto padrão, projetada para desconectar sua mente e revitalizar seu corpo.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "RG6DPbeZ-E7bQPCoht54cW-XEgSIWUUCpD2cNtKbXeU",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png" }],
  },
};

// ==========================================
// SCHEMA JSON-LD (SEO LOCAL)
// ==========================================
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "Clínica Athenas",
  description:
    "Uma experiência sensorial de alto padrão, projetada para desconectar sua mente e revitalizar seu corpo.",
  url: SITE_URL,
  image: `${SITE_URL}/og-image.jpg`,
  telephone: "+55-11-94510-2719",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Aurélia, 748 - Vila Romana (Lapa)",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    postalCode: "05046-000",
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "12:00",
      closes: "20:00",
    },
  ],
  sameAs: [
    // "https://www.instagram.com/clinicaathenas",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      {/* O GTM injetado no Head automaticamente - INTACTO */}
      <GoogleTagManager gtmId="GTM-K87BKMGD" />

      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#160B08]`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}