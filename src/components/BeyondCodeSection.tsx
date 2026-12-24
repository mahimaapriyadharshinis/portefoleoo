"use client";

import { useState } from "react";
import { BEYOND_CODE } from "@/data/portfolio";

export function BeyondCodeSection() {
  const [lit, setLit] = useState<number[]>([2, 6, 7, 8, 10, 12, 14, 17, 22]);

  const toggle = (idx: number) => {
    setLit((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
    );
  };

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-title"
      className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12"
      style={{ paddingTop: "clamp(88px, 13vh, 160px)", paddingBottom: "clamp(88px, 13vh, 160px)" }}
    >
      <div className="scroll-reveal rule-draw mb-12 pb-8">
        <span className="section-eyebrow">Beyond code</span>
        <h2
          id="beyond-title"
          className="mt-3 font-medium tracking-[-0.04em] text-fg"
          style={{ fontSize: "clamp(36px, 5.4vw, 80px)", lineHeight: 0.98 }}
        >
          Research, open source &amp; leadership
        </h2>
      </div>

      {/* Wide 12-column bento grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <article className="scroll-reveal surface-card surface-card-interactive flex min-h-[260px] flex-col justify-between p-7 md:col-span-7 sm:p-8">
          <div>
            <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              <span>01 / Research</span>
              <span className="rounded-full border border-line-soft bg-bg px-3 py-1 text-fg-muted">
                {BEYOND_CODE[0].status}
              </span>
            </div>
            <h3 className="mt-5 text-2xl font-medium tracking-[-0.025em] text-fg sm:text-3xl">
              {BEYOND_CODE[0].title}
            </h3>
            <p className="mt-2.5 max-w-md text-[15px] leading-relaxed text-fg-muted">
              {BEYOND_CODE[0].summary}
            </p>
          </div>
          <div className="mt-8 flex items-baseline justify-between border-t border-line-soft pt-4">
            <span className="font-mono text-[11px] text-fg-faint">
              Simulated pick success
            </span>
            <span className="font-mono text-lg font-medium text-fg">
              {BEYOND_CODE[0].detail}
            </span>
          </div>
        </article>

        <div className="scroll-reveal surface-card flex min-h-[260px] flex-col justify-between p-7 md:col-span-5">
          <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
            <span>Signal Matrix</span>
            <span className="text-fg-muted">{lit.length}/25</span>
          </div>

          <div className="mx-auto my-5 grid grid-cols-5 gap-2">
            {Array.from({ length: 25 }, (_, i) => {
              const on = lit.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggle(i)}
                  aria-label={`Toggle signal tile ${i + 1}`}
                  className={`h-8 w-8 cursor-pointer rounded-lg border transition-all duration-300 ${
                    on
                      ? "border-fg bg-fg"
                      : "border-line-soft bg-bg hover:border-fg/35"
                  }`}
                  style={{ transitionTimingFunction: "var(--ease-spring)" }}
                />
              );
            })}
          </div>

          <p className="text-center font-mono text-[10px] text-fg-faint">
            Tap tiles to toggle nodes
          </p>
        </div>

        <article className="scroll-reveal surface-card surface-card-interactive flex min-h-[220px] flex-col justify-between p-7 md:col-span-6">
          <div>
            <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              <span>02 / Open Source</span>
              <span>{BEYOND_CODE[1].status}</span>
            </div>
            <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em] text-fg">
              {BEYOND_CODE[1].title}
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">
              {BEYOND_CODE[1].summary}
            </p>
          </div>
          <p className="mt-6 border-t border-line-soft pt-4 font-mono text-[11px] text-fg-faint">
            {BEYOND_CODE[1].detail}
          </p>
        </article>

        <article className="scroll-reveal surface-card surface-card-interactive flex min-h-[220px] flex-col justify-between p-7 md:col-span-6">
          <div>
            <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              <span>03 / Leadership</span>
              <span>{BEYOND_CODE[2].status}</span>
            </div>
            <h3 className="mt-4 text-2xl font-medium tracking-[-0.02em] text-fg">
              {BEYOND_CODE[2].title}
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">
              {BEYOND_CODE[2].summary}
            </p>
          </div>
          <p className="mt-6 border-t border-line-soft pt-4 font-mono text-[11px] text-fg-faint">
            {BEYOND_CODE[2].detail}
          </p>
        </article>
      </div>
    </section>
  );
}
