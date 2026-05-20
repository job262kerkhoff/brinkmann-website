"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { IMAGES, BUSINESS } from "@/lib/constants";
import Button from "@/components/ui/Button";

const HERO_VIDEO_SRC = "/video/hero.mp4";
const DESKTOP_VIDEO_QUERY = "(min-width: 768px)";
const cinematicEase = [0.16, 1, 0.3, 1] as const;

const heroSequence = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.22,
    },
  },
};

const heroReveal = {
  initial: { opacity: 0, y: 24, filter: "blur(3px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.05, ease: cinematicEase },
  },
};

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [desktopVideoAllowed, setDesktopVideoAllowed] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDesktopVideoAllowed(false);
      return;
    }

    const mediaQuery = window.matchMedia(DESKTOP_VIDEO_QUERY);
    const updateVideoPreference = () => {
      setDesktopVideoAllowed(mediaQuery.matches);
      setVideoReady(false);
    };

    updateVideoPreference();
    mediaQuery.addEventListener("change", updateVideoPreference);

    return () => {
      mediaQuery.removeEventListener("change", updateVideoPreference);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!desktopVideoAllowed || prefersReducedMotion) {
      setVideoAvailable(false);
      setVideoReady(false);
      return;
    }

    let active = true;

    fetch(HERO_VIDEO_SRC, { method: "HEAD", cache: "no-store" })
      .then((response) => {
        if (active) {
          setVideoAvailable(response.ok);
        }
      })
      .catch(() => {
        if (active) {
          setVideoAvailable(false);
        }
      });

    return () => {
      active = false;
    };
  }, [desktopVideoAllowed, prefersReducedMotion]);

  const shouldLoadVideo =
    desktopVideoAllowed && videoAvailable && !prefersReducedMotion;
  const asideEntrance = prefersReducedMotion
    ? { initial: false, animate: undefined }
    : {
        initial: { opacity: 0, y: 22, filter: "blur(2px)" },
        animate: { opacity: 1, y: 0, filter: "blur(0px)" },
      };

  return (
    <section className="relative min-h-[760px] h-[100svh] w-full overflow-hidden">
      <div
        className={`absolute inset-0 ${prefersReducedMotion ? "" : "hero-still-drift"}`}
      >
        <Image
          src={IMAGES.hero}
          alt="Interieur Grand Café Brinkmann"
          fill
          priority
          className="object-cover object-[58%_center] md:object-center"
          sizes="100vw"
        />
      </div>

      {shouldLoadVideo && (
        <video
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1800ms] ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          poster={IMAGES.hero}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
        >
          <source src={HERO_VIDEO_SRC} type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-[#120e0a]/35 z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,14,10,0.92)_0%,rgba(18,14,10,0.68)_34%,rgba(18,14,10,0.26)_68%,rgba(18,14,10,0.54)_100%)] z-10" />
      <div
        className={`absolute inset-0 bg-[radial-gradient(circle_at_68%_35%,rgba(201,168,76,0.20),transparent_32%),linear-gradient(180deg,rgba(18,14,10,0.18)_0%,rgba(18,14,10,0.18)_48%,rgba(18,14,10,0.92)_100%)] z-10 ${
          prefersReducedMotion ? "" : "hero-overlay-drift"
        }`}
      />
      <div className="absolute inset-x-0 bottom-0 z-10 h-48 bg-gradient-to-t from-[#120e0a] via-[#120e0a]/72 to-transparent" />

      <div className="relative z-20 flex min-h-[760px] h-[100svh] items-end md:items-center">
        <div className="max-w-6xl mx-auto w-full px-6 pb-20 pt-28 md:pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.68fr)_minmax(260px,0.32fr)] gap-12 lg:gap-16 items-end">
            <motion.div
              variants={prefersReducedMotion ? undefined : heroSequence}
              initial={prefersReducedMotion ? false : "initial"}
              animate={prefersReducedMotion ? undefined : "animate"}
              className="max-w-3xl text-left"
            >
              <motion.p
                variants={heroReveal}
                className="text-[#c9a84c] uppercase tracking-[0.28em] text-[0.7rem] md:text-xs font-[var(--font-inter)] font-medium mb-5"
              >
                Grote Markt 13 · Haarlem · Sinds {BUSINESS.founded}
              </motion.p>

              <motion.h1
                variants={heroReveal}
                className="font-[var(--font-playfair)] text-[3.7rem] sm:text-6xl md:text-7xl lg:text-8xl text-[#f5f0e8] leading-[0.94] mb-7 max-w-4xl"
                aria-label="Grand Café Brinkmann"
              >
                Grand Café{" "}
                <span className="block">Brinkmann</span>
              </motion.h1>

              <motion.p
                variants={heroReveal}
                className="font-[var(--font-playfair)] text-2xl md:text-3xl text-[#e8c96a] leading-snug mb-5"
              >
                De huiskamer van Haarlem.
              </motion.p>

              <motion.p
                variants={heroReveal}
                className="text-[#f5f0e8]/78 text-base md:text-lg font-[var(--font-inter)] font-light leading-relaxed max-w-xl mb-9"
              >
                Al meer dan 140 jaar aan het plein voor koffie, lunch, diner en
                borrel onder het zachte licht van een klassiek grand café.
              </motion.p>

              <motion.div
                variants={heroReveal}
                className="flex flex-col sm:flex-row gap-4 sm:items-center"
              >
                <Button href="/reserveren" variant="gold" size="lg">
                  Reserveer een tafel
                </Button>
                <Link
                  href="/menu"
                  className="group inline-flex w-fit items-center font-[var(--font-inter)] text-sm font-medium text-[#f5f0e8]/70 transition-colors duration-500 hover:text-[#c9a84c] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e8c96a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#120e0a]"
                >
                  <span className="relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#c9a84c] after:transition-transform after:duration-500 group-hover:after:scale-x-100">
                    Bekijk de menukaart
                  </span>
                  <span
                    className="ml-2 transition-transform duration-500 group-hover:translate-x-1"
                    aria-hidden
                  >
                    →
                  </span>
                </Link>
              </motion.div>
            </motion.div>

            <motion.aside
              {...asideEntrance}
              transition={{
                duration: 1.15,
                delay: prefersReducedMotion ? 0 : 0.82,
                ease: cinematicEase,
              }}
              className="hidden lg:block border-l border-[#c9a84c]/35 pl-7 pb-2"
              aria-label="Grand Café Brinkmann in het kort"
            >
              <p className="text-[#c9a84c] uppercase tracking-[0.22em] text-[0.68rem] font-[var(--font-inter)] font-medium mb-4">
                Grand café sinds 1879
              </p>
              <p className="font-[var(--font-playfair)] text-2xl text-[#f5f0e8] leading-snug mb-4">
                Historisch karakter, midden in de stad.
              </p>
              <p className="text-[#9e9282] text-sm leading-relaxed font-[var(--font-inter)]">
                Ontbijt, lunch, diner, borrel en besloten momenten op een van
                de meest herkenbare plekken van Haarlem.
              </p>
            </motion.aside>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 left-6 right-6 z-20 hidden md:flex items-center justify-between pointer-events-none">
        <div className="h-px flex-1 bg-[#c9a84c]/25" />
        <p className="mx-5 text-[#9e9282] text-[0.65rem] uppercase tracking-[0.24em] font-[var(--font-inter)]">
          Haarlem · Grand café · Grote Markt
        </p>
        <div className="h-px flex-1 bg-[#c9a84c]/25" />
      </div>
    </section>
  );
}
