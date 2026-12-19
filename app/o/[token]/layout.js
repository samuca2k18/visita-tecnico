// Prévia do link que o técnico manda pelo WhatsApp: fala com o cliente,
// não com o técnico. Não mostra valores nem nomes (o link pode ser repassado).
const title = "Seu orçamento chegou";
const description = "Toque para ver os itens, o total e aprovar ou recusar. Sem app e sem cadastro.";

export const metadata = {
  title,
  description,
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Visita",
    title,
    description,
    images: [{ url: "/icon.png", width: 512, height: 512, alt: "Visita" }]
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/icon.png"]
  }
};

export default function QuoteLinkLayout({ children }) {
  return children;
}
