import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Mukta, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { ArchDefs } from "@/components/ornaments";
import { siteTitle } from "@/content/wedding";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const mukta = Mukta({
  variable: "--font-mukta",
  subsets: ["latin", "devanagari"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-tiro",
  subsets: ["devanagari", "latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteTitle} · शुभ विवाह`,
    template: `%s · ${siteTitle}`,
  },
  description:
    "You are invited to the wedding of Harshita Kankani and Rohit Bajaj — two families, two traditions, one beautiful beginning.",
};

export const viewport: Viewport = {
  themeColor: "#5a1e25",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${mukta.variable} ${tiro.variable}`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-maroon focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to content
        </a>
        <ArchDefs />
        {children}
      </body>
    </html>
  );
}
