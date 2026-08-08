"use client";

import { motion } from "framer-motion";
import { CalendarCheck, MapPin, CreditCard } from "lucide-react";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const steps = [
  {
    icon: CalendarCheck,
    number: "01",
    title: "Pick Your Time",
    description: "10 seconds — choose your service, pick a slot that works. Morning, afternoon, or weekend.",
  },
  {
    icon: MapPin,
    number: "02",
    title: "We Come to You",
    description: "Our van arrives at your driveway, office, or anywhere in Austin. You don't move.",
  },
  {
    icon: CreditCard,
    number: "03",
    title: "Pay After Shine",
    description: "Inspect the result first. Happy? Pay. Not satisfied? We redo it. Zero risk.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="services"
      style={{ backgroundColor: "#141416", paddingTop: 120, paddingBottom: 120 }}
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
          How It Works
        </motion.p>
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mb-16 max-w-[540px] font-semibold text-white"
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: "clamp(28px, 4vw, 40px)",
            lineHeight: 1.1,
          }}
        >
          3 Steps. 10 Seconds. Done.
        </motion.h2>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15, ease: easeOut }}
              className="relative rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1"
              style={{
                borderColor: "#232326",
                backgroundColor: "#0A0A0B",
              }}
            >
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div
                  className="absolute right-0 top-1/2 hidden h-[1px] w-8 translate-x-full md:block"
                  style={{ backgroundColor: "#232326" }}
                />
              )}

              {/* Icon */}
              <div
                className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ backgroundColor: "rgba(42,127,255,0.1)" }}
              >
                <step.icon className="h-6 w-6" style={{ color: "#2A7FFF" }} />
              </div>

              {/* Step Number */}
              <p
                className="mb-2 text-xs font-medium uppercase"
                style={{
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "0.1em",
                  color: "#2A7FFF",
                }}
              >
                Step {step.number}
              </p>

              {/* Title */}
              <h3
                className="mb-3 text-xl font-semibold text-white"
                style={{ fontFamily: "Sora, sans-serif" }}
              >
                {step.title}
              </h3>

              {/* Description */}
              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#9A9A9E",
                  lineHeight: 1.7,
                }}
              >
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
