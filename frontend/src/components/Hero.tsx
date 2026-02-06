'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Canvas3DErrorBoundary from './Canvas3DErrorBoundary';

// Dynamic import for 3D scene to avoid SSR issues
const Hero3DScene = dynamic(() => import('./Hero3DScene'), { 
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-16 h-16 border-2 border-[#F97316] border-t-transparent rounded-full animate-spin" />
    </div>
  )
});

/**
 * Hero Section Component
 * 
 * Based on reference screenshot 1
 * 
 * Layout specs (1440px baseline):
 * - Section height: 100vh (min 700px)
 * - Heading: 56px, font-weight 600, line-height 1.15
 * - Subtext: 16px, color #A1A1AA, max-width 400px
 * - CTA buttons: 14px font, 48px height, 150px+ width
 * - Spacing: Heading to subtext 24px, subtext to CTAs 32px
 * 
 * Animation specs:
 * - Heading entrance: opacity 0→1, translateY 30→0, duration 700ms, delay 200ms
 * - Subtext entrance: opacity 0→1, translateY 20→0, duration 600ms, delay 400ms
 * - CTAs entrance: opacity 0→1, translateY 20→0, duration 500ms, delay 600ms (staggered 100ms)
 * - Easing: cubic-bezier(0.22, 0.8, 0.16, 1) - smooth deceleration
 */

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 0.8, 0.16, 1] as const,
    },
  },
};

const buttonVariants = {
  hidden: { 
    opacity: 0, 
    y: 20,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 0.8, 0.16, 1] as const,
    },
  },
};

export default function Hero() {
  return (
    <section 
      className="
        relative 
        min-h-screen 
        w-full 
        flex 
        flex-col 
        items-center 
        justify-center
        overflow-hidden
        pt-20
      "
    >
      {/* Background gradient */}
      <div 
        className="
          absolute 
          inset-0 
          bg-gradient-to-b 
          from-[#0A0A0A] 
          via-[#0A0A0A] 
          to-[#1A0F00]
          pointer-events-none
        "
      />
      
      {/* Orange glow at bottom */}
      <div 
        className="
          absolute 
          bottom-0 
          left-1/2 
          -translate-x-1/2
          w-[800px] 
          h-[300px]
          bg-[radial-gradient(ellipse_at_center,_rgba(249,115,22,0.3)_0%,_transparent_70%)]
          pointer-events-none
          blur-2xl
        "
      />

      {/* 3D Scene */}
      <Canvas3DErrorBoundary>
        <Hero3DScene />
      </Canvas3DErrorBoundary>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="
          relative 
          z-10 
          text-center 
          px-6
          max-w-4xl
          mx-auto
        "
      >
        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="
            text-[42px]
            sm:text-[48px]
            md:text-[56px]
            font-semibold
            leading-[1.15]
            text-white
            mb-6
          "
        >
          Step into the Future
          <br />
          of Crypto Trading
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="
            text-[15px]
            sm:text-[16px]
            text-[#A1A1AA]
            max-w-[420px]
            mx-auto
            mb-8
            leading-relaxed
          "
        >
          Maximize your potential with a powerful platform
          built to shape the future of digital trading.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={containerVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <motion.button
            variants={buttonVariants}
            whileHover={{ 
              scale: 1.03,
              boxShadow: '0 8px 32px rgba(249, 115, 22, 0.4)',
            }}
            whileTap={{ scale: 0.98 }}
            className="
              px-7
              py-3
              text-[14px]
              font-medium
              text-white
              bg-gradient-to-r
              from-[#F97316]
              to-[#EA580C]
              rounded-full
              transition-all
              duration-300
              min-w-[160px]
            "
          >
            Sign Up for Free
          </motion.button>

          <motion.button
            variants={buttonVariants}
            whileHover={{ 
              scale: 1.03,
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            }}
            whileTap={{ scale: 0.98 }}
            className="
              px-7
              py-3
              text-[14px]
              font-medium
              text-white
              bg-transparent
              border
              border-[rgba(255,255,255,0.25)]
              rounded-full
              transition-all
              duration-300
              min-w-[130px]
            "
          >
            Live Demo
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="
          absolute
          bottom-8
          left-1/2
          -translate-x-1/2
          flex
          flex-col
          items-center
          gap-2
        "
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="
            w-5
            h-8
            border-2
            border-[rgba(255,255,255,0.3)]
            rounded-full
            flex
            justify-center
            pt-1
          "
        >
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="
              w-1
              h-2
              bg-[rgba(255,255,255,0.5)]
              rounded-full
            "
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
