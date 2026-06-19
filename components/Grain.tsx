"use client";

export default function Grain() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: "-300px",
        width: "calc(100% + 600px)",
        height: "calc(100% + 600px)",
        pointerEvents: "none",
        zIndex: 8000,
        opacity: 0.038,
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.72' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        backgroundSize: "220px 220px",
        animation: "grain-anim 0.45s steps(1) infinite",
      }}
    />
  );
}
