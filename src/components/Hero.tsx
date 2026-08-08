"use client";

import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay,
      ease: easeOut,
    },
  }),
};

function HeroContent() {
  const searchParams = useSearchParams();
  const utm = searchParams.get("utm_source");
  const isInstagram = utm === "instagram";

  return (
    <section className="relative overflow-hidden" style={{ backgroundColor: "#0A0A0B" }}>
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.pexels.com/photos/14231684/pexels-photo-14231684.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
          alt="Professional detailing a black luxury car with polishing machine"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(10,10,11,0.95) 0%, rgba(10,10,11,0.8) 50%, rgba(10,10,11,0.5) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, transparent 60%, #0A0A0B 100%)",
          }}
        />
      </div>

      <div
        className="relative z-10 mx-auto flex max-w-[1200px] flex-col justify-center px-6"
        style={{ paddingTop: 160, paddingBottom: 120 }}
      >
        {/* UTM-dynamic badge */}
        {isInstagram && (
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2"
            style={{
              borderColor: "#2A7FFF",
              backgroundColor: "rgba(42,127,255,0.1)",
            }}
          >
            <span
              className="text-xs font-medium uppercase tracking-widest"
              style={{ color: "#2A7FFF", fontFamily: "Inter, sans-serif" }}
            >
              From Instagram — $25 Off Today
            </span>
          </motion.div>
        )}

        {/* Small Label */}
        <motion.p
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mb-4 text-xs font-medium uppercase"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 12,
            letterSpacing: "0.1em",
            color: "#9A9A9E",
          }}
        >
          Mobile Auto Detailing · Austin, TX
        </motion.p>

        {/* Headline */}
        <motion.h1
          custom={0.1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="max-w-[720px] font-bold text-white"
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: "clamp(36px, 5vw, 64px)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          Showroom Shine at Your Doorstep in 90 Mins
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={0.2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 max-w-[540px]"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "clamp(16px, 2vw, 18px)",
            lineHeight: 1.6,
            color: "#9A9A9E",
          }}
        >
          Mobile detailing for busy owners in Austin — We come to your driveway,
          you pay after shine. No shop wait, no wasted Saturday.
        </motion.p>

        {/* CTA Group */}
        <motion.div
          custom={0.3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#book"
            className="group inline-flex items-center justify-center rounded-lg px-8 py-4 text-base font-semibold uppercase text-white transition-all duration-200 hover:scale-[1.02]"
            style={{
              backgroundColor: "#2A7FFF",
              fontFamily: "Inter, sans-serif",
              fontSize: 16,
              boxShadow: "0 8px 32px rgba(42,127,255,0.3)",
            }}
          >
            Book in 10 Sec — See Times
            <svg
              className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
          <a
            href="tel:+15125551234"
            className="inline-flex items-center gap-2 px-6 py-4 text-sm font-medium text-white/70 transition-colors hover:text-white"
            style={{ fontFamily: "Inter, sans-serif" }}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Or Call (512) 555-1234
          </a>
        </motion.div>

        {/* Urgency - real */}
        <motion.p
          custom={0.4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 flex items-center gap-2 text-sm"
          style={{ fontFamily: "Inter, sans-serif", color: "#9A9A9E" }}
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: "#00D98F" }}
          />
          <span>
            2 slots left today in Austin
          </span>
        </motion.p>
      </div>
    </section>
  );
}

export default function Hero() {
  return (
    <Suspense
      fallback={
        <section
          className="flex items-center justify-center"
          style={{
            height: "80vh",
            backgroundColor: "#0A0A0B",
          }}
        />
      }
    >
      <HeroContent />
    </Suspense>
  );
}
