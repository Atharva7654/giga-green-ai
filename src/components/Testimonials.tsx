import { useEffect, useRef } from "react";

const testimonials = [
  {
    quote:
      "Giga's voice agents resolved 78% of our Tier-1 support tickets autonomously — our team finally focuses on what matters.",
    name: "Sarah Chen",
    title: "Head of CX, Rippling",
    initials: "SC",
  },
  {
    quote:
      "We went from 4-minute average handle times to under 60 seconds. The quality is indistinguishable from a human agent.",
    name: "Marcus Webb",
    title: "VP Operations, DoorDash",
    initials: "MW",
  },
  {
    quote:
      "Deploying Giga was the highest-ROI decision we made last quarter. It scaled instantly across 14 markets.",
    name: "Layla Osman",
    title: "Chief Product Officer, capital.com",
    initials: "LO",
  },
];

function useReveal(threshold = 0.18) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".reveal").forEach((child) => {
            child.classList.add("visible");
          });
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return ref;
}

export default function Testimonials() {
  const ref = useReveal();

  return (
    <section
      ref={ref}
      style={{
        background: "#0a0a0a",
        paddingTop: "7rem",
        paddingBottom: "7rem",
      }}
    >
      <div className="container-premium">
        {/* Section header */}
        <div className="reveal" style={{ marginBottom: "3.5rem" }}>
          <p
            className="font-sans"
            style={{
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(240,238,235,0.4)",
              marginBottom: 14,
            }}
          >
            Testimonials
          </p>
          <h2
            className="font-serif"
            style={{
              fontSize: "clamp(32px, 3.5vw, 52px)",
              fontWeight: 400,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#f0eeeb",
              maxWidth: 520,
            }}
          >
            Trusted by teams
            <br />
            at scale.
          </h2>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`testimonial-card reveal reveal-delay-${i + 1}`}
            >
              {/* Quote mark */}
              <div
                className="font-serif"
                style={{
                  fontSize: 48,
                  lineHeight: 0.8,
                  color: "rgba(240,238,235,0.12)",
                  marginBottom: 18,
                  userSelect: "none",
                }}
              >
                "
              </div>

              <p
                className="font-sans"
                style={{
                  fontSize: 15,
                  lineHeight: 1.7,
                  color: "rgba(240,238,235,0.75)",
                  marginBottom: 28,
                  fontWeight: 300,
                }}
              >
                {t.quote}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 500,
                    color: "rgba(240,238,235,0.6)",
                    letterSpacing: "0.04em",
                    flexShrink: 0,
                  }}
                >
                  {t.initials}
                </div>
                <div>
                  <p
                    className="font-sans"
                    style={{ fontSize: 13, color: "#f0eeeb", fontWeight: 400 }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="font-sans"
                    style={{ fontSize: 12, color: "rgba(240,238,235,0.42)" }}
                  >
                    {t.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
