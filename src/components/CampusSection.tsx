"use client";

import { useEffect, useRef, useState } from "react";
import { CAMPUS_INFO } from "@/data/portfolio";

/**
 * Open editorial transcript ledger for 03 Campus — zero card boxes,
 * zero pill clutter, pure dark ink surface structured by thin hairlines.
 */
export function CampusSection() {
  const cgpaRef = useRef<HTMLDivElement>(null);
  const [barOn, setBarOn] = useState(false);

  useEffect(() => {
    const el = cgpaRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setBarOn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const cgpaRatio = Math.min(1, Number(CAMPUS_INFO.cgpa) / 10);

  return (
    <section
      id="campus"
      aria-labelledby="campus-title"
      className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12"
      style={{
        paddingTop: "clamp(96px, 14vh, 176px)",
        paddingBottom: "clamp(96px, 14vh, 176px)",
      }}
    >
      {/* Quiet editorial section header (aligned with LeftRail: 03 — Campus) */}
      <div className="scroll-reveal mb-16 flex flex-wrap items-baseline justify-between gap-4 border-b border-line-soft pb-7">
        <div>
          <span className="section-eyebrow">03 &mdash; Campus</span>
          <h2
            id="campus-title"
            className="mt-3 font-medium tracking-[-0.042em] text-fg"
            style={{ fontSize: "clamp(40px, 6vw, 84px)", lineHeight: 0.96 }}
          >
            {CAMPUS_INFO.shortName} &rsquo;28
          </h2>
        </div>
        <span className="font-mono text-[11px] text-fg-faint">
          {CAMPUS_INFO.location}
        </span>
      </div>

      {/* Open 2-column transcript spread */}
      <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-[minmax(0,38%)_minmax(0,1fr)] lg:gap-20">
        {/* Left: Monumental CGPA anchor + hairline progress bar */}
        <div ref={cgpaRef} className="scroll-reveal lg:sticky lg:top-24">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
            Cumulative GPA
          </p>

          <div className="mt-5 flex items-baseline">
            <span
              className="font-medium leading-[0.9] tracking-[-0.055em] text-fg tabular-nums"
              style={{ fontSize: "clamp(72px, 9.2vw, 138px)" }}
            >
              {CAMPUS_INFO.cgpa}
            </span>
            <span className="ml-2 font-mono text-[22px] text-fg-faint sm:text-[26px]">
              {CAMPUS_INFO.cgpaMax}
            </span>
          </div>

          {/* Crisp hairline scale indicator */}
          <div className="relative mt-7 h-px w-full max-w-[300px] bg-line-soft">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 h-[1.5px] origin-left bg-fg transition-transform duration-1000"
              style={{
                width: `${(cgpaRatio * 100).toFixed(1)}%`,
                transform: barOn ? "scaleX(1)" : "scaleX(0)",
                transitionTimingFunction: "var(--ease-spring)",
              }}
            />
          </div>

          <div className="mt-8 space-y-1.5">
            <p className="text-[17px] font-medium tracking-[-0.015em] text-fg">
              {CAMPUS_INFO.institution}
            </p>
            <p className="text-[14.5px] leading-relaxed text-fg-muted">
              {CAMPUS_INFO.degree} &middot; {CAMPUS_INFO.expected}
            </p>
          </div>
        </div>

        {/* Right: Numbered coursework ledger + campus involvement */}
        <div className="scroll-reveal">
          <div className="mb-4 flex items-baseline justify-between">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              Relevant coursework
            </p>
            <span className="font-mono text-[10.5px] tabular-nums text-fg-faint">
              0{CAMPUS_INFO.coursework.length} subjects
            </span>
          </div>

          <ul className="group/list divide-y divide-line-soft border-y border-line-soft">
            {CAMPUS_INFO.coursework.map((course, idx) => (
              <li
                key={course}
                className="flex items-baseline gap-5 py-4 text-fg transition-all duration-300 group-hover/list:opacity-40 hover:!opacity-100 sm:gap-7 sm:py-[18px]"
              >
                <span className="w-6 shrink-0 font-mono text-[11px] tabular-nums text-fg-faint">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-[16px] font-medium tracking-[-0.015em] transition-transform duration-300 hover:translate-x-1 sm:text-[18px]">
                  {course}
                </span>
              </li>
            ))}
          </ul>

          {/* Campus involvement */}
          <div className="mt-14 border-t border-line-soft pt-8">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              Campus involvement
            </p>
            <p className="mt-4 text-[21px] font-medium tracking-[-0.025em] text-fg sm:text-[24px]">
              {CAMPUS_INFO.involvement.role}
            </p>
            <p className="mt-2 max-w-xl text-[15px] leading-[1.6] text-fg-muted">
              {CAMPUS_INFO.involvement.detail}
            </p>
          </div>
        </div>
      </div>

      {/* Prominent schooling baseline row */}
      <div className="scroll-reveal mt-16 flex flex-wrap items-baseline justify-between gap-6 border-t border-line-soft pt-7">
        <div className="flex flex-wrap items-baseline gap-x-10 gap-y-3">
          {CAMPUS_INFO.schooling.map((item) => (
            <div key={item.label} className="flex items-baseline gap-3">
              <span className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-fg-faint">
                {item.label}
              </span>
              <span
                className="font-medium tracking-[-0.03em] text-fg tabular-nums"
                style={{ fontSize: "clamp(22px, 2.2vw, 30px)", lineHeight: 1 }}
              >
                {item.score}
              </span>
            </div>
          ))}
        </div>
        <span className="font-mono text-[11.5px] text-fg-faint">
          Expected graduation: 2028
        </span>
      </div>
    </section>
  );
}
