import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Revolution from '@/components/Revolution';
import CryptoUniverse from '@/components/CryptoUniverse';
import Dashboard from '@/components/Dashboard';
import Footer from '@/components/Footer';

/**
 * Cryptolink - Main Landing Page
 * 
 * A pixel-accurate recreation of the Cryptolink crypto trading platform UI
 * Based on reference screenshots provided
 * 
 * Sections:
 * 1. Hero - Main headline with 3D floating crypto objects
 * 2. Revolution - Stock prices cards with 3D pyramid
 * 3. Crypto Universe - Ethereum cube with scrolling crypto icons
 * 4. Dashboard - Trading dashboard mockup
 * 5. Footer - Site footer with links
 * 
 * Tech stack:
 * - Next.js with TypeScript
 * - React Three Fiber for 3D graphics
 * - Framer Motion for animations
 * - Tailwind CSS for styling
 */

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] overflow-x-hidden">
      {/* Fixed header navigation */}
      <Header />
      
      {/* Hero section with 3D floating objects */}
      <Hero />
      
      {/* Revolution section with stock price cards */}
      <Revolution />
      
      {/* Crypto Universe with Ethereum cube */}
      <CryptoUniverse />
      
      {/* Dashboard mockup section */}
      <Dashboard />
      
      {/* Footer */}
      <Footer />
    </main>
  );
}
