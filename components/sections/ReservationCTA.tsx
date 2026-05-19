"use client";

import { motion } from "framer-motion";
import { BUSINESS } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function ReservationCTA() {
  return (
    <section className="py-24 md:py-32 bg-[#1c1610] border-y border-[#2e2620]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          {/* Decorative rule */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16 bg-[#c9a84c]/40" />
            <div className="w-1 h-1 bg-[#c9a84c] rounded-full" />
            <div className="h-px w-16 bg-[#c9a84c]/40" />
          </div>

          <h2 className="font-[var(--font-playfair)] text-4xl md:text-5xl text-[#f5f0e8] leading-tight mb-5">
            Reserveer uw tafel
          </h2>
          <p className="text-[#9e9282] text-lg font-[var(--font-inter)] font-light leading-relaxed max-w-xl mx-auto mb-10">
            Kom langs voor een lunch, diner of een gezellig drankje. Wij
            reserveren graag een tafel voor u.
          </p>

          <Button href="/reserveren" variant="gold" size="lg">
            Reserveer nu
          </Button>

          <p className="mt-5 text-[#9e9282] text-sm font-[var(--font-inter)]">
            Of bel ons:{" "}
            <a
              href={BUSINESS.phoneHref}
              className="text-[#c9a84c] hover:text-[#e8c96a] transition-colors duration-200"
            >
              {BUSINESS.phone}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
