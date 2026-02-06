import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EthTown — Step into the Future of Sustainability",
  description:
    "Track, measure, and reduce your environmental impact with tools built for a greener tomorrow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased bg-[#0A0A0A] text-[#FAFAFA]`}>
        {children}
      </body>
    </html>
  );
}
