"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Clock, MapPin } from "lucide-react";

const easeOut: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* ─── Featured Slider ───────────────────────────────────────────── */

function FeaturedSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(65);
  const isDragging = useRef(false);
  const hasTeached = useRef(false);
  const inViewRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(inViewRef, { once: true, margin: "-100px" });

  /* ── Teach animation: slide 65 → 30 → 50 on first view ── */
  useEffect(() => {
    if (!isInView || hasTeached.current) return;
    hasTeached.current = true;

    const steps = [
      { target: 30, duration: 800 },
      { target: 50, duration: 600 },
    ];

    let timeout: NodeJS.Timeout;
    let step = 0;

    const animate = (from: number, to: number, dur: number) => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / dur, 1);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        setPos(from + (to - from) * eased);
        if (t < 1) requestAnimationFrame(tick);
        else {
          step++;
          if (step < steps.length) {
            timeout = setTimeout(
              () => animate(to, steps[step].target, steps[step].duration),
              200
            );
          }
        }
      };
      requestAnimationFrame(tick);
    };

    timeout = setTimeout(() => animate(65, steps[0].target, steps[0].duration), 600);
    return () => clearTimeout(timeout);
  }, [isInView]);

  /* ── Pointer handlers: click-to-jump + drag ── */
  const getPercent = useCallback((clientX: number) => {
    if (!containerRef.current) return pos;
    const rect = containerRef.current.getBoundingClientRect();
    return Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
  }, [pos]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      isDragging.current = true;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
      setPos(getPercent(e.clientX));
    },
    [getPercent]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging.current) return;
      setPos(getPercent(e.clientX));
    },
    [getPercent]
  );

  const handlePointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  return (
    <motion.div
      ref={inViewRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: easeOut }}
      className="overflow-hidden rounded-2xl border"
      style={{ borderColor: "#232326" }}
    >
      <div
        ref={containerRef}
        className="relative w-full cursor-col-resize select-none overflow-hidden"
        style={{ aspectRatio: "16/7", touchAction: "none" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {/* ── AFTER layer (full, underneath) ── */}
        <Image
          src="https://images.pexels.com/photos/6873190/pexels-photo-6873190.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
          alt="Polished black car headlight gleaming after professional detailing"
          fill
          className="pointer-events-none object-cover"
          sizes="(max-width: 768px) 100vw, 1200px"
          priority
        />

        {/* ── BEFORE layer (clipped via clip-path) ── */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <Image
            src="https://images.pexels.com/photos/4870724/pexels-photo-4870724.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1600"
            alt="Black car covered in soap and grime before detailing"
            fill
            className="pointer-events-none object-cover"
            sizes="(max-width: 768px) 100vw, 1200px"
          />
          {/* Dark overlay on "before" side for visual contrast */}
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* ── Labels ── */}
        <div
          className="absolute left-5 top-5 flex items-center gap-2 rounded-full px-4 py-2 md:left-8 md:top-8"
          style={{ backgroundColor: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)" }}
        >
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span
            className="text-xs font-semibold uppercase tracking-wider text-white/90"
            style={{ fontFamily: "Inter, sans-serif", letterSpacing: "0.08em" }}
          >
            Before
          </span>
        </div>
        <div
          className="absolute right-5 top-5 flex items-center gap-2 rounded-full px-4 py-2 md:right-8 md:top-8"
          style={{ backgroundColor: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)" }}
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#00D98F" }} />
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.08em",
              color: "#00D98F",
            }}
          >
            After
          </span>
        </div>

        {/* ── Divider line ── */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px]"
          style={{
            left: `${pos}%`,
            transform: "translateX(-1px)",
            background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.9) 15%, rgba(255,255,255,0.9) 85%, transparent)",
          }}
        />

        {/* ── Drag Handle (48px for thumb-friendliness) ── */}
        <div
          className="pointer-events-none absolute top-1/2 z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full md:h-14 md:w-14"
          style={{
            left: `${pos}%`,
            backgroundColor: "rgba(255,255,255,0.95)",
            boxShadow: "0 4px 20px rgba(0,0,0,0.4), 0 0 0 4px rgba(255,255,255,0.2)",
          }}
        >
          <svg
            className="h-5 w-5 md:h-6 md:w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0A0A0B"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 10l-3 2 3 2" />
            <path d="M17 10l3 2-3 2" />
          </svg>
        </div>

        {/* ── Bottom gradient for text readability ── */}
        <div
          className="absolute right-0 bottom-0 left-0 h-32"
          style={{ background: "linear-gradient(to top, rgba(10,10,11,0.8), transparent)" }}
        />

        {/* ── Bottom info bar ── */}
        <div className="absolute right-0 bottom-0 left-0 z-10 flex items-end justify-between p-5 md:p-8">
          <div>
            <p
              className="text-lg font-semibold text-white md:text-xl"
              style={{ fontFamily: "Sora, sans-serif" }}
            >
              Marcus&apos;s Tesla Model Y
            </p>
            <p className="mt-1 flex items-center gap-3 text-xs md:text-sm" style={{ color: "#9A9A9E", fontFamily: "Inter, sans-serif" }}>
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" /> South Austin
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" /> 90 min
              </span>
              <span>3 days ago</span>
            </p>
          </div>
          <span
            className="rounded-lg px-4 py-2 text-xs font-semibold md:text-sm"
            style={{
              backgroundColor: "rgba(42,127,255,0.15)",
              color: "#2A7FFF",
              fontFamily: "Inter, sans-serif",
              border: "1px solid rgba(42,127,255,0.25)",
            }}
          >
            $250 Full Detail
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Project Result Card ──────────────────────────────────────── */

interface ProjectCardProps {
  before: string;
  after: string;
  name: string;
  car: string;
  service: string;
  price: string;
  time: string;
  area: string;
  recency: string;
  index: number;
}

function ProjectCard({
  before,
  after,
  name,
  car,
  service,
  price,
  time,
  area,
  recency,
  index,
}: ProjectCardProps) {
  const [showAfter, setShowAfter] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: easeOut }}
      className="group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1"
      style={{
        borderColor: "#232326",
        backgroundColor: "#141416",
        boxShadow: "0 0 0 0 rgba(42,127,255,0)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 8px 32px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 0 0 0 rgba(42,127,255,0)";
      }}
    >
      {/* Image area — tap/hover to reveal after */}
      <div
        className="relative aspect-[3/2] cursor-pointer overflow-hidden"
        onMouseEnter={() => setShowAfter(true)}
        onMouseLeave={() => setShowAfter(false)}
        onTouchStart={() => setShowAfter((p) => !p)}
      >
        {/* Before */}
        <Image
          src={before}
          alt={`${name} ${car} before detailing`}
          fill
          className="object-cover transition-opacity duration-500"
          style={{ opacity: showAfter ? 0 : 1 }}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {/* After */}
        <Image
          src={after}
          alt={`${name} ${car} after detailing`}
          fill
          className="object-cover transition-opacity duration-500"
          style={{ opacity: showAfter ? 1 : 0 }}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* State label */}
        <div
          className="absolute left-3 top-3 flex items-center gap-2 rounded-full px-3 py-1.5 transition-all duration-300"
          style={{
            backgroundColor: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(8px)",
          }}
        >
          <span
            className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
            style={{ backgroundColor: showAfter ? "#00D98F" : "#ef4444" }}
          />
          <span
            className="text-[10px] font-semibold uppercase tracking-wider transition-colors duration-300"
            style={{
              fontFamily: "Inter, sans-serif",
              color: showAfter ? "#00D98F" : "#fff",
            }}
          >
            {showAfter ? "After" : "Before"}
          </span>
        </div>

        {/* Hover hint */}
        <div
          className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ pointerEvents: "none" }}
        >
          <span
            className="rounded-full px-4 py-2 text-xs font-medium text-white"
            style={{
              backgroundColor: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(8px)",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {showAfter ? "Viewing After" : "Hover to See After →"}
          </span>
        </div>
      </div>

      {/* Card content */}
      <div className="p-6">
        <div className="mb-3 flex items-start justify-between">
          <div>
            <h3
              className="text-base font-semibold text-white"
              style={{ fontFamily: "Sora, sans-serif" }}
            >
              {name}&apos;s {car}
            </h3>
            <p
              className="mt-1 text-xs"
              style={{ fontFamily: "Inter, sans-serif", color: "#9A9A9E" }}
            >
              {service}
            </p>
          </div>
          <span
            className="shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: "rgba(42,127,255,0.1)",
              color: "#2A7FFF",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {price}
          </span>
        </div>

        {/* Meta row */}
        <div
          className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t pt-3 text-[11px]"
          style={{
            borderColor: "#232326",
            fontFamily: "Inter, sans-serif",
            color: "#666",
          }}
        >
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {area}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {time}
          </span>
          <span>{recency}</span>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Main Section ──────────────────────────────────────────────── */

const projects: Omit<ProjectCardProps, "index">[] = [
  {
    before: "https://images.pexels.com/photos/6873185/pexels-photo-6873185.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    after: "https://images.pexels.com/photos/5213023/pexels-photo-5213023.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    name: "Jessica",
    car: "BMW X3",
    service: "Full Interior Detail — seats, carpet, dash, leather conditioning",
    price: "$250",
    time: "90 min",
    area: "Cedar Park",
    recency: "5 days ago",
  },
  {
    before: "https://images.pexels.com/photos/15928393/pexels-photo-15928393.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    after: "https://images.pexels.com/photos/33350863/pexels-photo-33350863.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    name: "David",
    car: "Ford F-150",
    service: "Full Exterior + Engine Bay — clay bar, polish, tire shine",
    price: "$300",
    time: "2 hrs",
    area: "Round Rock",
    recency: "1 week ago",
  },
  {
    before: "https://images.pexels.com/photos/4870740/pexels-photo-4870740.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    after: "https://images.pexels.com/photos/14615260/pexels-photo-14615260.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    name: "Sarah",
    car: "Mercedes GLE",
    service: "Ceramic Coating — paint correction, 9H coat, 2-year protection",
    price: "$650",
    time: "4 hrs",
    area: "Westlake",
    recency: "2 weeks ago",
  },
  {
    before: "https://images.pexels.com/photos/12138633/pexels-photo-12138633.png?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    after: "https://images.pexels.com/photos/6873190/pexels-photo-6873190.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=900",
    name: "Chris",
    car: "Porsche 911",
    service: "Elite Package — full detail + ceramic + interior + engine bay",
    price: "$800",
    time: "5 hrs",
    area: "Lakeway",
    recency: "3 weeks ago",
  },
];

export default function BeforeAfterGallery() {
  return (
    <section
      id="gallery"
      style={{ backgroundColor: "#0A0A0B" }}
    >
      <div
        className="mx-auto max-w-[1200px] px-6"
        style={{ paddingTop: 120, paddingBottom: 120 }}
      >
        {/* ── Section Header ── */}
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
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
              Real Cars · Real Results · Austin TX
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="max-w-[480px] font-semibold text-white"
              style={{
                fontFamily: "Sora, sans-serif",
                fontSize: "clamp(28px, 4vw, 40px)",
                lineHeight: 1.1,
              }}
            >
              Your Car Deserves This Transformation
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-[320px] text-sm leading-relaxed md:text-right"
            style={{
              fontFamily: "Inter, sans-serif",
              color: "#9A9A9E",
              lineHeight: 1.7,
            }}
          >
            Every project below is a real Austin car, detailed in a real driveway.
            Hover cards to see the result — or drag the slider below.
          </motion.p>
        </div>

        {/* ── Featured Slider ── */}
        <FeaturedSlider />

        {/* ── Slider instruction (subtle) ── */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-4 text-center text-xs"
          style={{ fontFamily: "Inter, sans-serif", color: "#555" }}
        >
          ← Drag the handle or click anywhere to compare →
        </motion.p>

        {/* ── Project Cards Grid ── */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} {...project} index={i} />
          ))}
        </div>

        {/* ── Section CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: easeOut }}
          className="mt-16 flex flex-col items-center gap-4 text-center"
        >
          <p
            className="text-sm"
            style={{ fontFamily: "Inter, sans-serif", color: "#9A9A9E" }}
          >
            300+ cars detailed in Austin — yours is next
          </p>
          <a
            href="#book"
            className="group inline-flex items-center gap-2 rounded-lg px-8 py-4 text-sm font-semibold uppercase text-white transition-all duration-200 hover:scale-[1.02]"
            style={{
              backgroundColor: "#2A7FFF",
              fontFamily: "Inter, sans-serif",
              boxShadow: "0 8px 32px rgba(42,127,255,0.25)",
            }}
          >
            Get This Shine — Book Now
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
