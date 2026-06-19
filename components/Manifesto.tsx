"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

const COLS = [
  {
    n: "01 — Discovery",
    h: "Design your team's architecture",
    p: "We map your goals, workflows, and culture — then design the precise roles, seniority mix, and structure your next chapter demands.",
  },
  {
    n: "02 — Recruit",
    h: "Top 3% talent, rigorously vetted",
    p: "We source across 12 countries and vet for skill, communication, and long-term fit. Never juniors learning on your budget.",
  },
  {
    n: "03 — Embed & Scale",
    h: "Operational from week one",
    p: "Your team integrates into your tools and rhythm immediately. We own payroll, compliance, and retention — so you own the outcomes.",
  },
];

export default function Manifesto() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      ["#mEye", "#mQuote", "#mc0", "#mc1", "#mc2"].forEach((s) => {
        const el = document.querySelector<HTMLElement>(s);
        if (el) { el.style.opacity = "1"; el.style.transform = "none"; }
      });
      return;
    }

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo("#mEye", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: "#mEye", start: "top 86%", once: true } });
      gsap.fromTo("#mQuote", { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1.25, ease: "expo.out", scrollTrigger: { trigger: "#mQuote", start: "top 84%", once: true } });
      ["#mc0", "#mc1", "#mc2"].forEach((id, i) => {
        gsap.fromTo(id, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1.0, ease: "expo.out", delay: i * 0.13, scrollTrigger: { trigger: id, start: "top 87%", once: true } });
      });
    };

    init();
  }, [reduce]);

  const wrap = {
    width: "100%",
    maxWidth: "1340px",
    marginInline: "auto" as const,
    paddingInline: "clamp(1.5rem, 2rem + 2.5vw, 5rem)",
  };

  return (
    <section
      id="process"
      style={{ background: "#0B2C23", paddingBlock: "clamp(6rem, 11vw, 13rem)", position: "relative", overflow: "hidden" }}
    >
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(50% 55% at 82% 48%, rgba(26,100,78,0.14) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={wrap}>
        <div
          id="mEye"
          style={{
            display: "flex", alignItems: "center", gap: "14px",
            fontFamily: "var(--font-jetbrains, monospace)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: "#CFA968",
            marginBottom: "clamp(3rem, 6vw, 5rem)",
            opacity: reduce ? 1 : 0, transform: reduce ? "none" : "translateY(14px)",
          }}
        >
          <span style={{ width: "32px", height: "1px", background: "#CFA968", flexShrink: 0 }} />
          The Operating Model
        </div>

        <p
          id="mQuote"
          style={{
            fontFamily: "var(--font-spectral, Georgia, serif)",
            fontSize: "clamp(2.2rem, 5.5vw, 5.5rem)",
            fontWeight: 200,
            lineHeight: 1.1,
            letterSpacing: "-0.028em",
            color: "#FBF9F3",
            maxWidth: "22ch",
            opacity: reduce ? 1 : 0,
            transform: reduce ? "none" : "translateY(26px)",
          }}
        >
          We don&rsquo;t fill seats.<br />
          We build{" "}
          <em style={{ fontStyle: "italic", color: "#82BBA9", fontWeight: 200 }}>the infrastructure</em>
          <br />your ambition deserves.
        </p>

        <div className="mfst-cols">
          {COLS.map((col, i) => (
            <div
              key={col.n}
              id={`mc${i}`}
              style={{ opacity: reduce ? 1 : 0, transform: reduce ? "none" : "translateY(18px)" }}
            >
              <div style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.14em", color: "#CFA968", marginBottom: "1.5rem" }}>
                {col.n}
              </div>
              <h3 style={{ fontFamily: "var(--font-spectral, Georgia, serif)", fontSize: "clamp(1.1rem, 1.8vw, 1.6rem)", fontWeight: 300, letterSpacing: "-0.02em", color: "#FBF9F3", marginBottom: "1rem", lineHeight: 1.25 }}>
                {col.h}
              </h3>
              <p style={{ fontFamily: "var(--font-hanken, system-ui, sans-serif)", fontSize: "14px", fontWeight: 300, lineHeight: 1.8, color: "rgba(184,216,204,0.45)" }}>
                {col.p}
              </p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .mfst-cols {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: clamp(2rem, 4vw, 5rem);
          margin-top: clamp(4rem, 7vw, 7rem);
          padding-top: clamp(2.5rem, 4vw, 4rem);
          border-top: 1px solid rgba(78,156,132,0.1);
        }
        @media (max-width: 760px) { .mfst-cols { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
