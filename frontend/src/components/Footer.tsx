'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

/**
 * Footer Component
 * 
 * Simple footer with branding and links
 * Matches dark theme of the site
 */

const footerLinks = {
  Product: ['Features', 'Pricing', 'Security', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press'],
  Resources: ['Documentation', 'Help Center', 'API', 'Status'],
  Legal: ['Privacy', 'Terms', 'Cookies', 'Licenses'],
};

export default function Footer() {
  return (
    <footer className="relative w-full bg-[#0A0A0A] border-t border-[rgba(255,255,255,0.06)]">
      <div className="max-w-6xl mx-auto px-6 md:px-[80px] py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 relative">
                <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                  <path
                    d="M16 2L28 16L16 30L4 16L16 2Z"
                    fill="url(#footer-logo-gradient)"
                  />
                  <defs>
                    <linearGradient id="footer-logo-gradient" x1="4" y1="2" x2="28" y2="30">
                      <stop offset="0%" stopColor="#F97316" />
                      <stop offset="100%" stopColor="#EA580C" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <span className="text-white font-semibold text-lg">Cryptolink</span>
            </Link>
            <p className="text-[#71717A] text-[13px] leading-relaxed max-w-[200px]">
              The future of crypto trading starts here.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white text-[13px] font-medium mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-[#71717A] text-[13px] hover:text-white transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-[rgba(255,255,255,0.06)]">
          <p className="text-[#71717A] text-[12px] mb-4 md:mb-0">
            © 2026 Cryptolink. All rights reserved.
          </p>
          
          {/* Social links */}
          <div className="flex items-center gap-4">
            {['Twitter', 'Discord', 'GitHub', 'LinkedIn'].map((social) => (
              <Link
                key={social}
                href="#"
                className="text-[#71717A] text-[12px] hover:text-white transition-colors"
              >
                {social}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
