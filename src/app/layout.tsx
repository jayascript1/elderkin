import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ElderKin - Your Wise Elder Advisor",
  description: "Access timeless wisdom and life guidance from an AI elder who provides perspective, advice, and generational insights for your life's journey.",
  keywords: ["AI", "wisdom", "life guidance", "elder advice", "generational wisdom", "life coach"],
  authors: [{ name: "ElderKin Team" }],
  creator: "ElderKin",
  publisher: "ElderKin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "ElderKin - Your Wise Elder Advisor",
    description: "Access timeless wisdom and life guidance from an AI elder who provides perspective, advice, and generational insights for your life's journey.",
    siteName: 'ElderKin',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "ElderKin - Your Wise Elder Advisor",
    description: "Access timeless wisdom and life guidance from an AI elder who provides perspective, advice, and generational insights for your life's journey.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#d97706', // Amber color to match ElderKin's theme
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
