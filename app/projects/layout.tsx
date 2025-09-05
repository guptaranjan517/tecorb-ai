import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Solutions Portfolio",
  description: "Professional AI solutions and project portfolio",
};

export default function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
