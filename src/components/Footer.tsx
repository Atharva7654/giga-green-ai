const footerLinks = {
  Product: ["Voice Agents", "Analytics", "Integrations", "Security", "Pricing"],
  Company: ["About", "Blog", "Careers", "Press", "Legal"],
  Resources: ["Documentation", "API Reference", "Status", "Changelog"],
};

export default function Footer() {
  return (
    <footer
      style={{
        background: "#060606",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        paddingTop: "4rem",
        paddingBottom: "3rem",
      }}
    >
      <div className="container-premium">
        {/* Top row */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-14"
        >
          {/* Brand */}
          <div>
            <div
              className="font-sans"
              style={{ fontSize: 16, fontWeight: 500, color: "#f0eeeb", marginBottom: 14 }}
            >
              Giga
            </div>
            <p
              className="font-sans"
              style={{
                fontSize: 13,
                color: "rgba(240,238,235,0.4)",
                lineHeight: 1.7,
                maxWidth: 220,
                fontWeight: 300,
              }}
            >
              AI voice agents that handle millions of enterprise support calls — at human quality.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([col, links]) => (
            <div key={col}>
              <p
                className="font-sans"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(240,238,235,0.35)",
                  marginBottom: 16,
                }}
              >
                {col}
              </p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-sans"
                      style={{
                        fontSize: 13,
                        color: "rgba(240,238,235,0.52)",
                        textDecoration: "none",
                        transition: "color 0.2s ease",
                      }}
                      onMouseEnter={(e) =>
                        ((e.target as HTMLElement).style.color = "rgba(240,238,235,0.85)")
                      }
                      onMouseLeave={(e) =>
                        ((e.target as HTMLElement).style.color = "rgba(240,238,235,0.52)")
                      }
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div
          className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-6 gap-4"
        >
          <p
            className="font-sans"
            style={{ fontSize: 12, color: "rgba(240,238,235,0.28)" }}
          >
            © 2025 Giga Inc. All rights reserved.
          </p>
          <p
            className="font-sans"
            style={{ fontSize: 12, color: "rgba(240,238,235,0.28)" }}
          >
            Privacy · Terms · Cookies
          </p>
        </div>
      </div>
    </footer>
  );
}
