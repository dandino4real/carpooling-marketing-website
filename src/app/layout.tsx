import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://konnectdrive.com'),
  title: {
    default: "KonnectDrive | Designed for the smartest commuters in Nigeria",
    template: "%s | KonnectDrive",
  },
  description: "Connect with verified drivers and passengers. KonnectDrive offers safe, affordable, and smart carpooling across Nigeria.",
  keywords: ["carpool", "rideshare", "Nigeria", "Lagos", "Abuja", "commute", "transportation"],
  authors: [{ name: "KonnectDrive Team" }],
  openGraph: {
    title: "KonnectDrive | The Smartest Carpool Network",
    description: "Join the smartest mobility network in Nigeria. Safe, affordable, and transparent.",
    url: 'https://konnectdrive.com',
    siteName: 'KonnectDrive',
    images: [
      {
        url: '/images/community_passengers_1782077104850.png',
        width: 1200,
        height: 630,
        alt: 'KonnectDrive Community',
      },
    ],
    locale: 'en_NG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "KonnectDrive | Designed for the smartest commuters",
    description: "Connect with verified drivers and passengers across Nigeria.",
    images: ['/images/community_passengers_1782077104850.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <Header />
        <main style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
