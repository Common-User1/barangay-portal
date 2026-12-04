import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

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
    "Mag-request ng barangay clearance, certificate, at iba pang dokumento online.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fil" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Lumaktaw sa nilalaman
        </a>
        {children}
      </body>
    </html>
  );
}
