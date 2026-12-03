import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const themeScript = `try{document.documentElement.dataset.theme=localStorage.getItem("atlasbot-teams-theme")==="light"?"light":"dark"}catch{document.documentElement.dataset.theme="dark"}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://teams.atlashub.si"),
  title: {
    default: "AtlasBot-Teams — Equipes de Agentes IA da AtlasHub.SI",
    template: "%s · AtlasBot-Teams",
  },
  description:
    "Catálogo público open-source (MIT) de equipes de agentes de IA (Cidades do Mundo) prontas para AtlasBot, AtlasDesk-Suite e AtlasHQ.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${mono.variable}`} data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
