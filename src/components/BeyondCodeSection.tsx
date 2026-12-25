"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { BEYOND_CODE } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const REPO_URLS: Record<string, string> = {
  "apple-picking-paper":
    "https://github.com/mahimaapriyadharshinis/ur_gz_apple_gripper",
};

/**
 * Compact 3-column horizontal editorial band for 06 Beyond Classroom.
 * Pure light-paper typography with masked baseline text reveals,
 * oversized numerals, and subtle focus dimming — zero boxes or clutter.
 */
export function BeyondCodeSection() {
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
      { threshold: 0.18 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="beyond"
      aria-labelledby="beyond-title"
      className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12"
      style={{
        paddingTop: "clamp(72px, 9vh, 112px)",
        paddingBottom: "clamp(72px, 9vh, 112px)",
      }}
    >
      {/* Header aligned with LeftRail (06 — Beyond) */}
      <div
        className="rule-draw mb-12 flex flex-col justify-between gap-3 pb-6 sm:flex-row sm:items-end"
        data-in={revealed ? "true" : "false"}
      >
        <div>
          <span className="section-eyebrow">06 &mdash; Beyond</span>
          <h2
            id="beyond-title"
            className="mt-2 font-medium tracking-[-0.042em] text-fg"
            style={{ fontSize: "clamp(34px, 4.6vw, 62px)", lineHeight: 1.12 }}
          >
            <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
              <span
                className="sharp-rise inline-block"
                data-in={revealed ? "true" : "false"}
              >
                Beyond Classroom
              </span>
            </span>
          </h2>
        </div>
        <span className="font-mono text-[11px] text-fg-faint">
          Research &middot; Open source &middot; Leadership
        </span>
      </div>

      {/* Unique horizontal 3-column triptych — calm contrast to tall vertical sections */}
      <div
        onMouseLeave={() => setHoveredId(null)}
        className="grid grid-cols-1 divide-y divide-line-soft md:grid-cols-3 md:divide-x md:divide-y-0"
      >
        {BEYOND_CODE.map((item, idx) => {
          const repoUrl = REPO_URLS[item.id];
          const isHovered = hoveredId === item.id;
          const dimmed = hoveredId !== null && !isHovered;

          return (
            <article
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              className={`flex flex-col justify-between py-7 transition-opacity duration-300 first:pt-0 md:px-8 md:py-2 md:first:pl-0 md:last:pr-0 ${
                dimmed ? "opacity-35" : "opacity-100"
              }`}
            >
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <span
                    className={`font-light leading-none tracking-[-0.05em] tabular-nums transition-colors duration-300 ${
                      isHovered ? "text-fg" : "text-fg/22"
                    }`}
                    style={{ fontSize: "clamp(30px, 3vw, 42px)" }}
                  >
                    {item.index}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
                    {item.category}
                  </span>
                </div>

                <h3
                  className="mt-5 font-medium tracking-[-0.03em] text-fg transition-transform duration-300"
                  style={{
                    fontSize: "clamp(21px, 2vw, 26px)",
                    lineHeight: 1.15,
                    transform: isHovered
                      ? "translate3d(3px, 0, 0)"
                      : "translate3d(0, 0, 0)",
                    transitionTimingFunction: "var(--ease-spring)",
                  }}
                >
                  <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <span
                      className="sharp-rise inline-block"
                      data-in={revealed ? "true" : "false"}
                      style={{ transitionDelay: `${120 + idx * 95}ms` }}
                    >
                      {item.title}
                    </span>
                  </span>
                </h3>

                <p
                  className="sharp-wipe mt-3 text-[14.5px] leading-[1.6] text-fg-muted"
                  data-in={revealed ? "true" : "false"}
                  style={{ transitionDelay: `${220 + idx * 95}ms` }}
                >
                  {item.summary}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 border-t border-line-soft pt-4 font-mono text-[11px]">
                <span className="font-medium text-fg">{item.detail}</span>
                <div className="flex items-center gap-3 text-fg-faint">
                  <span>{item.status}</span>
                  {repoUrl && (
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-fg underline decoration-fg/30 underline-offset-[4px] transition-opacity hover:opacity-65"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
