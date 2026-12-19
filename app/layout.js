import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

// Endereço público usado nas prévias de link (WhatsApp, Instagram, e-mail).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://visita-tecnico.vercel.app";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Visita — orçamento que o cliente aprova",
  description: "Painel do técnico e link do cliente. Orçamento, agenda e PIX, sem ERP.",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Visita",
    title: "Visita — orçamento que o cliente aprova",
    description: "Monte o orçamento no celular, mande o link pelo WhatsApp e o cliente aprova na hora.",
    images: [{ url: "/icon.png", width: 512, height: 512, alt: "Visita" }]
  },
  twitter: {
    card: "summary",
    title: "Visita — orçamento que o cliente aprova",
    description: "Monte o orçamento no celular, mande o link pelo WhatsApp e o cliente aprova na hora.",
    images: ["/icon.png"]
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121a22" }
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
