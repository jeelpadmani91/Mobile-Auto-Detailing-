"use client";

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#0A0A0B",
        borderTop: "1px solid #232326",
        paddingTop: 80,
        paddingBottom: 40,
      }}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* 4 Columns */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-1">
              <span
                className="text-xl font-bold text-white"
                style={{ fontFamily: "Sora, sans-serif" }}
              >
                Austin Elite
              </span>
              <span
                className="inline-block h-[6px] w-[6px] rounded-full"
                style={{ backgroundColor: "#2A7FFF" }}
              />
            </div>
            <p
              className="text-sm leading-relaxed"
              style={{
                fontFamily: "Inter, sans-serif",
                color: "#9A9A9E",
                lineHeight: 1.7,
              }}
            >
              Mobile auto detailing & ceramic coating in Austin, TX. Showroom
              shine at your doorstep — owner-operated, not a franchise.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4
              className="mb-4 text-xs font-medium uppercase"
              style={{
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.1em",
                color: "#9A9A9E",
              }}
            >
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Essential Wash",
                "Full Interior + Exterior",
                "Ceramic Coating",
                "Paint Correction",
                "Engine Bay Detail",
              ].map((s) => (
                <li
                  key={s}
                  className="text-sm transition-colors duration-200 hover:text-white"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "#9A9A9E",
                    cursor: "pointer",
                  }}
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4
              className="mb-4 text-xs font-medium uppercase"
              style={{
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.1em",
                color: "#9A9A9E",
              }}
            >
              Austin Areas
            </h4>
            <ul className="space-y-3">
              {[
                "Downtown Austin",
                "South Austin",
                "Cedar Park",
                "Round Rock",
                "Lakeway / Westlake",
              ].map((a) => (
                <li
                  key={a}
                  className="text-sm transition-colors duration-200 hover:text-white"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    color: "#9A9A9E",
                    cursor: "pointer",
                  }}
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="mb-4 text-xs font-medium uppercase"
              style={{
                fontFamily: "Inter, sans-serif",
                letterSpacing: "0.1em",
                color: "#9A9A9E",
              }}
            >
              Contact
            </h4>
            <ul className="space-y-3">
              <li
                className="text-sm"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#9A9A9E",
                }}
              >
                <a
                  href="tel:+15125551234"
                  className="transition-colors hover:text-white"
                >
                  (512) 555-1234
                </a>
              </li>
              <li
                className="text-sm"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#9A9A9E",
                }}
              >
                <a
                  href="mailto:hello@austinelitedetailing.com"
                  className="transition-colors hover:text-white"
                >
                  hello@austinelitedetailing.com
                </a>
              </li>
              <li
                className="text-sm"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#9A9A9E",
                }}
              >
                Mon–Sat 7am–7pm
              </li>
              <li
                className="text-sm"
                style={{
                  fontFamily: "Inter, sans-serif",
                  color: "#9A9A9E",
                }}
              >
                Austin, TX 78745
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="mt-16 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row"
          style={{ borderColor: "#232326" }}
        >
          <p
            className="text-xs"
            style={{
              fontFamily: "Inter, sans-serif",
              color: "#555",
            }}
          >
            © {new Date().getFullYear()} Austin Elite Detailing · Built with obsession in Austin
          </p>

          {/* Instagram */}
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-opacity duration-200"
            style={{ opacity: 0.6 }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "1";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "0.6";
            }}
            aria-label="Follow us on Instagram"
          >
            <svg
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              style={{ color: "#fff" }}
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
