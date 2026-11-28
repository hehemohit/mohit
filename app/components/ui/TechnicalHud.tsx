"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const CHAPTER_MAP: { id: string; label: string }[] = [
  { id: "hero", label: "00 / 07 — HERO STAGE" },
  { id: "philosophy", label: "01 / 07 — ABOUT" },
  { id: "projects", label: "02 / 07 — SELECTED WORK" },
  { id: "experience", label: "03 / 07 — EXPERIENCE" },
  { id: "skills", label: "04 / 07 — SKILLS" },
  { id: "leetcode", label: "05 / 07 — LEETCODE" },
  { id: "education", label: "06 / 07 — EDUCATION" },
  { id: "contact", label: "07 / 07 — CONTACT" },
];

export function emitPortalLight(isLight: boolean) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("hud:portal-light", { detail: isLight }));
  }
}

export function emitHeroChapter(label: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("hud:hero-chapter", { detail: label }));
  }
}

export const TechnicalHud = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.0005,
  });

  const [isLightHud, setIsLightHud] = useState(false);
  const [heroChapter, setHeroChapter] = useState("01 / 08 — IDENTITY");
  const [activeSectionId, setActiveSectionId] = useState("hero");
  const [timecode, setTimecode] = useState("00:00:02:04");

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const coordsRef = useRef<HTMLSpanElement | null>(null);

  // Listen for hero portal light inversion and sub-chapter updates
  useEffect(() => {
    const onPortal = (e: Event) => {
      setIsLightHud(Boolean((e as CustomEvent<boolean>).detail));
    };
    const onChapter = (e: Event) => {
      setHeroChapter((e as CustomEvent<string>).detail);
    };
    window.addEventListener("hud:portal-light", onPortal);
    window.addEventListener("hud:hero-chapter", onChapter);
    return () => {
      window.removeEventListener("hud:portal-light", onPortal);
      window.removeEventListener("hud:hero-chapter", onChapter);
    };
  }, []);

  // Track active section for chapter label
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );

    CHAPTER_MAP.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Update 24fps SMPTE timecode from scroll progress without per-frame React churn
  useEffect(() => {
    let lastShown = "";
    const unsubscribe = scrollYProgress.on("change", (p) => {
      const totalFrames = Math.round(51 + 24 * 12 * p);
      const secs = Math.floor(totalFrames / 24);
      const frames = totalFrames % 24;
      const next = `00:00:${String(secs).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
      if (next !== lastShown) {
        lastShown = next;
        setTimecode(next);
      }
    });
    return unsubscribe;
  }, [scrollYProgress]);

  // Zero-re-render crosshair cursor readout on desktop
  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const onMove = (e: PointerEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.opacity = "0.6";
        cursorRef.current.style.transform = `translate3d(${e.clientX - 5}px, ${e.clientY - 8}px, 0)`;
      }
      if (coordsRef.current) {
        coordsRef.current.textContent = `X ${String(Math.round(e.clientX)).padStart(4, "0")} Y ${String(Math.round(e.clientY)).padStart(4, "0")}`;
      }
    };

    const onLeave = () => {
      if (cursorRef.current) cursorRef.current.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const chapterText =
    activeSectionId === "hero"
      ? heroChapter
      : CHAPTER_MAP.find((c) => c.id === activeSectionId)?.label ?? "01 / 08 — IDENTITY";

  return (
    <>
      {/* FIXED ARCHITECTURAL HUD FRAME & RULERS (respects lg:w-20 Sidebar) */}
      <div className="fixed inset-0 lg:left-20 pointer-events-none z-40">
        <div
          className={`absolute inset-[var(--frame)] border transition-colors duration-300 ${
            isLightHud ? "border-black/15" : "border-white/10"
          }`}
        />
        <div
          className={`absolute top-[var(--frame)] left-[var(--frame)] right-[var(--frame)] h-2 ${
            isLightHud ? "ruler-top-light" : "ruler-top"
          }`}
        />
        <div
          className={`absolute top-[var(--frame)] left-[var(--frame)] bottom-[var(--frame)] w-2 ${
            isLightHud ? "ruler-left-light" : "ruler-left"
          }`}
        />

        {/* Corner Registration Marks */}
        <span
          className={`hidden sm:block absolute top-[calc(var(--frame)+14px)] left-[calc(var(--frame)+14px)] font-mono text-[11px] leading-none opacity-45 ${
            isLightHud ? "text-black" : "text-primary"
          }`}
        >
          +
        </span>
        <span
          className={`hidden sm:block absolute top-[calc(var(--frame)+14px)] right-[calc(var(--frame)+14px)] font-mono text-[11px] leading-none opacity-45 ${
            isLightHud ? "text-black" : "text-primary"
          }`}
        >
          +
        </span>
        <span
          className={`hidden sm:block absolute bottom-[calc(var(--frame)+32px)] left-[calc(var(--frame)+14px)] font-mono text-[11px] leading-none opacity-45 ${
            isLightHud ? "text-black" : "text-primary"
          }`}
        >
          +
        </span>
        <span
          className={`hidden sm:block absolute bottom-[calc(var(--frame)+32px)] right-[calc(var(--frame)+14px)] font-mono text-[11px] leading-none opacity-45 ${
            isLightHud ? "text-black" : "text-primary"
          }`}
        >
          +
        </span>
      </div>

      {/* BOTTOM HUD TELEMETRY BAR */}
      <div className="fixed bottom-[calc(var(--frame)+8px)] left-[calc(var(--frame)+16px)] right-[calc(var(--frame)+16px)] lg:left-[calc(5rem+var(--frame)+16px)] z-40 pointer-events-none">
        <div
          className={`flex items-center justify-between text-[10px] sm:text-[11px] font-mono tracking-[0.14em] mb-1.5 transition-colors duration-300 ${
            isLightHud ? "text-black/70" : "text-white/65"
          }`}
        >
          <div className="flex items-center gap-4 sm:gap-6">
            <span className="tabular-nums font-bold">{timecode}</span>
            <span className="uppercase">{chapterText}</span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span className={isLightHud ? "text-black/60" : "text-primary/80"}>
              BOM 19.07N 72.87E
            </span>
          </div>
        </div>

        {/* Smooth GPU-accelerated Progress Hairline */}
        <div
          className={`w-full h-[1px] relative overflow-hidden ${
            isLightHud ? "bg-black/15" : "bg-white/15"
          }`}
        >
          <motion.div
            className={`absolute inset-0 origin-left ${
              isLightHud ? "bg-black" : "bg-primary"
            }`}
            style={{ scaleX: smoothProgress }}
          />
        </div>
      </div>

      {/* LIVE CROSSHAIR CURSOR READOUT (Desktop only) */}
      <div
        ref={cursorRef}
        className={`fixed top-0 left-0 pointer-events-none z-50 hidden md:flex items-start gap-1.5 font-mono text-[9px] tracking-widest transition-colors duration-300 ${
          isLightHud ? "text-black" : "text-primary"
        }`}
        style={{ opacity: 0, willChange: "transform" }}
      >
        <span className="text-sm leading-none font-light">+</span>
        <span ref={coordsRef} className="mt-2 whitespace-nowrap text-white/75 mix-blend-difference">
          X 0000 Y 0000
        </span>
      </div>
    </>
  );
};
