import type { Metadata } from "next";
import { BUSINESS, HOURS, MAPS_EMBED_URL } from "@/lib/constants";
import ContactForm from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Grand Café Brinkmann Haarlem",
  description:
    "Neem contact op met Grand Café Brinkmann. Grote Markt 13, Haarlem. Bel 023 532 31 11 of stuur een e-mail.",
};

export default function ContactPage() {
  return (
    <section className="pt-28 pb-24 bg-[#120e0a] min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-14">
          <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-4 font-[var(--font-inter)]">
            Hoe kunt u ons bereiken
          </p>
          <h1 className="font-[var(--font-playfair)] text-4xl md:text-5xl text-[#f5f0e8]">
            Contact
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — Info + Form */}
          <div>
            {/* Contact Info */}
            <div className="mb-12">
              <div className="space-y-6">
                <div>
                  <p className="text-[#c9a84c] text-xs uppercase tracking-[0.15em] font-medium mb-1 font-[var(--font-inter)]">
                    Adres
                  </p>
                  <p className="text-[#f5f0e8] font-[var(--font-inter)] text-sm">
                    {BUSINESS.address}
                  </p>
                </div>
                <div>
                  <p className="text-[#c9a84c] text-xs uppercase tracking-[0.15em] font-medium mb-1 font-[var(--font-inter)]">
                    Telefoon
                  </p>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-[#f5f0e8] hover:text-[#c9a84c] font-[var(--font-inter)] text-sm transition-colors duration-200"
                  >
                    {BUSINESS.phone}
                  </a>
                </div>
                <div>
                  <p className="text-[#c9a84c] text-xs uppercase tracking-[0.15em] font-medium mb-1 font-[var(--font-inter)]">
                    E-mail
                  </p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="text-[#f5f0e8] hover:text-[#c9a84c] font-[var(--font-inter)] text-sm transition-colors duration-200"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
                <div>
                  <p className="text-[#c9a84c] text-xs uppercase tracking-[0.15em] font-medium mb-3 font-[var(--font-inter)]">
                    Openingstijden
                  </p>
                  <div className="space-y-2">
                    {HOURS.map((h) => (
                      <div
                        key={h.days}
                        className="flex justify-between text-sm border-b border-[#2e2620] pb-2 last:border-b-0"
                      >
                        <span className="text-[#9e9282] font-[var(--font-inter)]">
                          {h.days}
                        </span>
                        <span className="text-[#f5f0e8] font-[var(--font-inter)] font-medium">
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-5 font-[var(--font-inter)]">
                Stuur een bericht
              </p>
              <ContactForm />
            </div>
          </div>

          {/* Right — Map */}
          <div className="rounded-sm overflow-hidden border border-[#2e2620] h-96 lg:h-full min-h-80">
            <iframe
              src={MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Grand Café Brinkmann op de Grote Markt in Haarlem"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
