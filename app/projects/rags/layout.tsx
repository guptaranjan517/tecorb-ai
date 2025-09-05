import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RAGs Support Chatbot Demo | AI-Powered Customer Support",
  description:
    "Experience AI-powered customer support with RAGs Support Chatbot demo. Test intelligent customer support with document-based responses using LLaMA 3.2 and RAG technology.",
  keywords: [
    "RAG Chatbot Demo",
    "AI Customer Support",
    "LLaMA 3.2",
    "Document Chatbot",
    "AI Assistant",
    "Live Demo",
  ],
  openGraph: {
    title: "RAGs Support Chatbot Demo | AI-Powered Customer Support",
    description:
      "Experience AI-powered customer support with RAGs Support Chatbot demo. Test intelligent customer support with document-based responses using LLaMA 3.2 and RAG technology.",
    type: "website",
    locale: "en_US",
    siteName: "Tecorb",
    images: [
      {
        url: "https://tecorb.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tecorb RAGs Support Chatbot Demo | AI-Powered Customer Support",
      },
    ],
  },
};

export default function RagsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
