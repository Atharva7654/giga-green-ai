import { useEffect, useRef } from "react";

const projects = [
  {
    img: "/gallery-1.jpg",
    label: "Enterprise CX",
    title: "Rippling deploys\nvoice agents at scale",
    tag: "Case Study",
  },
  {
    img: "/gallery-2.jpg",
    label: "Infrastructure",
    title: "Seamless integration\nwith existing stacks",
    tag: "Platform",
  },
  {
    img: "/gallery-3.jpg",
    label: "Global Reach",
    title: "14 markets,\none unified voice",
    tag: "Expansion",
  },
];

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

export default function Gallery() {
  const ref = useReveal();

  return (
    <section
      ref={ref}
      style={{
        background: "#0a0a0a",
        paddingTop: "4rem",
        paddingBottom: "7rem",
      }}
    >
      <div className="container-premium">
        {/* Divider */}
        <div className="divider reveal" style={{ marginBottom: "4rem" }} />

        {/* Section header */}
        <div
          className="reveal"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "2.5rem",
          }}
        >
          <div>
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
              Work
            </p>
            <h2
              className="font-serif"
              style={{
                fontSize: "clamp(32px, 3.5vw, 52px)",
                fontWeight: 400,
                lineHeight: 1.12,
                letterSpacing: "-0.02em",
                color: "#f0eeeb",
              }}
            >
              Built for the
              <br />
              world's best teams.
            </h2>
          </div>
          <button
            className="btn-ghost reveal"
            style={{ fontSize: 13, padding: "10px 22px", marginBottom: 4 }}
          >
            View all →
          </button>
        </div>

        {/* Gallery grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {projects.map((p, i) => (
            <GalleryCard key={i} project={p} delay={i + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryCard({
  project,
  delay,
}: {
  project: (typeof projects)[0];
  delay: number;
}) {
  return (
    <div
      className={`gallery-card reveal reveal-delay-${delay}`}
      style={{ cursor: "pointer" }}
    >
      {/* Image */}
      <div
        style={{
          width: "100%",
          height: 220,
          overflow: "hidden",
          position: "relative",
        }}
      >
        <img
          src={project.img}
          alt={project.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "saturate(0.5) brightness(0.72)",
            transition: "transform 0.7s cubic-bezier(0.22,1,0.36,1), filter 0.5s ease",
            display: "block",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = "scale(1.04)";
            (e.currentTarget as HTMLImageElement).style.filter = "saturate(0.65) brightness(0.82)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
            (e.currentTarget as HTMLImageElement).style.filter = "saturate(0.5) brightness(0.72)";
          }}
        />
        {/* gradient overlay on image */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, rgba(10,10,10,0) 50%, rgba(10,10,10,0.88) 100%)",
            pointerEvents: "none",
          }}
        />
      </div>

      {/* Meta */}
      <div style={{ padding: "20px 22px 22px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div>
            <p
              className="font-sans"
              style={{
                fontSize: 10,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "rgba(240,238,235,0.38)",
                marginBottom: 6,
              }}
            >
              {project.label}
            </p>
            <p
              className="font-serif"
              style={{
                fontSize: 17,
                fontWeight: 400,
                lineHeight: 1.3,
                color: "rgba(240,238,235,0.88)",
                whiteSpace: "pre-line",
              }}
            >
              {project.title}
            </p>
          </div>
          <span
            className="font-sans"
            style={{
              fontSize: 10,
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 999,
              padding: "4px 10px",
              color: "rgba(240,238,235,0.42)",
              whiteSpace: "nowrap",
              marginTop: 2,
            }}
          >
            {project.tag}
          </span>
        </div>
      </div>
    </div>
  );
}
