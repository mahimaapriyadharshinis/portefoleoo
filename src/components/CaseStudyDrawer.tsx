"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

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
        className="surface-ink drawer-sheet relative flex h-full w-full max-w-[580px] flex-col overflow-y-auto border-l border-line-soft bg-bg text-fg shadow-[-28px_0_72px_rgba(0,0,0,0.45)]"
      >
        {/* Minimal sticky header — plain mono index + unboxed close */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line-soft bg-bg/95 px-7 py-5 backdrop-blur-sm sm:px-10">
          <span className="font-mono text-[11px] text-fg-faint">
            {rendered.index} &mdash; {rendered.date}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] text-fg-faint transition-colors hover:text-fg"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex flex-1 flex-col px-7 py-9 sm:px-10 sm:py-10">
          {/* Title, subtitle, concise lead & top-level recruiter links */}
          <div>
            <h3
              id="drawer-title"
              className="font-medium tracking-[-0.042em] text-fg"
              style={{ fontSize: "clamp(38px, 6vw, 56px)", lineHeight: 0.98 }}
            >
              {rendered.title}
            </h3>
            <p className="mt-2 text-[16px] text-fg-muted">
              {rendered.subtitle}
            </p>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.65] text-fg-muted">
              {rendered.summary}
            </p>

            {(rendered.repoUrl || rendered.liveUrl) && (
              <div className="mt-6 flex flex-wrap items-center gap-6 text-[13.5px] font-medium text-fg">
                {rendered.repoUrl && (
                  <a
                    href={rendered.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline decoration-fg/35 underline-offset-[5px] transition-opacity hover:opacity-65"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {rendered.liveUrl && (
                  <a
                    href={rendered.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-fg-muted underline decoration-fg/20 underline-offset-[5px] transition-colors hover:text-fg"
                  >
                    <span>Live demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Recruiter at-a-glance facts ledger — zero boxes or pill badges */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-line-soft py-6 sm:grid-cols-3 sm:gap-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-faint">
                Key result
              </p>
              <p
                className="mt-1.5 font-medium leading-none tracking-[-0.04em] text-fg tabular-nums"
                style={{ fontSize: "clamp(28px, 3.6vw, 36px)" }}
              >
                {rendered.metricValue}
              </p>
              <p className="mt-1.5 font-mono text-[10.5px] leading-snug text-fg-faint">
                {rendered.metricLabel}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-faint">
                Role
              </p>
              <p className="mt-2 text-[14.5px] font-medium text-fg">
                {rendered.role}
              </p>
              <p className="mt-1 font-mono text-[10.5px] text-fg-faint">
                {rendered.isTeam ? "Team project" : "Individual"}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-fg-faint">
                Stack
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-fg-muted">
                {rendered.stack.join(", ")}
              </p>
            </div>
          </div>

          {/* Key outcomes first — scannable numbered hairline rows */}
          <div className="mt-8">
            <h4 className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              Key outcomes
            </h4>
            <ul className="divide-y divide-line-soft border-t border-line-soft">
              {rendered.highlights.map((pt, i) => (
                <li
                  key={i}
                  className="flex gap-5 py-3.5 text-[14.5px] leading-[1.6] text-fg"
                >
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-fg-faint">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture note */}
          <div className="mt-8 border-t border-line-soft pt-7">
            <h4 className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              How it works
            </h4>
            <p className="text-[14.5px] leading-[1.65] text-fg-muted">
              {rendered.architectureNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
