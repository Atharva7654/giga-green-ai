import { useEffect, useRef } from "react";

const stats = [
  { number: "78%", label: "Tier-1 tickets resolved autonomously" },
  { number: "60s", label: "Average handle time, down from 4 min" },
  { number: "14", label: "Markets deployed simultaneously" },
  { number: "99.97%", label: "Uptime SLA, enterprise-grade" },
];

function useReveal(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".reveal").forEach((c) => c.classList.add("visible"));
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function Stats() {
  const ref = useReveal();

  return (
    <section
      ref={ref}
      style={{
        background: "#0a0a0a",
        paddingTop: "5rem",
        paddingBottom: "5rem",
      }}
    >
      <div className="container-premium">
        {/* Top label */}
        <p
          className="font-sans reveal"
          style={{
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "rgba(240,238,235,0.35)",
            marginBottom: "3rem",
          }}
        >
          By the numbers
        </p>

        {/* Stats row */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                borderLeft: "1px solid rgba(255,255,255,0.08)",
                paddingLeft: "1.5rem",
              }}
            >
              <p
                className="font-serif"
                style={{
                  fontSize: "clamp(34px, 3.2vw, 50px)",
                  fontWeight: 400,
                  color: "#f0eeeb",
                  lineHeight: 1.05,
                  marginBottom: 10,
                  letterSpacing: "-0.02em",
                }}
              >
                {s.number}
              </p>
              <p
                className="font-sans"
                style={{
                  fontSize: 13,
                  color: "rgba(240,238,235,0.45)",
                  lineHeight: 1.55,
                  fontWeight: 300,
                  maxWidth: 180,
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
