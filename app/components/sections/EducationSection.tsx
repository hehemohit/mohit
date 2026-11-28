"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { SectionWrapper } from '../ui/SectionWrapper';

const education = [
  {
    dates: "2023 - May 2027",
    degree: "Bachelor of Engineering (B.E.) in Computer Engineering",
    institution: "Universal College of Engineering (University of Mumbai)",
    bullets: [
      "Current CGPA: 8.35 / 10 (Graduation: May 2027)",
      "Focus Areas: Distributed Systems, Scalable Backend Services, and Autonomous Agentic AI Architectures.",
      "Core Coursework: Data Structures & Algorithms, Software Engineering (SWE), Database Management Systems, Object-Oriented Programming (Java)."
    ]
  }
];

const achievements = [
  {
    dates: "2025",
    degree: "1st Place Winner — CODE AUTOMATA 2.1",
    institution: "National Hackathon (500+ Competing Teams)",
    bullets: [
      "Architected and deployed EduAble — an AI accessibility engine integrating WhatsApp Business Bot with sub-2s response latency.",
      "Implemented MERN stack with TypeScript, Google Cloud Storage pipelines, and Meta Graph API webhook automation."
    ]
  },
  {
    dates: "2025",
    degree: "Bharat Builds Hackathon — ZeroGrid",
    institution: "National Hackathon",
    bullets: [
      "Engineered an offline mesh & agentic emergency response platform on Android (Kotlin/Compose) over Wi-Fi Direct & BLE with multi-hop relay up to 8 hops (<5% packet drop).",
      "Automated AWS (ECS Fargate, Bedrock, Strands Agents SDK) 4-phase multi-agent flood triage with Redis locks and DynamoDB isolation."
    ]
  }
];

export const EducationSection = () => {
  const eduTimelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: eduTimelineRef,
    offset: ["start 75%", "end 55%"],
  });
  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
  <section
    id="education"
    className="relative z-30 bg-grid-dark border-t border-primary/20 min-h-screen px-6 sm:px-20 md:px-32 lg:pr-24 lg:pl-[calc(5rem+6rem)] pt-24 pb-28 overflow-hidden"
  >
    {/* Header */}
    <div className="mb-24 max-w-7xl mx-auto w-full">
      <h2 className="font-headline font-black text-[clamp(52px,12vw,140px)] tracking-tighter uppercase leading-[0.75] text-white">
        EDUCATION
      </h2>
    </div>

    {/* Timeline Wrapper */}
    <div className="max-w-7xl mx-auto w-full relative z-10">
      <div ref={eduTimelineRef} className="relative">
        <div className="absolute left-[135px] top-4 bottom-0 w-px bg-outline-variant/40 hidden md:block" />
        <motion.div style={{ scaleY: spineScaleY }} className="absolute left-[135px] top-4 bottom-0 w-[2px] -translate-x-[0.5px] bg-primary origin-top hidden md:block shadow-[0_0_12px_rgba(255,49,49,0.55)]" />

        <div className="flex flex-col gap-12 md:gap-24">
          {education.map((edu, i) => (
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
                  {edu.dates}
                </span>
              </div>

              {/* Timeline Node */}
              <div className="hidden md:flex absolute left-[135px] -translate-x-1/2 top-1.5 z-20 items-center justify-center">
                <div className="w-4 h-4 bg-black border-2 border-primary shadow-[3px_3px_0_0_var(--color-primary)] transition-all duration-300 group-hover:scale-125" />
              </div>

              {/* Right side: Content */}
              <div className="md:pl-20 flex-1 min-w-0">
                <h3 className="font-headline font-black text-[clamp(28px,5vw,60px)] tracking-tighter uppercase leading-none mb-3 text-white group-hover:text-primary transition-colors duration-300">
                  {edu.degree}
                </h3>
                <p className="font-label text-[13px] font-black tracking-[0.2em] text-primary uppercase mb-8">
                  {edu.institution}
                </p>

                <ul className="space-y-4 w-full max-w-3xl">
                  {edu.bullets.map((bullet, j) => (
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

      {/* ── Honors & Achievements ── */}
      <div className="mt-32">
        <div className="mb-16">
          <h3 className="font-headline font-black text-4xl sm:text-5xl md:text-6xl tracking-tighter uppercase leading-none text-white">
            Honors &amp; Hackathons
          </h3>
        </div>

        <div className="relative">
          <div className="absolute left-[135px] top-0 bottom-0 w-px bg-outline-variant hidden md:block" />

          <div className="flex flex-col gap-12 md:gap-24">
            {achievements.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="group flex flex-col md:flex-row relative"
              >
                <div className="md:w-[120px] md:shrink-0 mb-3 md:mb-0">
                  <span className="font-label text-[11px] font-black tracking-widest text-outline uppercase">
                    {item.dates}
                  </span>
                </div>

                <div className="hidden md:flex absolute left-[135px] -translate-x-1/2 top-1.5 z-20 items-center justify-center">
                  <div className="w-4 h-4 bg-black border-2 border-primary shadow-[3px_3px_0_0_var(--color-primary)] transition-all duration-300 group-hover:scale-125" />
                </div>

                <div className="md:pl-20 flex-1 min-w-0">
                  <h3 className="font-headline font-black text-[clamp(28px,5vw,60px)] tracking-tighter uppercase leading-none mb-3 text-white group-hover:text-primary transition-colors duration-300">
                    {item.degree}
                  </h3>
                  <p className="font-label text-[13px] font-black tracking-[0.2em] text-primary uppercase mb-8">
                    {item.institution}
                  </p>

                  <ul className="space-y-4 w-full max-w-3xl">
                    {item.bullets.map((bullet, j) => (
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

    {/* Background Watermark 06 */}
    <div className="absolute top-[40%] right-[-5%] leading-none select-none pointer-events-none z-0 overflow-hidden opacity-5">
      <span className="font-headline font-black text-[clamp(150px,35vw,600px)] text-primary transition-colors duration-700 block translate-x-[10%]">
        06
      </span>
    </div>
  </section>
  );
};
