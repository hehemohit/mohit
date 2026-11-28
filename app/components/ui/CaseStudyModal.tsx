"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight, Globe, Play } from "lucide-react";
import type { Project } from "./ProjectCard";
import { playSound } from "./soundEngine";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  const isGithub = project?.href?.includes("github.com");
  const isYoutube =
    project?.href?.includes("youtube.com") || project?.href?.includes("youtu.be");
  const hasLink = project?.href && project.href !== "#";

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 flex items-center justify-center p-4 sm:p-6 md:p-10"
          style={{ zIndex: 100 }}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playSound(420, "sine", 0.05);
              onClose();
            }}
            className="absolute inset-0 bg-black/90 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ type: "spring", damping: 28, stiffness: 360 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0B0404] border border-primary/40 shadow-[12px_12px_0_0_rgba(255,49,49,0.2)] flex flex-col"
            style={{ zIndex: 101 }}
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 border-b border-primary/20 bg-black/95 backdrop-blur-md">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-primary">
                <span className="w-2 h-2 bg-primary animate-pulse" />
                <span>
                  FIG. {project.id ?? "01"} — {project.title}
                </span>
              </div>
              <button
                onClick={() => {
                  playSound(420, "sine", 0.05);
                  onClose();
                }}
                aria-label="Close case study"
                className="p-2 text-neutral-400 hover:text-black hover:bg-primary transition-colors border border-transparent hover:border-primary cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-10 space-y-8">
              {project.thumbnail && (
                <div className="relative aspect-16/10 w-full border border-primary/30 bg-black overflow-hidden">
                  <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-primary z-10" />
                  <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-primary z-10" />
                  <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-primary z-10" />
                  <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-primary z-10" />
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-black/85 border border-primary/30 font-mono text-[10px] tracking-widest text-neutral-300">
                    {project.year} // 1134 × 708
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div className="space-y-2">
                  <span className="inline-block font-mono text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 bg-primary text-black font-bold">
                    {project.category}
                  </span>
                  <h3 className="font-headline font-black text-3xl sm:text-5xl uppercase tracking-tighter text-white">
                    {project.title}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSound(600)}
                      className="px-4 py-2.5 border border-primary/40 text-primary hover:bg-primary hover:text-black font-mono text-xs uppercase tracking-[0.12em] font-bold transition-colors inline-flex items-center gap-2"
                    >
                      <span>GitHub Repo</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {hasLink && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => playSound(640)}
                      className="px-4 py-2.5 bg-primary text-black hover:bg-white font-mono text-xs uppercase tracking-[0.12em] font-bold transition-colors inline-flex items-center gap-2"
                    >
                      {isYoutube ? (
                        <Play size={13} className="fill-current" />
                      ) : (
                        <Globe size={13} />
                      )}
                      <span>
                        {isGithub
                          ? "Open Repo"
                          : isYoutube
                          ? "Watch Video"
                          : "Live Demo"}
                      </span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>

              <p className="font-body text-base sm:text-lg text-neutral-300 leading-relaxed border-t border-primary/15 pt-6">
                {project.description}
              </p>

              {project.technologies && project.technologies.length > 0 && (
                <div className="space-y-3">
                  <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-primary">
                    ARCHITECTURE &amp; STACK
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] uppercase tracking-wider px-3 py-1.5 border border-primary/25 bg-black text-neutral-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
