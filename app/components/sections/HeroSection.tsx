"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowDown, Play } from "lucide-react";
import { emitHeroChapter, emitPortalLight } from "../ui/TechnicalHud";
import { playSound } from "../ui/soundEngine";

interface ToolCard {
  id: string;
  name: string;
  fig: string;
  index: string;
  baseAngle: number;
  yOffset: number;
  glyph: string;
  metric: string;
  targetSection: string;
}

const TOOL_CARDS: ToolCard[] = [
  { id: "aws", name: "AWS Bedrock", fig: "FIG. 01", index: "T/01", baseAngle: 0.0, yOffset: 2, glyph: "AWS", metric: "ZeroGrid · 4-Agent Triage", targetSection: "projects" },
  { id: "nextjs", name: "Next.js", fig: "FIG. 02", index: "T/02", baseAngle: 0.58, yOffset: -1, glyph: "N", metric: "Study-Focus · SSR", targetSection: "projects" },
  { id: "langgraph", name: "LangGraph", fig: "FIG. 03", index: "T/03", baseAngle: 1.15, yOffset: -4, glyph: "LG", metric: "FitMatrix · 5 Agents", targetSection: "projects" },
  { id: "kotlin", name: "Kotlin", fig: "FIG. 04", index: "T/04", baseAngle: 1.72, yOffset: -6, glyph: "K", metric: "8-Hop P2P Mesh", targetSection: "projects" },
  { id: "react", name: "React", fig: "FIG. 05", index: "T/05", baseAngle: 2.3, yOffset: -5, glyph: "R", metric: "DigitalVigyapan · CMS", targetSection: "experience" },
  { id: "strands", name: "Strands SDK", fig: "FIG. 06", index: "T/06", baseAngle: 2.88, yOffset: -2, glyph: "AI", metric: "JEV System 1 · Forsyt", targetSection: "experience" },
  { id: "redis", name: "Redis", fig: "FIG. 07", index: "T/07", baseAngle: 3.45, yOffset: 1, glyph: "RD", metric: "Atomic Locks & Cache", targetSection: "skills" },
  { id: "typescript", name: "TypeScript", fig: "FIG. 08", index: "T/08", baseAngle: 4.02, yOffset: 3, glyph: "TS", metric: "EduAble · 1st / 500+", targetSection: "projects" },
  { id: "docker", name: "Docker", fig: "FIG. 09", index: "T/09", baseAngle: 4.6, yOffset: 1, glyph: "DK", metric: "ECS Fargate & K8s", targetSection: "skills" },
  { id: "nodejs", name: "Node.js", fig: "FIG. 10", index: "T/10", baseAngle: 5.18, yOffset: 3, glyph: "JS", metric: "SSE & REST Services", targetSection: "skills" },
  { id: "gcp", name: "GCP", fig: "FIG. 11", index: "T/11", baseAngle: 5.72, yOffset: 0, glyph: "GC", metric: "GCS & Multi-Channel", targetSection: "experience" },
];

function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

export const HeroSection = () => {
  const stageRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  const scrollVelocity = useVelocity(scrollY);

  // GPU-friendly MotionValues for sticky hero choreography
  const silShiftX = useTransform(
    scrollYProgress,
    [0, 0.18, 0.42, 0.56, 0.78],
    [0, 0, 16, 16, 0]
  );
  const silScale = useTransform(
    scrollYProgress,
    [0, 0.18, 0.42, 0.56, 0.78],
    [1, 1, 0.86, 0.86, 1.02]
  );
  const silTransform = useMotionTemplate`translate(calc(-50% + ${silShiftX}vw), 14%) scale(${silScale})`;

  const photoOpacity = useTransform(scrollYProgress, [0.12, 0.32], [1, 0]);
  const silOpacity = useTransform(scrollYProgress, [0.12, 0.32], [0, 1]);
  const identityOpacity = useTransform(scrollYProgress, [0, 0.15, 0.27], [1, 1, 0]);
  const identityY = useTransform(scrollYProgress, [0.14, 0.3], [0, -32]);

  const creativeOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.34, 0.52, 0.65],
    [0, 1, 1, 0]
  );
  const creativeY = useTransform(scrollYProgress, [0.2, 0.36], [32, 0]);

  const orbitOpacity = useTransform(scrollYProgress, [0.46, 0.64], [1, 0]);
  const subnavOpacity = useTransform(scrollYProgress, [0.12, 0.28], [1, 0]);
  const bottomCtaOpacity = useTransform(scrollYProgress, [0.1, 0.26], [1, 0]);

  const portalRadius = useTransform(scrollYProgress, [0.5, 0.78], [0, 145]);
  const portalCenterX = useTransform(silShiftX, (sx) => 50 + sx * 0.5);
  const portalClipPath = useMotionTemplate`circle(${portalRadius}% at ${portalCenterX}% 54%)`;
  const portalRingOpacity = useTransform(
    scrollYProgress,
    [0.5, 0.52, 0.76, 0.8],
    [0, 1, 1, 0]
  );
  const designerOpacity = useTransform(scrollYProgress, [0.62, 0.76], [0, 1]);

  // Lightweight state for 3D orbital card math, mouse parallax, and glitch bursts
  const [mounted, setMounted] = useState(false);
  const [scrollP, setScrollP] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ normX: 0, normY: 0 });
  const [glitchSeed, setGlitchSeed] = useState(0);
  const lastGlitchRef = useRef(0);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setScrollP(p);
    emitPortalLight(p > 0.64 && p < 0.97);
    emitHeroChapter(
      p > 0.58 ? "02 / 08 — DISCIPLINE" : "01 / 08 — IDENTITY"
    );
  });

  // Velocity-reactive glitch trigger
  useMotionValueEvent(scrollVelocity, "change", (v) => {
    if (prefersReducedMotion) return;
    const now = performance.now();
    if (Math.abs(v) > 2200 && now - lastGlitchRef.current > 900) {
      lastGlitchRef.current = now;
      setGlitchSeed(Math.random() + 0.15);
      setTimeout(() => setGlitchSeed(0), 140);
    }
  });

  // Periodic subtle slice glitch burst
  useEffect(() => {
    if (prefersReducedMotion) return;
    let timeoutId: ReturnType<typeof setTimeout>;
    const triggerGlitch = () => {
      setGlitchSeed(Math.random() + 0.1);
      setTimeout(() => setGlitchSeed(Math.random() + 0.1), 70);
      setTimeout(() => setGlitchSeed(Math.random() + 0.1), 140);
      setTimeout(() => setGlitchSeed(0), 220);
      timeoutId = setTimeout(triggerGlitch, 4200 + Math.random() * 2600);
    };
    timeoutId = setTimeout(triggerGlitch, 2400);
    return () => clearTimeout(timeoutId);
  }, [prefersReducedMotion]);

  // Continuous 3D orbital rotation
  useEffect(() => {
    if (prefersReducedMotion) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const speed = hoveredTool ? 0.04 : 0.22;
      setOrbitAngle((prev) => prev + dt * speed);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hoveredTool, prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const normX = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const normY = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    setMousePos({ normX, normY });
  };

  const scrollToStageProgress = (targetP: number) => {
    const el = stageRef.current;
    if (!el) return;
    const totalScrollable = el.offsetHeight - window.innerHeight;
    const top = el.offsetTop + totalScrollable * targetP;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const toCreative = smoothstep(0.18, 0.36, scrollP);
  const toSilhouette = smoothstep(0.16, 0.36, scrollP);
  const orbitCenterY = lerp(-27, -18, toSilhouette);
  const orbitZAmp = lerp(-2.5, 5, toSilhouette);
  const currentSilShiftX =
    scrollP < 0.55
      ? lerp(0, 16, toCreative)
      : lerp(16, 0, smoothstep(0.55, 0.78, scrollP));

  return (
    <section
      ref={stageRef}
      id="hero"
      onMouseMove={handleMouseMove}
      className="relative z-10 h-[260vh] md:h-[420vh] w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden lg:pl-20">
        {/* LAYER 1: DARK ARCHITECTURAL GRID STAGE */}
        <div className="absolute inset-0 lg:left-20 bg-grid-dark overflow-hidden">
          {/* Sub-nav row */}
          <motion.div
            className="absolute top-[calc(var(--frame)+24px)] left-[var(--m)] z-30 hidden md:flex items-center gap-8 text-[12px] font-mono font-medium tracking-[0.12em] uppercase"
            style={{ opacity: subnavOpacity }}
          >
            <button
              onClick={() => {
                playSound(520);
                scrollToStageProgress(0);
              }}
              className={`relative px-2.5 py-1 cursor-pointer transition-colors ${
                scrollP < 0.25 ? "text-white" : "text-white/45 hover:text-white"
              }`}
            >
              {scrollP < 0.25 && (
                <>
                  <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-primary" />
                  <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-primary" />
                  <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-primary" />
                  <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-primary" />
                </>
              )}
              / AI Systems
            </button>
            <button
              onClick={() => {
                playSound(560);
                scrollToStageProgress(0.36);
              }}
              className="cursor-pointer text-white/45 hover:text-primary transition-colors"
            >
              / Full-Stack
            </button>
            <button
              onClick={() => {
                playSound(600);
                scrollToStageProgress(0.78);
              }}
              className="cursor-pointer text-white/45 hover:text-primary transition-colors"
            >
              / Agentic AI
            </button>
          </motion.div>

          {/* BACK-HALF ORBITING TECH CARDS (z < 0, pass behind silhouette) */}
          <motion.div
            className="hidden md:block absolute inset-0 pointer-events-none z-[5]"
            style={{ perspective: "1100px", opacity: orbitOpacity }}
          >
            {mounted && TOOL_CARDS.map((card) => {
              const theta = card.baseAngle + orbitAngle + scrollP * 3.2;
              const z = Math.cos(theta);
              if (z >= 0) return null;

              const radiusX = lerp(26, 22, toCreative);
              const x = Math.sin(theta) * radiusX;
              const y = orbitCenterY + z * orbitZAmp + card.yOffset * 0.45;
              const depthNorm = (z + 1) / 2;
              const scale = lerp(0.55, 1.02, depthNorm);
              const rotY = -Math.sin(theta) * 34;
              const rotX = -z * 6;
              const offsetX = mousePos.normX * 14 * depthNorm;
              const offsetY = mousePos.normY * 9 * depthNorm;

              return (
                <div
                  key={`back-${card.id}`}
                  style={{
                    left: `calc(50% + ${currentSilShiftX + x}% + ${offsetX}px)`,
                    top: `calc(50% + ${y}% + ${offsetY}px)`,
                    opacity: lerp(0.38, 0.8, depthNorm),
                    zIndex: Math.round(depthNorm * 10),
                    transform: `translate(-50%, -50%) scale(${scale}) rotateY(${
                      rotY + mousePos.normX * 6
                    }deg) rotateX(${rotX - mousePos.normY * 4}deg)`,
                  }}
                  className="absolute w-[clamp(78px,6.5vw,112px)] aspect-square p-2 flex flex-col justify-between bg-[#0B0404]/95 border border-primary/25 shadow-[0_20px_40px_rgba(0,0,0,0.65)]"
                >
                  <div className="flex items-center justify-between text-[8px] font-mono text-white/45">
                    <span>{card.fig}</span>
                    <span className="w-1.5 h-1.5 bg-primary" />
                  </div>
                  <div className="flex items-center justify-center my-auto text-[#EDECF1] font-headline font-black text-xl md:text-2xl tracking-tighter">
                    {card.glyph}
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-[10px] font-bold tracking-tight text-[#EDECF1] w-full text-center">
                      {card.name}
                    </span>
                    <span className="text-[8px] font-mono text-white/40 shrink-0">
                      {card.index}
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* ISOLATED BLEND STAGE: Silhouette Mask + Giant Difference Typography */}
          <div
            className="absolute inset-0 z-10 overflow-hidden"
            style={{ isolation: "isolate" }}
          >
            <motion.div
              className="absolute bottom-0 left-1/2 pointer-events-none"
              style={{
                width: "clamp(320px, 52vw, 760px)",
                aspectRatio: "3719 / 4429",
                transform: silTransform,
              }}
            >
              {/* Real Photographic Portrait (0% -> 32% scroll) */}
              <motion.img
                src="/hero-profile.png"
                alt="Mohit Jangid"
                className="w-full h-full object-contain object-bottom transition-transform duration-150 ease-out"
                style={{
                  opacity: photoOpacity,
                  transform: `translate(${mousePos.normX * -10}px, ${mousePos.normY * -5}px)`,
                }}
              />

              {/* Graphic Silhouette (morphs in 12% -> 32% scroll) */}
              <motion.div
                className="absolute inset-0 transition-transform duration-150 ease-out"
                style={{
                  opacity: silOpacity,
                  transform: `translate(${mousePos.normX * -10}px, ${mousePos.normY * -5}px)`,
                }}
              >
                <div className="w-full h-full bg-[#E8E6F0] silhouette-mask" />
              </motion.div>
              {glitchSeed > 0 &&
                [
                  { top: 18, bot: 74, shift: -32 },
                  { top: 28, bot: 64, shift: 44 },
                  { top: 38, bot: 54, shift: -26 },
                  { top: 48, bot: 42, shift: 38 },
                  { top: 58, bot: 32, shift: -40 },
                  { top: 70, bot: 18, shift: 24 },
                ].map((s, idx) => (
                  <div
                    key={idx}
                    className="absolute inset-0 bg-[#E8E6F0] silhouette-mask"
                    style={{
                      clipPath: `inset(${s.top}% 0 ${s.bot}% 0)`,
                      transform: `translateX(${
                        s.shift *
                        (idx % 2 === 0 ? 1 : -1) *
                        (0.6 + (glitchSeed % 0.8))
                      }px)`,
                    }}
                  />
                ))}
            </motion.div>

            {/* Giant Difference Blend Typography */}
            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none px-[8vw]"
              style={{ mixBlendMode: "difference" }}
            >
              <motion.div
                className="absolute inset-x-[8vw] text-center"
                style={{ opacity: identityOpacity, y: identityY }}
              >
                <h1 className="font-headline font-black text-[clamp(44px,9.2vw,160px)] uppercase tracking-[-0.04em] leading-[0.88] text-[#EDECF1] whitespace-nowrap">
                  MOHIT JANGID
                </h1>
                {glitchSeed > 0 && (
                  <h1
                    aria-hidden="true"
                    className="absolute inset-0 font-headline font-black text-[clamp(44px,9.2vw,160px)] uppercase tracking-[-0.04em] leading-[0.88] text-[#EDECF1] whitespace-nowrap"
                    style={{
                      clipPath: "inset(25% 0 42% 0)",
                      transform: `translateX(${(glitchSeed > 0.5 ? 1 : -1) * 24}px)`,
                    }}
                  >
                    MOHIT JANGID
                  </h1>
                )}
              </motion.div>

              <motion.div
                className="absolute inset-x-[8vw]"
                style={{ opacity: creativeOpacity, y: creativeY }}
              >
                <h1 className="font-headline font-black text-[clamp(46px,9.6vw,170px)] uppercase tracking-[-0.04em] leading-[0.86] text-[#EDECF1]">
                  <div className="text-left pl-[2vw]">NEXT GEN</div>
                  <div className="text-right pr-[1vw]">ENGINEER</div>
                </h1>
              </motion.div>
            </div>
          </div>

          {/* Crop Brackets + I'M + [ 02 / MOHIT JANGID ] */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none px-[8vw] z-20"
            style={{ opacity: identityOpacity }}
          >
            <div className="relative w-full">
              <div className="absolute -top-7 md:-top-9 left-[0.5vw] font-headline text-base md:text-2xl font-black tracking-tight text-primary">
                I&apos;M
              </div>
              <div className="font-headline font-black text-[clamp(44px,9.2vw,160px)] leading-[0.88] opacity-0 select-none">
                MOHIT JANGID
              </div>
              <span className="absolute -top-2 -left-2 w-2.5 h-2.5 border-t border-l border-primary/60" />
              <span className="absolute -top-2 -right-2 w-2.5 h-2.5 border-t border-r border-primary/60" />
              <span className="absolute -bottom-2 -left-2 w-2.5 h-2.5 border-b border-l border-primary/60" />
              <span className="absolute -bottom-2 -right-2 w-2.5 h-2.5 border-b border-r border-primary/60" />
              <div className="hidden sm:block absolute -bottom-7 left-[0.5vw] text-[10px] font-mono tracking-[0.16em] text-white/50 uppercase">
                [ 01 / MOHIT JANGID — AI SYSTEMS &amp; BACKEND ]
              </div>
            </div>
          </motion.div>

          {/* FRONT-HALF ORBITING TECH CARDS (z >= 0, pass in front of silhouette) */}
          <motion.div
            className="hidden md:block absolute inset-0 pointer-events-none z-20"
            style={{ perspective: "1100px", opacity: orbitOpacity }}
          >
            {mounted && TOOL_CARDS.map((card) => {
              const theta = card.baseAngle + orbitAngle + scrollP * 3.2;
              const z = Math.cos(theta);
              if (z < 0) return null;

              const radiusX = lerp(26, 22, toCreative);
              const x = Math.sin(theta) * radiusX;
              const y = orbitCenterY + z * orbitZAmp + card.yOffset * 0.45;
              const depthNorm = (z + 1) / 2;
              const isHovered = hoveredTool === card.id;
              const scale = lerp(0.55, 1.04, depthNorm) * (isHovered ? 1.08 : 1);
              const rotY = -Math.sin(theta) * 34;
              const rotX = -z * 6;
              const offsetX = mousePos.normX * 22 * depthNorm;
              const offsetY = mousePos.normY * 14 * depthNorm;

              return (
                <div
                  key={`front-${card.id}`}
                  onMouseEnter={() => {
                    setHoveredTool(card.id);
                    playSound(580, "sine", 0.05);
                  }}
                  onMouseLeave={() => setHoveredTool(null)}
                  onClick={() => {
                    playSound(660, "triangle", 0.08);
                    document
                      .getElementById(card.targetSection)
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    left: `calc(50% + ${currentSilShiftX + x}% + ${offsetX}px)`,
                    top: `calc(50% + ${y}% + ${offsetY}px)`,
                    opacity: isHovered ? 1 : lerp(0.76, 1, depthNorm),
                    zIndex: isHovered ? 50 : Math.round(depthNorm * 20),
                    transform: `translate(-50%, -50%) scale(${scale}) rotateY(${
                      rotY + mousePos.normX * 8
                    }deg) rotateX(${rotX - mousePos.normY * 6}deg)`,
                  }}
                  className={`pointer-events-auto absolute w-[clamp(78px,6.5vw,112px)] aspect-square p-2 flex flex-col justify-between cursor-pointer border transition-colors duration-200 ${
                    isHovered
                      ? "bg-[#1C0A0A] border-primary shadow-[0_18px_45px_rgba(255,49,49,0.25)]"
                      : "bg-[#0B0404]/95 border-primary/30 shadow-[0_20px_40px_rgba(0,0,0,0.65)]"
                  }`}
                >
                  {isHovered && (
                    <>
                      <div className="absolute -inset-1.5 border border-white/60 pointer-events-none" />
                      <span className="absolute -top-2 -left-2 w-1.5 h-1.5 bg-primary border border-white pointer-events-none" />
                      <span className="absolute -top-2 -right-2 w-1.5 h-1.5 bg-primary border border-white pointer-events-none" />
                      <span className="absolute -bottom-2 -left-2 w-1.5 h-1.5 bg-primary border border-white pointer-events-none" />
                      <span className="absolute -bottom-2 -right-2 w-1.5 h-1.5 bg-primary border border-white pointer-events-none" />
                      <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-primary text-black font-mono text-[8px] font-black px-1.5 py-0.5 whitespace-nowrap pointer-events-none">
                        {card.metric}
                      </span>
                    </>
                  )}

                  <div className="flex items-center justify-between text-[8px] font-mono text-white/45">
                    <span>{card.fig}</span>
                    <span className="w-1.5 h-1.5 bg-primary" />
                  </div>
                  <div className="flex items-center justify-center my-auto text-[#EDECF1] font-headline font-black text-xl md:text-2xl tracking-tighter">
                    {card.glyph}
                  </div>
                  <div className="flex items-end justify-between">
                    <span className="text-[10px] font-bold tracking-tight text-[#EDECF1] w-full text-center">
                      {card.name}
                    </span>
                    <span className="text-[8px] font-mono text-white/40 shrink-0">
                      {card.index}
                    </span>
                  </div>
                </div>
              );
            })}
          </motion.div>

          {/* Bottom Tagline & CTA Buttons */}
          <motion.div
            className="absolute bottom-[calc(var(--frame)+44px)] left-[var(--m)] right-[var(--m)] z-30 flex flex-col md:flex-row md:items-end justify-between gap-6"
            style={{ opacity: bottomCtaOpacity }}
          >
            <p className="text-sm sm:text-base md:text-lg font-light leading-snug text-neutral-200 max-w-md">
              I engineer agentic AI systems, full-stack
              <br />
              platforms &amp; offline mesh networks.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  playSound(520);
                  document
                    .getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-5 py-3 bg-[#EDECF1] text-black font-mono text-xs uppercase tracking-[0.12em] font-bold hover:bg-primary hover:text-black transition-colors flex items-center gap-2.5"
              >
                <span>See the work</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://github.com/hehemohit"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSound(640)}
                className="px-5 py-3 border border-primary/40 bg-black/70 backdrop-blur-sm text-[#EDECF1] font-mono text-xs uppercase tracking-[0.12em] hover:border-primary hover:text-primary transition-colors flex items-center gap-2.5 cursor-pointer"
              >
                <Play className="w-2.5 h-2.5 fill-current text-primary" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* LAYER 2: CIRCULAR PORTAL REVEAL -> INVERTED LIGHT "AI ENGINEER" STAGE */}
        <motion.div
          className="absolute inset-0 lg:left-20 overflow-hidden z-20 pointer-events-none"
          style={{ clipPath: portalClipPath }}
        >
          {/* Crimson Portal Ring */}
          <motion.div
            className="absolute inset-0 pointer-events-none z-40"
            style={{
              opacity: portalRingOpacity,
              boxShadow: "inset 0 0 0 3px #FF3131",
            }}
          />

          <div
            className="absolute inset-0 bg-grid-light overflow-hidden"
            style={{ isolation: "isolate" }}
          >
            <motion.div
              className="absolute bottom-0 left-1/2 pointer-events-none"
              style={{
                width: "clamp(320px, 52vw, 760px)",
                aspectRatio: "3719 / 4429",
                transform: silTransform,
              }}
            >
              <div
                className="w-full h-full bg-[#0B0911] silhouette-mask transition-transform duration-150 ease-out"
                style={{
                  transform: `translate(${mousePos.normX * -10}px, ${mousePos.normY * -5}px)`,
                }}
              />
            </motion.div>

            <div
              className="absolute inset-0 flex items-center justify-center pointer-events-none px-[8vw]"
              style={{ mixBlendMode: "difference" }}
            >
              <h1 className="font-headline font-black text-[clamp(48px,10.5vw,180px)] uppercase tracking-[-0.04em] leading-[0.88] text-[#EDECF1] whitespace-nowrap">
                AI ENGINEER
              </h1>
            </div>
          </div>

          <motion.div
            className="absolute top-[calc(var(--frame)+40px)] left-[var(--m)] right-[var(--m)] z-30 flex flex-col sm:flex-row justify-between items-start gap-6"
            style={{ opacity: designerOpacity }}
          >
            <div className="space-y-1 text-[#0B0911]">
              <p className="font-headline text-2xl md:text-4xl font-black tracking-tight leading-tight">
                Built with systems rigor.
              </p>
              <p className="font-headline text-2xl md:text-4xl font-black tracking-tight leading-tight text-primary">
                Scaled with agents.
              </p>
            </div>

            <ul className="sm:text-right space-y-2 font-mono text-xs md:text-[13px] tracking-[0.14em] uppercase font-bold text-[#0B0911]">
              {[
                "Agentic AI",
                "Full-Stack Web",
                "AWS & Cloud",
                "Android P2P Mesh",
                "JEV System 1",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center sm:justify-end gap-2.5"
                >
                  <span className="w-2 h-2 bg-primary shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
