import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS, HOURS } from "@/lib/constants";
import ReserverenForm from "@/components/forms/ReserverenForm";

export const metadata: Metadata = {
  title: "Reserveren | Grand Café Brinkmann Haarlem",
  description:
    "Reserveer online een tafel bij Grand Café Brinkmann op de Grote Markt in Haarlem. Of bel ons direct op 023 532 31 11.",
};

export default function ReserverenPage() {
  return (
    <section className="pt-24 md:pt-32 pb-24 bg-[#120e0a] min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-4 font-[var(--font-inter)]">
              Tafel reserveren
            </p>
            <h1 className="font-[var(--font-playfair)] text-4xl md:text-5xl text-[#f5f0e8] mb-4">
              Reserveer een tafel
            </h1>
            <p className="text-[#9e9282] font-[var(--font-inter)] text-base md:text-lg mb-6 leading-relaxed max-w-2xl">
              Stuur uw reserveringsverzoek voor lunch, diner of borrel. Voor
              vandaag of een wijziging aan uw reservering helpt ons team u het
              snelst telefonisch.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
              <div className="border border-[#2e2620] bg-[#1c1610] px-4 py-3">
                <p className="text-[#c9a84c] text-[0.65rem] uppercase tracking-[0.16em] font-[var(--font-inter)] mb-1">
                  Bevestiging
                </p>
                <p className="text-[#f5f0e8] text-sm font-[var(--font-inter)]">
                  Binnen 24 uur
                </p>
              </div>
              <a
                href={BUSINESS.phoneHref}
                className="border border-[#c9a84c]/40 bg-[#1c1610] hover:border-[#c9a84c] px-4 py-3 transition-colors duration-200"
              >
                <p className="text-[#c9a84c] text-[0.65rem] uppercase tracking-[0.16em] font-[var(--font-inter)] mb-1">
                  Voor vandaag
                </p>
                <p className="text-[#f5f0e8] text-sm font-[var(--font-inter)]">
                  Bel {BUSINESS.phone}
                </p>
              </a>
              <Link
                href="/zaalverhuur"
                className="border border-[#2e2620] bg-[#1c1610] hover:border-[#c9a84c]/60 px-4 py-3 transition-colors duration-200"
              >
                <p className="text-[#c9a84c] text-[0.65rem] uppercase tracking-[0.16em] font-[var(--font-inter)] mb-1">
                  Groepen
                </p>
                <p className="text-[#f5f0e8] text-sm font-[var(--font-inter)]">
                  10+ gasten of besloten
                </p>
              </Link>
            </div>

            <ReserverenForm />
          </div>

          <aside className="lg:pt-28">
            <div className="bg-[#1c1610] border border-[#2e2620] rounded-sm p-7 sticky top-28">
              <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-3 font-[var(--font-inter)]">
                Direct contact
              </p>
              <p className="text-[#9e9282] text-sm font-[var(--font-inter)] leading-relaxed mb-5">
                Voor reserveringen op korte termijn, dieetvragen of wijzigingen
                aan een bestaande reservering kunt u ons direct bellen.
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex w-full items-center justify-center bg-[#c9a84c] hover:bg-[#e8c96a] text-[#120e0a] text-sm font-semibold tracking-wide font-[var(--font-inter)] px-5 py-3.5 transition-colors duration-200 mb-8"
              >
                Bel {BUSINESS.phone}
              </a>

              <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-5 font-[var(--font-inter)]">
                Openingstijden
              </p>
              <div className="space-y-3 mb-7">
                {HOURS.map((h) => (
                  <div
                    key={h.days}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4"
                  >
                    <p className="text-[#9e9282] text-xs font-[var(--font-inter)]">
                      {h.days}
                    </p>
                    <p className="text-right text-[#f5f0e8] text-sm font-[var(--font-inter)] font-medium tabular-nums">
                      {h.time}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#2e2620] pt-6">
                <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-3 font-[var(--font-inter)]">
                  Adres
                </p>
                <p className="text-[#9e9282] text-sm font-[var(--font-inter)] mb-4">
                  {BUSINESS.address}
                </p>
                <a
                  href={BUSINESS.phoneHref}
                  className="flex items-center gap-2 text-[#f5f0e8] hover:text-[#c9a84c] text-sm font-[var(--font-inter)] font-medium transition-colors duration-200"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.05 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16z" />
                  </svg>
                  {BUSINESS.phone}
                </a>
              </div>

              <div className="border-t border-[#2e2620] pt-6 mt-6">
                <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-3 font-[var(--font-inter)]">
                  10+ gasten
                </p>
                <p className="text-[#9e9282] text-sm font-[var(--font-inter)] leading-relaxed mb-4">
                  Voor groepen, besloten diners of zakelijke bijeenkomsten
                  stemmen we graag persoonlijk met u af.
                </p>
                <Link
                  href="/zaalverhuur"
                  className="text-[#f5f0e8] hover:text-[#c9a84c] text-sm font-[var(--font-inter)] font-medium transition-colors duration-200"
                >
                  Bekijk zaalverhuur →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
