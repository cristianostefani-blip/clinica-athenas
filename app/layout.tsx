import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleTagManager } from '@next/third-parties/google';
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

// ==========================================
// A FÁBRICA: METADADOS, SEO E FAVICONS
// ==========================================
export const metadata: Metadata = {
  title: "Clínica Athenas | Permita-se vivenciar protocolos exclusivos",
  description: "Uma experiência sensorial de alto padrão, projetada para desconectar sua mente e revitalizar seu corpo.",
  verification: {
    google: "SUA_CHAVE_DE_VERIFICACAO_DO_SEARCH_CONSOLE_AQUI",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
    ],
  },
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
      
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#160B08]`}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}