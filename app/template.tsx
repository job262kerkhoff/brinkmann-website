"use client";

import { motion, useReducedMotion } from "framer-motion";

const pageEase = [0.16, 1, 0.3, 1] as const;

export default function Template({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10, filter: "blur(2px)" }}
      animate={
        prefersReducedMotion
          ? undefined
          : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      transition={{ duration: 0.62, ease: pageEase }}
      className="relative"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[42rem] bg-[radial-gradient(circle_at_18%_12%,rgba(201,168,76,0.055),transparent_30%),radial-gradient(circle_at_82%_18%,rgba(158,90,60,0.045),transparent_28%)]"
        aria-hidden
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
