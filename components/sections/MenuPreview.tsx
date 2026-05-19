"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";
import Button from "@/components/ui/Button";
import Link from "next/link";

const cards = [
  {
    category: "Lunch & Broodjes",
    image: IMAGES.food1,
    alt: "Verse carpaccio en salade — lunchgerechten bij Grand Café Brinkmann",
    description:
      "Carpaccio, pittige kip, geitenkaas, kroket — lunchen op de Grote Markt van 10:00 tot 17:00.",
  },
  {
    category: "Avondmenu",
    image: IMAGES.food3,
    alt: "Steak en hoofdgerechten van Grand Café Brinkmann",
    description:
      "Steak Brinkmann, gamba's piri-piri, viscurry, kaasfondue — dagelijks van 17:00 tot 22:00.",
  },
  {
    category: "Borrelhappen",
    image: IMAGES.food2,
    alt: "Bitterballen, nachos en borrelplanken bij Grand Café Brinkmann",
    description:
      "Huisgemaakte bitterballen, broodplank met hummus, loempia's en het volledige bittergarnituur.",
  },
] as const;

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function MenuPreview() {
  return (
    <section className="py-24 md:py-32 bg-[#1c1610]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-3 font-[var(--font-inter)]">
            Van ochtend tot avond
          </p>
          <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-[#f5f0e8]">
            Wat wij serveren
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14"
        >
          {cards.map((card) => (
            <motion.div
              key={card.category}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.25 }}
              className="bg-[#251e16] border border-[#2e2620] rounded-sm overflow-hidden shadow-[0_4px_40px_rgba(201,168,76,0.06)] group"
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#251e16]/60 to-transparent" />
              </div>
              <div className="p-6">
                <p className="text-[#c9a84c] text-xs uppercase tracking-[0.2em] font-medium mb-2 font-[var(--font-inter)]">
                  {card.category}
                </p>
                <p className="text-[#9e9282] text-sm leading-relaxed mb-4 font-[var(--font-inter)]">
                  {card.description}
                </p>
                <Link
                  href="/menu"
                  className="text-[#c9a84c] hover:text-[#e8c96a] text-xs font-medium tracking-wide transition-colors duration-200 font-[var(--font-inter)] inline-flex items-center gap-1.5"
                >
                  Bekijk kaart <span aria-hidden>→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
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
