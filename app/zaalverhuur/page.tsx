import type { Metadata } from "next";
import Image from "next/image";
import { IMAGES, BUSINESS } from "@/lib/constants";
import ZaalverhuurForm from "@/components/forms/ZaalverhuurForm";

export const metadata: Metadata = {
  title: "Zaalverhuur & Evenementen | Grand Café Brinkmann Haarlem",
  description:
    "Privéruimte voor vergaderingen, verjaardagsdiners en zakelijke lunches in het hart van Haarlem. Tot 40 personen, volledig verzorgd.",
};

const specs = [
  { label: "Capaciteit", value: "Tot 40 personen" },
  {
    label: "Geschikt voor",
    value:
      "Verjaardagsdiners, zakelijke lunches, vergaderingen, familiebijeenkomsten, borrels",
  },
  {
    label: "Inclusief",
    value:
      "Professionele bediening, flexibel menu op maat, drankarrangementen, a/v op aanvraag",
  },
];

export default function ZaalverhuurPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-72 flex items-center justify-center overflow-hidden">
        <Image
          src={IMAGES.zaal}
          alt="Privéruimte voor evenementen bij Grand Café Brinkmann — bar en lounge opstelling"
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
            Zaalverhuur &amp; Evenementen
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20 md:py-28 bg-[#120e0a]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-4 font-[var(--font-inter)]">
              Privé bijeenkomsten
            </p>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl text-[#f5f0e8] mb-6 leading-tight">
              Uw bijzonder moment verdient een bijzondere locatie
            </h2>
            <p className="text-[#9e9282] text-lg leading-relaxed font-[var(--font-inter)] font-light mb-4">
              Al meer dan 30 jaar is Grand Café Brinkmann de locatie voor
              onvergetelijke bijeenkomsten in Haarlem. Onze sfeervolle
              privéruimte combineert historisch karakter met moderne
              faciliteiten — een setting die uw evenement onmiddellijk tillt.
            </p>
            <p className="text-[#9e9282] text-lg leading-relaxed font-[var(--font-inter)] font-light">
              Of u nu een intiem verjaardagsdiner plant of een zakelijke
              vergadering voor uw team — wij zorgen voor een perfecte
              organisatie, van amuse tot dessert.
            </p>
          </div>

          {/* Specs + Image */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-20">
            {/* Specs */}
            <div>
              <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-6 font-[var(--font-inter)]">
                Wat wij bieden
              </p>
              <div className="space-y-6">
                {specs.map((spec) => (
                  <div key={spec.label} className="border-l-2 border-[#c9a84c] pl-5">
                    <p className="text-[#f5f0e8] font-[var(--font-inter)] text-sm font-semibold mb-1">
                      {spec.label}
                    </p>
                    <p className="text-[#9e9282] font-[var(--font-inter)] text-sm leading-relaxed">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-5 bg-[#1c1610] border border-[#2e2620] rounded-sm">
                <p className="text-[#c9a84c] text-xs uppercase tracking-[0.2em] font-medium mb-2 font-[var(--font-inter)]">
                  Direct contact
                </p>
                <p className="text-[#9e9282] text-sm font-[var(--font-inter)] mb-1">
                  Bel ons voor snel advies:
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="text-[#f5f0e8] font-[var(--font-inter)] text-lg font-medium hover:text-[#c9a84c] transition-colors duration-200"
                >
                  {BUSINESS.phone}
                </a>
              </div>
            </div>

            {/* Room photo — real entresol photo */}
            <div className="relative aspect-[4/3] rounded-sm overflow-hidden border border-[#2e2620]">
              <Image
                src={IMAGES.interior}
                alt="De sfeervolle entresol van Grand Café Brinkmann — ideaal voor besloten evenementen"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#120e0a]/40" />
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-3 font-[var(--font-inter)]">
                Vrijblijvende aanvraag
              </p>
              <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl text-[#f5f0e8]">
                Stuur uw aanvraag in
              </h2>
            </div>
            <ZaalverhuurForm />
          </div>
        </div>
      </section>
    </>
  );
}
