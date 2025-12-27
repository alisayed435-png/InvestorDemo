import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "InvestorDeck - Series A Investment Opportunity",
  description: "Exclusive investor deck for qualified investors. Join us in building the future.",
  robots: "noindex, nofollow", // Private investor page
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        {/* Noise overlay for premium feel */}
        <div className="noise-overlay" aria-hidden="true" />

        {/* Background gradient */}
        <div className="fixed inset-0 bg-gradient-dark -z-10" aria-hidden="true" />

        {children}
      </body>
    </html>
  );
}
