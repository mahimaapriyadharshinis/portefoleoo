"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { EXPERIENCE_ITEMS, EXPERIENCE_META } from "@/data/portfolio";

export function ExperienceSection() {
  const [openId, setOpenId] = useState<string>(EXPERIENCE_ITEMS[0].id);

  return (
    <section
      id="experience"
      aria-labelledby="exp-title"
      className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12"
      style={{ paddingTop: "clamp(88px, 13vh, 160px)", paddingBottom: "clamp(88px, 13vh, 160px)" }}
    >
      <div className="scroll-reveal mb-12">
        <span className="section-eyebrow">04 &mdash; Experience</span>
        <h2
          id="exp-title"
          className="mt-3 font-medium tracking-[-0.04em] text-fg"
          style={{ fontSize: "clamp(38px, 5.8vw, 88px)", lineHeight: 0.96 }}
        >
          Where I&rsquo;ve worked
        </h2>
      </div>

      {/* Two-column sticky-left layout with spring accordions */}
      <div className="scroll-reveal grid grid-cols-1 gap-10 border-t border-fg/20 pt-10 lg:grid-cols-[1fr_1.2fr] lg:gap-[6vw]">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <span className="inline-flex items-center gap-2 font-mono text-[11.5px] text-fg-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-fg" />
            {EXPERIENCE_META.period}
          </span>
          <h3
            className="mt-3 font-medium tracking-[-0.035em] text-fg"
            style={{ fontSize: "clamp(30px, 3.8vw, 56px)", lineHeight: 1.02 }}
          >
            {EXPERIENCE_META.company}
          </h3>
          <p className="mt-2 text-[17px] text-fg-muted">
            {EXPERIENCE_META.role}
          </p>
          <p className="mt-3 font-mono text-[11px] text-fg-faint">
            {EXPERIENCE_META.location}
          </p>
        </div>

        <div className="divide-y divide-line-soft border-b border-line-soft">
          {EXPERIENCE_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                >
                  <div className="flex min-w-0 items-baseline gap-3">
                    <span
                      className={`h-1.5 w-1.5 shrink-0 translate-y-[-1px] rounded-full transition-colors duration-300 ${
                        isOpen
                          ? "bg-fg"
                          : "bg-fg-faint/40 group-hover:bg-fg-muted"
                      }`}
                    />
                    <span
                      className="lit-text spring-nudge truncate text-[19px] font-medium tracking-[-0.02em]"
                      data-lit={isOpen ? "true" : "false"}
                    >
                      <span className="lit-base">{item.title}</span>
                      <span aria-hidden="true" className="lit-over">
                        {item.title}
                      </span>
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden font-mono text-[11px] text-fg-faint sm:inline">
                      {item.metric}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-fg-faint transition-transform duration-500 ${
                        isOpen ? "rotate-180 text-fg" : ""
                      }`}
                      style={{ transitionTimingFunction: "var(--ease-spring)" }}
                    />
                  </div>
                </button>

                <div
                  className="spring-accordion"
                  data-open={isOpen ? "true" : "false"}
                >
                  <div>
                    <div className="pb-6 pl-[18px]">
                      <p className="text-[15px] leading-relaxed text-fg-muted">
                        {item.description}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-line-soft bg-bg-raised px-2.5 py-1 text-fg-faint"
                          >
                            {tech}
                          </span>
                        ))}
                        {item.repoUrl && (
                          <a
                            href={item.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="spring-nudge inline-flex items-center gap-1 px-1 text-fg-muted hover:text-fg"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
