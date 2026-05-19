import type { Metadata } from "next";
import { BUSINESS, HOURS } from "@/lib/constants";
import ReserverenForm from "@/components/forms/ReserverenForm";

export const metadata: Metadata = {
  title: "Reserveren | Grand Café Brinkmann Haarlem",
  description:
    "Reserveer online een tafel bij Grand Café Brinkmann op de Grote Markt in Haarlem. Of bel ons direct op 023 532 31 11.",
};

export default function ReserverenPage() {
  return (
    <section className="pt-28 pb-24 bg-[#120e0a] min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Form — 2/3 */}
          <div className="lg:col-span-2">
            <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-4 font-[var(--font-inter)]">
              Tafel reserveren
            </p>
            <h1 className="font-[var(--font-playfair)] text-4xl md:text-5xl text-[#f5f0e8] mb-4">
              Reserveer een tafel
            </h1>
            <p className="text-[#9e9282] font-[var(--font-inter)] text-base mb-10 leading-relaxed">
              Wij reserveren graag een tafel voor u. Vul het formulier in of bel
              ons op{" "}
              <a
                href={BUSINESS.phoneHref}
                className="text-[#c9a84c] hover:text-[#e8c96a] transition-colors duration-200"
              >
                {BUSINESS.phone}
              </a>
              .
            </p>

            <ReserverenForm />
          </div>

          {/* Sidebar — 1/3 */}
          <aside className="lg:pt-28">
            <div className="bg-[#1c1610] border border-[#2e2620] rounded-sm p-7 sticky top-28">
              <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-5 font-[var(--font-inter)]">
                Openingstijden
              </p>
              <div className="space-y-3 mb-7">
                {HOURS.map((h) => (
                  <div key={h.days}>
                    <p className="text-[#9e9282] text-xs font-[var(--font-inter)]">
                      {h.days}
                    </p>
                    <p className="text-[#f5f0e8] text-sm font-[var(--font-inter)] font-medium">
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
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.05 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21 16z" />
                  </svg>
                  {BUSINESS.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
