import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Demand Forecasting with Heat Maps - Advanced Analytics | Tecorb",
  description:
    "Advanced demand forecasting with interactive heat maps, reinforcement learning optimization, and real-time analytics for strategic resource allocation.",
  keywords: [
    "Contact Us",
    "AI Customer Support",
    "RAG Chatbot",
    "LLaMA 3.2",
    "Document Chatbot",
    "AI Assistant",
    "Live Demo",
  ],
  openGraph: {
    title: "Demand Forecasting with Heat Maps - Advanced Analytics | Tecorb",
    description:
      "Advanced demand forecasting with interactive heat maps and reinforcement learning optimization.",
    type: "website",
    locale: "en_US",
    siteName: "Tecorb",
    images: [
      {
        url: "https://tecorb.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tecorb Demand Forecasting with Heat Maps - Advanced Analytics | Tecorb",
      },
    ],
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
