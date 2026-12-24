"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisual";

interface CaseStudyDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [rendered, setRendered] = useState<ProjectItem | null>(project);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (project) {
      setRendered(project);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setOpen(true));
      });
    } else {
      setOpen(false);
      const t = window.setTimeout(() => setRendered(null), 320);
      return () => window.clearTimeout(t);
    }
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!rendered) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      data-open={open ? "true" : "false"}
      onClick={onClose}
      className="overlay-scrim fixed inset-0 z-[80] flex justify-end"
    >
      <div
        data-open={open ? "true" : "false"}
        onClick={(e) => e.stopPropagation()}
        className="drawer-sheet relative flex h-full w-full max-w-[660px] flex-col overflow-y-auto border-l border-line-soft bg-bg-raised text-fg shadow-[-30px_0_80px_rgba(0,0,0,0.45)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line-soft bg-bg-raised/95 px-6 py-4 backdrop-blur-sm sm:px-8">
          <span className="font-mono text-[11.5px] text-fg-faint">
            Project {rendered.index} &middot; {rendered.date}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="kbd-cap cursor-pointer px-3"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8">
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="rounded-md border border-line-soft bg-bg px-2.5 py-1 font-mono text-[11px] text-fg-muted">
                {rendered.role}
              </span>
              {rendered.isTeam && (
                <span className="rounded-md border border-fg/25 bg-bg px-2.5 py-1 font-mono text-[11px] text-fg">
                  Team Project
                </span>
              )}
            </div>

            <h3
              id="drawer-title"
              className="text-3xl font-medium tracking-[-0.03em] text-fg sm:text-4xl"
            >
              {rendered.title}
            </h3>
            <p className="mt-1 text-[16px] text-fg-muted">
              {rendered.subtitle}
            </p>
          </div>

          <div className="aspect-[16/9] w-full overflow-hidden rounded-[14px]">
            <ProjectVisual kind={rendered.viz} />
          </div>

          <div className="flex flex-col justify-between gap-2 border-y border-line-soft py-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] text-fg-faint">Result</p>
              <p className="mt-0.5 font-mono text-[12px] text-fg-muted">
                {rendered.metricLabel}
              </p>
            </div>
            <p className="text-4xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
              {rendered.metricValue}
            </p>
          </div>

          {/* Recruiter-focused narrative: Problem -> What I did -> Key decision */}
          <div className="space-y-5">
            <div>
              <h4 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-faint">
                Problem
              </h4>
              <p className="text-[14.5px] leading-relaxed text-fg-muted">
                {rendered.problem}
              </p>
            </div>

            <div>
              <h4 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-faint">
                What I built
              </h4>
              <p className="text-[14.5px] leading-relaxed text-fg-muted">
                {rendered.myContribution}
              </p>
            </div>

            <div>
              <h4 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-faint">
                Key technical decision
              </h4>
              <p className="text-[14.5px] leading-relaxed text-fg-muted">
                {rendered.keyDecision}
              </p>
            </div>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-faint">
              Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {rendered.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line-soft bg-bg px-3 py-1 font-mono text-[11.5px] text-fg-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-line-soft pt-6">
            <a
              href={rendered.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-fg px-4 font-mono text-[11.5px] text-bg transition-opacity hover:opacity-85"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            {rendered.liveUrl && (
              <a
                href={rendered.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-fg/25 px-4 font-mono text-[11.5px] text-fg transition-colors hover:border-fg/60"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
