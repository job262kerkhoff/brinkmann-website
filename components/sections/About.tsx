"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import Link from "next/link";

export default function About() {
  return (
    <section className="py-24 md:py-32 bg-[#120e0a]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] rounded-sm overflow-hidden shadow-[0_4px_60px_rgba(201,168,76,0.08)]"
          >
            <Image
              src={IMAGES.interior}
              alt="Interieur van Grand Café Brinkmann met hoog plafond en donker hout"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120e0a]/40 to-transparent" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-4 font-[var(--font-inter)]">
              Ons verhaal
            </p>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-[#f5f0e8] leading-tight mb-8">
              Al ruim 140 jaar een begrip in Haarlem
            </h2>

            <div className="space-y-5 text-[#9e9282] leading-relaxed text-base md:text-lg font-[var(--font-inter)] font-light">
              <p>
                Grand Café Brinkmann is al meer dan 140 jaar een vaste waarde op
                de Grote Markt. Wat begon als een klassiek Hollands café is
                uitgegroeid tot dé plek waar Haarlemmers samenkomen — voor een
                kopje koffie, een uitgebreide lunch of een feestelijk diner.
              </p>
              <p>
                Onze keuken draait op verse, seizoensgebonden ingrediënten. Het
                menu wisselt mee met wat de natuur biedt. Gastvrijheid is geen
                bijzaak — het is de kern van wat we doen.
              </p>
              <p>
                Welkom aan de mooiste markt van Haarlem.
              </p>
            </div>

            <div className="mt-10 h-px bg-[#2e2620]" />

            <div className="mt-8">
              <Link
                href="/contact"
                className="text-[#c9a84c] hover:text-[#e8c96a] text-sm font-[var(--font-inter)] font-medium tracking-wide transition-colors duration-200 inline-flex items-center gap-2"
              >
                Meer over ons
                <span aria-hidden>→</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
