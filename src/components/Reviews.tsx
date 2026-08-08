"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

const reviews = [
  {
    name: "Marcus T.",
    car: "Tesla Model 3",
    area: "South Austin",
    date: "2 days ago",
    rating: 5,
    text: "Booked at 8am, detailed by 10am in my driveway. My Model 3 hasn't looked this good since I drove it off the lot. Already scheduled monthly.",
  },
  {
    name: "Jessica R.",
    car: "BMW X3",
    area: "Cedar Park",
    date: "5 days ago",
    rating: 5,
    text: "As a mom of 3 my car was a disaster zone. They got every crumb, every stain. The interior looks brand new. Worth every penny of the $250.",
  },
  {
    name: "David K.",
    car: "Ford F-150",
    area: "Round Rock",
    date: "1 week ago",
    rating: 5,
    text: "Got the ceramic coating for my truck. 3 months later water still beads off perfectly. No more waxing every weekend. Life changing honestly.",
  },
  {
    name: "Sarah M.",
    car: "Porsche Cayenne",
    area: "Lakeway",
    date: "1 week ago",
    rating: 5,
    text: "I've used 4 different detailers in Austin. This is the only one I trust with my Porsche. Meticulous, on time, and the pay-after policy shows confidence.",
  },
  {
    name: "Chris W.",
    car: "Audi Q5",
    area: "Downtown Austin",
    date: "2 weeks ago",
    rating: 5,
    text: "Came to my office parking garage during work hours. Handed over keys at 9, car was done by 10:30. Zero inconvenience. This is how every service should work.",
  },
  {
    name: "Amanda L.",
    car: "Mercedes GLC",
    area: "Westlake",
    date: "2 weeks ago",
    rating: 5,
    text: "The before/after on my white leather interior was unbelievable. Sent photos to my husband and he booked his truck the same day.",
  },
];

export default function Reviews() {
  return (
    <section
      id="reviews"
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
          127 Google Reviews · 4.9 Stars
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
          Austin Owners Trust Their Cars With Us
        </motion.h2>

        {/* Reviews Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: easeOut }}
              className="rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1"
              style={{
                borderColor: "#232326",
                backgroundColor: "#0A0A0B",
              }}
            >
              {/* Stars */}
              <div className="mb-4 flex gap-1">
                {Array.from({ length: review.rating }).map((_, si) => (
                  <Star
                    key={si}
                    className="h-4 w-4"
                    fill="#00D98F"
                    style={{ color: "#00D98F" }}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p
                className="mb-6 text-sm leading-relaxed"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#fff",
                  lineHeight: 1.7,
                }}
              >
                &ldquo;{review.text}&rdquo;
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold"
                  style={{
                    backgroundColor: "rgba(42,127,255,0.15)",
                    color: "#2A7FFF",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {review.name.charAt(0)}
                </div>
                <div>
                  <p
                    className="text-sm font-semibold text-white"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {review.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      color: "#9A9A9E",
                    }}
                  >
                    {review.car} · {review.area} · {review.date}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google Reviews CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: easeOut }}
          className="mt-12 text-center"
        >
          <p
            className="mb-6 text-sm"
            style={{
              fontFamily: "Inter, sans-serif",
              color: "#9A9A9E",
            }}
          >
            Read all 127 reviews on Google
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
            Join 300+ Happy Owners — Book Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}
