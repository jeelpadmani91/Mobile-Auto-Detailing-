"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MobileStickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero (~500px)
      setVisible(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 md:hidden"
          style={{
            backgroundColor: "rgba(10,10,11,0.95)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            borderTop: "1px solid #232326",
          }}
        >
          <a
            href="#book"
            className="flex w-full items-center justify-center rounded-lg py-4 text-sm font-semibold uppercase text-white"
            style={{
              backgroundColor: "#2A7FFF",
              fontFamily: "Inter, sans-serif",
              boxShadow: "0 -4px 24px rgba(42,127,255,0.3)",
            }}
          >
            Book My Detail — $25 Off
          </a>
          <p
            className="mt-2 text-center text-xs"
            style={{
              fontFamily: "Inter, sans-serif",
              color: "#555",
            }}
          >
            2 slots left today · Pay after shine
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
