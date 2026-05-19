"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <motion.div
      className={`${alignClass} ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
    >
      {eyebrow && (
        <p className="text-[#c9a84c] uppercase tracking-[0.2em] text-xs font-medium mb-3 font-[var(--font-inter)]">
          {eyebrow}
        </p>
      )}
      <h2 className="font-[var(--font-playfair)] text-3xl md:text-4xl lg:text-5xl text-[#f5f0e8] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[#9e9282] text-lg leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
