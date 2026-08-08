"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const faqs = [
  {
    q: "What if it rains?",
    a: "We reschedule for free — same week, your choice of time. No fee, no hassle. Austin weather won't cost you a thing.",
  },
  {
    q: "How long does it take?",
    a: "Essential Wash is 60 min. Full Detail is 90 min. Ceramic Coating is 3–4 hours. We're fast because this is all we do — no side jobs.",
  },
  {
    q: "Do I need to be home?",
    a: "Nope. Just leave your car accessible and we'll handle the rest. We'll text you before/after photos when done. Many clients book while they're at work.",
  },
  {
    q: "What products do you use?",
    a: "All pH-neutral, paint-safe products. Gyeon ceramic coatings. Microfiber only — no brushes ever touch your paint. We treat every car like it's our own.",
  },
  {
    q: "Do you need water/power at my location?",
    a: "No. Our van carries its own water, power, and equipment. We're fully self-contained. Driveway, parking garage, office lot — all work.",
  },
  {
    q: "What areas in Austin do you serve?",
    a: "All of Austin metro: Downtown, South Austin, North Austin, Cedar Park, Round Rock, Lakeway, Westlake, Bee Cave, Pflugerville, and Georgetown. If you're within 30 miles of downtown, we're there.",
  },
  {
    q: "Can I pay after the detail is done?",
    a: "Yes — that's our policy. We detail first, you inspect, then pay. Cash, card, Venmo, Apple Pay all accepted. We're confident you'll love it.",
  },
  {
    q: "How do I cancel or reschedule?",
    a: "Text us anytime before your appointment. No cancellation fees. Life happens — we get it.",
  },
];

function FAQItem({ faq, index }: { faq: (typeof faqs)[0]; index: number }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: easeOut }}
      className="border-b"
      style={{ borderColor: "#232326" }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between py-6 text-left"
        aria-expanded={isOpen}
      >
        <span
          className="text-base font-medium text-white pr-4"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          {faq.q}
        </span>
        <ChevronDown
          className="h-5 w-5 shrink-0 transition-transform duration-300"
          style={{
            color: "#9A9A9E",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="overflow-hidden"
          >
            <p
              className="pb-6 text-sm leading-relaxed"
              style={{
                fontFamily: "Inter, sans-serif",
                color: "#9A9A9E",
                lineHeight: 1.7,
              }}
            >
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <section
      style={{ backgroundColor: "#0A0A0B", paddingTop: 120, paddingBottom: 120 }}
    >
      <div className="mx-auto max-w-[720px] px-6">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-4 text-center text-xs font-medium uppercase"
          style={{
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.1em",
            color: "#9A9A9E",
          }}
        >
          Common Questions
        </motion.p>
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mb-16 text-center font-semibold text-white"
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: "clamp(28px, 4vw, 40px)",
            lineHeight: 1.1,
          }}
        >
          Before You Book
        </motion.h2>

        {/* FAQ List */}
        <div
          className="rounded-2xl border p-2 md:p-4"
          style={{
            borderColor: "#232326",
            backgroundColor: "#141416",
          }}
        >
          <div className="px-4 md:px-6">
            {faqs.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
