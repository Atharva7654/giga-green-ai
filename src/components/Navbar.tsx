import { useState, useEffect } from "react";

const ChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M2 4.5L6 8L10 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const GigaLogo = () => (
  <div className="flex items-center gap-2.5">
    <div
      style={{
        width: 28,
        height: 28,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.12)",
        border: "1px solid rgba(255,255,255,0.2)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <circle cx="7" cy="7" r="5.5" stroke="#f0eeeb" strokeWidth="1.1" />
        <path d="M4.5 7h3.5M7 4.5v5" stroke="#f0eeeb" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    </div>
    <span
      className="font-sans"
      style={{ fontSize: 16, fontWeight: 500, letterSpacing: "-0.01em", color: "#f0eeeb" }}
    >
      Giga
    </span>
  </div>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 container-premium"
      style={{
        paddingTop: 22,
        paddingBottom: 22,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "background 0.4s ease, backdrop-filter 0.4s ease",
        background: scrolled ? "rgba(10,10,10,0.72)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
      }}
    >
      {/* Logo */}
      <GigaLogo />

      {/* Center nav links */}
      <div
        className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2"
        style={{ gap: 36 }}
      >
        <a className="nav-link" href="#">
          Product <ChevronDown />
        </a>
        <a className="nav-link" href="#">
          Company <ChevronDown />
        </a>
      </div>

      {/* Right actions */}
      <div className="flex items-center" style={{ gap: 28 }}>
        <a className="nav-link hidden md:inline-flex" href="#">
          Sign in
        </a>
        <button className="btn-primary" style={{ padding: "9px 22px", fontSize: 13.5 }}>
          Talk to us
        </button>
      </div>
    </nav>
  );
}
