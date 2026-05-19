import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import MenuPreview from "@/components/sections/MenuPreview";
import Terrace from "@/components/sections/Terrace";
import ZaalverhuurTeaser from "@/components/sections/ZaalverhuurTeaser";
import ReservationCTA from "@/components/sections/ReservationCTA";
import Hours from "@/components/sections/Hours";

export const metadata: Metadata = {
  title: "Grand Café Brinkmann | Grand Café op de Grote Markt in Haarlem",
  description:
    "Al meer dan 140 jaar dé ontmoetingsplek van Haarlem. Ontbijt, lunch, diner en borrel op de Grote Markt. Reserveer online.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Grand Café Brinkmann",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Grote Markt 13",
    addressLocality: "Haarlem",
    postalCode: "2011 RC",
    addressCountry: "NL",
  },
  telephone: "+31235323111",
  url: "https://www.grandcafebrinkmann.nl",
  servesCuisine: "Dutch, European",
  priceRange: "€€",
  openingHours: ["Mo-Th 09:00-01:00", "Fr-Sa 09:00-02:00", "Su 10:00-01:00"],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <About />
      <MenuPreview />
      <Terrace />
      <ZaalverhuurTeaser />
      <ReservationCTA />
      <Hours />
    </>
  );
}
