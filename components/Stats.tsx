"use client";

import { Fragment, useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

const STATS = [
  { target: 500, suffix: "+", label: "Professionals", desc: "Top-vetted talent placed across 12 countries" },
  { target: 98, suffix: "%", label: "Retention", desc: "Industry-leading team retention year over year" },
  { target: 3.1, suffix: "×", label: "Growth Multiple", desc: "Avg. revenue growth for clients within 18 months" },
  { target: 4, suffix: " wks", label: "Time to Live", desc: "From first call to a fully embedded, producing team" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      document.querySelectorAll<HTMLElement>(".stat-item").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      STATS.forEach((stat, i) => {
        const el = document.getElementById(`stat-${i}`);
        const valEl = document.getElementById(`stat-val-${i}`);
        if (!el || !valEl) return;

        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1, y: 0, duration: 1.1, ease: "expo.out", delay: i * 0.08,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );

        const obj = { v: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          once: true,
          onEnter() {
            gsap.to(obj, {
              v: stat.target,
              duration: 2.2,
              ease: "power3.out",
              onUpdate() {
                valEl.textContent =
                  stat.target % 1 === 0
                    ? String(Math.round(obj.v))
                    : obj.v.toFixed(1);
              },
              onComplete() {
                valEl.textContent =
                  stat.target % 1 === 0 ? String(stat.target) : stat.target.toFixed(1);
                const numEl = document.getElementById(`stat-num-${i}`);
                if (numEl && !numEl.querySelector(".stat-suf")) {
                  const s = document.createElement("span");
                  s.className = "stat-suf";
                  s.textContent = stat.suffix;
                  s.style.cssText =
                    "font-family:var(--font-jetbrains,monospace);font-size:0.42em;font-weight:400;color:#CFA968;margin-top:0.2em;margin-left:0.06em;display:inline-block;";
                  numEl.appendChild(s);
                }
              },
            });
          },
        });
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
      ref={sectionRef}
      id="results"
      style={{
        background: "#07211A",
        paddingBlock: "clamp(5rem, 9vw, 10rem)",
        borderBottom: "1px solid rgba(78,156,132,0.09)",
      }}
    >
      <div style={wrap}>
        <div className="stats-grid">
          {STATS.map((stat, i) => (
            <Fragment key={stat.label}>
              <div
                id={`stat-${i}`}
                className="stat-item"
                style={{
                  paddingInline: "clamp(1.5rem, 4vw, 3.5rem)",
                  opacity: reduce ? 1 : 0,
                  transform: reduce ? "none" : "translateY(20px)",
                  ...(i === 0 && { paddingLeft: 0 }),
                  ...(i === STATS.length - 1 && { paddingRight: 0 }),
                }}
              >
                <div
                  id={`stat-num-${i}`}
                  style={{
                    fontFamily: "var(--font-spectral, Georgia, serif)",
                    fontSize: "clamp(2.8rem, 6.5vw, 7.5rem)",
                    fontWeight: 200,
                    letterSpacing: "-0.045em",
                    color: "#FBF9F3",
                    lineHeight: 1,
                    display: "flex",
                    alignItems: "flex-start",
                  }}
                >
                  <span id={`stat-val-${i}`}>{stat.target}</span>
                  {reduce && (
                    <span style={{ fontFamily: "var(--font-jetbrains,monospace)", fontSize: "0.42em", fontWeight: 400, color: "#CFA968", marginTop: "0.2em", marginLeft: "0.06em", display: "inline-block" }}>
                      {stat.suffix}
                    </span>
                  )}
                </div>
                <div style={{ marginTop: "1rem", fontFamily: "var(--font-jetbrains, monospace)", fontSize: "9px", fontWeight: 500, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(78,156,132,0.5)" }}>
                  {stat.label}
                </div>
                <div style={{ marginTop: "0.5rem", fontSize: "13px", fontWeight: 300, lineHeight: 1.6, color: "rgba(184,216,204,0.32)", maxWidth: "18ch", fontFamily: "var(--font-hanken, system-ui, sans-serif)" }}>
                  {stat.desc}
                </div>
              </div>
              {i < STATS.length - 1 && (
                <div className="stat-divider" style={{ background: "rgba(78,156,132,0.1)", alignSelf: "stretch" }} />
              )}
            </Fragment>
          ))}
        </div>
      </div>
      <style>{`
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr 1px 1fr 1px 1fr 1px 1fr;
        }
        @media (max-width: 760px) {
          .stats-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem 2rem;
          }
          .stat-divider { display: none; }
          .stat-item { padding-inline: 0 !important; }
        }
      `}</style>
    </section>
  );
}
