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
      className="section-frame"
      style={{ paddingTop: "clamp(72px, 11vh, 130px)", paddingBottom: "clamp(72px, 11vh, 120px)" }}
    >
      <div className="scroll-reveal rule-draw mb-10 pb-7">
        <span className="section-eyebrow">05 &mdash; Experience</span>
        <h2
          id="exp-title"
          className="mt-3 font-medium tracking-[-0.04em] text-fg"
          style={{ fontSize: "clamp(34px, 5vw, 68px)", lineHeight: 0.98 }}
        >
          {EXPERIENCE_META.company}
        </h2>
      </div>

      <div className="scroll-reveal grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-14">
        <div>
          <p className="font-mono text-[12px] text-fg-muted">
            {EXPERIENCE_META.period}
          </p>
          <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-fg">
            {EXPERIENCE_META.role}
          </h3>
          <p className="mt-1 font-mono text-[11.5px] text-fg-faint">
            {EXPERIENCE_META.location}
          </p>
        </div>

        <div className="divide-y divide-line-soft border-y border-line-soft">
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
                          : "bg-fg-faint/45 group-hover:bg-fg-muted"
                      }`}
                    />
                    <span
                      className="lit-text spring-nudge truncate text-[18px] font-medium tracking-[-0.02em]"
                      data-lit={isOpen ? "true" : "false"}
                    >
                      <span className="lit-base">{item.title}</span>
                      <span aria-hidden="true" className="lit-over">
                        {item.title}
                      </span>
                    </span>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden font-mono text-[11.5px] text-fg-faint sm:inline">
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
                    <div className="pb-5 pl-[18px]">
                      <p className="text-[14.5px] leading-relaxed text-fg-muted">
                        {item.description}
                      </p>
                      <div className="mt-3.5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-line-soft bg-bg-raised px-2.5 py-1 text-fg-muted"
                          >
                            {tech}
                          </span>
                        ))}
                        {item.repoUrl && (
                          <a
                            href={item.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="spring-nudge inline-flex items-center gap-1 px-1.5 text-fg hover:underline"
                          >
                            <span>GitHub</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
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
