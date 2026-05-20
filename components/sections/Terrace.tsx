"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import Button from "@/components/ui/Button";

const terraceEase = [0.16, 1, 0.3, 1] as const;

export default function Terrace() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-2.4%", "2.4%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.055, 1.015]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[620px] w-full overflow-hidden py-32 md:py-48"
    >
      {/* Background */}
      <motion.div
        className="absolute inset-0"
        style={prefersReducedMotion ? undefined : { y: imageY, scale: imageScale }}
      >
        <Image
          src={IMAGES.terrace}
          alt="Zonnig terras van Grand Café Brinkmann op de Grote Markt"
          fill
          className="object-cover object-center image-cinematic-grade"
          sizes="100vw"
        />
      </motion.div>
      <div className="absolute inset-0 z-10 bg-[#120e0a]/40" />
      <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(18,14,10,0.90)_0%,rgba(18,14,10,0.68)_38%,rgba(18,14,10,0.26)_72%,rgba(18,14,10,0.62)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-[#120e0a] to-transparent" />

      {/* Content */}
      <div className="relative z-20 mx-auto flex min-h-[360px] max-w-6xl items-end px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 36, filter: "blur(2px)" }}
          whileInView={
            prefersReducedMotion ? undefined : { opacity: 1, y: 0, filter: "blur(0px)" }
          }
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.05, ease: terraceEase }}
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
