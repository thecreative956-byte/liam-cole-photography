import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Liam Cole — Visual Storyteller",
  description: "New York-based photographer capturing the world through a lens that turns ordinary moments into lasting impressions. Editorial, portrait, commercial, and documentary photography.",
  keywords: ["photography", "editorial", "portrait", "commercial", "documentary", "visual storyteller", "Liam Cole", "New York photographer"],
  authors: [{ name: "Liam Cole" }],
  creator: "Liam Cole",
  publisher: "Liam Cole Photography",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://liamcole.com",
    title: "Liam Cole — Visual Storyteller",
    description: "New York-based photographer capturing the world through a lens that turns ordinary moments into lasting impressions.",
    siteName: "Liam Cole Photography",
    images: [
      {
        url: "/images/hero/hero-bg.jpg",
        width: 1920,
        height: 1080,
        alt: "Liam Cole Photography Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Liam Cole — Visual Storyteller",
    description: "New York-based photographer capturing the world through a lens that turns ordinary moments into lasting impressions.",
    images: ["/images/hero/hero-bg.jpg"],
    creator: "@liamcole",
  },
  verification: {
    google: "google-site-verification-code",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}