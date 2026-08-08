"use client";

import { motion } from "framer-motion";
import { Check, Sparkles, Droplets, Wind, Eye } from "lucide-react";
import Image from "next/image";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const included = [
  { icon: Sparkles, text: "Full interior vacuum & wipe" },
  { icon: Droplets, text: "Hand wash exterior" },
  { icon: Wind, text: "Tire & rim shine" },
  { icon: Eye, text: "Window cleaning inside & out" },
  { icon: Check, text: "Dashboard & console detail" },
  { icon: Check, text: "Door jamb cleaning" },
];

export default function OfferClarity() {
  return (
    <section
      style={{
        backgroundColor: "#141416",
        paddingTop: 120,
        paddingBottom: 120,
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="relative overflow-hidden rounded-2xl border"
            style={{ borderColor: "#232326" }}
          >
            <div className="aspect-[4/3] relative">
              <Image
                src="https://images.pexels.com/photos/6873185/pexels-photo-6873185.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=750&w=1000"
                alt="Professional detailer cleaning car interior leather seats in Austin TX"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Price Badge */}
            <div
              className="absolute bottom-4 left-4 rounded-lg px-4 py-2"
              style={{ backgroundColor: "rgba(10,10,11,0.9)", backdropFilter: "blur(8px)" }}
            >
              <p
                className="text-xs font-medium uppercase"
                style={{
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "0.05em",
                  color: "#9A9A9E",
                }}
              >
                Starting from
              </p>
              <p
                className="text-2xl font-bold text-white"
                style={{ fontFamily: "Sora, sans-serif" }}
              >
                $150
              </p>
            </div>
          </motion.div>

          {/* Right: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
          >
            <p
              className="mb-4 text-xs font-medium uppercase"
              style={{
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.1em",
                color: "#9A9A9E",
              }}
            >
              What You Get
            </p>

            <h2
              className="mb-6 font-semibold text-white"
              style={{
                fontFamily: "Sora, sans-serif",
                fontSize: "clamp(28px, 4vw, 40px)",
                lineHeight: 1.1,
              }}
            >
              Mobile Detail + Ceramic That Comes to You
            </h2>

            <p
              className="mb-4"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                lineHeight: 1.7,
                color: "#9A9A9E",
              }}
            >
              <strong className="text-white">For:</strong> Tesla, BMW, truck
              owners in Austin who hate wasting a Saturday at the detail shop.
            </p>
            <p
              className="mb-8"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                lineHeight: 1.7,
                color: "#9A9A9E",
              }}
            >
              <strong className="text-white">Not for:</strong> Anyone looking for
              a $30 drive-through car wash. We&apos;re a premium mobile detail
              service — every car gets 60–90 minutes of focused attention.
            </p>

            {/* What's Included */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {included.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 text-sm"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  <item.icon
                    className="h-4 w-4 shrink-0"
                    style={{ color: "#2A7FFF" }}
                  />
                  <span className="text-white">{item.text}</span>
                </div>
              ))}
            </div>

            <p
              className="mb-6 text-sm"
              style={{
                fontFamily: "Inter, sans-serif",
                color: "#9A9A9E",
              }}
            >
              <strong className="text-white">$150–$800</strong> depending on
              service level. Full pricing visible above — no &quot;contact us for
              quote&quot; games.
            </p>

            <a
              href="#book"
              className="inline-flex items-center justify-center rounded-lg px-8 py-4 text-sm font-semibold uppercase text-white transition-all duration-200 hover:scale-[1.02]"
              style={{
                backgroundColor: "#2A7FFF",
                fontFamily: "Inter, sans-serif",
                boxShadow: "0 8px 32px rgba(42,127,255,0.25)",
              }}
            >
              Book My Detail — 10 Sec
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
