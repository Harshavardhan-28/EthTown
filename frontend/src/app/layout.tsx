import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Cryptolink - Step into the Future of Crypto Trading",
  description: "Maximize your potential with a powerful platform built to shape the future of digital trading.",
  keywords: ["crypto", "trading", "bitcoin", "ethereum", "blockchain"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased bg-[#0A0A0A]`}>
        {children}
      </body>
    </html>
  );
}
