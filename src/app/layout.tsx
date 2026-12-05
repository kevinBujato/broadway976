import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import GoogleTagManager from "@/components/GoogleTagManager";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "976 Broadway, Haverhill MA | Turnkey 3-Bed, 2.5-Bath Colonial | Boston Metro",
  description:
    "Explore 976 Broadway: A newly built 2,592 sq ft colonial home in Greater Boston. Features 3 bedrooms, 2.5 baths, heated 2-car garage, chef's kitchen, walk-up attic, and a free 12-month builder warranty. Schedule your private VIP walk-through.",
  keywords: [
    "Boston real estate",
    "Haverhill new construction",
    "turnkey home Boston",
    "976 Broadway Haverhill",
    "greater boston colonial home",
    "new home with warranty",
  ],
  openGraph: {
    title: "Stunning 3-Bed, 2.5-Bath Turnkey Home in Greater Boston | 976 Broadway",
    description:
      "Modern luxury meets New England charm. 2,592 sq ft, 2-car garage, designer finishes, 12-month builder warranty, and up to $15k in buyer closing credits.",
    images: [
      {
        url: "/images/property/hero-daylight.jpg",
        width: 1648,
        height: 1200,
        alt: "976 Broadway Haverhill MA Exterior Front",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body className={`${inter.variable} ${playfair.variable} font-sans bg-cream-50 text-slate-850 antialiased selection:bg-terracotta-500 selection:text-white`}>
        <GoogleTagManager />
        {children}
      </body>
    </html>
  );
}
