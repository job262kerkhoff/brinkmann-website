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
  { days: "Maandag – Donderdag", time: "08:00 – 22:00" },
  { days: "Vrijdag – Zaterdag", time: "08:00 – 00:00" },
  { days: "Zondag", time: "09:00 – 22:00" },
] as const;

export const OPENING_HOURS = [
  "Mo-Th 08:00-22:00",
  "Fr-Sa 08:00-00:00",
  "Su 09:00-22:00",
] as const;

export const OPENING_HOURS_SPECIFICATION = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
    opens: "08:00",
    closes: "22:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Friday", "Saturday"],
    opens: "08:00",
    closes: "00:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Sunday",
    opens: "09:00",
    closes: "22:00",
  },
] as const;

export const NAV_LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Zaalverhuur", href: "/zaalverhuur" },
  { label: "Reserveren", href: "/reserveren" },
  { label: "Contact", href: "/contact" },
] as const;

export const IMAGES = {
  // Real Grand Cafe Brinkmann photography by emotional role.
  hero: "/images/interior-main.jpg",        // Grand interior arrival
  heritage: "/images/terrace-markt.jpg",    // Haarlem/Grote Markt connection
  terrace: "/images/exterior-main.jpg",     // Outdoor terrace energy
  lunch: "/images/interior-menu.jpg",       // Lunch and table spread
  dinner: "/images/zaal-2.jpg",             // Plated dinner and table service
  borrel: "/images/zaal-entresol.jpg",      // Bar and drinks atmosphere
  eventRoom: "/images/zaal-1.jpg",          // Historic room and private events

  // Legacy aliases used by existing pages.
  interior: "/images/zaal-entresol.jpg",
  food1: "/images/interior-menu.jpg",
  zaal: "/images/zaal-1.jpg",
  zaalInterior: "/images/zaal-2.jpg",
  haarlem: "/images/terrace-markt.jpg",
  food2: "/images/zaal-entresol.jpg",
  food3: "/images/zaal-2.jpg",
  drinks: "/images/zaal-entresol.jpg",
} as const;

export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Grand%20Caf%C3%A9%20Brinkmann%2C%20Grote%20Markt%2013%2C%20Haarlem&output=embed";

export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Grand%20Caf%C3%A9%20Brinkmann%2C%20Grote%20Markt%2013%2C%20Haarlem";
