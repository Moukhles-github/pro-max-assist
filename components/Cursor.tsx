"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let raf: number;
    let visible = false;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };

    const onEnter = () => ring.classList.add("cur-hover");
    const onLeave = () => ring.classList.remove("cur-hover");

    const addHover = () => {
      document.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    };

    const lerp = () => {
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      raf = requestAnimationFrame(lerp);
    };

    document.addEventListener("mousemove", onMove);
    addHover();
    raf = requestAnimationFrame(lerp);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
      document.querySelectorAll<HTMLElement>("a, button").forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: "fixed",
          width: 5,
          height: 5,
          background: "#CFA968",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9999,
          transform: "translate(-50%, -50%)",
          opacity: 0,
          willChange: "left, top",
        }}
      />
      <div
        ref={ringRef}
        className="cur-ring"
        style={{
          position: "fixed",
          width: 34,
          height: 34,
          border: "1px solid rgba(207,169,104,0.45)",
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 9998,
          transform: "translate(-50%, -50%)",
          opacity: 0,
          willChange: "left, top",
          transition: "width 0.45s cubic-bezier(0.22,1,0.36,1), height 0.45s cubic-bezier(0.22,1,0.36,1), border-color 0.3s",
        }}
      />
      <style>{`
        .cur-ring.cur-hover { width: 58px !important; height: 58px !important; border-color: rgba(207,169,104,0.8) !important; }
      `}</style>
    </>
  );
}
