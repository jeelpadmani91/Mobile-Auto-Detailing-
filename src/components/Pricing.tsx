"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const packages = [
  {
    name: "Essential Wash",
    price: "$150",
    time: "60 min",
    description: "Perfect for a quick refresh",
    features: [
      "Exterior hand wash",
      "Tire & rim shine",
      "Window cleaning",
      "Dashboard wipe",
      "Air freshener",
    ],
    popular: false,
  },
  {
    name: "Full Detail",
    price: "$250",
    time: "90 min",
    description: "Most popular — full interior + exterior",
    features: [
      "Everything in Essential",
      "Full interior vacuum",
      "Leather conditioning",
      "Door jamb cleaning",
      "Trunk detail",
      "Clay bar treatment",
    ],
    popular: true,
  },
  {
    name: "Elite Ceramic",
    price: "$500–800",
    time: "3–4 hrs",
    description: "Ultimate protection for 2+ years",
    features: [
      "Everything in Full Detail",
      "Paint correction",
      "9H ceramic coating",
      "2-year protection",
      "Hydrophobic finish",
      "Maintenance kit included",
    ],
    popular: false,
  },
];

const comparison = [
  { feature: "Wait at shop", shop: "2–3 hours", us: "0 min — we come to you" },
  { feature: "Drive there", shop: "Yes + gas", us: "No — your driveway" },
  { feature: "Quality check", shop: "None", us: "You inspect first" },
  { feature: "Pay before", shop: "Yes", us: "No — pay after shine" },
  { feature: "Scheduling", shop: "Call & wait", us: "10 sec online" },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      style={{ backgroundColor: "#0A0A0B", paddingTop: 120, paddingBottom: 120 }}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-4 text-xs font-medium uppercase"
          style={{
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.1em",
            color: "#9A9A9E",
          }}
        >
          Transparent Pricing
        </motion.p>
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mb-4 max-w-[540px] font-semibold text-white"
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: "clamp(28px, 4vw, 40px)",
            lineHeight: 1.1,
          }}
        >
          No Hidden Fees. No Surprises.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
          className="mb-16 max-w-[540px]"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 18,
            lineHeight: 1.6,
            color: "#9A9A9E",
          }}
        >
          For Tesla, BMW, truck owners in Austin who hate the shop wait.
          Pick a package, book in 10 seconds.
        </motion.p>

        {/* Pricing Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: easeOut }}
              className="relative overflow-hidden rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1"
              style={{
                borderColor: pkg.popular ? "#2A7FFF" : "#232326",
                backgroundColor: "#141416",
                boxShadow: pkg.popular
                  ? "0 0 40px rgba(42,127,255,0.1)"
                  : "none",
              }}
            >
              {pkg.popular && (
                <div
                  className="absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold uppercase"
                  style={{
                    backgroundColor: "rgba(42,127,255,0.15)",
                    color: "#2A7FFF",
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "0.05em",
                  }}
                >
                  Most Popular
                </div>
              )}

              <p
                className="mb-1 text-sm font-medium"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#9A9A9E",
                }}
              >
                {pkg.name}
              </p>

              <div className="mb-1 flex items-baseline gap-1">
                <span
                  className="text-4xl font-bold text-white"
                  style={{ fontFamily: "Sora, sans-serif" }}
                >
                  {pkg.price}
                </span>
              </div>

              <p
                className="mb-6 text-xs"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#9A9A9E",
                }}
              >
                {pkg.time} · {pkg.description}
              </p>

              <div
                className="mb-6 h-[1px] w-full"
                style={{ backgroundColor: "#232326" }}
              />

              <ul className="mb-8 space-y-3">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    <Check
                      className="h-4 w-4 shrink-0"
                      style={{ color: "#00D98F" }}
                    />
                    <span style={{ color: "#fff" }}>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#book"
                className="flex w-full items-center justify-center rounded-lg py-3 text-sm font-semibold uppercase text-white transition-all duration-200 hover:scale-[1.02]"
                style={{
                  backgroundColor: pkg.popular ? "#2A7FFF" : "transparent",
                  border: pkg.popular
                    ? "none"
                    : "1px solid #232326",
                  fontFamily: "Inter, sans-serif",
                  boxShadow: pkg.popular
                    ? "0 4px 16px rgba(42,127,255,0.25)"
                    : "none",
                }}
              >
                {pkg.popular ? "Book This Package" : "Select"}
              </a>
            </motion.div>
          ))}
        </div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mt-24"
        >
          <h3
            className="mb-8 text-center text-2xl font-semibold text-white"
            style={{ fontFamily: "Sora, sans-serif" }}
          >
            Why Not the Shop?
          </h3>
          <div
            className="overflow-hidden rounded-2xl border"
            style={{ borderColor: "#232326", backgroundColor: "#141416" }}
          >
            {/* Table Header */}
            <div
              className="grid grid-cols-3 gap-2 border-b px-4 py-4 md:gap-4 md:px-6"
              style={{ borderColor: "#232326" }}
            >
              <span
                className="text-[10px] font-medium uppercase md:text-xs"
                style={{
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "0.1em",
                  color: "#9A9A9E",
                }}
              >
                Feature
              </span>
              <span
                className="text-center text-[10px] font-medium uppercase md:text-xs"
                style={{
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "0.1em",
                  color: "#9A9A9E",
                }}
              >
                Detail Shop
              </span>
              <span
                className="text-center text-[10px] font-medium uppercase md:text-xs"
                style={{
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "0.1em",
                  color: "#2A7FFF",
                }}
              >
                Austin Elite
              </span>
            </div>
            {/* Table Rows */}
            {comparison.map((row, i) => (
              <div
                key={row.feature}
                className="grid grid-cols-3 gap-2 px-4 py-3 md:gap-4 md:px-6 md:py-4"
                style={{
                  borderBottom:
                    i < comparison.length - 1 ? "1px solid #232326" : "none",
                }}
              >
                <span
                  className="text-xs text-white md:text-sm"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {row.feature}
                </span>
                <span
                  className="flex items-center justify-center gap-1 text-center text-xs md:gap-2 md:text-sm"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "#9A9A9E",
                  }}
                >
                  <X className="h-3 w-3 shrink-0 md:h-3.5 md:w-3.5" style={{ color: "#ef4444" }} />
                  <span className="hidden sm:inline">{row.shop}</span>
                  <span className="sm:hidden">{row.shop.split(" ")[0]}</span>
                </span>
                <span
                  className="flex items-center justify-center gap-1 text-center text-xs md:gap-2 md:text-sm"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "#00D98F",
                  }}
                >
                  <Check className="h-3 w-3 shrink-0 md:h-3.5 md:w-3.5" style={{ color: "#00D98F" }} />
                  <span className="hidden sm:inline">{row.us}</span>
                  <span className="sm:hidden">{row.us.split("—")[0].trim()}</span>
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
