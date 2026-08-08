"use client";

import { motion } from "framer-motion";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const areas = [
  "Downtown Austin",
  "South Austin",
  "North Austin",
  "Cedar Park",
  "Round Rock",
  "Lakeway",
  "Westlake",
  "Bee Cave",
  "Pflugerville",
  "Georgetown",
  "Dripping Springs",
  "Kyle",
];

export default function ServiceArea() {
  return (
    <section
      style={{ backgroundColor: "#0A0A0B", paddingTop: 120, paddingBottom: 120 }}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Left: Map */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="overflow-hidden rounded-2xl border"
            style={{ borderColor: "#232326" }}
          >
            <iframe
              title="Austin Elite Detailing Service Area"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110227.55454242892!2d-97.8463!3d30.2672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8644b599a0cc032f%3A0x5d9b464bd469d57a!2sAustin%2C%20TX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="100%"
              height="400"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Right: Areas */}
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
              Service Areas
            </p>

            <h2
              className="mb-6 font-semibold text-white"
              style={{
                fontFamily: "Sora, sans-serif",
                fontSize: "clamp(28px, 4vw, 40px)",
                lineHeight: 1.1,
              }}
            >
              We Come to You — Anywhere in Austin
            </h2>

            <p
              className="mb-8"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 16,
                lineHeight: 1.7,
                color: "#9A9A9E",
              }}
            >
              Our fully-equipped mobile van covers all of Austin metro within 30
              miles of downtown. Driveway, office lot, parking garage — we set
              up anywhere.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {areas.map((area) => (
                <div
                  key={area}
                  className="flex items-center gap-2 rounded-lg border px-4 py-3 text-sm"
                  style={{
                    borderColor: "#232326",
                    backgroundColor: "#141416",
                    fontFamily: "Inter, sans-serif",
                    color: "#fff",
                  }}
                >
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: "#2A7FFF" }}
                  />
                  {area}
                </div>
              ))}
            </div>

            <p
              className="mt-6 text-sm"
              style={{
                fontFamily: "Inter, sans-serif",
                color: "#9A9A9E",
              }}
            >
              Detailed yesterday in South Austin · Last week: 12 cars in Cedar Park
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
