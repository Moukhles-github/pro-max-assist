"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { useReducedMotion } from "motion/react";

const CONTACT_INFO = [
  {
    label: "Phone",
    value: "+1 (305) 000-0000",
    href: "tel:+13050000000",
    note: "Mon – Fri, 9am – 6pm EST",
  },
  {
    label: "Email",
    value: "hello@promaxassist.com",
    href: "mailto:hello@promaxassist.com",
    note: "We reply within one business day",
  },
];

type FormState = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });
  const [status, setStatus] = useState<FormState>("idle");

  useEffect(() => {
    if (reduce) {
      document.querySelectorAll<HTMLElement>(".cta-reveal").forEach((el) => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      document.querySelectorAll<HTMLElement>(".cta-reveal").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            ease: "expo.out",
            delay: i * 0.07,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });
    };

    init();
  }, [reduce]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Placeholder — Resend + Supabase to be wired up later
    setTimeout(() => setStatus("success"), 1200);
  };

  const field = (
    name: keyof typeof form,
    label: string,
    type = "text",
    isTextarea = false
  ) => {
    const shared: React.CSSProperties = {
      width: "100%",
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(78,156,132,0.18)",
      color: "#FBF9F3",
      fontFamily: "var(--font-hanken, system-ui, sans-serif)",
      fontSize: "14px",
      fontWeight: 300,
      padding: "14px 16px",
      outline: "none",
      transition: "border-color 0.3s",
      resize: "none" as const,
    };

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <label
          htmlFor={`cf-${name}`}
          style={{
            fontFamily: "var(--font-jetbrains, monospace)",
            fontSize: "9px",
            fontWeight: 500,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "rgba(78,156,132,0.55)",
          }}
        >
          {label}
        </label>
        {isTextarea ? (
          <textarea
            id={`cf-${name}`}
            name={name}
            rows={5}
            value={form[name]}
            onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
            required={name === "email" || name === "name" || name === "message"}
            style={shared}
            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(207,169,104,0.45)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(78,156,132,0.18)")}
          />
        ) : (
          <input
            id={`cf-${name}`}
            name={name}
            type={type}
            value={form[name]}
            onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
            required={name === "email" || name === "name"}
            style={shared}
            onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(207,169,104,0.45)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "rgba(78,156,132,0.18)")}
          />
        )}
      </div>
    );
  };

  const wrap: React.CSSProperties = {
    width: "100%",
    maxWidth: "1340px",
    marginInline: "auto",
    paddingInline: "clamp(1.5rem, 2rem + 2.5vw, 5rem)",
    position: "relative",
    zIndex: 2,
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      style={{
        background: "#0B2C23",
        paddingBlock: "clamp(6rem, 10vw, 11rem)",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(78,156,132,0.09)",
      }}
    >
      {/* Atmosphere */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(55% 60% at 75% 40%, rgba(26,100,78,0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(30% 35% at 10% 85%, rgba(185,138,64,0.06) 0%, transparent 60%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <div style={wrap}>
        {/* Header */}
        <div className="cta-reveal" style={{ marginBottom: "clamp(3rem, 5vw, 5rem)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "1.5rem" }}>
            <div style={{ width: "28px", height: "1px", background: "#CFA968" }} />
            <span
              style={{
                fontFamily: "var(--font-jetbrains, monospace)",
                fontSize: "9.5px",
                fontWeight: 500,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "#CFA968",
              }}
            >
              Start the conversation
            </span>
          </div>
          <h2
            style={{
              fontFamily: "var(--font-spectral, Georgia, serif)",
              fontSize: "clamp(2.6rem, 5.5vw, 6rem)",
              fontWeight: 200,
              lineHeight: 0.97,
              letterSpacing: "-0.03em",
              color: "#FBF9F3",
              maxWidth: "18ch",
            }}
          >
            The right team is<br />
            <em style={{ fontStyle: "italic", color: "#82BBA9" }}>one call away.</em>
          </h2>
        </div>

        {/* Two-column grid */}
        <div className="contact-grid">
          {/* Left — contact info */}
          <div style={{ display: "flex", flexDirection: "column", gap: "3rem", paddingTop: "0.5rem" }}>
            {CONTACT_INFO.map((item) => (
              <div key={item.label} className="cta-reveal">
                <div
                  style={{
                    fontFamily: "var(--font-jetbrains, monospace)",
                    fontSize: "9px",
                    fontWeight: 500,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "rgba(78,156,132,0.45)",
                    marginBottom: "0.6rem",
                  }}
                >
                  {item.label}
                </div>
                <a
                  href={item.href}
                  style={{
                    fontFamily: "var(--font-hanken, system-ui, sans-serif)",
                    fontSize: "clamp(1.1rem, 2vw, 1.5rem)",
                    fontWeight: 300,
                    color: "#FBF9F3",
                    letterSpacing: "-0.01em",
                    display: "block",
                    transition: "color 0.3s",
                    marginBottom: "0.35rem",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#CFA968")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#FBF9F3")}
                >
                  {item.value}
                </a>
                <span
                  style={{
                    fontFamily: "var(--font-jetbrains, monospace)",
                    fontSize: "10px",
                    letterSpacing: "0.1em",
                    color: "rgba(184,216,204,0.28)",
                  }}
                >
                  {item.note}
                </span>
              </div>
            ))}

            {/* Divider + tagline */}
            <div className="cta-reveal" style={{ paddingTop: "1rem", borderTop: "1px solid rgba(78,156,132,0.1)" }}>
              <p
                style={{
                  fontFamily: "var(--font-hanken, system-ui, sans-serif)",
                  fontSize: "13px",
                  fontWeight: 300,
                  lineHeight: 1.8,
                  color: "rgba(184,216,204,0.32)",
                  maxWidth: "32ch",
                }}
              >
                We work with companies across Miami, Manila, and Medellin. Typical engagements begin within two weeks.
              </p>
            </div>
          </div>

          {/* Right — contact form */}
          <div className="cta-reveal">
            {status === "success" ? (
              <div
                style={{
                  height: "100%",
                  minHeight: "360px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  justifyContent: "center",
                  gap: "1rem",
                }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    border: "1px solid rgba(78,156,132,0.45)",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                    <path d="M1 5L5.5 9L13 1" stroke="#4E9C84" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p
                  style={{
                    fontFamily: "var(--font-spectral, Georgia, serif)",
                    fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                    fontWeight: 200,
                    color: "#FBF9F3",
                    lineHeight: 1.2,
                  }}
                >
                  Message received.<br />
                  <em style={{ color: "#82BBA9", fontStyle: "italic" }}>We&rsquo;ll be in touch.</em>
                </p>
                <button
                  onClick={() => { setStatus("idle"); setForm({ name: "", company: "", email: "", message: "" }); }}
                  style={{
                    marginTop: "0.5rem",
                    fontFamily: "var(--font-jetbrains, monospace)",
                    fontSize: "9.5px",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(78,156,132,0.5)",
                    background: "none",
                    border: "none",
                    padding: 0,
                    cursor: "none",
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#CFA968")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(78,156,132,0.5)")}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <div className="cf-row">
                  {field("name", "Full Name")}
                  {field("company", "Company")}
                </div>
                {field("email", "Email Address", "email")}
                {field("message", "Tell us about your team needs", "text", true)}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  style={{
                    alignSelf: "flex-start",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "16px",
                    background: status === "submitting" ? "rgba(22,78,62,0.6)" : "#164E3E",
                    color: "#FBF9F3",
                    fontFamily: "var(--font-hanken, system-ui, sans-serif)",
                    fontSize: "11.5px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "15px 32px",
                    border: "1px solid rgba(78,156,132,0.3)",
                    cursor: "none",
                    transition: "background 0.4s, border-color 0.4s, transform 0.35s",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    if (status !== "submitting") {
                      e.currentTarget.style.background = "#1E6450";
                      e.currentTarget.style.borderColor = "rgba(78,156,132,0.55)";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#164E3E";
                    e.currentTarget.style.borderColor = "rgba(78,156,132,0.3)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  {status === "submitting" ? (
                    <>
                      Sending
                      <span style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            style={{
                              width: "3px",
                              height: "3px",
                              borderRadius: "50%",
                              background: "#CFA968",
                              animation: `cfDot 1.2s ${i * 0.2}s ease-in-out infinite`,
                            }}
                          />
                        ))}
                      </span>
                    </>
                  ) : (
                    <>
                      Send message
                      <span
                        style={{
                          display: "flex",
                          alignItems: "center",
                          position: "relative",
                          width: "32px",
                          height: "1px",
                          background: "#CFA968",
                          flexShrink: 0,
                        }}
                      >
                        <svg
                          style={{ position: "absolute", right: "-1px", top: "50%", transform: "translateY(-50%)" }}
                          width="6" height="6" viewBox="0 0 6 6" fill="none"
                          aria-hidden="true"
                        >
                          <path d="M0 0 L6 0 L6 6" stroke="#CFA968" strokeWidth="1" fill="none" />
                        </svg>
                      </span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: clamp(3rem, 6vw, 7rem);
          align-items: start;
        }
        @media (max-width: 780px) {
          .contact-grid { grid-template-columns: 1fr; gap: 3rem; }
        }
        .cf-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }
        @media (max-width: 500px) {
          .cf-row { grid-template-columns: 1fr; }
        }
        @keyframes cfDot {
          0%, 80%, 100% { opacity: 0.2; transform: scale(0.85); }
          40% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </section>
  );
}
