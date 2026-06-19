"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";

export default function ClosingCTA() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      ["#ctaH2", "#ctaActs"].forEach((s) => {
        const el = document.querySelector<HTMLElement>(s);
        if (el) { el.style.opacity = "1"; el.style.transform = "none"; }
      });
      return;
    }

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ([["#ctaH2", 24], ["#ctaActs", 14]] as [string, number][]).forEach(([id, y], i) => {
        gsap.fromTo(id, { opacity: 0, y }, { opacity: 1, y: 0, duration: 1.0, ease: "expo.out", delay: i * 0.1, scrollTrigger: { trigger: id, start: "top 88%", once: true } });
      });
    };

    init();
  }, [reduce]);

  const wrap = {
    width: "100%",
    maxWidth: "1340px",
    marginInline: "auto" as const,
    paddingInline: "clamp(1.5rem, 2rem + 2.5vw, 5rem)",
    position: "relative" as const,
    zIndex: 2,
  };

  return (
    <section
      style={{ background: "#07211A", paddingBlock: "clamp(6rem, 10vw, 12rem)", textAlign: "center", position: "relative", overflow: "hidden" }}
    >
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(45% 55% at 50% 50%, rgba(185,138,64,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={wrap}>
        <h2
          id="ctaH2"
          style={{
            fontFamily: "var(--font-spectral, Georgia, serif)",
            fontSize: "clamp(2.5rem, 6.5vw, 7rem)",
            fontWeight: 200,
            lineHeight: 0.97,
            letterSpacing: "-0.03em",
            color: "#FBF9F3",
            marginInline: "auto",
            maxWidth: "20ch",
            opacity: reduce ? 1 : 0,
            transform: reduce ? "none" : "translateY(24px)",
          }}
        >
          The company you want<br />
          to become starts{" "}
          <em style={{ fontStyle: "italic", color: "#82BBA9" }}>now.</em>
        </h2>

        <div
          id="ctaActs"
          style={{
            marginTop: "clamp(2.5rem, 4vw, 3.5rem)",
            display: "flex",
            gap: "1.5rem",
            justifyContent: "center",
            flexWrap: "wrap",
            opacity: reduce ? 1 : 0,
            transform: reduce ? "none" : "translateY(14px)",
          }}
        >
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              background: "#164E3E",
              color: "#FBF9F3",
              fontFamily: "var(--font-hanken, system-ui, sans-serif)",
              fontSize: "12.5px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "15px 28px",
              border: "1px solid rgba(78,156,132,0.28)",
              transition: "background 0.4s, border-color 0.4s, transform 0.4s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#1E6450"; e.currentTarget.style.borderColor = "rgba(78,156,132,0.55)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#164E3E"; e.currentTarget.style.borderColor = "rgba(78,156,132,0.28)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Schedule a consultation
            <ArrowRight size={14} weight="regular" aria-hidden="true" />
          </a>
          <a
            href="#process"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "12px",
              background: "transparent",
              color: "rgba(184,216,204,0.48)",
              fontFamily: "var(--font-hanken, system-ui, sans-serif)",
              fontSize: "12.5px",
              fontWeight: 500,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "15px 28px",
              border: "1px solid rgba(184,216,204,0.14)",
              transition: "color 0.4s, border-color 0.4s, transform 0.4s",
              whiteSpace: "nowrap",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#FBF9F3"; e.currentTarget.style.borderColor = "rgba(184,216,204,0.38)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(184,216,204,0.48)"; e.currentTarget.style.borderColor = "rgba(184,216,204,0.14)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Explore the process
          </a>
        </div>
      </div>
    </section>
  );
}
