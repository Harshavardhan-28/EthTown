'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Canvas3DErrorBoundary from './Canvas3DErrorBoundary';

const Revolution3DScene = dynamic(() => import('./Revolution3DScene'), { 
  ssr: false,
  loading: () => <div className="w-full h-[300px]" />
});

/**
 * Revolution Section Component
 * 
 * Based on reference screenshot 2
 * 
 * Layout specs (1440px baseline):
 * - Section padding: 100px vertical,120px horizontal
 * - Label: 12px, uppercase, letter-spacing 2px, color #F97316
 * - Heading: 48px, font-weight 600
 * - Subtext: 16px, color #A1A1AA, max-width 520px
 * - Cards: 280px width, border-radius 16px, dark glass background
 * 
 * Animation specs:
 * - Cards slide in from bottom: translateY 40→0, opacity 0→1
 * - Duration: 600ms, easing: cubic-bezier(0.22, 0.8, 0.16, 1)
 * - Stagger: 150ms between cards
 */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 0.8, 0.16, 1] as const,
    },
  },
};

// Stock data for the left card
const stockData = [
  {
    symbol: 'B',
    name: 'Bitcoin',
    code: 'BTC · $61,493.37',
    value: '0.289472',
    change: '+10.55%',
    isPositive: true,
    icon: '₿',
  },
  {
    symbol: 'T',
    name: 'Tether',
    code: 'USDT · $0.998',
    value: '857.56283',
    change: '-0.07%',
    isPositive: false,
    icon: '₮',
  },
];

// Chart data points for Bitcoin price chart
const chartPoints = [
  { x: 0, y: 60 },
  { x: 20, y: 55 },
  { x: 40, y: 65 },
  { x: 60, y: 58 },
  { x: 80, y: 70 },
  { x: 100, y: 62 },
  { x: 120, y: 75 },
  { x: 140, y: 68 },
  { x: 160, y: 80 },
  { x: 180, y: 85 },
];

function StockPricesCard() {
  return (
    <motion.div
      variants={itemVariants}
      className="
        w-full
        max-w-[300px]
        p-5
        rounded-2xl
        bg-[#151515]
        border
        border-[rgba(255,255,255,0.08)]
      "
    >
      <h3 className="text-white text-[15px] font-medium mb-4">
        Stock Prices
      </h3>
      
      <div className="space-y-4">
        {stockData.map((stock, index) => (
          <div 
            key={stock.symbol}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              {/* Icon */}
              <div className="
                w-9 h-9 
                rounded-full 
                bg-[#1A1A1A]
                border border-[rgba(255,255,255,0.1)]
                flex items-center justify-center
                text-[14px] font-bold text-white
              ">
                {stock.icon}
              </div>
              
              {/* Name and code */}
              <div>
                <div className="text-white text-[14px] font-medium">
                  {stock.name}
                </div>
                <div className="text-[#71717A] text-[11px]">
                  {stock.code}
                </div>
              </div>
            </div>
            
            {/* Value and change */}
            <div className="text-right">
              <div className="text-white text-[14px] font-medium">
                {stock.value}
              </div>
              <div className={`text-[11px] ${stock.isPositive ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                {stock.change} {stock.isPositive ? '↗' : '↘'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function BitcoinPriceCard() {
  // Generate SVG path from chart points
  const pathD = chartPoints.reduce((acc, point, i) => {
    const command = i === 0 ? 'M' : 'L';
    return `${acc} ${command} ${point.x} ${100 - point.y}`;
  }, '');

  return (
    <motion.div
      variants={itemVariants}
      className="
        w-full
        max-w-[340px]
        p-5
        rounded-2xl
        bg-[#151515]
        border
        border-[rgba(255,255,255,0.08)]
      "
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="text-[#71717A] text-[11px]">Bitcoin Price</div>
        <div className="text-[#71717A] text-[10px] px-2 py-1 rounded bg-[#1A1A1A]">
          Last 28 days ▼
        </div>
      </div>
      
      {/* Price */}
      <div className="mb-1">
        <span className="text-white text-[28px] font-semibold">
          $61,493.37
        </span>
      </div>
      
      {/* Change */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-[#22C55E] text-[12px]">
          ↗ $431.37$
        </span>
        <span className="text-[#22C55E] text-[12px]">
          (3.37%)
        </span>
      </div>

      {/* Mini chart */}
      <div className="relative h-[80px] w-full">
        {/* High point indicator */}
        <div className="absolute right-4 top-0 text-[10px] text-[#71717A]">
          $56,675.81
        </div>
        
        {/* Chart SVG */}
        <svg 
          viewBox="0 0 200 100" 
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* Gradient fill under line */}
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F97316" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          {/* Area fill */}
          <path
            d={`${pathD} L 180 100 L 0 100 Z`}
            fill="url(#chartGradient)"
          />
          
          {/* Line */}
          <path
            d={pathD}
            fill="none"
            stroke="#F97316"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          
          {/* End dot */}
          <circle
            cx="180"
            cy="15"
            r="3"
            fill="#F97316"
          />
        </svg>
      </div>
    </motion.div>
  );
}

export default function Revolution() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      ref={ref}
      className="
        relative 
        w-full 
        py-[100px]
        px-6
        md:px-[120px]
        overflow-hidden
      "
    >
      {/* Background gradient */}
      <div 
        className="
          absolute 
          inset-0 
          bg-gradient-to-b 
          from-[#0A0A0A] 
          to-[#0A0A0A]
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
          w-[600px] 
          h-[200px]
          bg-[radial-gradient(ellipse_at_center,_rgba(249,115,22,0.2)_0%,_transparent_70%)]
          pointer-events-none
        "
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 max-w-6xl mx-auto"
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
          JOIN THE REVOLUTION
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
            mb-5
          "
        >
          Setting a New Standard
          <br />
          in Digital Trading
        </motion.h2>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="
            text-[#A1A1AA]
            text-[15px]
            text-center
            max-w-[520px]
            mx-auto
            mb-12
          "
        >
          Our innovative exchange technology delivers unmatched
          performance, making digital trading more effective.
        </motion.p>

        {/* 3D Scene and Cards Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8">
          {/* Left Card - Stock Prices */}
          <StockPricesCard />
          
          {/* Center - 3D Pyramid */}
          <div className="w-full max-w-[300px] order-first lg:order-none">
            <Canvas3DErrorBoundary>
              <Revolution3DScene />
            </Canvas3DErrorBoundary>
          </div>
          
          {/* Right Card - Bitcoin Price */}
          <BitcoinPriceCard />
        </div>

        {/* Feature descriptions */}
        <div className="flex flex-col md:flex-row justify-center gap-8 mt-8 max-w-3xl mx-auto">
          <motion.div variants={itemVariants} className="text-center md:text-left max-w-xs">
            <h4 className="text-[#F97316] text-[14px] font-semibold mb-1">
              Live Data.
            </h4>
            <p className="text-[#71717A] text-[13px]">
              Access up-to-date cryptocurrency prices
              and transaction volumes for efficient trading.
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="text-center md:text-left max-w-xs">
            <h4 className="text-[#F97316] text-[14px] font-semibold mb-1">
              Advanced Tools.
            </h4>
            <p className="text-[#71717A] text-[13px]">
              Leverage our advanced analytics
              to enhance your crypto trading strategy.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
