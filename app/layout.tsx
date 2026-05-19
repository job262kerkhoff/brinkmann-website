import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Grand Café Brinkmann | Grand Café op de Grote Markt in Haarlem",
  description:
    "Al meer dan 140 jaar dé ontmoetingsplek van Haarlem. Ontbijt, lunch, diner en borrel op de Grote Markt. Reserveer online.",
  keywords: [
    "grand café haarlem",
    "lunch grote markt haarlem",
    "restaurant haarlem centrum",
    "zaalverhuur haarlem",
    "borrel haarlem",
  ],
  openGraph: {
    title: "Grand Café Brinkmann Haarlem",
    description: "De huiskamer van Haarlem — al meer dan 140 jaar.",
    url: "https://www.grandcafebrinkmann.nl",
    locale: "nl_NL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#120e0a] text-[#f5f0e8] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
