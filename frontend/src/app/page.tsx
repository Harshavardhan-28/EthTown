"use client";

import dynamic from "next/dynamic";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import DashboardSection from "@/components/DashboardSection";
import Footer from "@/components/Footer";

// Dynamic imports for sections with 3D content (avoid SSR issues with Three.js)
const CryptoUniverseSection = dynamic(
  () => import("@/components/CryptoUniverseSection"),
  { ssr: false }
);

const DigitalTradingSection = dynamic(
  () => import("@/components/DigitalTradingSection"),
  { ssr: false }
);

/**
 * Main page — EthTown landing page.
 *
 * Section order:
 * 1. Header (sticky nav)
 * 2. Hero — "Step into the Future of Sustainability" + 3D floating objects
 * 3. Dashboard — "Unlock Powerful Sustainability Insights" + dashboard mockup
 * 4. Eco Initiatives — "Global Sustainability Network" + Earth globe + ticker
 * 5. Sustainability Metrics — "Setting a New Standard" + impact cards + 3D sprout
 * 6. Footer
 */
export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--bg)] overflow-hidden">
      <Header />
      <main>
        <HeroSection />
        <DashboardSection />
        <CryptoUniverseSection />
        <DigitalTradingSection />
      </main>
      <Footer />
    </div>
  );
}
