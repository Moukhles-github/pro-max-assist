"use client";

const ITEMS = [
  "Software Engineering",
  "AI & Automation",
  "Back-Office Operations",
  "Financial Administration",
  "Customer Success",
  "Marketing & Growth",
  "Data & Analytics",
  "Product Management",
  "Talent & HR",
  "Creative Production",
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-hidden="true"
      style={{
        background: "#0B2C23",
        borderTop: "1px solid rgba(78,156,132,0.1)",
        borderBottom: "1px solid rgba(78,156,132,0.1)",
        paddingBlock: "1.15rem",
      }}
    >
      <div className="marquee-wrap">
        <div
          style={{
            display: "flex",
            width: "max-content",
            animation: "mq-scroll 36s linear infinite",
          }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.animationPlayState = "paused")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.animationPlayState = "running")}
        >
          {doubled.map((item, i) => (
            <div
              key={i}
              className="mq-item"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2rem",
                paddingInline: "2rem",
                fontFamily: "var(--font-jetbrains, monospace)",
                fontSize: "10px",
                fontWeight: 400,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(184,216,204,0.32)",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
