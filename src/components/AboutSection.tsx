"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_PROFILE, STATS } from "@/data/portfolio";
import { DustManifesto } from "./DustManifesto";

export function AboutSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [barsOn, setBarsOn] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setBarsOn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="about"
      aria-label="About"
      style={{ paddingTop: "clamp(96px, 14vh, 180px)", paddingBottom: "clamp(96px, 14vh, 180px)" }}
      className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12"
    >
      <div className="scroll-reveal mb-8 flex flex-wrap items-center justify-between gap-4">
        <span className="section-eyebrow">About</span>
      </div>

      {/* Sculpted editorial manifesto with dust-condense reveal */}
      <DustManifesto />

      {/* Facts ledger */}
      <div className="scroll-reveal mt-12 grid grid-cols-1 gap-6 border-t border-line-soft pt-7 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-faint">
            Currently
          </p>
          <p className="mt-1.5 text-[14.5px] font-medium text-fg">
            B.Tech CSE &middot; VIT Vellore &rsquo;28
          </p>
        </div>
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-faint">
            Previously
          </p>
          <p className="mt-1.5 text-[14.5px] font-medium text-fg">
            Software Dev Intern, Titan (May&ndash;Aug 2026)
          </p>
        </div>
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-faint">
            Core
          </p>
          <p className="mt-1.5 text-[14.5px] font-medium text-fg">
            Java, Python, DSA, OOP, REST APIs
          </p>
        </div>
        <div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-faint">
            Status
          </p>
          <p className="mt-1.5 inline-flex items-center gap-2 text-[14.5px] font-medium text-fg">
            <span className="h-1.5 w-1.5 rounded-full bg-fg" />
            {SITE_PROFILE.status}
          </p>
        </div>
      </div>

      {/* By the Numbers row with animated top hairline bars */}
      <div
        ref={statsRef}
        className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
      >
        {STATS.map((stat, idx) => (
          <div key={stat.label} className="relative min-w-0 pt-7">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[1px] bg-line-soft"
            />
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[1.5px] origin-left bg-fg transition-transform duration-1000"
              style={{
                transform: barsOn ? "scaleX(1)" : "scaleX(0)",
                transitionDelay: `${idx * 90}ms`,
                transitionTimingFunction: "var(--ease-spring)",
              }}
            />
            <p
              className="whitespace-nowrap font-medium tracking-[-0.045em] text-fg tabular-nums"
              style={{ fontSize: "clamp(36px, 3.7vw, 58px)", lineHeight: 0.96 }}
            >
              {stat.value}
              {stat.suffix && (
                <span className="text-[0.78em] font-normal text-fg-faint">{stat.suffix}</span>
              )}
            </p>
            <p className="mt-3 text-[15px] font-medium text-fg">{stat.label}</p>
            <p className="mt-0.5 font-mono text-[11px] text-fg-faint">
              {stat.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
