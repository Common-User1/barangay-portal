import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageSync } from "@/components/layout/language-sync";
import { SkipLink } from "@/components/layout/skip-link";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Barangay Services Portal",
    template: "%s | Barangay Portal",
  },
  description:
    "Request barangay clearances, certificates, and other documents online.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <SkipLink />
        <LanguageSync />
        {children}
      </body>
    </html>
  );
}
