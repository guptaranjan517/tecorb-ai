import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "Unstructured to Structured Data Demo | AI-Powered Unstructured to Structured Data",
  description:
    "Experience AI-powered customer support with Unstructured to Structured Data demo. Test intelligent customer support with document-based responses using LLaMA 3.2 and RAG technology.",
  keywords: [
    "Unstructured to Structured Data Demo",
    "AI Unstructured to Structured Data",
    "LLaMA 3.2",
    "Document Unstructured to Structured Data",
    "AI Assistant",
    "Live Demo",
  ],
  openGraph: {
    title:
      "Unstructured to Structured Data Demo | AI-Powered Unstructured to Structured Data",
    description:
      "Experience AI-powered customer support with Unstructured to Structured Data demo. Test intelligent customer support with document-based responses using LLaMA 3.2 and RAG technology.",
    type: "website",
    locale: "en_US",
    siteName: "Tecorb",
    images: [
      {
        url: "https://tecorb.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tecorb Unstructured to Structured Data Demo | AI-Powered Unstructured to Structured Data",
      },
    ],
  },
};

export default function UnstructuredToStructuredDataLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
