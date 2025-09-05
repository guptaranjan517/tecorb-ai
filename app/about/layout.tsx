import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Tecorb",
  description:
    "Get in touch with Tecorb for AI-powered customer support with RAGs Support Chatbot demo. Test intelligent customer support with document-based responses using LLaMA 3.2 and RAG technology.",
  keywords: [
    "About Us",
    "AI Customer Support",
    "RAG Chatbot",
    "LLaMA 3.2",
    "Document Chatbot",
    "AI Assistant",
    "Live Demo",
  ],
  openGraph: {
    title: "About Us | Tecorb",
    description:
      "Get in touch with Tecorb for AI-powered customer support with RAGs Support Chatbot demo. Test intelligent customer support with document-based responses using LLaMA 3.2 and RAG technology.",
    type: "website",
    locale: "en_US",
    siteName: "Tecorb",
    images: [
      {
        url: "https://tecorb.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tecorb About Us | Tecorb",
      },
    ],
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
