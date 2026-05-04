import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Raj Anand — Frontend & AI Developer",
  description:
    "I build AI-powered web applications — combining React, Node.js, and machine learning to solve real problems. Based in Secunderabad, India.",
  keywords: [
    "Raj Anand",
    "Frontend Developer",
    "AI Developer",
    "React",
    "Next.js",
    "Machine Learning",
    "Portfolio",
  ],
  authors: [{ name: "Raj Anand" }],
  openGraph: {
    title: "Raj Anand — Frontend & AI Developer",
    description:
      "I build AI-powered web applications that solve real problems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${syne.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans bg-bg text-text antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
