"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "gold" | "ghost" | "terracotta";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  external?: boolean;
}

const base =
  "relative inline-flex items-center justify-center overflow-hidden font-[var(--font-inter)] font-medium tracking-wide transition-all duration-500 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#e8c96a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#120e0a]";

const variants = {
  gold:
    "bg-[#c9a84c] text-[#120e0a] border border-[#c9a84c] shadow-[0_14px_40px_rgba(201,168,76,0.12)] before:absolute before:inset-0 before:-translate-x-full before:bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.24),transparent)] before:transition-transform before:duration-700 hover:bg-[#e8c96a] hover:border-[#e8c96a] hover:shadow-[0_18px_54px_rgba(201,168,76,0.2)] hover:before:translate-x-full",
  ghost:
    "bg-transparent text-[#c9a84c] border border-[#c9a84c]/80 hover:border-[#e8c96a] hover:bg-[#c9a84c]/10 hover:text-[#e8c96a] hover:shadow-[0_14px_42px_rgba(201,168,76,0.08)]",
  terracotta:
    "bg-[#9e5a3c] text-[#f5f0e8] border border-[#9e5a3c] hover:bg-[#b86b48] hover:border-[#b86b48] hover:shadow-[0_14px_42px_rgba(158,90,60,0.18)]",
};

const sizes = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm",
  lg: "px-9 py-4 text-base",
};

const MotionLink = motion(Link);

export default function Button({
  href,
  onClick,
  variant = "gold",
  size = "md",
  children,
  className = "",
  type = "button",
  external = false,
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const motionProps = {
    whileHover: { y: -1 },
    whileTap: { y: 0, scale: 0.992 },
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const },
  };

  if (href) {
    return (
      <MotionLink
        {...motionProps}
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span className="relative z-10">{children}</span>
      </MotionLink>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      className={classes}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
