"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Check, Shield, Clock, Download } from "lucide-react";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

type BookingState = "form" | "submitting" | "success";

export default function BookingForm() {
  const [state, setState] = useState<BookingState>("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [carModel, setCarModel] = useState("");
  const [service, setService] = useState("Full Detail ($250)");
  const [error, setError] = useState("");

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");

      if (!name.trim() || !phone.trim() || !carModel.trim()) {
        setError("All 3 fields are required.");
        return;
      }

      setState("submitting");

      try {
        const res = await fetch("/api/bookings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            carModel: carModel.trim(),
            service,
          }),
        });

        if (!res.ok) throw new Error("Failed to book");
        setState("success");
      } catch {
        setError("Something went wrong. Please call us at (512) 555-1234.");
        setState("form");
      }
    },
    [name, phone, carModel, service]
  );

  // Post-convert confirmation
  if (state === "success") {
    return (
      <section
        id="book"
        style={{ backgroundColor: "#141416", paddingTop: 120, paddingBottom: 120 }}
      >
        <div className="mx-auto max-w-[540px] px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: easeOut }}
            className="rounded-2xl border p-8 text-center md:p-12"
            style={{
              borderColor: "#232326",
              backgroundColor: "#0A0A0B",
            }}
          >
            <div
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full"
              style={{ backgroundColor: "rgba(0,217,143,0.15)" }}
            >
              <Check className="h-8 w-8" style={{ color: "#00D98F" }} />
            </div>

            <h2
              className="mb-3 text-2xl font-bold text-white"
              style={{ fontFamily: "Sora, sans-serif" }}
            >
              You&apos;re Booked!
            </h2>

            <p
              className="mb-8 text-sm leading-relaxed"
              style={{
                fontFamily: "Inter, sans-serif",
                color: "#9A9A9E",
                lineHeight: 1.7,
              }}
            >
              Check your phone in 2 minutes for an SMS confirmation with your
              time slot. We&apos;ll text you a reminder the day before.
            </p>

            <div
              className="mb-8 h-[1px] w-full"
              style={{ backgroundColor: "#232326" }}
            />

            <p
              className="mb-4 text-xs font-medium uppercase"
              style={{
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.1em",
                color: "#9A9A9E",
              }}
            >
              Free Bonus While You Wait
            </p>

            <button
              className="inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:scale-[1.02]"
              style={{
                backgroundColor: "#2A7FFF",
                fontFamily: "Inter, sans-serif",
                boxShadow: "0 4px 16px rgba(42,127,255,0.25)",
              }}
            >
              <Download className="h-4 w-4" />
              Download Ceramic Maintenance Checklist
            </button>

            <p
              className="mt-6 text-xs"
              style={{
                fontFamily: "Inter, sans-serif",
                color: "#9A9A9E",
              }}
            >
              Questions? Text us at (512) 555-1234
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="book"
      style={{ backgroundColor: "#141416", paddingTop: 120, paddingBottom: 120 }}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid items-start gap-16 lg:grid-cols-2">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: easeOut }}
          >
            <p
              className="mb-4 text-xs font-medium uppercase"
              style={{
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.1em",
                color: "#9A9A9E",
              }}
            >
              Book in 10 Seconds
            </p>

            <h2
              className="mb-6 font-semibold text-white"
              style={{
                fontFamily: "Sora, sans-serif",
                fontSize: "clamp(28px, 4vw, 40px)",
                lineHeight: 1.1,
              }}
            >
              Get Your $25 Off First Detail
            </h2>

            <p
              className="mb-8 max-w-[420px]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 18,
                lineHeight: 1.6,
                color: "#9A9A9E",
              }}
            >
              3 fields. That&apos;s it. We text you open slots within 2 minutes.
              No account needed, no spam.
            </p>

            {/* Trust Signals near CTA */}
            <div className="space-y-4">
              {[
                {
                  icon: Shield,
                  text: "Pay after shine, not before",
                },
                {
                  icon: Clock,
                  text: "SMS confirmation in 2 minutes",
                },
                {
                  icon: Check,
                  text: "Free reschedule if it rains",
                },
              ].map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 text-sm"
                  style={{ fontFamily: "Inter, sans-serif" }}
                >
                  <item.icon
                    className="h-4 w-4 shrink-0"
                    style={{ color: "#00D98F" }}
                  />
                  <span style={{ color: "#9A9A9E" }}>{item.text}</span>
                </div>
              ))}
            </div>

            {/* Founder Note */}
            <div
              className="mt-8 rounded-xl border p-6"
              style={{
                borderColor: "#232326",
                backgroundColor: "rgba(20,20,22,0.5)",
              }}
            >
              <p
                className="mb-3 text-sm font-medium text-white"
                style={{ fontFamily: "Inter, sans-serif" }}
              >
                👋 Hi, I&apos;m Marcus — I detail every car myself.
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#9A9A9E",
                  lineHeight: 1.7,
                }}
              >
                I started Austin Elite because I hated dropping my car at a shop
                and waiting 3 hours. Now I bring the shop to you. Every detail
                is done by me — not a random crew. Your car gets the same
                obsession I give mine.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: easeOut }}
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border p-8 md:p-10"
              style={{
                borderColor: "#232326",
                backgroundColor: "#0A0A0B",
              }}
            >
              {/* Service Quick-Select */}
              <div className="mb-8">
                <label
                  className="mb-3 block text-xs font-medium uppercase"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "0.1em",
                    color: "#9A9A9E",
                  }}
                >
                  Select Service
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    "Essential ($150)",
                    "Full Detail ($250)",
                    "Ceramic ($500+)",
                  ].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setService(s)}
                      className="rounded-lg border px-4 py-3 text-sm font-medium transition-all duration-200"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        borderColor:
                          service === s ? "#2A7FFF" : "#232326",
                        backgroundColor:
                          service === s
                            ? "rgba(42,127,255,0.1)"
                            : "transparent",
                        color: service === s ? "#2A7FFF" : "#9A9A9E",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name */}
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-medium uppercase"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "0.1em",
                    color: "#9A9A9E",
                  }}
                >
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Marcus Johnson"
                  className="w-full rounded-lg border px-4 py-3 text-sm text-white placeholder-[#555] outline-none transition-colors focus:border-[#2A7FFF]"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    borderColor: "#232326",
                    backgroundColor: "#141416",
                  }}
                  required
                />
              </div>

              {/* Phone */}
              <div className="mb-6">
                <label
                  htmlFor="phone"
                  className="mb-2 block text-xs font-medium uppercase"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "0.1em",
                    color: "#9A9A9E",
                  }}
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(512) 555-1234"
                  className="w-full rounded-lg border px-4 py-3 text-sm text-white placeholder-[#555] outline-none transition-colors focus:border-[#2A7FFF]"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    borderColor: "#232326",
                    backgroundColor: "#141416",
                  }}
                  required
                />
              </div>

              {/* Car Model */}
              <div className="mb-8">
                <label
                  htmlFor="car"
                  className="mb-2 block text-xs font-medium uppercase"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    letterSpacing: "0.1em",
                    color: "#9A9A9E",
                  }}
                >
                  Car Make & Model
                </label>
                <input
                  id="car"
                  type="text"
                  value={carModel}
                  onChange={(e) => setCarModel(e.target.value)}
                  placeholder="Tesla Model Y"
                  className="w-full rounded-lg border px-4 py-3 text-sm text-white placeholder-[#555] outline-none transition-colors focus:border-[#2A7FFF]"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    borderColor: "#232326",
                    backgroundColor: "#141416",
                  }}
                  required
                />
              </div>

              {/* Error */}
              {error && (
                <p
                  className="mb-4 text-sm"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "#ef4444",
                  }}
                >
                  {error}
                </p>
              )}

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={state === "submitting"}
                className="w-full rounded-lg py-4 text-base font-semibold uppercase text-white transition-all duration-200 hover:scale-[1.01] disabled:opacity-60"
                style={{
                  backgroundColor: "#2A7FFF",
                  fontFamily: "Inter, sans-serif",
                  fontSize: 16,
                  boxShadow: "0 8px 32px rgba(42,127,255,0.3)",
                }}
              >
                {state === "submitting"
                  ? "Booking..."
                  : "GET MY $25 OFF + BOOK NOW"}
              </button>

              <p
                className="mt-4 text-center text-xs"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#555",
                }}
              >
                No spam. We text your confirmation, that&apos;s it.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
