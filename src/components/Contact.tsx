import { useEffect, useRef, useState } from "react";

function useReveal(threshold = 0.15) {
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

export default function Contact() {
  const ref = useReveal();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      ref={ref}
      style={{
        background: "#0a0a0a",
        paddingTop: "4rem",
        paddingBottom: "9rem",
      }}
    >
      <div className="container-premium">
        {/* Divider */}
        <div className="divider reveal" style={{ marginBottom: "4rem" }} />

        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
        >
          {/* Left: copy */}
          <div>
            <p
              className="font-sans reveal"
              style={{
                fontSize: 11,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "rgba(240,238,235,0.4)",
                marginBottom: 14,
              }}
            >
              Contact
            </p>
            <h2
              className="font-serif reveal reveal-delay-1"
              style={{
                fontSize: "clamp(32px, 3.2vw, 50px)",
                fontWeight: 400,
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                color: "#f0eeeb",
                marginBottom: 24,
              }}
            >
              Let's talk about
              <br />
              what's possible.
            </h2>
            <p
              className="font-sans reveal reveal-delay-2"
              style={{
                fontSize: 14,
                fontWeight: 300,
                color: "rgba(240,238,235,0.55)",
                lineHeight: 1.75,
                maxWidth: 380,
                marginBottom: 36,
              }}
            >
              Whether you're handling 1,000 calls or 10 million — Giga scales
              with your operation. Book a conversation with our team.
            </p>

            {/* Contact details */}
            <div
              className="reveal reveal-delay-3"
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              {[
                { label: "Email", value: "hello@giga.ai" },
                { label: "Press", value: "press@giga.ai" },
                { label: "Careers", value: "giga.ai/careers" },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", gap: 16 }}>
                  <span
                    className="font-sans"
                    style={{
                      fontSize: 12,
                      color: "rgba(240,238,235,0.35)",
                      width: 54,
                      flexShrink: 0,
                    }}
                  >
                    {item.label}
                  </span>
                  <span
                    className="font-sans"
                    style={{ fontSize: 13, color: "rgba(240,238,235,0.72)" }}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="reveal reveal-delay-2">
            {submitted ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  minHeight: 320,
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    border: "1px solid rgba(255,255,255,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 8,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8.5L6.5 12L13 4" stroke="#f0eeeb" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p
                  className="font-serif"
                  style={{ fontSize: 24, fontWeight: 400, color: "#f0eeeb" }}
                >
                  Message received.
                </p>
                <p
                  className="font-sans"
                  style={{ fontSize: 14, color: "rgba(240,238,235,0.5)", fontWeight: 300 }}
                >
                  We'll be in touch within one business day.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div>
                    <label
                      className="font-sans"
                      style={{
                        display: "block",
                        fontSize: 11,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "rgba(240,238,235,0.38)",
                        marginBottom: 8,
                      }}
                    >
                      Name
                    </label>
                    <input
                      className="input-field"
                      type="text"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label
                      className="font-sans"
                      style={{
                        display: "block",
                        fontSize: 11,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "rgba(240,238,235,0.38)",
                        marginBottom: 8,
                      }}
                    >
                      Company
                    </label>
                    <input
                      className="input-field"
                      type="text"
                      placeholder="Your company"
                    />
                  </div>
                </div>
                <div>
                  <label
                    className="font-sans"
                    style={{
                      display: "block",
                      fontSize: 11,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "rgba(240,238,235,0.38)",
                      marginBottom: 8,
                    }}
                  >
                    Email
                  </label>
                  <input
                    className="input-field"
                    type="email"
                    placeholder="work@company.com"
                    required
                  />
                </div>
                <div>
                  <label
                    className="font-sans"
                    style={{
                      display: "block",
                      fontSize: 11,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "rgba(240,238,235,0.38)",
                      marginBottom: 8,
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    className="input-field"
                    placeholder="Tell us about your use case…"
                    required
                  />
                </div>
                <div style={{ marginTop: 4 }}>
                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ padding: "13px 30px" }}
                  >
                    Send message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
