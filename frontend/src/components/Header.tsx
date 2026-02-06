'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

/**
 * Header Component
 * 
 * Navigation bar with glass morphism effect
 * Based on reference screenshot 1 - top navigation
 * 
 * Specs:
 * - Height: 56px
 * - Background: rgba(10, 10, 10, 0.8) with backdrop blur
 * - Border radius: 9999px (pill shape)
 * - Max width: ~720px centered
 * - Font size: 14px for nav items
 */

interface NavItem {
  label: string;
  href: string;
}

const navItems: NavItem[] = [
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'About us', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Track scroll position for header background opacity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ 
        duration: 0.6, 
        ease: [0.22, 0.8, 0.16, 1], // Custom easing matching the design
        delay: 0.1 
      }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-[720px] px-4"
    >
      <nav
        className={`
          flex items-center justify-between
          px-4 py-2
          rounded-full
          border border-[rgba(255,255,255,0.1)]
          transition-all duration-300
          ${isScrolled 
            ? 'bg-[rgba(10,10,10,0.95)] backdrop-blur-xl' 
            : 'bg-[rgba(10,10,10,0.8)] backdrop-blur-md'
          }
        `}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          {/* Orange diamond icon */}
          <div className="w-8 h-8 relative">
            <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
              <path
                d="M16 2L28 16L16 30L4 16L16 2Z"
                fill="url(#logo-gradient)"
                className="transition-all duration-300 group-hover:filter group-hover:brightness-110"
              />
              <defs>
                <linearGradient id="logo-gradient" x1="4" y1="2" x2="28" y2="30">
                  <stop offset="0%" stopColor="#F97316" />
                  <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight">
            Cryptolink
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="
                px-3 py-2
                text-sm text-[#A1A1AA]
                hover:text-white
                transition-colors duration-200
                rounded-lg
                hover:bg-[rgba(255,255,255,0.05)]
              "
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Start Trading Button */}
        <div className="hidden md:block">
          <button
            className="
              px-4 py-2
              text-sm font-medium
              text-white
              bg-transparent
              border border-[rgba(255,255,255,0.2)]
              rounded-full
              hover:bg-[rgba(255,255,255,0.1)]
              hover:border-[rgba(255,255,255,0.3)]
              transition-all duration-200
            "
          >
            Start Trading
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-white"
          aria-label="Toggle menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {isMobileMenuOpen ? (
              <path d="M6 6L18 18M6 18L18 6" />
            ) : (
              <path d="M4 6H20M4 12H20M4 18H20" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="
              md:hidden
              mt-2
              p-4
              rounded-2xl
              bg-[rgba(10,10,10,0.95)]
              backdrop-blur-xl
              border border-[rgba(255,255,255,0.1)]
            "
          >
            {navItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Link
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="
                    block py-3 px-4
                    text-[#A1A1AA]
                    hover:text-white
                    transition-colors
                    rounded-lg
                    hover:bg-[rgba(255,255,255,0.05)]
                  "
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
            <button
              className="
                w-full mt-4
                px-4 py-3
                text-sm font-medium
                text-white
                bg-gradient-to-r from-[#F97316] to-[#EA580C]
                rounded-full
              "
            >
              Start Trading
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
