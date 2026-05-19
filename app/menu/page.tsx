import type { Metadata } from "next";
import Image from "next/image";
import { IMAGES, BUSINESS } from "@/lib/constants";
import Button from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Menukaart | Grand Café Brinkmann Haarlem",
  description:
    "De volledige menukaart van Grand Café Brinkmann: ontbijt, broodjes, soepen, salades, specials, avondmenu, borrelhappen, cocktails en dranken.",
};

type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string; // e.g. "VEGA"
};

type MenuSection = {
  title: string;
  hours?: string;
  items: MenuItem[];
  note?: string;
};

const menu: MenuSection[] = [
  {
    title: "Ontbijt",
    hours: "08:00 – 12:00 uur",
    items: [
      {
        name: "Ontbijt",
        description: "Brood, ham, kaas, gekookt ei, croissant, boter, jam en verse jus",
        price: "€ 13,00",
      },
      {
        name: "Croissant",
        description: "Boter en jam",
        price: "€ 5,00",
      },
      {
        name: "Uitsmijter 1879",
        description: "Wit of bruin brood, drie eieren, ham, kaas, tomaat, augurk",
        price: "€ 12,50",
      },
      {
        name: "Pancakes",
        description: "Vers fruit, siroop — + slagroom (€ 1,10) of vanille-roomijs (€ 2,80)",
        price: "€ 7,90",
      },
      {
        name: "Granola Kwark",
        description: "Krokante granen, noten, honing — + vers fruit (€ 2,80)",
        price: "€ 6,50",
      },
    ],
  },
  {
    title: "Broodjes",
    hours: "10:00 – 17:00 uur",
    items: [
      {
        name: "Spicy Panini",
        description: "Tosti panini, kaas, sambal, rode ui — + kip (€ 3,00)",
        price: "€ 9,00",
      },
      {
        name: "Panini Mozzarella",
        description: "Tosti panini, mozzarella, tomaat, pesto",
        price: "€ 10,00",
        tag: "VEGA",
      },
      {
        name: "Pittige Kip",
        description: "Wit brood, pittige kip, lente-ui, cherry tomaat, piment-mayonaise, sla",
        price: "€ 13,20",
      },
      {
        name: "Geitenkaas",
        description: "Bruin brood, gesmolten geitenkaas, cherry tomaat, pecannoten, honing, rucola",
        price: "€ 13,00",
        tag: "VEGA",
      },
      {
        name: "Hummus",
        description: "Bruin brood, hummus, dukkah, geroosterde groenten, rucola",
        price: "€ 13,00",
        tag: "VEGA",
      },
      {
        name: "Kroket 2×",
        description: "Wit of bruin brood, rundvlees-kroketten, mosterd, rucola",
        price: "€ 13,00",
      },
      {
        name: "Carpaccio",
        description: "Bruin brood, truffelmayonaise, Grana Padano, pijnboompitten, rucola",
        price: "€ 14,00",
      },
      {
        name: "Tonijn",
        description: "Bruin brood, huisgemaakte tonijnsalade, rode ui, paprika, appel, lente-ui, rucola",
        price: "€ 12,50",
      },
    ],
  },
  {
    title: "Soepen & Salades",
    hours: "10:00 – 22:00 uur",
    note: "Alle soepen en salades worden geserveerd met brood en boter.",
    items: [
      {
        name: "Paprika & Tomaat Soep",
        description: "Gepofte paprika, geroosterde tomaat, ricotta, tuinkruiden",
        price: "€ 8,50",
        tag: "VEGA",
      },
      {
        name: "Uiensoep",
        description: "Franse uiensoep, kaascrouton",
        price: "€ 9,50",
      },
      {
        name: "Geitenkaassalade",
        description: "Geitenkaas, rode ui, pijnboompitten, groenten, cherry tomaat, French dressing, romaine sla",
        price: "€ 18,00",
        tag: "VEGA",
      },
      {
        name: "Caesar Salade",
        description: "Kipfilet, ei, croutons, Grana Padano, caesar dressing, romaine sla",
        price: "€ 19,00",
      },
      {
        name: "Salade Bali",
        description: "Ossenhaas, haricots verts, rode ui, tomaat, ei, cashewnoten",
        price: "€ 20,50",
      },
    ],
  },
  {
    title: "Specials",
    hours: "12:00 – 22:00 uur",
    items: [
      {
        name: "Stoof met Friet",
        description: "Huisgemaakte stoof, friet",
        price: "€ 17,50",
      },
      {
        name: "Kipsaté",
        description: "Kippendij, pindasaus, zoetzuur, krokante ui, kroepoek",
        price: "€ 17,50",
      },
      {
        name: "Brinkmann Burger",
        description: "Rundvlees (100%), cheddar, bacon, sla, piment-mayonaise, rode ui, tomaat, augurk",
        price: "€ 18,50",
      },
      {
        name: "Vega Burger",
        description: "Cheddar, piment-mayonaise, rode ui, tomaat, augurk, sla",
        price: "€ 18,50",
        tag: "VEGA",
      },
      {
        name: "Fish & Chips",
        description: "Geserveerd met remouladesaus en mayonaise",
        price: "€ 18,50",
      },
    ],
  },
  {
    title: "Voorgerechten",
    hours: "17:00 – 22:00 uur",
    items: [
      {
        name: "Carpaccio",
        description: "Truffelmayonaise, Grana Padano, pijnboompitten, rucola",
        price: "€ 12,50",
      },
      {
        name: "Gamba's Piri-Piri",
        description: "Groente, rode peper, citroengras, brood",
        price: "€ 11,00",
      },
      {
        name: "Ragout Pasteitje — Champignon",
        description: "Romige champignonragout in bladerdeeg",
        price: "€ 9,00",
        tag: "VEGA",
      },
      {
        name: "Ragout Pasteitje — Kalf",
        description: "Romige kalfsragout in bladerdeeg",
        price: "€ 10,00",
      },
    ],
  },
  {
    title: "Hoofdgerechten",
    hours: "17:00 – 22:00 uur",
    note: "Zie ook onze salades & specials als hoofdgerecht.",
    items: [
      {
        name: "Kaasfondue",
        description: "Crudité, brood",
        price: "€ 19,50",
        tag: "VEGA",
      },
      {
        name: "Risotto",
        description: "Risotto, bimi, truffel, champignons",
        price: "€ 20,00",
        tag: "VEGA",
      },
      {
        name: "Viscurry",
        description: "Gamba's, kruidige stoof, limoen, kokosmelk, lente-ui, basmati rijst",
        price: "€ 22,50",
      },
      {
        name: "Gamba's Piri-Piri",
        description: "Groente, rode peper, citroengras, brood",
        price: "€ 22,50",
      },
      {
        name: "Steak Brinkmann",
        description: "Geroosterde groenten, chimichurri",
        price: "€ 26,50",
      },
    ],
  },
  {
    title: "Sides",
    hours: "10:00 – 22:00 uur",
    items: [
      { name: "Friet", description: "Gezouten friet, mayonaise", price: "€ 4,50" },
      { name: "Gemengde Salade", description: "French dressing", price: "€ 4,80" },
      { name: "Geroosterde Groenten", description: "Seizoensgroenten", price: "€ 5,30" },
      { name: "Rijst", description: "Basmati rijst", price: "€ 3,50" },
    ],
  },
  {
    title: "Dessert",
    items: [
      {
        name: "Moelleux Chocolade",
        description: "Chocoladesoufflé, bol vanille-ijs",
        price: "€ 8,00",
      },
      {
        name: "Dame Blanche",
        description: "Vanille-ijs, chocoladesaus, slagroom",
        price: "€ 8,00",
      },
      {
        name: "Crème Brûlée",
        description: "Wisselend per seizoen",
        price: "€ 8,00",
      },
    ],
    note: "Zie ook onze taarten aan de bar — appeltaart, chocoladetaart en cheesecake.",
  },
  {
    title: "Borrelhappen",
    items: [
      { name: "Broodplank", description: "Knoflookdip, hummus", price: "€ 7,60", tag: "VEGA" },
      { name: "Nachos Cheddar", description: "Guacamole, jalapeños, crème fraîche, tomaat", price: "€ 10,00", tag: "VEGA" },
      { name: "Noten van Jos", description: "Huisgekruide gemengde noten", price: "€ 5,20" },
      { name: "Bitterballen (6 st.)", description: "Huisgemaakte rundvlees-bitterballen, mosterd", price: "€ 8,10" },
      { name: "Vegan Bitterballen (6 st.)", description: "Champignon-massala vulling, mosterd", price: "€ 8,10", tag: "VEGAN" },
      { name: "Thai Mini Loempia's (6 st.)", description: "Knapperig gebakken, zoetzure dipsaus", price: "€ 7,20" },
      { name: "Crispy Chicken (6 st.)", description: "Knapperig gebakken kipstukjes", price: "€ 8,90" },
      { name: "Kaasstengels (6 st.)", description: "Verse kaasstengels", price: "€ 8,40" },
      { name: "Bittergarnituur (12 st.)", description: "Gemengde borrelhapjes", price: "€ 13,00" },
      { name: "Bittergarnituur (24 st.)", description: "Gemengde borrelhapjes — groot formaat", price: "€ 22,00" },
    ],
  },
  {
    title: "Cocktails & Spritz",
    items: [
      { name: "Bombay G&T", description: "Bombay Sapphire Gin, Fever Tree Indian Tonic, limoen", price: "€ 12,00" },
      { name: "Marula Pomegranate G&T", description: "Marula Gin, Fever Tree Raspberry & Rhubarb, limoen", price: "€ 12,00" },
      { name: "Tanqueray G&T", description: "Tanqueray Gin, Fever Tree Indian Tonic, limoen", price: "€ 12,00" },
      { name: "Hendrick's G&T", description: "Hendrick's Gin, Fever Tree Indian Tonic, komkommer", price: "€ 12,50" },
      { name: "Brinkmann Cocktail", description: "Tequila, St. Germain, Vodka, Aranciata Rossa", price: "€ 12,00" },
      { name: "Moscow Mule", description: "Eristoff Vodka, Fever Tree Ginger Beer, limoen", price: "€ 12,00" },
      { name: "Dark 'n Stormy", description: "Bacardi Carta Negra, Fever Tree Ginger Beer, limoen", price: "€ 12,00" },
      { name: "Martini Tonic", description: "Martini Bianco, Fever Tree Indian Tonic, citroen", price: "€ 10,00" },
      { name: "Aperol Spritz", description: "Prosecco, Aperol, bruisend water", price: "€ 10,00" },
      { name: "Campari Spritz", description: "Prosecco, Campari, bruisend water", price: "€ 10,00" },
      { name: "Limoncello Spritz", description: "Prosecco, Limoncello, bruisend water", price: "€ 11,30" },
    ],
  },
  {
    title: "Wijnen",
    items: [
      { name: "Huiswijn Wit — Spier Sauvignon Blanc / Chardonnay Pinot Grigio", description: "Glas / fles", price: "€ 5,80 / € 30,00" },
      { name: "Wit Reserva", description: "Glas / fles", price: "€ 6,20 / € 33,00" },
      { name: "Huiswijn Rood — Spier Merlot / Cabernet Sauvignon", description: "Glas / fles", price: "€ 5,80 / € 30,00" },
      { name: "Rood Reserva — Rioja Crianza / Pinot Nero", description: "Glas / fles", price: "€ 6,20 / € 33,00" },
      { name: "Rosé / Blush — Chardonnay Pinot Noir / Pinot Grigio Blush", description: "Glas / fles", price: "€ 5,80 / € 30,00" },
      { name: "Prosecco Naonis", description: "Glas / fles", price: "€ 6,20 / € 33,00" },
    ],
  },
  {
    title: "Bieren",
    items: [
      { name: "Hertog Jan (tap)", description: "25cl", price: "€ 4,00" },
      { name: "Stella Artois (tap)", description: "25cl", price: "€ 4,30" },
      { name: "Hertog Jan Weizener (tap)", description: "30cl", price: "€ 5,80" },
      { name: "Leffe Blond | Leffe Dubbel | Goose IPA | La Chouffe (tap)", description: "25cl", price: "€ 5,80" },
      { name: "Karmeliet Tripel | Pauwel Kwak | IJwit (tap)", description: "33cl", price: "€ 6,10" },
      { name: "Wisseltap | Seizoensbier | Brouwerij 't IJ (tap)", description: "Vraag naar het actuele aanbod", price: "€ 6,10" },
      { name: "Liefmans Fruitesse | Hoegaarden Radler 2.0% (fles)", description: "0.0% alcohol beschikbaar", price: "€ 5,50" },
      { name: "Duvel | Corona | Somersby Cider (fles)", description: "", price: "€ 6,00" },
      { name: "Brouwerij 't IJ — 't Gouden IJ | IPA | Zatte Tripel (fles)", description: "Lokaal Amsterdams speciaalbier", price: "€ 6,00" },
    ],
  },
  {
    title: "Warme Dranken",
    items: [
      { name: "Koffie | Thee | Espresso", description: "", price: "€ 3,50" },
      { name: "Cappuccino", description: "", price: "€ 4,00" },
      { name: "Dubbele Espresso", description: "", price: "€ 4,50" },
      { name: "Flat White", description: "", price: "€ 4,90" },
      { name: "Latte Macchiato", description: "", price: "€ 5,20" },
      { name: "Verse Muntthee | Gemberthee", description: "", price: "€ 4,30" },
      { name: "Warme Chocolademelk", description: "+ rum (€ 4,20) of slagroom (€ 1,10)", price: "€ 3,90" },
    ],
  },
];

const inputClass = "w-full bg-[#1c1610] border border-[#2e2620] text-[#f5f0e8] rounded-sm px-4 py-3 text-sm";

export default function MenuPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-64 flex items-center justify-center overflow-hidden">
        <Image
          src={IMAGES.food1}
          alt="Verse gerechten van Grand Café Brinkmann — carpaccio en salade"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="relative z-20 text-center px-6">
          <p className="text-[#c9a84c] uppercase tracking-[0.3em] text-xs font-medium mb-3 font-[var(--font-inter)]">
            {BUSINESS.name}
          </p>
          <h1 className="font-[var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#f5f0e8]">
            Onze Menukaart
          </h1>
        </div>
      </section>

      {/* 3-gangen banner */}
      <div className="bg-[#1c1610] border-b border-[#2e2620]">
        <div className="max-w-3xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#f5f0e8] font-[var(--font-playfair)] text-lg">
            Brinkmann&apos;s 3-gangen keuzemenu
          </p>
          <p className="text-[#c9a84c] font-[var(--font-inter)] font-semibold text-xl">
            € 38,50
          </p>
        </div>
      </div>

      {/* Menu Content */}
      <section className="py-20 md:py-28 bg-[#120e0a]">
        <div className="max-w-3xl mx-auto px-6">
          {menu.map((section, si) => (
            <div key={section.title} className={si > 0 ? "mt-16" : ""}>
              {/* Section header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1 mb-6">
                <h2 className="font-[var(--font-playfair)] text-2xl md:text-3xl text-[#c9a84c]">
                  {section.title}
                </h2>
                {section.hours && (
                  <p className="text-[#9e9282] text-xs font-[var(--font-inter)] uppercase tracking-[0.15em]">
                    {section.hours}
                  </p>
                )}
              </div>

              {section.note && (
                <p className="text-[#9e9282] text-sm font-[var(--font-inter)] italic mb-5 leading-relaxed">
                  {section.note}
                </p>
              )}

              <div>
                {section.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-baseline gap-6 py-4 border-b border-[#2e2620] last:border-b-0"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-[#f5f0e8] font-[var(--font-inter)] text-sm font-medium">
                          {item.name}
                        </p>
                        {item.tag && (
                          <span className="text-[0.6rem] uppercase tracking-[0.15em] font-medium font-[var(--font-inter)] text-[#c9a84c] border border-[#c9a84c]/40 px-1.5 py-0.5 rounded-sm">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      {item.description && (
                        <p className="text-[#9e9282] font-[var(--font-inter)] text-xs mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <p className="text-[#c9a84c] font-[var(--font-inter)] text-sm font-medium whitespace-nowrap shrink-0">
                      {item.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Footnote */}
          <div className="mt-16 pt-8 border-t border-[#2e2620] space-y-2">
            <p className="text-[#9e9282] text-xs font-[var(--font-inter)] leading-relaxed">
              Prijzen zijn inclusief BTW.
            </p>
            <p className="text-[#9e9282] text-xs font-[var(--font-inter)] leading-relaxed">
              Allergenen beschikbaar op aanvraag bij de bediening.
            </p>
            <p className="text-[#9e9282] text-xs font-[var(--font-inter)] leading-relaxed">
              Voor zaalverhuur en privé-diners: reserveringen@grandcafebrinkmann.nl
            </p>
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <Button href="/reserveren" variant="gold" size="lg">
              Reserveer een tafel
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
