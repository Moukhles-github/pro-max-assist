"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const METRICS = [
  { target: 500, suffix: "+", label: "Professionals" },
  { target: 98,  suffix: "%", label: "Retention Rate" },
  { target: 3.1, suffix: "×", label: "Avg. Growth"   },
];

export default function Hero() {
  const gridRef     = useRef<HTMLDivElement>(null);
  const vlineRef    = useRef<HTMLDivElement>(null);
  const eyeRuleRef  = useRef<HTMLDivElement>(null);
  const eyeTextRef  = useRef<HTMLSpanElement>(null);
  const h1Ref       = useRef<HTMLHeadingElement>(null);
  const subRef      = useRef<HTMLParagraphElement>(null);
  const actionsRef  = useRef<HTMLDivElement>(null);
  const vlabelRef   = useRef<HTMLDivElement>(null);
  const coordRef    = useRef<HTMLDivElement>(null);
  const metricsRef  = useRef<HTMLDivElement>(null);
  const scrollRef   = useRef<HTMLDivElement>(null);
  const videoRef    = useRef<HTMLVideoElement>(null);
  const sectionRef  = useRef<HTMLElement>(null);
  const reduce      = useReducedMotion();

  const [clock, setClock] = useState("--:--:--");

  useEffect(() => {
    const tick = () => {
      const n = new Date();
      setClock(
        `${String(n.getHours()).padStart(2,"0")}:${String(n.getMinutes()).padStart(2,"0")}:${String(n.getSeconds()).padStart(2,"0")} LOCAL`
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (reduce) {
      document.querySelectorAll<HTMLElement>(".hero-ln > span").forEach((el) => { el.style.transform = "none"; });
      document.querySelectorAll<HTMLElement>(".hgl").forEach((el) => { el.style.transform = "none"; });
      [eyeTextRef, subRef, actionsRef, vlabelRef, coordRef, metricsRef, scrollRef].forEach((r) => {
        if (r.current) { r.current.style.opacity = "1"; r.current.style.transform = "none"; }
      });
      if (eyeRuleRef.current) eyeRuleRef.current.style.transform = "none";
      if (vlineRef.current)   vlineRef.current.style.transform = "none";
      return;
    }

    let ctx: { revert: () => void } | null = null;

    const init = async () => {
      const { gsap }        = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Build grid lines
        const heroEl = sectionRef.current;
        const hh     = heroEl ? heroEl.offsetHeight : window.innerHeight;
        const grid   = gridRef.current;
        if (grid) {
          grid.innerHTML = "";
          for (let i = 1; i * 90 < hh; i++) {
            const gl = document.createElement("div");
            gl.className = "hgl";
            gl.style.top = `${i * 90}px`;
            grid.appendChild(gl);
          }
        }

        // Initial states
        gsap.set(eyeTextRef.current,  { opacity: 0, x: 14 });
        gsap.set(subRef.current,      { opacity: 0, y: 18 });
        gsap.set(actionsRef.current,  { opacity: 0, y: 16 });
        gsap.set(scrollRef.current,   { opacity: 0 });
        gsap.set(metricsRef.current,  { opacity: 0, y: 12 });
        gsap.set(vlabelRef.current,   { opacity: 0 });
        gsap.set(coordRef.current,    { opacity: 0 });

        // Entrance timeline
        const tl = gsap.timeline({ delay: 0.2, defaults: { ease: "expo.out" } });
        tl
          .to(".hgl",                       { scaleX: 1, duration: 1.8, stagger: 0.025 },  0)
          .to(vlineRef.current,             { scaleY: 1, duration: 2.2 },                  0.06)
          .to(eyeRuleRef.current,           { scaleX: 1, duration: 0.8 },                  0.5)
          .to(eyeTextRef.current,           { opacity: 1, x: 0, duration: 0.9 },           0.66)
          .to("#heroH1 .hero-ln > span",    { y: 0, duration: 1.4, stagger: 0.18 },        0.76)
          .to(subRef.current,               { opacity: 1, y: 0, duration: 1.1 },           1.26)
          .to(actionsRef.current,           { opacity: 1, y: 0, duration: 1.0 },           1.44)
          .to(scrollRef.current,            { opacity: 1, duration: 0.9 },                  1.62)
          .to(metricsRef.current,           { opacity: 1, y: 0, duration: 0.9 },           1.70)
          .to(vlabelRef.current,            { opacity: 1, duration: 1.0 },                  1.80)
          .to(coordRef.current,             { opacity: 1, duration: 1.0 },                  1.88);

        // Metric counters
        setTimeout(() => {
          METRICS.forEach((m, i) => {
            const el  = document.getElementById(`metric-${i}`);
            if (!el) return;
            const obj = { v: 0 };
            gsap.to(obj, {
              v: m.target,
              duration: 2.6,
              ease: "power3.out",
              onUpdate() {
                el.textContent =
                  (m.target % 1 === 0 ? Math.round(obj.v) : obj.v.toFixed(1)) + m.suffix;
              },
              onComplete() { el.textContent = m.target + m.suffix; },
            });
          });
        }, 2100);

        // Parallax: content drifts up as user scrolls out
        gsap.to(sectionRef.current, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 1.2,
          },
        });

        // Video subtle zoom-out on scroll
        if (videoRef.current) {
          gsap.fromTo(videoRef.current,
            { scale: 1.06 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom top",
                scrub: 1.8,
              },
            }
          );
        }
      }, sectionRef);

      // Failsafe
      setTimeout(() => {
        document.querySelectorAll<HTMLElement>(".hero-ln > span").forEach((el) => { el.style.transform = "none"; });
        document.querySelectorAll<HTMLElement>(".hgl").forEach((el) => { el.style.transform = "none"; });
        [eyeTextRef, subRef, actionsRef, vlabelRef, coordRef, metricsRef, scrollRef].forEach((r) => {
          if (r.current) { r.current.style.opacity = "1"; r.current.style.transform = "none"; }
        });
      }, 5500);
    };

    init();
    return () => ctx?.revert();
  }, [reduce]);

  const wrap = {
    width: "100%",
    maxWidth: "1340px",
    marginInline: "auto" as const,
    paddingInline: "clamp(1.5rem, 2rem + 2.5vw, 5rem)",
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Hero"
      style={{
        position: "relative",
        minHeight: "100dvh",
        display: "grid",
        gridTemplateRows: "1fr auto",
        overflow: "hidden",
        background: "#07211A",
      }}
    >
      {/* Video background */}
      <video
        ref={videoRef}
        aria-hidden="true"
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          pointerEvents: "none",
          zIndex: 0,
          transformOrigin: "center center",
        }}
      >
        <source src="/Hero-Video.webm" type="video/webm" />
      </video>

      {/* Atmosphere — lighter scrim so video breathes */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "rgba(7,33,26,0.50)", pointerEvents: "none", zIndex: 1 }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(62% 55% at 74% 62%, rgba(26,100,78,0.24) 0%, transparent 70%)", pointerEvents: "none", zIndex: 1 }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(28% 32% at 8% 90%, rgba(185,138,64,0.10) 0%, transparent 60%)", pointerEvents: "none", zIndex: 1 }} />
      {/* Bottom vignette keeps footer legible */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(7,33,26,0.18) 0%, transparent 35%, transparent 55%, rgba(7,33,26,0.72) 100%)", pointerEvents: "none", zIndex: 1 }} />
      {/* Left edge shadow keeps text legible on bright video */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(7,33,26,0.55) 0%, transparent 60%)", pointerEvents: "none", zIndex: 1 }} />

      {/* Grid */}
      <div ref={gridRef} id="heroGrid" aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 2 }} />

      {/* Vertical brass rule */}
      <div
        ref={vlineRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "clamp(2.5rem, 9vw, 11rem)",
          top: 0, bottom: 0,
          width: "1px",
          background: "linear-gradient(180deg, transparent 0%, rgba(207,169,104,0.16) 10%, rgba(207,169,104,0.26) 50%, rgba(207,169,104,0.12) 90%, transparent 100%)",
          transform: "scaleY(0)",
          transformOrigin: "top",
          willChange: "transform",
          zIndex: 3,
        }}
      />

      {/* Scan line */}
      <div className="hero-scan" aria-hidden="true" style={{ zIndex: 3 }} />

      {/* Coord panel */}
      <div
        ref={coordRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "calc(78px + 2rem)",
          right: "clamp(1.5rem, 2rem + 2.5vw, 5rem)",
          zIndex: 10,
          textAlign: "right",
          opacity: 0,
        }}
      >
        <div style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "9px", letterSpacing: "0.16em", color: "rgba(78,156,132,0.38)", lineHeight: 2.1 }}>
          {clock}
        </div>
        <div style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "9px", letterSpacing: "0.16em", color: "rgba(78,156,132,0.38)", lineHeight: 2.1 }}>
          25°46&prime;N &nbsp;80°11&prime;W
        </div>
      </div>

      {/* Main body */}
      <div
        style={{
          ...wrap,
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingBlock: "calc(78px + clamp(3rem, 6vw, 6rem)) clamp(4rem, 6vw, 6rem)",
        }}
      >
        {/* Eyebrow */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "clamp(2rem, 4.5vw, 3.75rem)" }}>
          <div
            ref={eyeRuleRef}
            style={{ flexShrink: 0, width: "36px", height: "1px", background: "#CFA968", transform: "scaleX(0)", transformOrigin: "left" }}
          />
          <span
            ref={eyeTextRef}
            style={{
              fontFamily: "var(--font-jetbrains, monospace)",
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#CFA968",
            }}
          >
            Operational Excellence &nbsp;·&nbsp; Est. 2019
          </span>
        </div>

        {/* H1 — 2 lines with wider container */}
        <h1
          id="heroH1"
          ref={h1Ref}
          style={{
            fontFamily: "var(--font-spectral, Georgia, serif)",
            fontSize: "clamp(3.4rem, 9vw, 10.5rem)",
            fontWeight: 200,
            lineHeight: 0.95,
            letterSpacing: "-0.035em",
            color: "#FBF9F3",
            maxWidth: "28ch",
          }}
        >
          <span className="hero-ln">
            <span>The infrastructure</span>
          </span>
          <span className="hero-ln">
            <span>
              for the company you&rsquo;re{" "}
              <em style={{ fontStyle: "italic", fontWeight: 200, color: "#82BBA9" }}>
                becoming
                <span style={{ fontStyle: "normal", color: "#CFA968" }}>.</span>
              </em>
            </span>
          </span>
        </h1>

        {/* Sub */}
        <p
          ref={subRef}
          style={{
            marginTop: "clamp(2rem, 4vw, 3rem)",
            maxWidth: "44ch",
            fontSize: "clamp(15px, 1.25vw, 18px)",
            fontWeight: 300,
            lineHeight: 1.78,
            color: "rgba(184,216,204,0.62)",
            fontFamily: "var(--font-hanken, system-ui, sans-serif)",
          }}
        >
          We build the teams and operational systems that turn ambitious companies into the ones they&rsquo;re working to become.
        </p>

        {/* CTAs */}
        <div
          ref={actionsRef}
          style={{
            marginTop: "clamp(2rem, 3.5vw, 2.75rem)",
            display: "flex",
            alignItems: "center",
            gap: "2.75rem",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#contact"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "18px",
              fontFamily: "var(--font-hanken, system-ui, sans-serif)",
              fontSize: "12.5px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#FBF9F3",
              transition: "gap 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.gap = "30px")}
            onMouseLeave={(e) => (e.currentTarget.style.gap = "18px")}
          >
            Begin the conversation
            <span
              style={{
                display: "flex",
                alignItems: "center",
                position: "relative",
                width: "54px",
                height: "1px",
                background: "#CFA968",
                flexShrink: 0,
              }}
            >
              <svg
                style={{ position: "absolute", right: "-1px", top: "50%", transform: "translateY(-50%)" }}
                width="7" height="7" viewBox="0 0 7 7" fill="none"
                aria-hidden="true"
              >
                <path d="M0 0 L7 0 L7 7" stroke="#CFA968" strokeWidth="1" fill="none" />
              </svg>
            </span>
          </a>
          <a
            href="#process"
            style={{
              fontFamily: "var(--font-hanken, system-ui, sans-serif)",
              fontSize: "12px",
              fontWeight: 400,
              letterSpacing: "0.07em",
              color: "rgba(184,216,204,0.42)",
              borderBottom: "1px solid rgba(184,216,204,0.18)",
              paddingBottom: "2px",
              transition: "color 0.3s, border-color 0.3s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "rgba(184,216,204,0.72)"; e.currentTarget.style.borderColor = "rgba(184,216,204,0.45)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(184,216,204,0.42)"; e.currentTarget.style.borderColor = "rgba(184,216,204,0.18)"; }}
          >
            See how it works
          </a>
        </div>
      </div>

      {/* Right vertical label */}
      <div
        ref={vlabelRef}
        aria-hidden="true"
        style={{
          position: "absolute",
          right: "clamp(1.5rem, 8vw, 9.5rem)",
          top: "50%",
          zIndex: 10,
          transform: "translateY(-50%) rotate(90deg)",
          transformOrigin: "center",
          whiteSpace: "nowrap",
          display: "flex",
          alignItems: "center",
          gap: "18px",
          opacity: 0,
        }}
        className="vlabel-hide"
      >
        <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#CFA968", opacity: 0.55, flexShrink: 0 }} />
        <span style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "9px", fontWeight: 400, letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(78,156,132,0.45)" }}>
          Pro Max Assist &nbsp;·&nbsp; Miami · Manila · Medellin &nbsp;·&nbsp; 2026
        </span>
        <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "#CFA968", opacity: 0.55, flexShrink: 0 }} />
      </div>

      {/* Bottom bar */}
      <div
        style={{
          ...wrap,
          position: "relative",
          zIndex: 10,
          paddingBottom: "clamp(1.75rem, 3vw, 2.5rem)",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "2rem",
        }}
      >
        <div ref={scrollRef} aria-label="Scroll down" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", opacity: 0 }}>
          <div className="scroll-track" />
          <span style={{ fontFamily: "var(--font-jetbrains, monospace)", fontSize: "8.5px", letterSpacing: "0.28em", textTransform: "uppercase", color: "rgba(184,216,204,0.28)", writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
            Scroll
          </span>
        </div>

        <div ref={metricsRef} style={{ display: "flex", gap: "clamp(2rem, 4vw, 4.5rem)", alignItems: "flex-end", opacity: 0 }} className="metrics-hide">
          {METRICS.map((m, i) => (
            <div key={m.label} style={{ textAlign: "right" }}>
              <div
                id={`metric-${i}`}
                style={{
                  fontFamily: "var(--font-jetbrains, monospace)",
                  fontSize: "clamp(1.35rem, 2.4vw, 2.25rem)",
                  fontWeight: 500,
                  letterSpacing: "-0.025em",
                  color: "#FBF9F3",
                  lineHeight: 1,
                }}
              >
                {`${m.target}${m.suffix}`}
              </div>
              <div style={{ marginTop: "5px", fontFamily: "var(--font-jetbrains, monospace)", fontSize: "8.5px", fontWeight: 400, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(78,156,132,0.45)" }}>
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 980px) { .vlabel-hide { display: none !important; } }
        @media (max-width: 620px) { .metrics-hide { display: none !important; } }
      `}</style>
    </section>
  );
}
