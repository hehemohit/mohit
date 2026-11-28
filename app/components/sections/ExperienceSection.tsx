"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const experiences = [
  {
    dates: "OCT 2026 - PRESENT",
    role: "AI Systems Engineer Intern",
    company: "Forsyt, India (Hybrid)",
    bullets: [
      "Built a dedicated internal admin platform to manage the full product design lifecycle.",
      "Optimized the core backend with code and decision-logic improvements; added caching to cut API costs.",
      "Implemented the JEV System 1 decision model for more efficient, faster decision-making."
    ]
  },
  {
    dates: "AUG 2025 - JAN 2026",
    role: "Developer Intern",
    company: "DigitalVigyapan, Borivali",
    bullets: [
      "Architected an agentic multi-stage pipeline that turned raw video scripts into SEO-optimized titles, descriptions and e-commerce product recommendations, plus a multi-agent feedback loop where agents cross-analyze post-publish analytics (retention, click-through, drop-offs) to generate optimization briefs and debriefs for the marketing team.",
      "Engineered a custom internal automation suite using React, Node.js, and MongoDB; enforced strict schema validation, reducing data fault rates by 70% and accelerating team publishing throughput by 15%.",
      "Built a centralized CMS on GCP integrating YouTube Data, Meta Graph, and LinkedIn APIs to automate multi-channel publishing, saving 10+ manual hours weekly and expanding reach by 25%.",
      "Refactored Magento frontend architecture for client site Parcos to implement responsive design, cutting mobile load times and driving a 23.6% lift in mobile conversions across Linux deployment pipelines."
    ]
  }
];

const responsibilities = [
  {
    role: "Sports Head",
    organization: "Students' Council & AURORA Fest (Yearly fest of UCOE)",
    tenure: "2024 - 2025",
    bullets: [
      "Led the organization of the annual Sports Fest, managing a core team for an event of over 1,000 students.",
      "Represented the college in intercollegiate tournaments, securing 1st position and earning 8 medals across events including Volleyball."
    ]
  },
  {
    role: "Event Head",
    organization: "AURORA Fest (Yearly fest of UCOE)",
    tenure: "2024",
    bullets: [
      "Built a dynamic real-time points table and leaderboard system that replaced all manual tracking — resulting in zero scheduling delays and a smooth, highly structured tournament flow.",
      "Mitigated operational bottlenecks by leveraging technical solutions to streamline score-tracking and keep participants and coordinators synchronized throughout the event."
    ]
  }
];

export const ExperienceSection = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
  <section
    id="experience"
    className="relative z-30 bg-grid-dark border-t border-primary/20 min-h-screen px-6 sm:px-20 md:px-32 lg:pr-24 lg:pl-[calc(5rem+6rem)] pt-24 pb-28 overflow-hidden"
  >
    {/* Header */}
    <div className="mb-24 max-w-7xl mx-auto w-full">
      <h2 className="font-headline font-black text-[clamp(52px,12vw,140px)] tracking-tighter uppercase leading-[0.75] text-white">
        EXPERIENCE
      </h2>
    </div>

    {/* Timeline Wrapper */}
    <div className="max-w-7xl mx-auto w-full relative z-10">
      <div ref={timelineRef} className="relative">
        {/* Static track + Scroll-drawn Crimson Spine */}
        <div className="absolute left-[135px] top-4 bottom-0 w-px bg-outline-variant/40 hidden md:block" />
        <motion.div style={{ scaleY: spineScaleY }} className="absolute left-[135px] top-4 bottom-0 w-[2px] -translate-x-[0.5px] bg-primary origin-top hidden md:block shadow-[0_0_12px_rgba(255,49,49,0.55)]" />

        <div className="flex flex-col gap-12 md:gap-24">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group flex flex-col md:flex-row relative"
            >
              {/* Left side: Dates */}
              <div className="md:w-[120px] md:shrink-0 mb-3 md:mb-0">
                <span className="font-label text-[11px] font-black tracking-widest text-outline uppercase">
                  {exp.dates}
                </span>
              </div>

              {/* Timeline Node */}
              <div className="hidden md:flex absolute left-[135px] -translate-x-1/2 top-1.5 z-20 items-center justify-center">
                <div className="w-4 h-4 bg-black border-2 border-primary shadow-[3px_3px_0_0_var(--color-primary)] transition-all duration-300 group-hover:scale-125" />
              </div>

              {/* Right side: Content */}
              <div className="md:pl-20 flex-1 min-w-0">
                <h3 className="font-headline font-black text-[clamp(28px,5vw,60px)] tracking-tighter uppercase leading-none mb-3 text-white group-hover:text-primary transition-colors duration-300">
                  {exp.role}
                </h3>
                <p className="font-label text-[13px] font-black tracking-[0.2em] text-primary uppercase mb-8">
                  {exp.company}
                </p>

                <ul className="space-y-4 w-full max-w-3xl">
                  {exp.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="flex gap-4 font-body text-[16px] text-neutral-300 leading-relaxed group/item"
                    >
                      <span className="text-primary font-label font-black mt-1 shrink-0 transition-transform group-hover/item:translate-x-1">
                        →
                      </span>
                      <span className="group-hover/item:text-white transition-colors duration-300">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Positions of Responsibility ── */}
      <div className="mt-32">
        {/* Header — sits OUTSIDE the relative container so the line never overlaps it */}
        <div className="mb-16">
          <h3 className="font-headline font-black text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase leading-none text-white">
            Leadership &amp; Responsibility
          </h3>
        </div>

        {/* Timeline entries — own relative wrapper so the line only spans entries */}
        <div className="relative">
          {/* Vertical line — starts at top-0 of entries, not the heading */}
          <div className="absolute left-[135px] top-0 bottom-0 w-px bg-outline-variant hidden md:block" />

          <div className="flex flex-col gap-12 md:gap-24">
            {responsibilities.map((resp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group flex flex-col md:flex-row relative"
              >
                {/* Left side: Role info label */}
                <div className="md:w-[120px] md:shrink-0 mb-3 md:mb-0">
                  <span className="font-label text-[11px] font-black tracking-widest text-outline uppercase">
                    {resp.tenure}
                  </span>
                </div>

                {/* Timeline Node */}
                <div className="hidden md:flex absolute left-[135px] -translate-x-1/2 top-1.5 z-20 items-center justify-center">
                  <div className="w-4 h-4 bg-black border-2 border-primary shadow-[3px_3px_0_0_var(--color-primary)] transition-all duration-300 group-hover:scale-125" />
                </div>

                {/* Right side: Content */}
                <div className="md:pl-20 flex-1 min-w-0">
                  <h3 className="font-headline font-black text-[clamp(28px,5vw,60px)] tracking-tighter uppercase leading-none mb-3 text-white group-hover:text-primary transition-colors duration-300">
                    {resp.role}
                  </h3>
                  <p className="font-label text-[13px] font-black tracking-[0.2em] text-primary uppercase mb-8">
                    {resp.organization}
                  </p>

                  <ul className="space-y-4 w-full max-w-3xl">
                    {resp.bullets.map((bullet, j) => (
                      <li
                        key={j}
                        className="flex gap-4 font-body text-[16px] text-neutral-300 leading-relaxed group/item"
                      >
                        <span className="text-primary font-label font-black mt-1 shrink-0 transition-transform group-hover/item:translate-x-1">
                          →
                        </span>
                        <span className="group-hover/item:text-white transition-colors duration-300">
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Background Watermark 04 */}
    <div className="absolute top-[40%] right-[-5%] leading-none select-none pointer-events-none z-0 overflow-hidden opacity-5">
      <span className="font-headline font-black text-[clamp(150px,35vw,600px)] text-primary transition-colors duration-700 block translate-x-[10%]">
        03
      </span>
    </div>
  </section>
  );
};
