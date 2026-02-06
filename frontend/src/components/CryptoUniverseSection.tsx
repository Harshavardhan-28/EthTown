"use client";

import React, { Suspense } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

/**
 * EcoInitiativesSection — "Global Sustainability Network"
 *
 * Layout (1440px baseline):
 * - Section label: "50+ IMPACT CATEGORIES" — 13px, green, uppercase
 * - Heading: "Global Sustainability Network" — 48px, bold, centered
 * - Center: 3D Earth Globe with green glow
 * - Background: Two rows of sustainability initiative icons scrolling horizontally (ticker)
 * - Subtext at bottom: 15px, muted, centered, max-width 520px
 *
 * Animation specs:
 * - Heading entrance: opacity 0→1, translateY 30→0, 800ms
 * - 3D globe: continuous Y rotation 0.005 rad/frame, vertical bob ±0.2 amplitude
 * - Ticker: CSS translateX animation, 30s, linear, infinite
 * - Background icons at 30% opacity, scrolling continuously
 */

// Dynamically import the 3D component to avoid SSR issues
const Mini3DCanvas = dynamic(
  () => import("./Hero3D").then((mod) => mod.Mini3DCanvas),
  { ssr: false }
);

const EarthGlobe = dynamic(
  () => import("./Hero3D").then((mod) => mod.EarthGlobe),
  { ssr: false }
);

// Sustainability initiative categories for the ticker rows
const ecoCategories = [
  "Solar", "Wind", "Carbon", "Water", "Forest", "Ocean", "EV", "Recycle",
  "Biomass", "Hydro", "Geo", "Tidal", "Bio", "Green", "Eco", "Net-Zero",
  "ESG", "Clean", "Offset", "Circular", "Organic", "Fair", "Zero-W", "Smart",
  "Renew", "Sustain", "Earth", "Nature", "Plant", "Thrive",
];

// Simple eco icon placeholder — letter in circle
function EcoIcon({ symbol, size = 40 }: { symbol: string; size?: number }) {
  return (
    <div
      className="flex items-center justify-center rounded-full border border-[var(--border)]
                 bg-[rgba(24,24,27,0.4)] text-[var(--text-muted)] shrink-0"
      style={{ width: size, height: size }}
      aria-label={symbol}
    >
      <span className="text-[9px] font-semibold opacity-50">{symbol.slice(0, 4)}</span>
    </div>
  );
}

// Scrolling ticker row
function TickerRow({ direction = "left", speed = 30 }: { direction?: "left" | "right"; speed?: number }) {
  const doubled = [...ecoCategories, ...ecoCategories]; // duplicate for seamless loop

  return (
    <div className="overflow-hidden w-full py-3" aria-hidden="true">
      <div
        className="flex gap-5"
        style={{
          animation: `ticker-scroll ${speed}s linear infinite`,
          animationDirection: direction === "right" ? "reverse" : "normal",
          width: "max-content",
        }}
      >
        {doubled.map((sym, i) => (
          <EcoIcon key={`${sym}-${i}`} symbol={sym} size={44} />
        ))}
      </div>
    </div>
  );
}

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const },
  },
};

export default function CryptoUniverseSection() {
  return (
    <section className="relative w-full py-[120px] overflow-hidden" id="impact">
      {/* Ambient glow behind the globe */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[500px] h-[500px] rounded-full
                      bg-[radial-gradient(circle,rgba(16,185,129,0.1)_0%,transparent_70%)]
                      pointer-events-none" />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <p className="section-label mb-4">50+ IMPACT CATEGORIES</p>
        <h2 className="text-[40px] md:text-[48px] font-bold leading-[1.1] tracking-tight mb-10">
          Global Sustainability Network
        </h2>
      </motion.div>

      {/* Ticker row 1 */}
      <TickerRow direction="left" speed={35} />

      {/* 3D Earth Globe — centered */}
      <motion.div
        className="relative z-10 flex justify-center items-center my-6"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] as const, delay: 0.3 }}
      >
        <Suspense fallback={<div className="w-[200px] h-[200px]" />}>
          <Mini3DCanvas className="w-[240px] h-[240px]">
            <EarthGlobe />
          </Mini3DCanvas>
        </Suspense>
      </motion.div>

      {/* Ticker row 2 */}
      <TickerRow direction="right" speed={40} />

      {/* Bottom text */}
      <motion.p
        className="relative z-10 text-[14px] md:text-[15px] leading-[1.7] text-[var(--text-secondary)]
                   text-center max-w-[520px] mx-auto mt-10 px-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        Explore a comprehensive network of sustainability initiatives
        across the globe. Track your impact with confidence and
        drive meaningful change with every action.
      </motion.p>
    </section>
  );
}
