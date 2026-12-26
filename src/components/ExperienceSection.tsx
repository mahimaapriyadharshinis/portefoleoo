"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE_ITEMS, EXPERIENCE_META } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Minimal, box-free dark-ink editorial monograph for 05 Experience.
 * All four Titan deliverables remain open and scannable with zero pill clutter,
 * paired with oversized index numerals and subtle focus dimming.
 */
export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.14 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  const activeIdx = hoveredId
    ? EXPERIENCE_ITEMS.findIndex((item) => item.id === hoveredId)
    : -1;

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-labelledby="exp-title"
      className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12"
      style={{
        paddingTop: "clamp(96px, 14vh, 176px)",
        paddingBottom: "clamp(96px, 14vh, 176px)",
      }}
    >
      {/* Header aligned with LeftRail (05 — Experience) */}
      <div className="scroll-reveal mb-16 flex flex-col justify-between gap-4 border-b border-line-soft pb-7 sm:flex-row sm:items-end">
        <div>
          <span className="section-eyebrow">05 &mdash; Experience</span>
          <h2
            id="exp-title"
            className="mt-3 font-medium tracking-[-0.042em] text-fg"
            style={{ fontSize: "clamp(40px, 6vw, 84px)", lineHeight: 0.96 }}
          >
            Where I&rsquo;ve worked
          </h2>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-fg-faint">
          {EXPERIENCE_ITEMS.length} shipped projects
        </span>
      </div>

      {/* Sticky company anchor + open ruled deliverables ledger */}
      <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-[minmax(260px,36%)_minmax(0,1fr)] lg:gap-20">
        <div className="scroll-reveal lg:sticky lg:top-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-faint">
            {EXPERIENCE_META.period}
          </p>

          <h3
            className="mt-4 font-medium tracking-[-0.038em] text-fg"
            style={{ fontSize: "clamp(32px, 3.8vw, 54px)", lineHeight: 1.0 }}
          >
            {EXPERIENCE_META.company}
          </h3>

          <p className="mt-3 text-[16.5px] text-fg-muted">
            {EXPERIENCE_META.role}
          </p>
          <p className="mt-1 font-mono text-[11px] text-fg-faint">
            {EXPERIENCE_META.location}
          </p>

          {/* Quiet 4-segment indicator tracking the focused deliverable */}
          <div
            aria-hidden="true"
            className="mt-10 hidden items-center gap-2 lg:flex"
          >
            {EXPERIENCE_ITEMS.map((item, i) => {
              const lit = activeIdx === -1 ? i === 0 : i === activeIdx;
              return (
                <span
                  key={item.id}
                  className="block h-[2px] transition-all duration-500"
                  style={{
                    width: lit ? 28 : 10,
                    backgroundColor: lit
                      ? "var(--fg)"
                      : "rgba(228, 226, 223, 0.18)",
                    transitionTimingFunction: "var(--ease-spring)",
                  }}
                />
              );
            })}
            <span className="ml-2 font-mono text-[10.5px] tabular-nums text-fg-faint">
              {String((activeIdx === -1 ? 0 : activeIdx) + 1).padStart(2, "0")}{" "}
              / 0{EXPERIENCE_ITEMS.length}
            </span>
          </div>
        </div>

        {/* All four deliverables visible at once — zero hidden accordions or pill boxes */}
        <div onMouseLeave={() => setHoveredId(null)}>
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const isHovered = hoveredId === item.id;
            const dimmed = hoveredId !== null && !isHovered;

            return (
              <article
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                className={`rule-draw py-9 transition-opacity duration-300 first:pt-0 sm:py-10 ${
                  dimmed ? "opacity-35" : "opacity-100"
                }`}
                data-in={revealed ? "true" : "false"}
              >
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="flex items-baseline gap-4 sm:gap-5">
                    <span
                      className={`shrink-0 font-light leading-none tracking-[-0.05em] tabular-nums transition-colors duration-300 ${
                        isHovered ? "text-fg" : "text-fg/22"
                      }`}
                      style={{ fontSize: "clamp(26px, 2.8vw, 38px)" }}
                    >
                      {item.index}
                    </span>

                    <div className="min-w-0">
                      <h4
                        className="font-medium tracking-[-0.03em] text-fg transition-transform duration-300 sm:text-[26px]"
                        style={{
                          fontSize: "clamp(21px, 2.2vw, 28px)",
                          lineHeight: 1.15,
                          transform: isHovered
                            ? "translate3d(4px, 0, 0)"
                            : "translate3d(0, 0, 0)",
                          transitionTimingFunction: "var(--ease-spring)",
                        }}
                      >
                        <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                          <span
                            className="sharp-rise inline-block"
                            data-in={revealed ? "true" : "false"}
                            style={{ transitionDelay: `${idx * 80}ms` }}
                          >
                            {item.title}
                          </span>
                        </span>
                      </h4>
                    </div>
                  </div>

                  <span className="shrink-0 pl-[calc(26px+1rem)] font-mono text-[11px] tabular-nums text-fg-faint sm:pl-0 sm:pt-1.5 sm:text-[11.5px]">
                    {item.metric}
                  </span>
                </div>

                <div className="mt-4 pl-[calc(26px+1rem)] sm:pl-[calc(38px+1.25rem)]">
                  <p className="max-w-[54ch] text-[15px] leading-[1.62] text-fg-muted">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <span className="font-mono text-[11px] text-fg-faint">
                      {item.stack.join(" \u00b7 ")}
                    </span>

                    {item.repoUrl && (
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[13px] font-medium text-fg underline decoration-fg/30 underline-offset-[5px] transition-opacity hover:opacity-65"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
