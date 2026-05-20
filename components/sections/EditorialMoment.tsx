"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

const premiumEase = [0.16, 1, 0.3, 1] as const;

const moments = [
  {
    time: "09:00",
    label: "Koffie aan het raam",
    copy: "De stad wordt wakker aan de Grote Markt.",
  },
  {
    time: "12:30",
    label: "Lunch tussen afspraken",
    copy: "Klassieke gerechten, licht van buiten, gesprekken die doorgaan.",
  },
  {
    time: "18:00",
    label: "Diner onder zacht licht",
    copy: "Warm hout, volle tafels en een keuken die de avond draagt.",
  },
  {
    time: "22:00",
    label: "Borrel tot laat",
    copy: "Glazen op de bar, nog één ronde, de markt wordt stiller.",
  },
] as const;

const momentListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11,
      delayChildren: 0.1,
    },
  },
};

const momentRowVariants = {
  hidden: { opacity: 0, y: 18, filter: "blur(2px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.78, ease: premiumEase },
  },
};

export default function EditorialMoment() {
  const prefersReducedMotion = useReducedMotion();

  const entrance = prefersReducedMotion
    ? { initial: false, whileInView: undefined }
    : {
        initial: { opacity: 0, y: 28 },
        whileInView: { opacity: 1, y: 0 },
      };

  return (
    <section className="relative overflow-hidden bg-[#160f0a] py-24 md:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(201,168,76,0.13),transparent_26%),radial-gradient(circle_at_88%_72%,rgba(158,90,60,0.11),transparent_28%),linear-gradient(180deg,#120e0a_0%,#160f0a_24%,#120e0a_100%)]" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c9a84c]/35 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.84fr_1.16fr] lg:gap-20">
          <motion.div
            {...entrance}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.95, ease: premiumEase }}
            className="relative"
          >
            <p className="mb-5 font-[var(--font-inter)] text-[0.7rem] font-medium uppercase tracking-[0.3em] text-[#c9a84c]">
              Een dag bij Brinkmann
            </p>
            <h2 className="max-w-2xl font-[var(--font-playfair)] text-4xl leading-[1.02] text-[#f5f0e8] sm:text-5xl md:text-6xl">
              De dag schuift hier vanzelf de avond in.
            </h2>
            <p className="mt-8 max-w-xl font-[var(--font-inter)] text-base font-light leading-relaxed text-[#cfc4b5] md:text-lg">
              Brinkmann is geen tussenstop, maar een ritme: koffie, lunch,
              diner, borrel. Altijd met de stad vlakbij.
            </p>

            <div className="mt-12 inline-flex border-l border-[#c9a84c]/45 bg-[#120e0a]/58 px-6 py-5">
              <div>
                <p className="font-[var(--font-playfair)] text-5xl leading-none text-[#e8c96a]">
                  1879
                </p>
                <p className="mt-2 max-w-40 font-[var(--font-inter)] text-[0.68rem] uppercase tracking-[0.22em] text-[#f5f0e8]/70">
                  Aan de Grote Markt
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={prefersReducedMotion ? undefined : momentListVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView={prefersReducedMotion ? undefined : "visible"}
            viewport={{ once: true, margin: "-120px" }}
            className="border-y border-[#c9a84c]/20"
          >
            {moments.map((moment, index) => (
              <motion.div
                key={moment.time}
                variants={momentRowVariants}
                className={`group relative grid grid-cols-[5rem_1fr] gap-6 overflow-hidden py-7 transition-colors duration-500 md:grid-cols-[6rem_0.95fr_1.05fr] md:gap-10 ${
                  index > 0 ? "border-t border-[#2e2620]" : ""
                }`}
              >
                <div
                  className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-[#c9a84c]/45 transition-transform duration-700 group-hover:scale-y-100"
                  aria-hidden
                />
                <div
                  className="absolute inset-0 bg-[#c9a84c]/[0.035] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  aria-hidden
                />
                <p className="relative font-[var(--font-playfair)] text-2xl text-[#e8c96a] transition-transform duration-700 group-hover:translate-x-1">
                  {moment.time}
                </p>
                <h3 className="relative font-[var(--font-playfair)] text-2xl leading-tight text-[#f5f0e8]">
                  {moment.label}
                </h3>
                <p className="relative col-span-full font-[var(--font-inter)] text-sm leading-relaxed text-[#9e9282] transition-colors duration-500 group-hover:text-[#b8aa99] md:col-span-1 md:col-start-auto">
                  {moment.copy}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Link
            href="/reserveren"
            className="inline-flex items-center justify-center border border-[#c9a84c] bg-[#c9a84c] px-8 py-4 font-[var(--font-inter)] text-sm font-medium tracking-wide text-[#120e0a] transition-colors duration-300 hover:border-[#e8c96a] hover:bg-[#e8c96a]"
          >
            Reserveer uw moment
          </Link>
          <Link
            href="/zaalverhuur"
            className="inline-flex items-center justify-center px-1 py-3 font-[var(--font-inter)] text-sm font-medium tracking-wide text-[#c9a84c] transition-colors duration-300 hover:text-[#e8c96a]"
          >
            Privé gezelschap plannen
            <span className="ml-2" aria-hidden>
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
