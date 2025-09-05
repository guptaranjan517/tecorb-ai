import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Provider from "components/Provider";
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Solutions Portfolio",
  description: "Professional AI solutions and project portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`dark ${inter.className}`}>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
