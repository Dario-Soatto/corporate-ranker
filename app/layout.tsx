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
  title: "Corporate Ranker - Top VC Funds, Investment Banks & Hedge Funds Ranked by ELO",
  description: "Discover the top venture capital funds, investment banks, and hedge funds ranked by community votes using ELO ratings. Compare and explore the best firms in finance.",
  keywords: ["venture capital", "investment banks", "hedge funds", "VC ranking", "IB ranking", "hedge fund ranking", "ELO rating", "finance firms", "top VC funds", "best investment banks"],
  authors: [{ name: "Corporate Ranker" }],
  creator: "Corporate Ranker",
  publisher: "Corporate Ranker",
  metadataBase: new URL("https://corporateranker.com"),
  openGraph: {
    title: "Corporate Ranker - Top Financial Firms Ranked by ELO",
    description: "See the top venture capital funds, investment banks, and hedge funds ranked by community votes.",
    url: "https://corporateranker.com",
    siteName: "Corporate Ranker",
    images: [
      {
        url: "/og-image.png", // You'll need to add this image
        width: 1200,
        height: 630,
        alt: "Corporate Ranker - Financial Firms Rankings",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Corporate Ranker - Top Financial Firms Ranked by ELO",
    description: "See the top venture capital funds, investment banks, and hedge funds ranked by community votes.",
    images: ["/og-image.png"], // Same as OG image
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
