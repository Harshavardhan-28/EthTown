"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Footer — Site footer with links and branding.
 *
 * Layout: Simple footer with logo, nav links, and copyright.
 * Matches the dark theme with subtle border at top.
 */

const footerLinks = [
  {
    title: "Product",
    links: ["Carbon Tracker", "Analytics", "Marketplace", "Reports", "API"],
  },
  {
    title: "Company",
    links: ["About us", "Careers", "Press", "Blog", "Contact"],
  },
  {
    title: "Resources",
    links: ["Documentation", "Help Center", "Community", "Status", "FAQ"],
  },
  {
    title: "Legal",
    links: ["Terms", "Privacy", "Cookies", "Licenses", "Compliance"],
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-[var(--border)] bg-[var(--bg)]">
      {/* Top orange accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[1px]
                      bg-gradient-to-r from-transparent via-[var(--primary)] to-transparent opacity-40" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-[80px] py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <svg width="24" height="24" viewBox="0 0 28 28" fill="var(--primary)">
                <path d="M14 6L22 14L14 22L6 14L14 6Z" />
              </svg>
              <span className="text-[15px] font-semibold text-[var(--text)]">EthTown</span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-[1.6] max-w-[200px]">
              Building a sustainable future, one metric at a time.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] font-semibold text-[var(--text)] mb-3">{col.title}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[12px] text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between mt-12 pt-6 border-t border-[var(--border)]">
          <p className="text-[12px] text-[var(--text-muted)]">
            © 2026 EthTown. All rights reserved.
          </p>
          <div className="flex items-center gap-4 mt-3 md:mt-0">
            {/* Social icons */}
            {["Twitter", "Discord", "GitHub", "LinkedIn"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
                aria-label={social}
              >
                <div className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center
                              hover:border-[var(--border-light)] transition-colors">
                  <span className="text-[10px] font-semibold">{social[0]}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
