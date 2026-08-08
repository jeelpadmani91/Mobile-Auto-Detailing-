"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Before/After", href: "#gallery" },
  { label: "Pricing", href: "#pricing" },
  { label: "Reviews", href: "#reviews" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          height: 72,
          backgroundColor: scrolled
            ? "rgba(10,10,11,0.85)"
            : "rgba(10,10,11,0.6)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: scrolled ? "1px solid #232326" : "1px solid transparent",
        }}
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1">
            <span
              className="text-xl font-bold tracking-tight text-white"
              style={{ fontFamily: "Sora, sans-serif" }}
            >
              Austin Elite
            </span>
            <span
              className="inline-block h-[6px] w-[6px] rounded-full"
              style={{ backgroundColor: "#2A7FFF" }}
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-sm font-medium transition-opacity duration-200"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 14,
                  opacity: 0.7,
                  color: "#fff",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.opacity = "1";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.opacity = "0.7";
                }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#book"
            className="hidden items-center justify-center rounded-lg px-5 text-sm font-semibold text-white transition-all duration-200 md:flex hover:scale-[1.02]"
            style={{
              height: 44,
              backgroundColor: "#2A7FFF",
              fontFamily: "Inter, sans-serif",
              fontSize: 14,
              boxShadow: "0 4px 16px rgba(42,127,255,0.2)",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.backgroundColor = "#1A6FE8";
              (e.target as HTMLElement).style.boxShadow =
                "0 8px 24px rgba(42,127,255,0.3)";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.backgroundColor = "#2A7FFF";
              (e.target as HTMLElement).style.boxShadow =
                "0 4px 16px rgba(42,127,255,0.2)";
            }}
          >
            BOOK NOW
          </a>

          {/* Mobile Hamburger */}
          <button
            className="flex items-center justify-center md:hidden"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 text-white" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/60"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 z-[70] flex h-full w-[280px] flex-col p-8"
              style={{ backgroundColor: "#141416" }}
            >
              <button
                className="mb-12 self-end"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-6 w-6 text-white" />
              </button>
              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium text-white/80 transition-colors hover:text-white"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <a
                href="#book"
                onClick={() => setIsOpen(false)}
                className="mt-auto flex items-center justify-center rounded-lg py-3 text-sm font-semibold uppercase text-white"
                style={{
                  backgroundColor: "#2A7FFF",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Book Now
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
