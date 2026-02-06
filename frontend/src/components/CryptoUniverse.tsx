'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Canvas3DErrorBoundary from './Canvas3DErrorBoundary';

const EthereumCube3DScene = dynamic(() => import('./EthereumCube3DScene'), { 
  ssr: false,
  loading: () => <div className="w-full h-[350px]" />
});

/**
 * Crypto Universe Section Component
 * 
 * Based on reference screenshot 3
 * 
 * Layout specs (1440px baseline):
 * - Background: Pure black #0A0A0A
 * - Label: "400 CRYPTOCURRENCIES" - 12px, orange, uppercase
 * - Heading: "Entire Crypto Universe" - 48px
 * - Ethereum cube in center with orange glow
 * - Scrolling marquee of crypto icons (two rows)
 * 
 * Animation specs:
 * - Marquee: continuous scroll, 30s per loop, linear
 * - On hover: pause animation
 * - Icons: subtle opacity variation (0.4 normal, 0.7 on row hover)
 */

// Crypto icons - using unicode/text representations
// In production, these would be actual SVG icons
const cryptoIcons = [
  { symbol: 'D', name: 'Dogecoin' },
  { symbol: 'Ð', name: 'Dash' },
  { symbol: 'Ξ', name: 'Ethereum' },
  { symbol: 'A', name: 'Avalanche' },
  { symbol: 'R', name: 'Ripple' },
  { symbol: 'Ⓐ', name: 'Aave' },
  { symbol: 'O', name: 'Cosmos' },
  { symbol: '◆', name: 'Diamond' },
  { symbol: 'M', name: 'Monero' },
  { symbol: '◈', name: 'Polygon' },
  { symbol: 'B', name: 'Bitcoin' },
  { symbol: '≋', name: 'Stacks' },
  { symbol: '⬡', name: 'Chainlink' },
  { symbol: 'S', name: 'Solana' },
  { symbol: 'T', name: 'Tether' },
  { symbol: '₿', name: 'BTC' },
];

const secondRowIcons = [
  { symbol: '◇', name: 'Stellar' },
  { symbol: 'Ψ', name: 'Psi' },
  { symbol: 'X', name: 'XRP' },
  { symbol: '∇', name: 'Velas' },
  { symbol: 'G', name: 'Gnosis' },
  { symbol: 'C', name: 'Cardano' },
  { symbol: 'P', name: 'Polkadot' },
  { symbol: '⬢', name: 'Hex' },
  { symbol: 'S', name: 'Shiba' },
  { symbol: '◆', name: 'Diamond' },
  { symbol: 'B', name: 'BSC' },
  { symbol: 'O', name: 'Optimism' },
  { symbol: 'T', name: 'Terra' },
  { symbol: '◈', name: 'Matic' },
  { symbol: 'Ψ', name: 'Algorand' },
  { symbol: 'X', name: 'XLM' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 0.8, 0.16, 1] as const,
    },
  },
};

// Marquee row component
function MarqueeRow({ icons, reverse = false }: { icons: typeof cryptoIcons; reverse?: boolean }) {
  const duplicatedIcons = [...icons, ...icons, ...icons]; // Triple for seamless loop

  return (
    <div className="overflow-hidden py-4 group">
      <motion.div
        className="flex gap-8 items-center"
        animate={{
          x: reverse ? ['0%', '-33.33%'] : ['-33.33%', '0%'],
        }}
        transition={{
          x: {
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          },
        }}
        style={{ width: 'max-content' }}
      >
        {duplicatedIcons.map((icon, index) => (
          <div
            key={`${icon.name}-${index}`}
            className="
              w-10 h-10
              flex items-center justify-center
              text-[20px]
              text-[rgba(255,255,255,0.4)]
              group-hover:text-[rgba(255,255,255,0.6)]
              transition-colors duration-300
              cursor-pointer
              hover:text-[#F97316]
              hover:scale-110
            "
            title={icon.name}
          >
            {icon.symbol}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function CryptoUniverse() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      ref={ref}
      className="
        relative 
        w-full 
        py-[100px]
        overflow-hidden
        bg-[#0A0A0A]
      "
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 max-w-6xl mx-auto px-6"
      >
        {/* Section Label */}
        <motion.p
          variants={itemVariants}
          className="
            text-[#F97316]
            text-[12px]
            font-semibold
            tracking-[2px]
            uppercase
            text-center
            mb-4
          "
        >
          400 CRYPTOCURRENCIES
        </motion.p>

        {/* Heading */}
        <motion.h2
          variants={itemVariants}
          className="
            text-white
            text-[36px]
            sm:text-[42px]
            md:text-[48px]
            font-semibold
            text-center
            leading-[1.2]
            mb-8
          "
        >
          Entire Crypto Universe
        </motion.h2>

        {/* Ethereum Cube */}
        <motion.div variants={itemVariants}>
          <Canvas3DErrorBoundary>
            <EthereumCube3DScene />
          </Canvas3DErrorBoundary>
        </motion.div>

        {/* Crypto Icons Marquee */}
        <div className="mt-4 relative">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
          
          <MarqueeRow icons={cryptoIcons} />
          <MarqueeRow icons={secondRowIcons} reverse />
        </div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="
            text-[#A1A1AA]
            text-[14px]
            text-center
            max-w-[480px]
            mx-auto
            mt-8
            leading-relaxed
          "
        >
          Experience a comprehensive selection of cryptocurrencies available
          on our platform. Manage your investments with confidence and
          enhance your returns with meticulous precision.
        </motion.p>
      </motion.div>
    </section>
  );
}
