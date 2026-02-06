"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * DashboardSection — "Dynamic Dashboard" showcase.
 *
 * Layout (1440px baseline):
 * - Section label: "DYNAMIC DASHBOARD" — 13px, green, uppercase, letter-spacing 3px
 * - Heading: "Unlock Powerful Sustainability Insights" — 44px, bold
 * - Right side subtitle text — 15px, muted
 * - Dashboard mockup card with:
 *   - Left sidebar: Navigation items (Dashboard, Carbon, Emissions, Energy, Analytics, Projects, Settings, Rewards, Appearance, System)
 *   - Main area: "Sustainability Overview" header with search bar
 *   - "Carbon Reduction" chart (line chart with green accent)
 *   - "Energy Metrics" bar chart (green bars)
 *   - "Latest Impact Activity" table at bottom
 *
 * Animation specs:
 * - Section entrance: viewport-triggered, opacity 0→1, translateY 40→0, 800ms, cubic-bezier(.2,.8,.2,1)
 * - Dashboard card: scale 0.95→1, opacity 0→1, 1000ms, delay 200ms
 * - Chart lines animate via stroke-dashoffset: 1000→0, 1500ms, ease-in-out, delay 800ms
 */

// Sidebar navigation items matching the screenshot
const sidebarItems = {
  main: [
    { label: "Dashboard", icon: "grid", active: true },
    { label: "Carbon", icon: "wallet" },
    { label: "Emissions", icon: "arrows" },
    { label: "Energy", icon: "chart" },
    { label: "Analytics", icon: "pie", badge: "NEW" },
    { label: "Projects", icon: "trending", badge: "NEW" },
  ],
  other: [
    { label: "Settings", icon: "settings" },
    { label: "Rewards", icon: "star" },
    { label: "Appearance", icon: "palette" },
    { label: "System", icon: "monitor" },
  ],
};

// Simple SVG icon components for sidebar
function SidebarIcon({ type }: { type: string }) {
  const iconMap: Record<string, React.ReactNode> = {
    grid: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <rect x="1" y="1" width="6" height="6" rx="1" />
        <rect x="9" y="1" width="6" height="6" rx="1" />
        <rect x="1" y="9" width="6" height="6" rx="1" />
        <rect x="9" y="9" width="6" height="6" rx="1" />
      </svg>
    ),
    wallet: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="4" width="12" height="9" rx="2" />
        <path d="M2 6h12" />
        <circle cx="11" cy="9" r="1" fill="currentColor" />
      </svg>
    ),
    arrows: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 6l4-4 4 4M4 10l4 4 4-4" />
      </svg>
    ),
    chart: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 14l4-5 3 2 5-7" />
      </svg>
    ),
    pie: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="8" cy="8" r="6" />
        <path d="M8 2v6h6" />
      </svg>
    ),
    trending: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M2 12l4-4 3 2 5-6" />
        <path d="M10 4h4v4" />
      </svg>
    ),
    settings: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="8" cy="8" r="2" />
        <path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.5 1.5M11.5 11.5L13 13M3 13l1.5-1.5M11.5 4.5L13 3" />
      </svg>
    ),
    star: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M8 1l2 5h5l-4 3 1.5 5L8 11l-4.5 3L5 9 1 6h5z" />
      </svg>
    ),
    palette: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="8" cy="8" r="6" />
        <circle cx="6" cy="6" r="1" fill="currentColor" />
        <circle cx="10" cy="6" r="1" fill="currentColor" />
        <circle cx="6" cy="10" r="1" fill="currentColor" />
      </svg>
    ),
    monitor: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="12" height="8" rx="1" />
        <path d="M5 14h6M8 10v4" />
      </svg>
    ),
  };

  return <span className="w-4 h-4 flex items-center justify-center">{iconMap[type] || iconMap.grid}</span>;
}

// Line chart SVG for Performance Insights
function PerformanceChart() {
  return (
    <svg viewBox="0 0 400 120" className="w-full h-full" preserveAspectRatio="none">
      {/* Grid lines */}
      {[0, 30, 60, 90, 120].map((y) => (
        <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#27272A" strokeWidth="0.5" />
      ))}
      {/* Orange line chart (main trend) */}
      <path
        d="M0,100 C30,95 60,80 100,70 C140,60 170,65 200,50 C230,35 260,40 300,25 C340,15 370,20 400,10"
        fill="none"
        stroke="#10B981"
        strokeWidth="2"
        strokeLinecap="round"
        style={{
          strokeDasharray: 1000,
          strokeDashoffset: 0,
          animation: "draw-line 2s ease-in-out",
        }}
      />
      {/* Gradient fill under line */}
      <path
        d="M0,100 C30,95 60,80 100,70 C140,60 170,65 200,50 C230,35 260,40 300,25 C340,15 370,20 400,10 L400,120 L0,120 Z"
        fill="url(#orangeGradient)"
        opacity="0.15"
      />
      {/* Secondary muted line */}
      <path
        d="M0,90 C40,85 80,88 120,82 C160,76 200,80 240,75 C280,70 320,72 360,68 L400,65"
        fill="none"
        stroke="#3F3F46"
        strokeWidth="1"
        strokeDasharray="4,4"
      />
      <defs>
        <linearGradient id="orangeGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Bar chart SVG for Market Dynamics
function MarketChart() {
  const bars = [45, 60, 55, 80, 70, 40, 90]; // relative heights (%)
  const days = ["Mon", "Wed", "Thu", "Fr", "Sa", "Su"];

  return (
    <svg viewBox="0 0 200 120" className="w-full h-full" preserveAspectRatio="none">
      {bars.map((h, i) => (
        <rect
          key={i}
          x={10 + i * 28}
          y={120 - h}
          width="18"
          height={h}
          rx="3"
          fill={i === bars.length - 1 ? "#10B981" : "#3F3F46"}
          opacity={i === bars.length - 1 ? 1 : 0.8}
        />
      ))}
    </svg>
  );
}

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1, ease: [0.2, 0.8, 0.2, 1] as const, delay: 0.2 },
  },
};

export default function DashboardSection() {
  return (
    <section
      className="relative w-full py-[120px] px-6 md:px-[80px] overflow-hidden"
      id="infrastructure"
    >
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full
                      bg-[radial-gradient(circle,rgba(16,185,129,0.06)_0%,transparent_70%)]
                      pointer-events-none" />

      <motion.div
        className="max-w-[1200px] mx-auto"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-16">
          <div>
            <p className="section-label mb-4">DYNAMIC DASHBOARD</p>
            <h2 className="text-[36px] md:text-[44px] font-bold leading-[1.1] tracking-tight max-w-[500px]">
              Unlock Powerful
              <br />
              Sustainability Insights
            </h2>
          </div>
          <p className="text-[15px] leading-[1.7] text-[var(--text-secondary)] max-w-[380px] lg:mt-8">
            Monitor your environmental impact with our advanced dashboard, designed to provide real-time insights
            and intuitive control over your sustainability goals.
          </p>
        </div>

        {/* Dashboard mockup */}
        <motion.div
          className="relative rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]
                     shadow-[var(--shadow-heavy)] overflow-hidden"
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Top orange accent line on card */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[1px]
                          bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent
                          opacity-60" />

          <div className="flex min-h-[480px]">
            {/* Sidebar */}
            <div className="hidden md:flex flex-col w-[200px] border-r border-[var(--border)] p-4">
              {/* Logo area */}
              <div className="flex items-center gap-2 px-2 mb-6">
                <div className="w-5 h-5">
                  <svg width="20" height="20" viewBox="0 0 28 28" fill="var(--primary)">
                    <path d="M14 6L22 14L14 22L6 14L14 6Z" />
                  </svg>
                </div>
                <span className="text-[13px] font-semibold text-[var(--text)]">EthTown</span>
              </div>

              {/* Main nav */}
              <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] px-2 mb-2">Main</p>
              <div className="flex flex-col gap-0.5">
                {sidebarItems.main.map((item) => (
                  <button
                    key={item.label}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] font-medium transition-colors
                      ${item.active
                        ? "bg-[var(--surface)] text-[var(--text)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[var(--surface)]"
                      }`}
                  >
                    <SidebarIcon type={item.icon} />
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="ml-auto text-[9px] bg-[var(--primary)] text-white px-1.5 py-0.5 rounded-full font-bold">
                        {item.badge}
                      </span>
                    )}
                  </button>
                ))}
              </div>

              {/* Other section */}
              <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)] px-2 mb-2 mt-6">Other</p>
              <div className="flex flex-col gap-0.5">
                {sidebarItems.other.map((item) => (
                  <button
                    key={item.label}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[12px] font-medium
                               text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[var(--surface)]
                               transition-colors"
                  >
                    <SidebarIcon type={item.icon} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main content area */}
            <div className="flex-1 p-5">
              {/* Top bar */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[16px] font-semibold text-[var(--text)]">Sustainability Overview</h3>
                <div className="flex items-center gap-3">
                  {/* Search bar */}
                  <div className="hidden sm:flex items-center gap-2 bg-[var(--surface)] rounded-lg px-3 py-1.5 border border-[var(--border)]">
                    <svg width="14" height="14" fill="none" stroke="var(--text-muted)" strokeWidth="1.5" viewBox="0 0 16 16">
                      <circle cx="7" cy="7" r="5" />
                      <path d="M11 11l3 3" />
                    </svg>
                    <span className="text-[11px] text-[var(--text-muted)]">Search</span>
                  </div>
                  <button className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] bg-[var(--surface)] px-3 py-1.5 rounded-lg border border-[var(--border)]">
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 16 16">
                      <path d="M2 4h12M4 8h8M6 12h4" />
                    </svg>
                    Filters
                  </button>
                  <button className="flex items-center gap-1.5 text-[11px] text-[var(--text-muted)] bg-[var(--surface)] px-3 py-1.5 rounded-lg border border-[var(--border)]">
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 16 16">
                      <path d="M2 2h5v5H2zM9 2h5v5H9zM2 9h5v5H2zM9 9h5v5H9z" />
                    </svg>
                    Customize
                  </button>
                </div>
              </div>

              {/* Charts row */}
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                {/* Performance Insights — takes 3 cols */}
                <div className="lg:col-span-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Carbon Analytics</p>
                      <h4 className="text-[14px] font-semibold text-[var(--text)]">Carbon Reduction</h4>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-[var(--text-muted)] bg-[var(--surface)] px-2 py-1 rounded">Source 1</span>
                      <span className="text-[10px] text-[var(--text-muted)] bg-[var(--surface)] px-2 py-1 rounded">USD</span>
                    </div>
                  </div>
                  {/* Time filter tabs */}
                  <div className="flex items-center gap-2 mb-3">
                    {["12 months", "6 months", "30 days", "7 days", "24 hours"].map((t, i) => (
                      <button
                        key={t}
                        className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                          i === 0
                            ? "bg-[var(--surface)] text-[var(--text)]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                    <div className="ml-auto flex items-center gap-2">
                      <span className="flex items-center gap-1 text-[9px] text-[var(--primary)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary)]" />
                        Active
                      </span>
                      <span className="flex items-center gap-1 text-[9px] text-[var(--text-muted)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-muted)]" />
                        Disabled
                      </span>
                    </div>
                  </div>
                  {/* Chart */}
                  <div className="h-[140px]">
                    <PerformanceChart />
                  </div>
                  {/* Month labels */}
                  <div className="flex justify-between mt-1 px-2">
                    {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
                      <span key={m} className="text-[8px] text-[var(--text-muted)]">{m}</span>
                    ))}
                  </div>
                </div>

                {/* Market Dynamics — takes 2 cols */}
                <div className="lg:col-span-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Resource Breakdown</p>
                      <h4 className="text-[14px] font-semibold text-[var(--text)]">Energy Metrics</h4>
                    </div>
                    <button className="text-[10px] text-[var(--primary)] hover:underline">Download Report</button>
                  </div>
                  {/* Period tabs */}
                  <div className="flex items-center gap-2 mb-3">
                    {["Monthly", "Weekly", "Daily"].map((t, i) => (
                      <button
                        key={t}
                        className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                          i === 1
                            ? "bg-[var(--surface)] text-[var(--text)]"
                            : "text-[var(--text-muted)]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                  {/* Bar chart */}
                  <div className="h-[140px]">
                    <MarketChart />
                  </div>
                  <div className="flex justify-between mt-1 px-2">
                    {["Mon", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                      <span key={d} className="text-[8px] text-[var(--text-muted)]">{d}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Latest Trading Activity */}
              <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Recent Activity</p>
                    <h4 className="text-[14px] font-semibold text-[var(--text)]">Latest Impact Activity</h4>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="flex items-center gap-1.5 text-[10px] text-[var(--text-muted)] bg-[var(--surface)] px-3 py-1.5 rounded-lg border border-[var(--border)]">
                      <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 16 16">
                        <path d="M8 2v12M2 8h12" />
                      </svg>
                      Offset
                    </button>
                    <button className="flex items-center gap-1.5 text-[10px] text-[var(--text)] bg-[var(--surface)] px-3 py-1.5 rounded-lg border border-[var(--border)]">
                      + New Record
                    </button>
                  </div>
                </div>
                {/* Table header */}
                <div className="grid grid-cols-4 text-[9px] text-[var(--text-muted)] uppercase tracking-wider pb-2 border-b border-[var(--border)]">
                  <span>Resource</span>
                  <span>Amount</span>
                  <span>Value</span>
                  <span>Status</span>
                </div>
                {/* Sample rows */}
                {[
                  { asset: "CO2", name: "Carbon Offset", amount: "12.5 tons", value: "$1,423.00", status: "Verified", color: "#10B981" },
                  { asset: "ENR", name: "Clean Energy", amount: "850 kWh", value: "$3,245.00", status: "Pending", color: "#06B6D4" },
                  { asset: "H2O", name: "Water Saved", amount: "4,500 L", value: "$4,521.00", status: "Verified", color: "#3B82F6" },
                ].map((row) => (
                  <div key={row.asset} className="grid grid-cols-4 text-[11px] py-2.5 border-b border-[var(--border)] last:border-0 items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold" style={{ backgroundColor: row.color + "22", color: row.color }}>
                        {row.asset[0]}
                      </div>
                      <div>
                        <span className="text-[var(--text)] font-medium">{row.name}</span>
                      </div>
                    </div>
                    <span className="text-[var(--text)]">{row.amount}</span>
                    <span className="text-[var(--text)]">{row.value}</span>
                    <span className={`text-[10px] font-medium ${row.status === "Verified" ? "text-green-500" : "text-yellow-500"}`}>
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
