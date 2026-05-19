export const BUSINESS = {
  name: "Grand Café Brinkmann",
  tagline: "De huiskamer van Haarlem",
  address: "Grote Markt 13, 2011 RC Haarlem",
  phone: "023 532 31 11",
  phoneHref: "tel:+31235323111",
  email: "info@grandcafebrinkmann.nl",
  founded: 1879,
  url: "https://www.grandcafebrinkmann.nl",
} as const;

export const HOURS = [
  { days: "Maandag – Donderdag", time: "09:00 – 01:00" },
  { days: "Vrijdag – Zaterdag", time: "09:00 – 02:00" },
  { days: "Zondag", time: "10:00 – 01:00" },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Zaalverhuur", href: "/zaalverhuur" },
  { label: "Reserveren", href: "/reserveren" },
  { label: "Contact", href: "/contact" },
] as const;

export const IMAGES = {
  // Real Grand Café Brinkmann photography
  hero: "/images/interior-main.jpg",        // Overhead grand dining room, chandeliers, guests
  interior: "/images/zaal-entresol.jpg",    // Entresol / mezzanine with iron railings
  terrace: "/images/exterior-main.jpg",     // Packed sunny terrace on Grote Markt (aerial)
  food1: "/images/interior-menu.jpg",       // Actual Brinkmann food — carpaccio/uitsmijter
  zaal: "/images/zaal-1.jpg",              // Private event space with bar
  zaalInterior: "/images/zaal-2.jpg",       // Dark-wood bistro room
  haarlem: "/images/terrace-markt.jpg",     // Brinkmann building facade from Grote Markt

  // Unsplash fallbacks for sections without real photography yet
  food2: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3b24?w=800&q=85",
  food3: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=85",
  drinks: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=85",
} as const;

export const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Grand+Caf%C3%A9+Brinkmann,+Grote+Markt+13,+Haarlem&output=embed";
