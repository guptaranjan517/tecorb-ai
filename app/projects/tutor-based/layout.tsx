import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Teacher 24x7: Conversational AI for EdTech - Live Demo | Tecorb",
  description:
    "Experience AI-powered 24/7 tutoring with conversational AI flow for course-based learning. Advanced RAG, MCP integration, and teacher dashboard controls.",
  keywords: [
    "AI Tutor Demo",
    "EdTech AI",
    "Conversational Learning",
    "RAG Tutorial",
    "Teacher AI Assistant",
    "Educational Technology",
    "Live Demo",
  ],
  openGraph: {
    title: "AI Teacher 24x7: Conversational AI for EdTech - Live Demo | Tecorb",
    description:
      "Experience AI-powered 24/7 tutoring with conversational AI flow for course-based learning. Advanced RAG, MCP integration, and teacher dashboard controls.",
    type: "website",
    locale: "en_US",
    siteName: "Tecorb",
    images: [
      {
        url: "https://tecorb.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tecorb AI Teacher 24x7: Conversational AI for EdTech - Live Demo",
      },
    ],
  },
};

export default function TutorBasedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
