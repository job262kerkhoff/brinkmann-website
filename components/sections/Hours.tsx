"use client";

import { motion, useReducedMotion } from "framer-motion";
import { HOURS, BUSINESS } from "@/lib/constants";
import MapEmbed from "@/components/ui/MapEmbed";

const hoursEase = [0.16, 1, 0.3, 1] as const;

export default function Hours() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-t border-[#c9a84c]/20 bg-[#120e0a] py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_20%,rgba(201,168,76,0.08),transparent_30%),radial-gradient(circle_at_18%_82%,rgba(201,168,76,0.06),transparent_28%)]" />
      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.95, ease: hoursEase }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20"
        >
          {/* Hours + Address */}
          <div>
            <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-4 font-[var(--font-inter)]">
              Openingstijden
            </p>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl text-[#f5f0e8] mb-10">
              Wanneer de deur opengaat.
            </h2>

            <div className="mb-10 space-y-4">
              {HOURS.map((h, i) => (
                <motion.div
                  key={i}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.72,
                    delay: prefersReducedMotion ? 0 : i * 0.08,
                    ease: hoursEase,
                  }}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-5 border-b border-[#2e2620] py-3"
                >
                  <span className="text-[#9e9282] font-[var(--font-inter)] text-sm">
                    {h.days}
                  </span>
                  <span className="text-right text-[#f5f0e8] font-[var(--font-inter)] text-sm font-medium tabular-nums">
                    {h.time}
                  </span>
                </motion.div>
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
          <MapEmbed
            title="Locatie Grand Café Brinkmann op Google Maps"
            className="h-80 min-h-64 rounded-sm lg:h-auto"
          />
        </motion.div>
      </div>
    </section>
  );
}
