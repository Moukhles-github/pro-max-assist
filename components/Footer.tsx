"use client";

import Image from "next/image";

const COMPANY = [
  { href: "#process", label: "Process" },
  { href: "#results", label: "Results" },
  { href: "#contact", label: "Contact" },
];

const SERVICES_LINKS = [
  { href: "#services", label: "Engineering" },
  { href: "#services", label: "Operations" },
  { href: "#services", label: "Marketing" },
  { href: "#services", label: "Support" },
];

const CONNECT = [
  { href: "mailto:hello@promaxassist.com", label: "hello@promaxassist.com" },
  { href: "#contact", label: "LinkedIn" },
  { href: "#contact", label: "Book a call" },
];

const COLS = [
  { heading: "Company", links: COMPANY },
  { heading: "Services", links: SERVICES_LINKS },
  { heading: "Connect", links: CONNECT },
];

const wrap = {
  width: "100%",
  maxWidth: "1340px",
  marginInline: "auto" as const,
  paddingInline: "clamp(1.5rem, 2rem + 2.5vw, 5rem)",
};

export default function Footer() {
  return (
    <footer style={{ background: "#14201B", borderTop: "1px solid rgba(78,156,132,0.09)", paddingBlock: "clamp(3rem, 5vw, 5rem) clamp(1.5rem, 2.5vw, 2.5rem)" }}>
      <div style={wrap}>
        <div className="footer-top">
          <div>
            <a href="#hero" style={{ display: "flex", alignItems: "center", gap: "11px" }} aria-label="Pro Max Assist home">
              <Image src="/Icon.png" alt="Pro Max Assist" width={34} height={34} style={{ objectFit: "contain" }} />
              <span style={{ fontFamily: "var(--font-hanken, system-ui, sans-serif)", fontSize: "13.5px", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#FBF9F3" }}>
                Pro Max Assist
              </span>
            </a>
            <p style={{ marginTop: "1rem", fontFamily: "var(--font-hanken, system-ui, sans-serif)", fontSize: "13px", fontWeight: 300, lineHeight: 1.7, color: "rgba(184,216,204,0.28)", maxWidth: "26ch" }}>
              Premium offshore team-building for companies building what&rsquo;s next.
            </p>
          </div>
          <div style={{ display: "flex", gap: "clamp(2.5rem, 5vw, 5rem)", flexWrap: "wrap" }}>
            {COLS.map((col) => (
              <div key={col.heading}>
                <h5 style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "9px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(78,156,132,0.42)", margin: "0 0 1.25rem" }}>
                  {col.heading}
                </h5>
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    style={{ display: "block", fontFamily: "var(--font-hanken, system-ui, sans-serif)", fontSize: "13px", fontWeight: 300, color: "rgba(184,216,204,0.35)", lineHeight: 2.1, transition: "color 0.3s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#FBF9F3")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(184,216,204,0.35)")}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
            paddingTop: "clamp(1.5rem, 2.5vw, 2rem)",
            fontFamily: "var(--font-jetbrains, monospace)",
            fontSize: "9.5px",
            letterSpacing: "0.12em",
            color: "rgba(78,156,132,0.28)",
          }}
        >
          <span>&copy; 2026 Pro Max Assist. All rights reserved.</span>
          <span>Privacy &nbsp;&middot;&nbsp; Terms</span>
        </div>
      </div>
      <style>{`
        .footer-top {
          display: flex;
          justify-content: space-between;
          gap: 3rem;
          flex-wrap: wrap;
          padding-bottom: clamp(2rem, 3.5vw, 3rem);
          border-bottom: 1px solid rgba(78,156,132,0.08);
          margin-bottom: 0;
        }
      `}</style>
    </footer>
  );
}
