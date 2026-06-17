import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RideShare | Carpooling Platform",
  description: "Find a ride or become a driver. Fast, safe, and reliable carpooling in Nigeria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <nav className="container" style={{ paddingBlock: 'var(--space-3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontWeight: 'bold', fontSize: 'var(--text-xl)', color: 'var(--color-primary)' }}>
            RideShare
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
            <a href="/find-ride" className="btn btn-secondary">Find a Ride</a>
            <a href="/drive" className="btn btn-primary">Become a Driver</a>
          </div>
        </nav>
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {children}
        </main>
      </body>
    </html>
  );
}
