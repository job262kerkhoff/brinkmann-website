"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function ZaalverhuurTeaser() {
  return (
    <section className="py-24 md:py-32 bg-[#120e0a]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-4 font-[var(--font-inter)]">
              Privé ruimte
            </p>
            <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-[#f5f0e8] leading-tight mb-6">
              Een tafel voor veertig, midden op de markt.
            </h2>
            <p className="text-[#9e9282] text-lg leading-relaxed mb-10 font-[var(--font-inter)] font-light">
              Wij bieden een sfeervolle privéruimte voor vergaderingen,
              verjaardagsdiners, zakelijke lunches en familiebijeenkomsten. Tot
              40 personen, volledig verzorgd.
            </p>
            <Button href="/zaalverhuur" variant="ghost" size="md">
              Meer over zaalverhuur
            </Button>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/3] rounded-sm overflow-hidden shadow-[0_4px_60px_rgba(201,168,76,0.08)] order-1 lg:order-2"
          >
            <Image
              src={IMAGES.eventRoom}
              alt="Sfeervolle privéruimte voor evenementen bij Grand Café Brinkmann"
              fill
              className="object-cover object-[50%_26%] image-cinematic-grade"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#120e0a]/30" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
