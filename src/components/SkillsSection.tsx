"use client";

import { useState } from "react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";

type FilterOption = "All" | SkillCategory["id"];

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "All", label: "All" },
  ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
];

export function SkillsSection() {
  const [active, setActive] = useState<FilterOption>("All");

  const visible =
    active === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === active);

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="section-frame"
      style={{ paddingTop: "clamp(72px, 11vh, 130px)", paddingBottom: "clamp(72px, 11vh, 120px)" }}
    >
      <div className="scroll-reveal rule-draw mb-8 flex flex-col gap-5 pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="section-eyebrow">04 &mdash; Skills</span>
          <h2
            id="skills-title"
            className="mt-3 font-medium tracking-[-0.04em] text-fg"
            style={{ fontSize: "clamp(34px, 5vw, 68px)", lineHeight: 0.98 }}
          >
            Tools &amp; stack
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-1.5"
        >
          {FILTERS.map((f) => {
            const selected = active === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(f.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 font-mono text-[11.5px] transition-colors ${
                  selected
                    ? "bg-fg text-bg font-medium"
                    : "border border-line-soft bg-bg-raised text-fg-muted hover:text-fg"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Four compact, scannable rows */}
      <div className="scroll-reveal divide-y divide-line-soft border-b border-line-soft">
        {visible.map((category) => (
          <div
            key={category.id}
            className="tab-content-in grid grid-cols-1 gap-3 py-5 sm:grid-cols-[160px_1fr] sm:items-baseline sm:gap-6"
          >
            <span className="font-mono text-[12px] text-fg-faint">
              {category.label}
            </span>
            <div className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-line-soft bg-bg-raised px-3 py-1 font-mono text-[12.5px] text-fg"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
