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
    const pw = 360;
    const ph = 260;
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
      style={{ padding: "clamp(88px, 13vh, 160px) 0" }}
    >
      <div
        className="scroll-reveal rule-draw mx-auto mb-12 flex max-w-[1360px] flex-col justify-between gap-4 px-5 pb-8 sm:px-8 md:flex-row md:items-end lg:pl-44 lg:pr-12"
      >
        <div>
          <span className="section-eyebrow">01 &mdash; Selected Work</span>
          <h2
            id="work-title"
            className="mt-3 font-medium tracking-[-0.04em] text-fg"
            style={{ fontSize: "clamp(38px, 6vw, 92px)", lineHeight: 0.96 }}
          >
            Things I&rsquo;ve built
          </h2>
        </div>
        <p className="max-w-xs font-mono text-[11px] leading-relaxed text-fg-faint md:text-right">
          Hover a row to preview its schematic. Click to open the case study.
        </p>
      </div>

      {/* Full-width ruled index rows */}
      <div className="divide-y divide-line-soft border-b border-line-soft">
        {PROJECTS.map((project) => {
          const active = hoveredId === project.id;
          return (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              onFocus={() => setHoveredId(project.id)}
              onBlur={() => setHoveredId(null)}
              className="group transition-colors duration-300 hover:bg-bg-raised/65"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="mx-auto grid w-full max-w-[1360px] cursor-pointer grid-cols-1 items-center gap-4 px-5 text-left sm:px-8 md:grid-cols-[56px_minmax(0,1fr)_180px_220px_36px] lg:pl-44 lg:pr-12"
                style={{ paddingTop: "clamp(24px, 2.8vw, 38px)", paddingBottom: "clamp(24px, 2.8vw, 38px)" }}
              >
                <span
                  className={`font-mono text-[12px] transition-colors ${
                    active ? "text-fg" : "text-fg-faint"
                  }`}
                >
                  {project.index}
                </span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <span
                      className="lit-text spring-nudge font-medium tracking-[-0.035em]"
                      data-lit={active ? "true" : "false"}
                      style={{ fontSize: "clamp(28px, 3.6vw, 52px)", lineHeight: 1 }}
                    >
                      <span className="lit-base">{project.title}</span>
                      <span aria-hidden="true" className="lit-over">
                        {project.title}
                      </span>
                    </span>
                    <span className="text-[15px] text-fg-faint sm:text-[17px]">
                      {project.subtitle}
                    </span>
                  </div>
                  <p className="mt-2 max-w-xl text-[14px] text-fg-muted md:hidden">
                    {project.summary}
                  </p>
                </div>

                <div className="flex items-baseline gap-2 md:flex-col md:items-start md:gap-0.5">
                  <span className="font-mono text-[15px] font-medium text-fg">
                    {project.metricValue}
                  </span>
                  <span className="font-mono text-[10px] text-fg-faint">
                    {project.metricLabel}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5 md:justify-end">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line-soft bg-bg px-2.5 py-1 font-mono text-[10.5px] text-fg-faint"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="hidden justify-end md:flex">
                  <ArrowUpRight
                    className={`h-5 w-5 transition-transform duration-300 ${
                      active
                        ? "translate-x-0.5 -translate-y-0.5 text-fg"
                        : "text-fg-faint"
                    }`}
                  />
                </div>
              </button>

              {/* Inline preview on mobile */}
              <div
                className="pb-6 md:hidden"
                style={{ paddingInline: "var(--pad)" }}
              >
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

      {/* Floating cursor-following 4/3 preview window (desktop) */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden aspect-[4/3] w-[360px] transition-opacity duration-300 md:block ${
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
