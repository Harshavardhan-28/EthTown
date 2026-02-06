"use client";

import React from "react";
import { motion } from "framer-motion";
import Hero3DScene from "./Hero3D";
import CTAButton from "./CTAButton";

/**
 * HeroSection — Full-viewport hero area.
 * 
 * Layout (1440px baseline):
 * - Full viewport height, centered content
 * - Green glow line at top center (2px height, 600px width)
 * - Heading: "Step into the Future of Sustainability" — ~56px, font-weight 700, line-height 1.1
 * - Subtext: ~16px, muted color, max-width 480px, centered
 * - Two CTA buttons: "Get Started" (primary), "Explore Impact" (outline)
 * - 3D objects floating behind text (z-index 0, text z-index 10)
 *
 * Animation specs:
 * - Heading entrance: opacity 0→1, translateY 30→0, 800ms, cubic-bezier(.2,.8,.2,1), delay 400ms
 * - Subtext entrance: same easing, delay 600ms
 * - Buttons entrance: same easing, delay 800ms
 * - Glow line pulse: opacity 0.6→1, 2000ms, ease-in-out, infinite (green)
 */

// Stagger children animation config
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.4,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.2, 0.8, 0.2, 1] as const, // Custom cubic-bezier for smooth deceleration
    },
  },
};

export default function HeroSection() {
  return (
    <section
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      id="hero"
    >
      {/* Green glow line at top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[2px]
                      bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent
                      shadow-[0_0_30px_rgba(16,185,129,0.35),0_0_60px_rgba(16,185,129,0.2)]
                      animate-pulse" />

      {/* Radial glow behind center */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[900px] h-[500px] rounded-full
                      bg-[radial-gradient(ellipse,rgba(16,185,129,0.08)_0%,transparent_70%)]
                      pointer-events-none" />

      {/* 3D Scene — behind text */}
      <Hero3DScene />

      {/* Text content — on top of 3D */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-[700px]"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-[48px] sm:text-[52px] md:text-[56px] lg:text-[64px]
                     font-bold leading-[1.08] tracking-tight text-[var(--text)]"
        >
          Step into the Future
          <br />
          of Sustainability
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mt-6 text-[15px] md:text-[16px] leading-[1.6] text-[var(--text-secondary)]
                     max-w-[480px]"
        >
          Track, measure, and reduce your environmental impact
          <br className="hidden sm:block" />
          with tools built for a greener tomorrow.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mt-10 flex items-center gap-4 flex-wrap justify-center"
        >
          <CTAButton variant="primary" href="#signup">
            Get Started
          </CTAButton>
          <CTAButton variant="outline" href="#demo">
            Explore Impact
          </CTAButton>
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade — blends into next section */}
      <div className="absolute bottom-0 left-0 right-0 h-[200px]
                      bg-gradient-to-t from-[var(--bg)] to-transparent pointer-events-none" />
    </section>
  );
}
