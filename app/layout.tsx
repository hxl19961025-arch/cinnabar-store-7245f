import type { Metadata } from "next";
import { Inter, Noto_Serif_SC, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-serif-sc",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cinnabar & Soul | Handcrafted Chinese Cinnabar Jewelry",
  description:
    "Discover artisan cinnabar jewelry from Tongren, Guizhou — the world's finest cinnabar source. Bracelets, pendants, bangles infused with centuries of Chinese cultural heritage.",
  keywords: [
    "cinnabar jewelry",
    "Chinese bracelet",
    "cinnabar bracelet",
    "朱砂",
    "Buddhist jewelry",
    "feng shui bracelet",
    "Chinese cultural jewelry",
    "cinnabar pendant",
    "handcrafted jewelry",
  ],
  openGraph: {
    title: "Cinnabar & Soul | Handcrafted Chinese Cinnabar Jewelry",
    description:
      "Artisan cinnabar jewelry from Guizhou, China. Each piece carries a story of protection, fortune, and peace.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${notoSerifSC.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
