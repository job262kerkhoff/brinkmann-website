"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { BUSINESS } from "@/lib/constants";
import Button from "@/components/ui/Button";

const premiumEase = [0.16, 1, 0.3, 1] as const;
const MotionLink = motion(Link);

const routes = [
  {
    label: "Tafel reserveren",
    detail: "Lunch, diner of borrel aan de Grote Markt.",
    href: "/reserveren",
    cta: "Reserveer online →",
  },
  {
    label: "Vandaag langskomen",
    detail: "Bel direct voor beschikbaarheid op korte termijn.",
    href: BUSINESS.phoneHref,
    cta: "Bel direct →",
  },
  {
    label: "Groep of besloten diner",
    detail: "Voor 10+ gasten, familie, zakelijk of privé.",
    href: "/zaalverhuur",
    cta: "Bekijk mogelijkheden →",
  },
] as const;

const routeCardClass =
  "group relative flex min-h-52 flex-col justify-between overflow-hidden p-7 transition-colors duration-500 hover:bg-[#c9a84c]/8 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e8c96a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#120e0a]";

export default function ReservationCTA() {
  const prefersReducedMotion = useReducedMotion();
  const reveal = prefersReducedMotion
    ? { initial: false, whileInView: undefined }
    : { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section className="relative overflow-hidden border-y border-[#2e2620] bg-[#160f0a] py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(201,168,76,0.14),transparent_27%),linear-gradient(180deg,#1c1610_0%,#120e0a_100%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          {...reveal}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
        >
          <div>
            <div className="mb-8 flex items-center gap-4">
              <div className="h-px w-14 bg-[#c9a84c]/45" />
              <div className="h-1 w-1 rounded-full bg-[#c9a84c]" />
            </div>
            <p className="mb-4 font-[var(--font-inter)] text-xs font-medium uppercase tracking-[0.24em] text-[#c9a84c]">
              Reserveren
            </p>
            <h2 className="mb-6 font-[var(--font-playfair)] text-4xl leading-[1.04] text-[#f5f0e8] md:text-5xl">
              Kies het moment, wij zorgen voor de tafel.
            </h2>
            <p className="max-w-md font-[var(--font-inter)] text-base font-light leading-relaxed text-[#b8aa99] md:text-lg">
              Voor een rustige lunch, een avond met vrienden of een besloten
              gezelschap. Online reserveren kan altijd; voor vandaag helpt ons
              team u graag telefonisch.
            </p>
          </div>

          <div className="grid grid-cols-1 border border-[#c9a84c]/20 bg-[#120e0a]/54 shadow-[0_24px_80px_rgba(0,0,0,0.28)] md:grid-cols-3">
            {routes.map((route, index) => {
              const className = `${routeCardClass} ${
                index > 0 ? "border-t border-[#2e2620] md:border-l md:border-t-0" : ""
              }`;
              const content = (
                <>
                  <div
                    className="absolute inset-0 bg-[radial-gradient(circle_at_26%_20%,rgba(201,168,76,0.12),transparent_34%)] opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    aria-hidden
                  />
                  <div
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#c9a84c]/55 transition-transform duration-700 group-hover:scale-x-100"
                    aria-hidden
                  />
                  <div className="relative">
                    <p className="mb-4 font-[var(--font-inter)] text-[0.66rem] font-medium uppercase tracking-[0.2em] text-[#c9a84c]">
                      0{index + 1}
                    </p>
                    <h3 className="font-[var(--font-playfair)] text-2xl leading-tight text-[#f5f0e8]">
                      {route.label}
                    </h3>
                    <p className="mt-4 font-[var(--font-inter)] text-sm leading-relaxed text-[#9e9282]">
                      {route.detail}
                    </p>
                  </div>
                  <span className="relative mt-8 font-[var(--font-inter)] text-sm font-medium tracking-wide text-[#c9a84c] transition-colors duration-500 group-hover:text-[#e8c96a]">
                    <span className="inline-block transition-transform duration-500 group-hover:translate-x-1">
                      {route.cta}
                    </span>
                  </span>
                </>
              );

              if (route.href.startsWith("tel:")) {
                return (
                  <motion.a
                    key={route.label}
                    href={route.href}
                    className={className}
                    whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                    whileTap={prefersReducedMotion ? undefined : { y: -1 }}
                    transition={{ duration: 0.5, ease: premiumEase }}
                  >
                    {content}
                  </motion.a>
                );
              }

              return (
                <MotionLink
                  key={route.label}
                  href={route.href}
                  className={className}
                  whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  whileTap={prefersReducedMotion ? undefined : { y: -1 }}
                  transition={{ duration: 0.5, ease: premiumEase }}
                >
                  {content}
                </MotionLink>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          {...reveal}
          viewport={{ once: true, margin: "-80px" }}
          transition={{
            duration: 0.85,
            delay: prefersReducedMotion ? 0 : 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-10 flex flex-col gap-4 border-t border-[#2e2620] pt-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-[var(--font-inter)] text-sm leading-relaxed text-[#9e9282]">
            Liever persoonlijk afstemmen? Bel {BUSINESS.phone} of stuur ons uw
            aanvraag.
          </p>
          <Button href="/reserveren" variant="gold" size="md">
            Reserveer online
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
