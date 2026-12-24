"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Info, X } from "lucide-react";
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
      const t = window.setTimeout(() => setRendered(null), 380);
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
        className="drawer-sheet relative flex h-full w-full max-w-[640px] flex-col overflow-y-auto border-l border-line-soft bg-bg-raised text-fg shadow-[-30px_0_80px_rgba(0,0,0,0.6)]"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line-soft bg-bg-raised/95 px-6 py-4 backdrop-blur-sm sm:px-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">
            Case {rendered.index} &middot; {rendered.date}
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

        <div className="flex flex-1 flex-col gap-7 p-6 sm:p-8">
          <div>
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="rounded-lg border border-line-soft bg-bg px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fg-muted">
                {rendered.role}
              </span>
              {rendered.isTeam && (
                <span className="rounded-lg border border-fg/20 bg-bg px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fg">
                  Team Project
                </span>
              )}
            </div>

            <h3
              id="drawer-title"
              className="text-3xl font-medium tracking-[-0.03em] text-fg sm:text-5xl"
            >
              {rendered.title}
            </h3>
            <p className="mt-1 text-[16px] text-fg-muted">
              {rendered.subtitle}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">
              {rendered.summary}
            </p>
          </div>

          <div className="aspect-[16/9] w-full overflow-hidden rounded-[14px]">
            <ProjectVisual kind={rendered.viz} />
          </div>

          <div className="flex flex-col justify-between gap-2 border-y border-line-soft py-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-faint">
                Headline Metric
              </p>
              <p className="mt-1 font-mono text-xs text-fg-muted">
                {rendered.metricLabel}
              </p>
            </div>
            <p className="text-4xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
              {rendered.metricValue}
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">
              Highlights &amp; Outcomes
            </h4>
            <ul className="divide-y divide-line-soft border-t border-line-soft">
              {rendered.highlights.map((pt, i) => (
                <li key={i} className="flex gap-4 py-3 text-[14px] leading-relaxed text-fg-muted">
                  <span className="font-mono text-[11px] text-fg-faint">
                    0{i + 1}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">
              System Notes
            </h4>
            <p className="text-[14px] leading-relaxed text-fg-muted">
              {rendered.architectureNote}
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-faint">
              Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {rendered.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line-soft bg-bg px-3 py-1 font-mono text-xs text-fg-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto border-t border-line-soft pt-6">
            <div className="flex flex-wrap items-center gap-3">
              {rendered.repoUrl ? (
                <a
                  href={rendered.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bg transition-opacity hover:opacity-85"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>View Source</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-fg/25 bg-bg px-4 py-2.5 font-mono text-[11px] text-fg-muted">
                  <Info className="h-3.5 w-3.5 text-fg-faint" />
                  <span>{rendered.repoNote ?? "Repository link pending"}</span>
                </span>
              )}
              {rendered.liveUrl && (
                <a
                  href={rendered.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-fg/25 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-fg transition-colors hover:border-fg/60"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
            {rendered.repoUrl && rendered.repoNote && (
              <p className="mt-3 font-mono text-[10px] text-fg-faint">
                Note: {rendered.repoNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
