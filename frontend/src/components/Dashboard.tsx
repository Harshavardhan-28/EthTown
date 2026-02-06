'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

/**
 * Dashboard Section Component
 * 
 * Based on reference screenshot 4
 * 
 * Layout specs (1440px baseline):
 * - Label: "DYNAMIC DASHBOARD" - 12px, orange, uppercase
 * - Heading: "Unlock Revolutionary Trading Technology" - 42px
 * - Dashboard mockup: Glass/dark card with sidebar and content
 * - Orange glow effect from top
 * 
 * Dashboard mockup specs:
 * - Sidebar: 200px width, dark background
 * - Content area: Charts, stats, activity table
 * - Border radius: 16px for main container, 8px for nested cards
 */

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
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 0.8, 0.16, 1] as const,
    },
  },
};

// Sidebar menu items
const sidebarItems = [
  { icon: '◫', label: 'Dashboard', active: true },
  { icon: '◰', label: 'Wallet', active: false },
  { icon: '↹', label: 'Transactions', active: false },
  { icon: '◧', label: 'Trading', active: false },
  { icon: '◉', label: 'Analytics', active: false, badge: 'NEW' },
  { icon: '◎', label: 'Markets', active: false, badge: 'NEW' },
];

const sidebarSecondary = [
  { icon: '⚙', label: 'Settings' },
  { icon: '?', label: 'Records' },
  { icon: '⊕', label: 'Appearances' },
  { icon: '◈', label: 'Options' },
];

// Chart data for Performance Insights
const performanceData = [
  { month: 'Jan', active: 45, disabled: 20 },
  { month: 'Feb', active: 52, disabled: 18 },
  { month: 'Mar', active: 48, disabled: 22 },
  { month: 'Apr', active: 61, disabled: 15 },
  { month: 'May', active: 55, disabled: 25 },
  { month: 'Jun', active: 70, disabled: 20 },
  { month: 'Jul', active: 65, disabled: 18 },
  { month: 'Aug', active: 75, disabled: 22 },
  { month: 'Sep', active: 80, disabled: 25 },
  { month: 'Oct', active: 72, disabled: 20 },
  { month: 'Nov', active: 68, disabled: 28 },
  { month: 'Dec', active: 85, disabled: 15 },
];

// Weekly market data
const marketData = [
  { day: 'Mon', value: 40 },
  { day: 'Tue', value: 55 },
  { day: 'Wed', value: 45 },
  { day: 'Thu', value: 70 },
  { day: 'Fri', value: 60 },
  { day: 'Sat', value: 90 },
  { day: 'Sun', value: 50 },
];

// Trading activity
const tradingActivity = [
  { pair: 'BTC/USD', type: 'Buy', amount: '+0.0234 BTC', time: '2 min ago' },
  { pair: 'ETH/USD', type: 'Sell', amount: '-1.234 ETH', time: '5 min ago' },
  { pair: 'SOL/USD', type: 'Buy', amount: '+15.00 SOL', time: '12 min ago' },
];

// Dashboard Sidebar Component
function DashboardSidebar() {
  return (
    <div className="w-[180px] bg-[#0D0D0D] p-4 border-r border-[rgba(255,255,255,0.06)] flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-6 h-6 bg-gradient-to-br from-[#F97316] to-[#EA580C] rounded" />
        <span className="text-white text-[13px] font-medium">Cryptolink</span>
      </div>
      
      {/* Main menu */}
      <div className="text-[10px] text-[#71717A] uppercase tracking-wider mb-2">Main</div>
      <nav className="space-y-1 mb-6">
        {sidebarItems.map((item) => (
          <div
            key={item.label}
            className={`
              flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px]
              ${item.active 
                ? 'bg-[rgba(255,255,255,0.08)] text-white' 
                : 'text-[#71717A] hover:text-white hover:bg-[rgba(255,255,255,0.04)]'
              }
              transition-colors cursor-pointer
            `}
          >
            <span className="text-[12px]">{item.icon}</span>
            <span>{item.label}</span>
            {item.badge && (
              <span className="ml-auto text-[8px] text-[#F97316] bg-[rgba(249,115,22,0.15)] px-1.5 py-0.5 rounded">
                {item.badge}
              </span>
            )}
          </div>
        ))}
      </nav>
      
      {/* Secondary menu */}
      <div className="text-[10px] text-[#71717A] uppercase tracking-wider mb-2">Other</div>
      <nav className="space-y-1">
        {sidebarSecondary.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2 px-2 py-1.5 rounded-md text-[11px] text-[#71717A] hover:text-white hover:bg-[rgba(255,255,255,0.04)] transition-colors cursor-pointer"
          >
            <span className="text-[12px]">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
    </div>
  );
}

// Dashboard Content Component
function DashboardContent() {
  return (
    <div className="flex-1 p-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white text-[15px] font-medium">Crypto Overview</h3>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-[10px] text-[#71717A] bg-[#151515] px-2 py-1 rounded">
            <span>🔍</span>
            <span>Search</span>
          </div>
          <div className="text-[10px] text-[#71717A] bg-[#151515] px-2 py-1 rounded">
            ⊗ Filters
          </div>
          <div className="text-[10px] text-[#71717A] bg-[#151515] px-2 py-1 rounded">
            ⚙ Customize
          </div>
        </div>
      </div>
      
      {/* Main content grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Performance Insights */}
        <div className="bg-[#111111] rounded-lg p-3 border border-[rgba(255,255,255,0.06)]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[9px] text-[#71717A] mb-0.5">Crypto Analytics</div>
              <div className="text-white text-[12px] font-medium">Performance Insights</div>
            </div>
            <div className="flex gap-1">
              <span className="text-[8px] text-[#71717A] bg-[#1A1A1A] px-1.5 py-0.5 rounded">Wallet 1</span>
              <span className="text-[8px] text-[#71717A] bg-[#1A1A1A] px-1.5 py-0.5 rounded">USD</span>
            </div>
          </div>
          
          {/* Time filters */}
          <div className="flex gap-1 mb-2">
            {['12 months', '6 months', '30 days', '7 days', '24 hours'].map((filter, i) => (
              <span 
                key={filter}
                className={`text-[7px] px-1.5 py-0.5 rounded ${i === 0 ? 'bg-white text-black' : 'text-[#71717A]'}`}
              >
                {filter}
              </span>
            ))}
          </div>
          
          {/* Chart legend */}
          <div className="flex gap-3 mb-2">
            <span className="text-[8px] text-[#F97316]">● Active</span>
            <span className="text-[8px] text-[#71717A]">● Disabled</span>
          </div>
          
          {/* Chart */}
          <div className="h-[80px] flex items-end gap-1">
            {performanceData.map((data, i) => (
              <div key={i} className="flex-1 flex flex-col gap-0.5">
                <div 
                  className="w-full bg-[#F97316] rounded-t-sm" 
                  style={{ height: `${data.active * 0.8}px` }}
                />
                <div 
                  className="w-full bg-[#2A2A2A] rounded-t-sm" 
                  style={{ height: `${data.disabled * 0.5}px` }}
                />
              </div>
            ))}
          </div>
          
          {/* Month labels */}
          <div className="flex justify-between mt-1">
            {performanceData.map((data, i) => (
              <span key={i} className="text-[6px] text-[#71717A]">{data.month}</span>
            ))}
          </div>
        </div>
        
        {/* Market Dynamics */}
        <div className="bg-[#111111] rounded-lg p-3 border border-[rgba(255,255,255,0.06)]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[9px] text-[#71717A] mb-0.5">Wallet Breakdown</div>
              <div className="text-white text-[12px] font-medium">Market Dynamics</div>
            </div>
            <span className="text-[8px] text-[#71717A] bg-[#1A1A1A] px-1.5 py-0.5 rounded">
              Download Report
            </span>
          </div>
          
          {/* Period tabs */}
          <div className="flex gap-2 mb-3">
            {['Monthly', 'Weekly', 'Daily'].map((tab, i) => (
              <span 
                key={tab}
                className={`text-[8px] px-2 py-0.5 rounded ${i === 1 ? 'bg-white text-black' : 'text-[#71717A]'}`}
              >
                {tab}
              </span>
            ))}
          </div>
          
          {/* Bar chart */}
          <div className="h-[80px] flex items-end gap-2">
            {marketData.map((data, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div 
                  className={`w-full rounded-t ${i === 5 ? 'bg-[#F97316]' : 'bg-[#2A2A2A]'}`}
                  style={{ height: `${data.value}px` }}
                />
                <span className="text-[6px] text-[#71717A] mt-1">{data.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Trading Activity */}
      <div className="mt-3 bg-[#111111] rounded-lg p-3 border border-[rgba(255,255,255,0.06)]">
        <div className="flex items-center justify-between mb-2">
          <div className="text-[9px] text-[#71717A]">Recent Trades</div>
          <div className="text-white text-[11px] font-medium">Latest Trading Activity</div>
          <div className="flex gap-2">
            <span className="text-[8px] text-[#71717A] bg-[#1A1A1A] px-2 py-1 rounded flex items-center gap-1">
              💰 Deposit
            </span>
            <span className="text-[8px] text-[#71717A] bg-[#1A1A1A] px-2 py-1 rounded flex items-center gap-1">
              + New Transaction
            </span>
          </div>
        </div>
        
        {/* Table header */}
        <div className="grid grid-cols-4 gap-2 text-[8px] text-[#71717A] py-1 border-b border-[rgba(255,255,255,0.06)]">
          <span>Pair</span>
          <span>Type</span>
          <span>Amount</span>
          <span>Time</span>
        </div>
        
        {/* Table rows */}
        {tradingActivity.map((trade, i) => (
          <div key={i} className="grid grid-cols-4 gap-2 text-[9px] py-1.5 border-b border-[rgba(255,255,255,0.04)]">
            <span className="text-white">{trade.pair}</span>
            <span className={trade.type === 'Buy' ? 'text-[#22C55E]' : 'text-[#EF4444]'}>
              {trade.type}
            </span>
            <span className="text-white">{trade.amount}</span>
            <span className="text-[#71717A]">{trade.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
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
        md:px-[80px]
        lg:px-[120px]
        overflow-hidden
        bg-[#0A0A0A]
      "
    >
      {/* Orange glow at top */}
      <div 
        className="
          absolute 
          top-0 
          left-1/2 
          -translate-x-1/2
          w-[600px] 
          h-[200px]
          bg-[radial-gradient(ellipse_at_center,_rgba(249,115,22,0.25)_0%,_transparent_70%)]
          pointer-events-none
        "
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="relative z-10 max-w-6xl mx-auto"
      >
        {/* Two column layout */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          {/* Left column - Text */}
          <div className="lg:w-[40%]">
            {/* Section Label */}
            <motion.p
              variants={itemVariants}
              className="
                text-[#F97316]
                text-[12px]
                font-semibold
                tracking-[2px]
                uppercase
                mb-4
              "
            >
              DYNAMIC DASHBOARD
            </motion.p>

            {/* Heading */}
            <motion.h2
              variants={itemVariants}
              className="
                text-white
                text-[32px]
                sm:text-[36px]
                md:text-[42px]
                font-semibold
                leading-[1.15]
                mb-6
              "
            >
              Unlock Revolutionary
              <br />
              Trading Technology
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="
                text-[#A1A1AA]
                text-[14px]
                leading-relaxed
                max-w-[380px]
              "
            >
              Experience seamless trading with our advanced
              dashboard, designed to provide real-time insights
              and intuitive control over your portfolio.
            </motion.p>
          </div>

          {/* Right column - Dashboard Mockup */}
          <motion.div 
            variants={itemVariants}
            className="lg:w-[60%] w-full"
          >
            <div 
              className="
                bg-[#0D0D0D]
                rounded-2xl
                border
                border-[rgba(255,255,255,0.08)]
                overflow-hidden
                shadow-2xl
                flex
              "
            >
              <DashboardSidebar />
              <DashboardContent />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
