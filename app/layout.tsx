import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, JetBrains_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Konoba Misterija — Zadar, Stari grad",
  description:
    "Konoba Misterija, Ul. Špire Brusine 8, Zadar. U pješačkoj zoni Starog grada — mediteranska i dalmatinska kuhinja, riba i meso s roštilja, dvorište pod pergolom. Svaki dan 09:00–23:00. Rezervacije: +385 91 135 5647.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${cormorant.variable} ${manrope.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background">
        <div aria-hidden className="grain-overlay pointer-events-none fixed inset-0 -z-50" />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
