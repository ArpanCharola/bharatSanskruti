import type { Metadata, Viewport } from "next";
import { Laila, Mukta } from "next/font/google";
import type { ReactNode } from "react";
import { Chatur } from "@/components/Chatur";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AuthProvider } from "@/lib/auth";
import "./globals.css";

const laila = Laila({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-laila", display: "swap" });
const mukta = Mukta({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--font-mukta", display: "swap" });

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(site ? `https://${site}` : "http://localhost:3000"),
  title: { default: "Bharat Sanskriti", template: "%s | Bharat Sanskriti" },
  description: "Celebrating India’s rich cultural heritage, traditions, and monuments.",
  icons: { icon: "/logo.png" },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${laila.variable} ${mukta.variable}`}>
      <body>
        <a href="#content" className="label-btn btn-haldi !fixed left-4 top-3 z-[90] -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <AuthProvider>
          <Header />
          <main id="content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </AuthProvider>
        <Chatur />
      </body>
    </html>
  );
}
