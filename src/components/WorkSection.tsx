"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { WorkDotStage } from "./WorkDotStage";

interface WorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);
  const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="relative w-full"
      style={{
        paddingTop: "clamp(96px, 14vh, 176px)",
        paddingBottom: "clamp(96px, 14vh, 176px)",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12">
        {/* Quiet editorial heading — zero tutorial copy */}
        <div className="scroll-reveal mb-16 flex flex-col justify-between gap-4 border-b border-line-soft pb-7 sm:flex-row sm:items-end">
          <div>
            <span className="section-eyebrow">02 &mdash; Work</span>
            <h2
              id="work-title"
              className="mt-3 font-medium tracking-[-0.042em] text-fg"
              style={{ fontSize: "clamp(40px, 6vw, 84px)", lineHeight: 0.96 }}
            >
              Things I&rsquo;ve built
            </h2>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-fg-faint">
            {PROJECTS.length} selected &middot; 2026
          </span>
        </div>

        {/* Open, frameless split stage — zero cards, zero pills, zero chrome */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(380px,46%)] lg:gap-16">
          {/* Left: Clean typographic index */}
          <div className="divide-y divide-line-soft">
            {PROJECTS.map((project) => {
              const isActive = project.id === activeProject.id;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setActiveId(project.id)}
                  onFocus={() => setActiveId(project.id)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (window.innerWidth < 1024 && !isActive) {
                        setActiveId(project.id);
                      } else {
                        onSelectProject(project);
                      }
                    }}
                    className={`group flex w-full cursor-pointer items-baseline justify-between gap-6 py-7 text-left transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-35 hover:opacity-80"
                    }`}
                  >
                    <div className="flex min-w-0 items-baseline gap-5">
                      <span className="shrink-0 font-mono text-[11.5px] tabular-nums text-fg-faint">
                        {project.index}
                      </span>
                      <div className="min-w-0">
                        <span
                          className="block font-medium tracking-[-0.038em] text-fg transition-transform duration-500 group-hover:translate-x-1"
                          style={{
                            fontSize: "clamp(30px, 3.8vw, 56px)",
                            lineHeight: 1.0,
                            transitionTimingFunction: "var(--ease-spring)",
                          }}
                        >
                          {project.title}
                        </span>
                        <span className="mt-2 block text-[14.5px] text-fg-muted sm:text-[15.5px]">
                          {project.subtitle}
                        </span>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-fg"
                          : "text-fg-faint"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Right: Bare floating diagram sitting directly on the paper ground */}
          <div className="lg:sticky lg:top-24">
            <div className="relative h-[260px] w-full sm:h-[300px] lg:h-[320px]">
              <WorkDotStage viz={activeProject.viz} />
            </div>

            {/* Single quiet typographic ledger underneath the drawing */}
            <div className="mt-5 border-t border-line-soft pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 sm:flex-nowrap">
                <p
                  key={`metric-${activeProject.id}`}
                  className="tab-content-in font-medium tracking-[-0.04em] text-fg tabular-nums"
                  style={{ fontSize: "clamp(28px, 2.8vw, 38px)", lineHeight: 1 }}
                >
                  {activeProject.metricValue}
                </p>
                <span className="font-mono text-[11px] text-fg-faint">
                  {activeProject.stack.join(" \u00b7 ")}
                </span>
              </div>

              <p className="mt-2 font-mono text-[11px] text-fg-faint">
                {activeProject.metricLabel}
              </p>

              <p
                key={`sum-${activeProject.id}`}
                className="tab-content-in mt-4 max-w-md text-[14.5px] leading-[1.6] text-fg-muted"
              >
                {activeProject.summary}
              </p>

              {/* Plain underlined editorial links — zero button pills */}
              <div className="mt-5 flex flex-wrap items-center gap-6 text-[13.5px] font-medium text-fg">
                <button
                  type="button"
                  onClick={() => onSelectProject(activeProject)}
                  className="inline-flex cursor-pointer items-center gap-1 underline decoration-fg/35 underline-offset-[5px] transition-opacity hover:opacity-65"
                >
                  <span>Case study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
                {activeProject.repoUrl && (
                  <a
                    href={activeProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-fg-muted underline decoration-fg/20 underline-offset-[5px] transition-colors hover:text-fg"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-fg-muted underline decoration-fg/20 underline-offset-[5px] transition-colors hover:text-fg"
                  >
                    <span>Live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
