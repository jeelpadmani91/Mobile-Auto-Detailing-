"use client";

import { motion } from "framer-motion";
import { Star, Car, Clock, User } from "lucide-react";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const items = [
  {
    icon: Star,
    label: "Google 4.9",
    sub: "127 Reviews",
    color: "#00D98F",
  },
  {
    icon: Car,
    label: "300+",
    sub: "Cars Detailed",
    color: "#2A7FFF",
  },
  {
    icon: Clock,
    label: "Same Day",
    sub: "Service in Austin",
    color: "#2A7FFF",
  },
  {
    icon: User,
    label: "Owner-Operated",
    sub: "Not a Crew",
    color: "#2A7FFF",
  },
];

export default function TrustBar() {
  return (
    <section
      style={{ backgroundColor: "#141416", borderTop: "1px solid #232326" }}
    >
      <div className="mx-auto max-w-[1200px] px-6 py-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
          {items.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1, ease: easeOut }}
              className="flex items-center gap-3"
            >
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <item.icon
                  className="h-5 w-5"
                  style={{ color: item.color }}
                />
              </div>
              <div>
                <p
                  className="text-sm font-semibold text-white"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  {item.label}
                </p>
                <p
                  className="text-xs"
                  style={{
                    color: "#9A9A9E",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {item.sub}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
