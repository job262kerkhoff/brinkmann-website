"use client";

import { motion } from "framer-motion";
import { HOURS, BUSINESS, MAPS_EMBED_URL } from "@/lib/constants";

export default function Hours() {
  return (
    <section className="py-24 md:py-32 bg-[#120e0a]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20"
        >
          {/* Hours + Address */}
          <div>
            <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-4 font-[var(--font-inter)]">
              Openingstijden
            </p>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl text-[#f5f0e8] mb-10">
              Wanneer u langs kunt komen
            </h2>

            <div className="space-y-4 mb-10">
              {HOURS.map((h, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center py-3 border-b border-[#2e2620]"
                >
                  <span className="text-[#9e9282] font-[var(--font-inter)] text-sm">
                    {h.days}
                  </span>
                  <span className="text-[#f5f0e8] font-[var(--font-inter)] text-sm font-medium">
                    {h.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-[#2e2620] pt-8">
              <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-3 font-[var(--font-inter)]">
                Adres
              </p>
              <p className="text-[#f5f0e8] font-[var(--font-inter)] text-sm mb-1">
                {BUSINESS.address}
              </p>
              <a
                href={BUSINESS.phoneHref}
                className="text-[#9e9282] hover:text-[#c9a84c] text-sm font-[var(--font-inter)] transition-colors duration-200"
              >
                {BUSINESS.phone}
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="rounded-sm overflow-hidden border border-[#2e2620] h-80 lg:h-auto min-h-64">
            <iframe
              src={MAPS_EMBED_URL}
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(0.9) hue-rotate(180deg)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Locatie Grand Café Brinkmann op Google Maps"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
