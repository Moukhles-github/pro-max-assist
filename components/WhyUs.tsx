"use client";

import { useEffect } from "react";
import { useReducedMotion } from "motion/react";

const ITEMS = [
  { n: "01", h: "Top 3% talent, always", p: "Rigorously vetted for skill, communication, and culture. Never juniors learning on your budget." },
  { n: "02", h: "98% retention rate", p: "We invest in your team's growth and wellbeing so the people you train stay and compound in value." },
  { n: "03", h: "Embedded in weeks", p: "From first call to a fully productive team in as little as four weeks — managed completely end to end." },
  { n: "04", h: "You keep full control", p: "Your team follows your processes and reports directly to you. We handle all the operations behind the scenes." },
];

export default function WhyUs() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      ["#whyLabel", "#whyH2", "#whyRight", "#wi0", "#wi1", "#wi2", "#wi3"].forEach((s) => {
        const el = document.querySelector<HTMLElement>(s);
        if (el) { el.style.opacity = "1"; el.style.transform = "none"; }
      });
      return;
    }

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ([["#whyLabel", 12], ["#whyH2", 22], ["#whyRight", 16]] as [string, number][]).forEach(([id, y]) => {
        gsap.fromTo(id, { opacity: 0, y }, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: id, start: "top 85%", once: true } });
      });
      ["#wi0", "#wi1", "#wi2", "#wi3"].forEach((id, i) => {
        gsap.fromTo(id, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1.0, ease: "expo.out", delay: i * 0.09, scrollTrigger: { trigger: id, start: "top 87%", once: true } });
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
    <section style={{ background: "#FBF9F3", paddingBlock: "clamp(6rem, 11vw, 12rem)" }}>
      <div style={wrap}>
        <div className="why-top">
          <div>
            <div
              id="whyLabel"
              style={{
                fontFamily: "var(--font-jetbrains, monospace)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: "#9A6F31",
                display: "flex", alignItems: "center", gap: "14px", marginBottom: "1.5rem",
                opacity: reduce ? 1 : 0, transform: reduce ? "none" : "translateY(12px)",
              }}
            >
              <span style={{ width: "28px", height: "1px", background: "#9A6F31", flexShrink: 0 }} />
              An operating partner
            </div>
            <h2
              id="whyH2"
              style={{
                fontFamily: "var(--font-spectral, Georgia, serif)", fontSize: "clamp(2.5rem, 5vw, 5rem)", fontWeight: 200, letterSpacing: "-0.03em", lineHeight: 1.06, color: "#14201B",
                opacity: reduce ? 1 : 0, transform: reduce ? "none" : "translateY(22px)",
              }}
            >
              Not a staffing agency.<br />
              An{" "}
              <em style={{ fontStyle: "italic", color: "#1E6450", fontWeight: 200 }}>operating partner.</em>
            </h2>
          </div>
          <div
            id="whyRight"
            style={{ paddingTop: "1.5rem", opacity: reduce ? 1 : 0, transform: reduce ? "none" : "translateY(16px)" }}
          >
            <p style={{ fontFamily: "var(--font-hanken, system-ui, sans-serif)", fontSize: "clamp(14px, 1.35vw, 17px)", fontWeight: 300, lineHeight: 1.82, color: "rgba(20,32,27,0.5)", maxWidth: "44ch" }}>
              We don&rsquo;t fill seats. We design team architecture, recruit from the top 3%, and own the outcomes so you&rsquo;re never managing a vendor, you&rsquo;re leading a team.
            </p>
            <p style={{ fontFamily: "var(--font-hanken, system-ui, sans-serif)", fontSize: "clamp(14px, 1.35vw, 17px)", fontWeight: 300, lineHeight: 1.82, color: "rgba(20,32,27,0.5)", maxWidth: "44ch", marginTop: "1.5rem" }}>
              Every professional we place is supported by our infrastructure: payroll, compliance, culture, growth. The result is retention that compounds year over year.
            </p>
          </div>
        </div>

        <div className="why-grid">
          {ITEMS.map((item, i) => (
            <div
              key={item.n}
              id={`wi${i}`}
              style={{
                paddingTop: "clamp(1.5rem, 2.5vw, 2.25rem)",
                borderTop: "1px solid rgba(20,32,27,0.1)",
                opacity: reduce ? 1 : 0,
                transform: reduce ? "none" : "translateY(16px)",
              }}
            >
              <div style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "9px", fontWeight: 500, letterSpacing: "0.2em", color: "#9A6F31", marginBottom: "1rem" }}>
                {item.n}
              </div>
              <h3 style={{ fontFamily: "var(--font-spectral, Georgia, serif)", fontSize: "clamp(1.15rem, 1.9vw, 1.65rem)", fontWeight: 300, letterSpacing: "-0.02em", color: "#14201B", marginBottom: "0.75rem", lineHeight: 1.22 }}>
                {item.h}
              </h3>
              <p style={{ fontFamily: "var(--font-hanken, system-ui, sans-serif)", fontSize: "13.5px", fontWeight: 300, lineHeight: 1.78, color: "rgba(20,32,27,0.48)", maxWidth: "30ch" }}>
                {item.p}
              </p>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .why-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(3rem, 6vw, 8rem);
          align-items: start;
          padding-bottom: clamp(4rem, 7vw, 6.5rem);
          border-bottom: 1px solid rgba(20,32,27,0.1);
          margin-bottom: clamp(3.5rem, 6vw, 6rem);
        }
        .why-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(1.5rem, 2.5vw, 2.5rem) clamp(3rem, 6vw, 8rem);
        }
        @media (max-width: 760px) { .why-top { grid-template-columns: 1fr; } }
        @media (max-width: 600px) { .why-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
}
