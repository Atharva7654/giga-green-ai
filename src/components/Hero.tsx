const heroBg = "/hero-bg.jpg";

const ChevronRight = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
    <path d="M3.5 2L7.5 5.5L3.5 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        height: "100svh",
        minHeight: 640,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* ── Background image (swap for <video> when ready) ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* ── Video slot: drop your mp4 in /public/hero.mp4 to enable ── */}

      <video
        autoPlay muted loop playsInline
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>


      {/* ── Subtle dark overlay for text readability ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0, 0, 0, 0.35)",
          pointerEvents: "none",
        }}
      />
      {/* ── Bottom fade to dark ── */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "60%",
          background: "linear-gradient(to bottom, rgba(10,10,10,0) 0%, rgba(10,10,10,0.8) 60%, rgba(10,10,10,1) 90%, rgba(10,10,10,1) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Hero content — centre aligned (matches reference image) ── */}
      <div
        className="container-premium"
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          maxWidth: 900,
          marginTop: -60,
        }}
      >
        {/* Pill tag */}
        <div className="pill-tag anim-fade-up delay-100" style={{ marginBottom: 30 }}>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "rgba(240,238,235,0.6)",
              flexShrink: 0,
              display: "inline-block",
            }}
          />
          GIGA AGENTS NOW SERIES A
          <ChevronRight />
        </div>

        {/* Headline */}
        <h1
          className="font-serif anim-fade-up delay-200"
          style={{
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 400,
            lineHeight: 1.08,
            letterSpacing: "-0.025em",
            color: "#f0eeeb",
            marginBottom: 24,
          }}
        >
          AI that talks like a human.
          <br />
          Handles millions of calls.
        </h1>

        {/* Sub-headline */}
        <p
          className="font-sans anim-fade-up delay-300"
          style={{
            fontSize: 15,
            fontWeight: 300,
            color: "rgba(240,238,235,0.65)",
            marginBottom: 36,
            letterSpacing: "0.01em",
          }}
        >
          AI agents for enterprise support
        </p>
      </div>

      {/* ── Brand strip — pinned to bottom ── */}
      <div
        className="anim-fade-in delay-700"
        style={{
          position: "absolute",
          bottom: 28,
          left: 0,
          right: 0,
          zIndex: 10,
          overflow: "hidden",
        }}
      >
        <BrandStrip />
      </div>
    </section>
  );
}

/* ─── Brand strip ─────────────────────────────────────── */
const brands = [
  { label: "POSTMAN", icon: PostmanIcon },
  { label: "Rio", icon: RioIcon },
  { label: "DOORDASH", icon: DoorDashIcon },
  { label: "capital.com", icon: CapitalIcon },
  { label: "afriax", icon: AfriaxIcon },
];

function BrandStrip() {
  // Create a track wide enough to cover any screen twice over
  const singleTrack = [...brands, ...brands, ...brands, ...brands];
  const items = [...singleTrack, ...singleTrack];

  return (
    <div style={{ overflow: "hidden", width: "100%" }}>
      <div className="marquee-track" style={{ gap: 0 }}>
        {items.map((b, i) => (
          <div
            key={i}
            className="flex items-center gap-2 font-sans"
            style={{
              opacity: 0.52,
              fontSize: 13,
              letterSpacing: "0.06em",
              fontWeight: 400,
              color: "#f0eeeb",
              padding: "0 38px",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            <b.icon />
            {b.label}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Brand SVG icons ─────────────────────────────────── */
function PostmanIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="8" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <path d="M6 12L12 6M9 6h3v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    </svg>
  );
}

function RioIcon() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" fill="none">
      <path
        d="M1 12 C4 3, 8 1, 10 7 C12 13, 16 11, 19 2"
        stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.7"
      />
    </svg>
  );
}

function DoorDashIcon() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
      <rect x="1" y="4" width="14" height="4" rx="2" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
      <rect x="9" y="4" width="12" height="4" rx="2" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
    </svg>
  );
}

function CapitalIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
      <path d="M5 11 L8 5 L11 11 M6.5 9h3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
    </svg>
  );
}

function AfriaxIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 14L8 2L14 14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      <path d="M4 10h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}
