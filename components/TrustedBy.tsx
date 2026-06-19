"use client";

const NAMES = [
  "Meridian Group",
  "Solano Capital",
  "Arco Technology",
  "Westbridge",
  "Nova Partners",
  "Calloway Ventures",
];

export default function TrustedBy() {
  return (
    <section
      style={{
        background: "#0B2C23",
        paddingBlock: "clamp(2.5rem, 4vw, 4.5rem)",
        borderBottom: "1px solid rgba(78,156,132,0.09)",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1340px",
          marginInline: "auto",
          paddingInline: "clamp(1.5rem, 2rem + 2.5vw, 5rem)",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(1.5rem, 2.5vw, 2.5rem)" }}>
          <span
            style={{
              fontFamily: "var(--font-jetbrains, monospace)",
              fontSize: "9.5px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "rgba(78,156,132,0.3)",
            }}
          >
            Trusted by teams building at scale
          </span>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "clamp(2rem, 5vw, 6rem)",
              flexWrap: "wrap",
            }}
          >
            {NAMES.map((name) => (
              <span
                key={name}
                style={{
                  fontFamily: "var(--font-spectral, Georgia, serif)",
                  fontSize: "clamp(0.9rem, 1.5vw, 1.15rem)",
                  fontWeight: 300,
                  letterSpacing: "0.04em",
                  color: "rgba(184,216,204,0.18)",
                  transition: "color 0.5s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(184,216,204,0.52)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(184,216,204,0.18)")}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
