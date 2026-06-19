"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const NAV_LINKS = [
  { href: "#process", label: "Process" },
  { href: "#services", label: "Services" },
  { href: "#results", label: "Results" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const obs = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 }
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, []);

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo({ top: offset, behavior: "smooth" });
  };

  return (
    <>
      <div ref={sentinelRef} style={{ position: "absolute", top: "50px", height: "1px" }} aria-hidden="true" />
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 500,
          height: "78px",
          display: "flex",
          alignItems: "center",
          borderBottom: scrolled ? "1px solid rgba(78, 156, 132, 0.1)" : "1px solid transparent",
          background: scrolled ? "rgba(7, 33, 26, 0.88)" : "transparent",
          backdropFilter: scrolled ? "blur(24px) saturate(1.6)" : "none",
          transition: "background 0.7s, border-color 0.7s, backdrop-filter 0.7s",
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
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <a
              href="#hero"
              onClick={(e) => handleAnchor(e, "#hero")}
              style={{ display: "flex", alignItems: "center", gap: "11px" }}
              aria-label="Pro Max Assist home"
            >
              <Image src="/Icon.png" alt="Pro Max Assist" width={54} height={54} priority style={{ objectFit: "contain" }} />
              <span
                style={{
                  fontFamily: "var(--font-hanken), system-ui, sans-serif",
                  fontSize: "13.5px",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#FBF9F3",
                }}
              >
                Pro Max Assist
              </span>
            </a>

            <nav
              aria-label="Primary navigation"
              style={{
                display: "flex",
                gap: "44px",
                position: "absolute",
                left: "50%",
                transform: "translateX(-50%)",
              }}
              className="hidden-mobile-nav"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleAnchor(e, link.href)}
                  style={{
                    fontFamily: "var(--font-hanken), system-ui, sans-serif",
                    fontSize: "11.5px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(251,249,243,0.44)",
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#FBF9F3")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(251,249,243,0.44)")}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <a
              href="#contact"
              onClick={(e) => handleAnchor(e, "#contact")}
              className="nav-book"
            >
              Book a call
            </a>
          </div>
        </div>
      </header>
      <style>{`
        @media (max-width: 860px) { .hidden-mobile-nav { display: none !important; } }
      `}</style>
    </>
  );
}
