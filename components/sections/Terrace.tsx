"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function Terrace() {
  return (
    <section className="relative py-40 md:py-56 w-full overflow-hidden">
      {/* Background */}
      <Image
        src={IMAGES.terrace}
        alt="Zonnig terras van Grand Café Brinkmann op de Grote Markt"
        fill
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8 }}
        className="relative z-20 text-center max-w-2xl mx-auto px-6"
      >
        <p className="text-[#c9a84c] uppercase tracking-[0.3em] text-xs font-medium mb-4 font-[var(--font-inter)]">
          Ons terras
        </p>
        <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#f5f0e8] leading-tight mb-6">
          Genieten in het hart van Haarlem
        </h2>
        <p className="text-[#f5f0e8]/80 text-lg font-[var(--font-inter)] font-light leading-relaxed mb-10">
          Op warme dagen strekt ons ruime terras zich uit over de Grote Markt.
          Het perfecte plekje voor een zomerse lunch, een lang borreluur of
          gewoon een goed glas wijn in de zon.
        </p>
        <Button href="/reserveren" variant="gold" size="lg">
          Reserveer een tafeltje buiten
        </Button>
      </motion.div>
    </section>
  );
}
