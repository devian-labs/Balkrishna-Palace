import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cinzel_Decorative,
  Inter,
  Cormorant_Garamond,
} from "next/font/google";
import Script from "next/script";
import { site, SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cinzel",
  display: "swap",
});
const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel-decorative",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${site.name} | Luxury Hotel in Jeypore, Odisha`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Balkrishna Palace",
    "hotel Jeypore",
    "luxury hotel Odisha",
    "Koraput hotel",
    "best hotel Jeypore",
    "hotel near NH 26 Jeypore",
    "Parabeda Chowk hotel",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/assets/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/favicon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/assets/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: `${site.name} | Luxury Hotel in Jeypore, Odisha`,
    description: `${site.tagline}. Spacious rooms, world-class dining & unmatched hospitality at Jeypore's finest hotel.`,
    images: [
      { url: "/assets/hero.webp", width: 1200, height: 630, alt: site.name },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Luxury Hotel in Jeypore`,
    description: `Royal luxury in the heart of Jeypore, Odisha. Book your stay from ₹${site.startingPrice}/night.`,
    images: ["/assets/hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${cinzelDecorative.variable} ${inter.variable} ${cormorant.variable}`}
    >
      <body className="bg-dark text-cream font-sans overflow-x-hidden antialiased">
        <JsonLd />
        {children}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
