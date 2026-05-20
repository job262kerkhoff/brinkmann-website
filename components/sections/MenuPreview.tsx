"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import Button from "@/components/ui/Button";
import Link from "next/link";

const cards = [
  {
    category: "Lunch & Broodjes",
    image: IMAGES.lunch,
    objectPosition: "object-[44%_52%]",
    alt: "Lunch en borrelplank op tafel bij Grand Café Brinkmann",
    description:
      "Carpaccio, pittige kip, geitenkaas, kroket — lunchen op de Grote Markt van 10:00 tot 17:00.",
  },
  {
    category: "Avondmenu",
    image: IMAGES.dinner,
    objectPosition: "object-[52%_54%]",
    alt: "Avondgerecht en tafelservice bij Grand Café Brinkmann",
    description:
      "Steak Brinkmann, gamba's piri-piri, viscurry, kaasfondue — dagelijks van 17:00 tot 22:00.",
  },
  {
    category: "Borrelhappen",
    image: IMAGES.borrel,
    objectPosition: "object-[50%_46%]",
    alt: "Bar en borrelsfeer bij Grand Café Brinkmann",
    description:
      "Huisgemaakte bitterballen, broodplank met hummus, loempia's en het volledige bittergarnituur.",
  },
] as const;

const premiumEase = [0.16, 1, 0.3, 1] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.16, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 34, filter: "blur(2px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: premiumEase },
  },
};

export default function MenuPreview() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#1c1610] py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#120e0a] to-transparent" />
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.95, ease: premiumEase }}
          className="relative mb-16 grid grid-cols-1 items-end gap-8 md:grid-cols-[0.72fr_0.28fr]"
        >
          <div>
            <p className="text-[#c9a84c] uppercase tracking-[0.24em] text-xs font-medium mb-4 font-[var(--font-inter)]">
              Van ochtend tot avond
            </p>
            <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl text-[#f5f0e8] leading-tight">
              Klassiek grand café, met de dag mee.
            </h2>
          </div>
          <p className="text-[#9e9282] text-sm leading-relaxed font-[var(--font-inter)] md:pb-2">
            Geen haastige kaart, maar herkenbare gerechten voor elk moment aan
            het plein.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:items-start mb-14"
        >
          {cards.map((card, index) => (
            <motion.div
              key={card.category}
              variants={itemVariants}
              whileHover={prefersReducedMotion ? undefined : { y: -8 }}
              transition={{ duration: 0.48, ease: premiumEase }}
              className={`group overflow-hidden border border-[#2e2620] bg-[#251e16]/82 shadow-[0_20px_70px_rgba(0,0,0,0.2)] transition-colors duration-500 hover:border-[#c9a84c]/28 hover:bg-[#251e16]/95 ${
                index === 1 ? "md:mt-8" : index === 2 ? "md:mt-16" : ""
              }`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className={`object-cover ${card.objectPosition} transition-transform duration-[1400ms] ease-out group-hover:scale-[1.045]`}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#251e16]/64 via-transparent to-transparent transition-opacity duration-700 group-hover:opacity-90" />
              </div>
              <div className="p-7">
                <p className="text-[#c9a84c] text-xs uppercase tracking-[0.2em] font-medium mb-2 font-[var(--font-inter)]">
                  {card.category}
                </p>
                <p className="text-[#9e9282] text-sm leading-relaxed mb-4 font-[var(--font-inter)]">
                  {card.description}
                </p>
                <Link
                  href="/menu"
                  className="group/link text-[#c9a84c] hover:text-[#e8c96a] text-xs font-medium tracking-wide transition-colors duration-500 font-[var(--font-inter)] inline-flex items-center gap-1.5"
                >
                  Bekijk kaart{" "}
                  <span
                    className="transition-transform duration-500 group-hover/link:translate-x-1"
                    aria-hidden
                  >
                    →
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.1, ease: premiumEase }}
          className="text-center"
        >
          <Button href="/menu" variant="ghost" size="lg">
            Bekijk de volledige menukaart
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
