"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Terrace() {
  return (
    <section className="relative min-h-[620px] w-full overflow-hidden py-32 md:py-48">
      {/* Background */}
      <Image
        src={IMAGES.terrace}
        alt="Zonnig terras van Grand Café Brinkmann op de Grote Markt"
        fill
        className="object-cover object-center image-cinematic-grade"
        sizes="100vw"
      />
      <div className="absolute inset-0 z-10 bg-[#120e0a]/40" />
      <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(18,14,10,0.90)_0%,rgba(18,14,10,0.68)_38%,rgba(18,14,10,0.26)_72%,rgba(18,14,10,0.62)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#120e0a] to-transparent" />

      {/* Content */}
      <div className="relative z-20 mx-auto flex min-h-[360px] max-w-6xl items-end px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-left"
        >
          <p className="text-[#c9a84c] uppercase tracking-[0.3em] text-xs font-medium mb-4 font-[var(--font-inter)]">
            Ons terras
          </p>
          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#f5f0e8] leading-tight mb-6">
            Haarlem komt voorbij. U blijft nog even zitten.
          </h2>
          <p className="text-[#f5f0e8]/78 text-base md:text-lg font-[var(--font-inter)] font-light leading-relaxed mb-10 max-w-xl">
            Op warme dagen schuift het leven van de Grote Markt tot aan de
            tafel. Lunch, borrel, wijn in de avondzon.
          </p>
          <Button href="/reserveren" variant="gold" size="lg">
            Reserveer buiten
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
