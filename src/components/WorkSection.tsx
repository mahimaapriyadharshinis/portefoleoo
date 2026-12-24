"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * 0.14;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * 0.14;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const pw = 340;
    const ph = 240;
    targetPos.current = {
      x: Math.min(window.innerWidth - pw - 28, e.clientX + 28),
      y: Math.min(window.innerHeight - ph - 28, Math.max(40, e.clientY - ph / 2)),
    };
  };

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredId(null)}
      className="relative w-full"
      style={{ paddingTop: "clamp(72px, 11vh, 130px)", paddingBottom: "clamp(72px, 11vh, 120px)" }}
    >
      <div className="section-frame">
        <div className="scroll-reveal rule-draw mb-10 flex flex-col justify-between gap-4 pb-7 md:flex-row md:items-end">
          <div>
            <span className="section-eyebrow">02 &mdash; Work</span>
            <h2
              id="work-title"
              className="mt-3 font-medium tracking-[-0.04em] text-fg"
              style={{ fontSize: "clamp(34px, 5vw, 68px)", lineHeight: 0.98 }}
            >
              Selected projects
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[11.5px] leading-relaxed text-fg-faint md:text-right">
            <span className="hidden md:inline">
              Hover to preview. Click any project for problem, role, decisions, and links.
            </span>
            <span className="md:hidden">
              Tap any project for problem, role, decisions, and links.
            </span>
          </p>
        </div>

        <div className="divide-y divide-line-soft border-b border-line-soft">
          {PROJECTS.map((project) => {
            const active = hoveredId === project.id;
            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredId(project.id)}
                onFocus={() => setHoveredId(project.id)}
                onBlur={() => setHoveredId(null)}
                className="group transition-colors duration-250 hover:bg-bg-raised/65"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="grid w-full cursor-pointer grid-cols-1 items-center gap-4 py-6 text-left md:grid-cols-[44px_minmax(0,1fr)_165px_210px_28px] md:py-7"
                >
                  <span
                    className={`font-mono text-[12px] transition-colors ${
                      active ? "text-fg" : "text-fg-faint"
                    }`}
                  >
                    {project.index}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span
                        className="lit-text spring-nudge font-medium tracking-[-0.03em]"
                        data-lit={active ? "true" : "false"}
                        style={{ fontSize: "clamp(24px, 3vw, 40px)", lineHeight: 1.05 }}
                      >
                        <span className="lit-base">{project.title}</span>
                        <span aria-hidden="true" className="lit-over">
                          {project.title}
                        </span>
                      </span>
                      <span className="text-[14.5px] text-fg-faint sm:text-[15.5px]">
                        {project.subtitle}
                      </span>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="rounded-md border border-fg/25 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-fg transition-colors hover:bg-fg hover:text-bg"
                        >
                          Live ↗
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono text-[10.5px] text-fg-faint underline decoration-fg/25 underline-offset-2 transition-colors hover:text-fg"
                      >
                        GitHub
                      </a>
                    </div>
                    <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-fg-muted md:hidden">
                      {project.summary}
                    </p>
                  </div>

                  <div className="flex items-baseline gap-2 md:flex-col md:items-start md:gap-0.5">
                    <span className="font-mono text-[14.5px] font-medium text-fg">
                      {project.metricValue}
                    </span>
                    <span className="font-mono text-[11px] text-fg-faint">
                      {project.metricLabel}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 md:justify-end">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line-soft bg-bg px-2.5 py-1 font-mono text-[11px] text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="hidden justify-end md:flex">
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform duration-300 ${
                        active
                          ? "translate-x-0.5 -translate-y-0.5 text-fg"
                          : "text-fg-faint"
                      }`}
                    />
                  </div>
                </div>

                {/* Mobile inline preview */}
                <div className="pb-6 md:hidden">
                  <div
                    onClick={() => onSelectProject(project)}
                    className="aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-[12px]"
                  >
                    <ProjectVisual kind={project.viz} compact />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop cursor-following preview */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[4/3] w-[340px] transition-opacity duration-300 md:block ${
          hoveredId ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="relative h-full w-full shadow-[0_24px_60px_-20px_rgba(0,0,0,0.28)]">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              data-active={hoveredId === project.id ? "true" : "false"}
              className="work-float-slide absolute inset-0"
            >
              <ProjectVisual kind={project.viz} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
