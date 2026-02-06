"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

/**
 * Header — sticky navigation bar matching EthTown design.
 * Glass-morphism background with rounded-full pill shape.
 * Nav items: Solutions, Impact, About us, FAQ, Contact
 * CTA: "Get Started" button with green fill.
 *
 * Animation spec:
 * - Header entrance: opacity 0→1, translateY -20→0, 600ms, cubic-bezier(.2,.8,.2,1), delay 200ms
 * - Nav link hover: color transition 200ms ease
 * - CTA hover: background lighten 150ms ease
 */

const navLinks = [
  { label: "Solutions", href: "#infrastructure" },
  { label: "Impact", href: "#impact" },
  { label: "About us", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
    >
      <nav
        className={`
          flex items-center justify-between w-full max-w-[900px]
          px-6 py-3 rounded-full transition-all duration-300
          ${scrolled
            ? "bg-[rgba(24,24,27,0.85)] backdrop-blur-xl border border-[var(--glass-border)] shadow-lg"
            : "bg-[rgba(24,24,27,0.6)] backdrop-blur-md border border-[rgba(63,63,70,0.3)]"
          }
        `}
        role="navigation"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 shrink-0" aria-label="EthTown Home">
          {/* Orange diamond icon */}
          <div className="w-7 h-7 relative flex items-center justify-center">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect
                x="4" y="4" width="20" height="20" rx="4"
                transform="rotate(0 14 14)"
                fill="var(--primary)"
                opacity="0.15"
              />
              <path
                d="M14 6L22 14L14 22L6 14L14 6Z"
                fill="var(--primary)"
              />
              <path
                d="M14 10L18 14L14 18L10 14L14 10Z"
                fill="var(--bg)"
                opacity="0.3"
              />
            </svg>
          </div>
          <span className="text-[15px] font-semibold text-[var(--text)] tracking-tight">
            EthTown
          </span>
        </a>

        {/* Desktop nav links — 14px, medium weight, zinc-400 default */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors duration-200 font-medium"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#start"
            className="hidden md:inline-flex items-center px-5 py-2 text-[13px] font-semibold
                       rounded-full bg-transparent border border-[var(--border-light)]
                       text-[var(--text)] hover:bg-[var(--surface)] transition-all duration-200"
          >
            Get Started
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--text)]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute top-full left-4 right-4 mt-2 p-6 rounded-2xl glass md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-[15px] text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#start"
                className="inline-flex items-center justify-center px-5 py-2.5 text-[14px] font-semibold
                           rounded-full border border-[var(--border-light)] text-[var(--text)]
                           hover:bg-[var(--surface)] transition-all duration-200 mt-2"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
