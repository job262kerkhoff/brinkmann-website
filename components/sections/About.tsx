"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { BUSINESS, IMAGES } from "@/lib/constants";
import Link from "next/link";

const markers = [
  { value: "1879", label: "Geopend aan de Grote Markt" },
  { value: "140+", label: "Jaar stadsgeschiedenis" },
  { value: "13", label: "Grote Markt, Haarlem" },
] as const;

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const reveal = prefersReducedMotion
    ? { initial: false, whileInView: undefined }
    : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section className="relative overflow-hidden bg-[#120e0a] py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/25 to-transparent" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <motion.div
            {...reveal}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[5/6] overflow-hidden border border-[#c9a84c]/18 shadow-[0_30px_90px_rgba(0,0,0,0.34)]">
              <Image
                src={IMAGES.heritage}
                alt="Uitzicht vanuit Grand Café Brinkmann op de Grote Markt in Haarlem"
                fill
                className="object-cover object-[52%_50%] image-cinematic-grade editorial-image-drift"
                sizes="(max-width: 1024px) 100vw, 44vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/62 via-[#120e0a]/8 to-transparent" />
            </div>

            <div className="absolute -bottom-6 right-6 max-w-64 border border-[#c9a84c]/30 bg-[#120e0a]/88 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.38)] backdrop-blur-md md:right-8">
              <p className="font-[var(--font-playfair)] text-2xl leading-tight text-[#f5f0e8]">
                Het plein is onderdeel van de zaak.
              </p>
              <p className="mt-3 font-[var(--font-inter)] text-xs leading-relaxed text-[#9e9282]">
                Ramen open naar Haarlem, tafels gevuld met gesprekken.
              </p>
            </div>
          </motion.div>

          <motion.div
            {...reveal}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              duration: 0.85,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="pt-8 lg:pt-0"
          >
            <p className="mb-4 font-[var(--font-inter)] text-xs font-medium uppercase tracking-[0.24em] text-[#c9a84c]">
              Ons verhaal
            </p>
            <h2 className="mb-8 max-w-2xl font-[var(--font-playfair)] text-4xl leading-[1.04] text-[#f5f0e8] md:text-5xl">
              Een historisch grand café dat nog altijd van de stad is.
            </h2>

            <div className="max-w-2xl space-y-5 font-[var(--font-inter)] text-base font-light leading-relaxed text-[#b8aa99] md:text-lg">
              <p>
                Grand Café Brinkmann is al meer dan 140 jaar een vaste waarde op
                de Grote Markt. Niet als decor, maar als dagelijks ritueel:
                koffie aan het raam, lunch tussen afspraken, diner onder zacht
                licht.
              </p>
              <p>
                De keuken beweegt mee met het seizoen. De gastvrijheid blijft
                klassiek: persoonlijk, warm en zonder haast.
              </p>
            </div>

            <div className="my-10 h-px bg-gradient-to-r from-[#c9a84c]/40 via-[#2e2620] to-transparent" />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {markers.map((marker) => (
                <div key={marker.label}>
                  <p className="font-[var(--font-playfair)] text-3xl text-[#e8c96a]">
                    {marker.value}
                  </p>
                  <p className="mt-2 font-[var(--font-inter)] text-xs uppercase tracking-[0.16em] text-[#9e9282]">
                    {marker.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 font-[var(--font-inter)] text-sm font-medium tracking-wide text-[#c9a84c] transition-colors duration-200 hover:text-[#e8c96a]"
              >
                Vind ons aan {BUSINESS.address}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
