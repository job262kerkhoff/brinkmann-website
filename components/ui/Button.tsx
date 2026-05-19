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
  "inline-flex items-center justify-center font-[var(--font-inter)] font-medium tracking-wide transition-all duration-250 cursor-pointer select-none";

const variants = {
  gold: "bg-[#c9a84c] text-[#120e0a] border border-[#c9a84c] hover:bg-[#e8c96a] hover:border-[#e8c96a]",
  ghost:
    "bg-transparent text-[#c9a84c] border border-[#c9a84c] hover:bg-[#c9a84c] hover:text-[#120e0a]",
  terracotta:
    "bg-[#9e5a3c] text-[#f5f0e8] border border-[#9e5a3c] hover:bg-[#b86b48] hover:border-[#b86b48]",
};

const sizes = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-sm",
  lg: "px-9 py-4 text-base",
};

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
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.25 },
  };

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link
          href={href}
          className={classes}
          {...(external
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      onClick={onClick}
      className={classes}
    >
      {children}
    </motion.button>
  );
}
