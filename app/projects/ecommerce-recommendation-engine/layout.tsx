import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Solutions Portfolio",
  description: "Professional AI solutions and project portfolio",
  keywords: [
    "E-commerce Recommendations",
    "AI Demo",
    "Product Recommendations",
    "Personalization",
    "Machine Learning Demo",
    "Shopping AI",
  ],
  openGraph: {
    title:
      "E-commerce Recommendation Engine Demo | AI-Powered Personalization | Tecorb",
    description:
      "Try our AI recommendation engine demo. Input your preferences and see how our advanced algorithms generate personalized product suggestions in real-time.",
    type: "website",
    locale: "en_US",
    siteName: "Tecorb",
    images: [
      {
        url: "https://tecorb.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Tecorb E-commerce Recommendation Engine Demo | AI-Powered Personalization",
      },
    ],
  },
};

export default function EcommerceRecommendationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
