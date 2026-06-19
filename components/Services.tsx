"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";

const SERVICES = [
  {
    n: "01",
    title: "Engineering & AI",
    pills: ["Full-stack", "AI / ML", "QA & Testing", "DevOps"],
  },
  {
    n: "02",
    title: "Operations & Finance",
    pills: ["Back-office", "Bookkeeping", "Administration", "Compliance"],
  },
  {
    n: "03",
    title: "Growth & Support",
    pills: ["Marketing", "Customer success", "Creative", "Sales ops"],
  },
];

export default function Services() {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      ["#svc0", "#svc1", "#svc2"].forEach((s) => {
        const el = document.querySelector<HTMLElement>(s);
        if (el) { el.style.opacity = "1"; el.style.transform = "none"; }
      });
      return;
    }

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ["#svc0", "#svc1", "#svc2"].forEach((id, i) => {
        gsap.fromTo(id, { opacity: 0, y: 14 }, {
          opacity: 1, y: 0, duration: 1.05, ease: "expo.out", delay: i * 0.1,
          scrollTrigger: { trigger: id, start: "top 86%", once: true },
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
      id="services"
      style={{ background: "#07211A", paddingBlock: "clamp(6rem, 10vw, 11rem)", borderTop: "1px solid rgba(78,156,132,0.09)" }}
    >
      <div style={wrap}>
        <div className="svcs-header">
          <div>
            <div style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.22em", textTransform: "uppercase", color: "#CFA968", display: "flex", alignItems: "center", gap: "14px", marginBottom: "1.5rem" }}>
              <span style={{ width: "30px", height: "1px", background: "#CFA968", flexShrink: 0 }} />
              What we build
            </div>
            <h2 style={{ fontFamily: "var(--font-spectral, Georgia, serif)", fontSize: "clamp(2rem, 4vw, 4.2rem)", fontWeight: 200, letterSpacing: "-0.03em", color: "#FBF9F3", lineHeight: 1.08 }}>
              Dedicated teams for<br />every function.
            </h2>
          </div>
          <p style={{ fontFamily: "var(--font-hanken, system-ui, sans-serif)", fontSize: "14px", fontWeight: 300, color: "rgba(184,216,204,0.4)", maxWidth: "34ch", lineHeight: 1.78 }} className="svcs-sub">
            Engage a single specialist or an entire department. Senior by default, embedded end-to-end, yours alone.
          </p>
        </div>

        <div style={{ marginTop: "0" }}>
          {SERVICES.map((svc, i) => (
            <a
              key={svc.n}
              id={`svc${i}`}
              href="#contact"
              className="svc-row"
              style={{
                display: "grid",
                gridTemplateColumns: "4ch 1fr auto",
                alignItems: "center",
                gap: `0 clamp(2rem, 4vw, 5rem)`,
                paddingBlock: "clamp(1.75rem, 3vw, 2.75rem)",
                borderBottom: "1px solid rgba(78,156,132,0.08)",
                opacity: reduce ? 1 : 0,
                transform: reduce ? "none" : "translateY(14px)",
              }}
              onMouseEnter={(e) => {
                const arrow = e.currentTarget.querySelector<HTMLElement>(".svc-arrow");
                if (arrow) { arrow.style.background = "#CFA968"; arrow.style.borderColor = "#CFA968"; arrow.style.transform = "rotate(45deg)"; arrow.style.color = "#07211A"; }
                const title = e.currentTarget.querySelector<HTMLElement>(".svc-title");
                if (title) title.style.color = "#B8D8CC";
                const pills = e.currentTarget.querySelectorAll<HTMLElement>(".svc-pill");
                pills.forEach((p) => { p.style.color = "rgba(78,156,132,0.68)"; p.style.borderColor = "rgba(78,156,132,0.3)"; });
              }}
              onMouseLeave={(e) => {
                const arrow = e.currentTarget.querySelector<HTMLElement>(".svc-arrow");
                if (arrow) { arrow.style.background = "transparent"; arrow.style.borderColor = "rgba(207,169,104,0.14)"; arrow.style.transform = "rotate(0)"; arrow.style.color = "rgba(207,169,104,0.45)"; }
                const title = e.currentTarget.querySelector<HTMLElement>(".svc-title");
                if (title) title.style.color = "#FBF9F3";
                const pills = e.currentTarget.querySelectorAll<HTMLElement>(".svc-pill");
                pills.forEach((p) => { p.style.color = "rgba(78,156,132,0.42)"; p.style.borderColor = "rgba(78,156,132,0.14)"; });
              }}
            >
              <div style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "10px", fontWeight: 500, letterSpacing: "0.14em", color: "rgba(207,169,104,0.42)", flexShrink: 0 }}>
                {svc.n}
              </div>
              <div>
                <div
                  className="svc-title"
                  style={{ fontFamily: "var(--font-spectral, Georgia, serif)", fontSize: "clamp(1.5rem, 3.2vw, 3.2rem)", fontWeight: 200, letterSpacing: "-0.025em", color: "#FBF9F3", lineHeight: 1.1, transition: "color 0.4s", marginBottom: "0.65rem" }}
                >
                  {svc.title}
                </div>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {svc.pills.map((pill) => (
                    <span
                      key={pill}
                      className="svc-pill"
                      style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "8.5px", fontWeight: 400, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(78,156,132,0.42)", border: "1px solid rgba(78,156,132,0.14)", padding: "3px 9px", transition: "color 0.3s, border-color 0.3s" }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
              <div
                className="svc-arrow"
                style={{
                  width: "46px", height: "46px",
                  border: "1px solid rgba(207,169,104,0.14)",
                  borderRadius: "50%",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  flexShrink: 0,
                  color: "rgba(207,169,104,0.45)",
                  transition: "background 0.4s, border-color 0.4s, transform 0.5s, color 0.4s",
                }}
              >
                <ArrowRight size={15} weight="regular" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </div>
      <style>{`
        .svcs-header {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 3rem;
          padding-bottom: clamp(3rem, 5vw, 5rem);
          border-bottom: 1px solid rgba(78,156,132,0.1);
          flex-wrap: wrap;
        }
        .svcs-sub { text-align: right; }
        @media (max-width: 680px) { .svcs-sub { text-align: left; } }
      `}</style>
    </section>
  );
}
