"use client";

import React, { Suspense } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

/**
 * SustainabilityMetricsSection — "Setting a New Standard in Sustainability"
 *
 * Layout (1440px baseline):
 * - Section label: "JOIN THE MOVEMENT" — 13px, green, uppercase
 * - Heading: "Setting a New Standard in Sustainability" — 44px, bold, centered
 * - Subtext: 15px, muted, centered
 * - Center: 3D growing sprout shape with green glow
 * - Two cards at bottom:
 *   1. "Impact Metrics" card — showing Carbon Offset and Water Saved with values
 *   2. "Carbon Reduction" card — showing 12.5 tons with progress chart
 * - Labels below cards: "Live Data" and "Advanced Tools"
 *
 * Animation specs:
 * - Cards entrance: opacity 0→1, translateY 40→0, 800ms, stagger 200ms
 * - Card hover: translateY -4px, shadow increase, 200ms ease
 * - Progress chart line: stroke-dashoffset animation 1500ms
 */

// Dynamic import for 3D
const Mini3DCanvas = dynamic(
  () => import("./Hero3D").then((mod) => mod.Mini3DCanvas),
  { ssr: false }
);

const GrowingSprout = dynamic(
  () => import("./Hero3D").then((mod) => mod.GrowingSprout),
  { ssr: false }
);

// Impact chart mini SVG
function ImpactChart() {
  return (
    <svg viewBox="0 0 280 80" className="w-full h-full" preserveAspectRatio="none">
      {/* Progress line */}
      <path
        d="M0,60 C20,58 40,55 60,50 C80,45 100,48 120,35 C140,22 160,25 180,18 C200,12 220,15 240,8 C260,5 270,7 280,3"
        fill="none"
        stroke="#10B981"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Fill below */}
      <path
        d="M0,60 C20,58 40,55 60,50 C80,45 100,48 120,35 C140,22 160,25 180,18 C200,12 220,15 240,8 C260,5 270,7 280,3 V80 H0 Z"
        fill="url(#impactGrad)"
        opacity="0.2"
      />
      {/* Horizontal reference line */}
      <line x1="0" y1="40" x2="280" y2="40" stroke="#27272A" strokeWidth="0.5" strokeDasharray="4,4" />
      {/* Data point */}
      <circle cx="240" cy="8" r="3" fill="#10B981" />
      {/* Reference label */}
      <text x="255" y="20" fill="var(--text-muted)" fontSize="7" fontFamily="Inter">−2.3 tons</text>
      <defs>
        <linearGradient id="impactGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const },
  },
};

export default function DigitalTradingSection() {
  return (
    <section className="relative w-full py-[120px] px-6 md:px-[80px] overflow-hidden" id="about">
      {/* Top ambient glow */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2
                      w-[700px] h-[400px] rounded-full
                      bg-[radial-gradient(ellipse,rgba(16,185,129,0.06)_0%,transparent_70%)]
                      pointer-events-none" />

      <motion.div
        className="max-w-[1000px] mx-auto flex flex-col items-center text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.p variants={itemVariants} className="section-label mb-4">
          JOIN THE MOVEMENT
        </motion.p>

        <motion.h2
          variants={itemVariants}
          className="text-[36px] md:text-[44px] font-bold leading-[1.1] tracking-tight max-w-[600px]"
        >
          Setting a New Standard
          <br />
          in Sustainability
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className="mt-5 text-[14px] md:text-[15px] leading-[1.7] text-[var(--text-secondary)] max-w-[480px]"
        >
          Our innovative sustainability platform delivers unmatched
          precision, making environmental impact tracking more effective.
        </motion.p>

        {/* 3D Sprout */}
        <motion.div
          variants={itemVariants}
          className="my-12 flex justify-center"
        >
          <Suspense fallback={<div className="w-[160px] h-[160px]" />}>
            <Mini3DCanvas className="w-[180px] h-[180px]">
              <GrowingSprout position={[0, -0.3, 0]} />
            </Mini3DCanvas>
          </Suspense>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-[800px]"
          variants={containerVariants}
        >
          {/* Impact Metrics card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5
                       shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-shadow duration-300"
          >
            <h3 className="text-[15px] font-semibold text-[var(--text)] mb-4">Impact Metrics</h3>
            {/* Carbon Offset row */}
            <div className="flex items-center justify-between py-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#10B98122] flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="#10B981">
                    <path d="M8 1C8 1 4 4 4 8c0 2.2 1.8 4 4 4s4-1.8 4-4c0-4-4-7-4-7z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-medium text-[var(--text)]">Carbon Offset</p>
                  <p className="text-[10px] text-[var(--text-muted)]">CO₂ · 12.5 tons</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-medium text-[var(--text)]">12.5 tons</p>
                <p className="text-[10px] text-green-500">23.5% ↗</p>
              </div>
            </div>
            {/* Water Saved row */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#06B6D422] flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="#06B6D4">
                    <path d="M8 2C8 2 3 7 3 10c0 2.8 2.2 5 5 5s5-2.2 5-5c0-3-5-8-5-8z" />
                  </svg>
                </div>
                <div className="text-left">
                  <p className="text-[13px] font-medium text-[var(--text)]">Water Saved</p>
                  <p className="text-[10px] text-[var(--text-muted)]">H₂O · 4,500 L</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[13px] font-medium text-[var(--text)]">4,500 L</p>
                <p className="text-[10px] text-green-500">8.2% ↗</p>
              </div>
            </div>
          </motion.div>

          {/* Carbon Reduction chart card */}
          <motion.div
            variants={itemVariants}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5
                       shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-glow)] transition-shadow duration-300"
          >
            <div className="flex items-center justify-between mb-1">
              <div>
                <p className="text-[10px] text-[var(--text-muted)]">Carbon Reduction</p>
                <p className="text-[24px] font-bold text-[var(--text)]">12.5 tons</p>
                <p className="text-[11px] text-green-500 mt-0.5">↗ 2.3 tons (23.5%)</p>
              </div>
              <span className="text-[10px] text-[var(--text-muted)] bg-[var(--surface)] px-2 py-1 rounded">
                Last 28 days ▾
              </span>
            </div>
            <div className="h-[80px] mt-3">
              <ImpactChart />
            </div>
          </motion.div>
        </motion.div>

        {/* Labels below cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 w-full max-w-[800px] mt-5">
          <motion.div variants={itemVariants} className="text-left px-1">
            <p className="text-[14px] font-semibold text-[var(--primary)] mb-1">Live Data.</p>
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.6]">
              Access real-time sustainability metrics and environmental impact data for informed decision-making.
            </p>
          </motion.div>
          <motion.div variants={itemVariants} className="text-left px-1">
            <p className="text-[14px] font-semibold text-[var(--primary)] mb-1">Smart Insights.</p>
            <p className="text-[13px] text-[var(--text-secondary)] leading-[1.6]">
              Leverage advanced analytics to optimize your sustainability strategy and maximize impact.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
