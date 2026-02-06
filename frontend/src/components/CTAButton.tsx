"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * CTAButton — Reusable call-to-action button.
 * Two variants matching the reference:
 * 1. "primary" — green filled with hover glow
 * 2. "outline" — transparent with border
 *
 * Animation spec:
 * - Hover scale: 1 → 1.03, 150ms, ease-out
 * - Tap scale: 1 → 0.97, 80ms
 * - Focus ring: 2px green outline offset 2px
 */

interface CTAButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "outline";
  href?: string;
  className?: string;
  onClick?: () => void;
}

export default function CTAButton({
  children,
  variant = "primary",
  href,
  className = "",
  onClick,
}: CTAButtonProps) {
  const baseClasses = `
    inline-flex items-center justify-center
    px-7 py-3 rounded-full text-[14px] font-semibold
    transition-all duration-200 cursor-pointer
    focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-offset-2 focus:ring-offset-[var(--bg)]
  `;

  const variantClasses =
    variant === "primary"
      ? `bg-[var(--primary)] text-white hover:bg-[var(--primary-hover)]
         shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]`
      : `bg-transparent border border-[var(--border-light)] text-[var(--text)]
         hover:bg-[var(--surface)] hover:border-[var(--text-muted)]`;

  const Component = href ? "a" : "button";

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      className="inline-block"
    >
      <Component
        href={href}
        onClick={onClick}
        className={`${baseClasses} ${variantClasses} ${className}`}
        role={href ? undefined : "button"}
      >
        {children}
      </Component>
    </motion.div>
  );
}
