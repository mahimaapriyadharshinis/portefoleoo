"use client";

import { useState } from "react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";

type FilterOption = "All" | SkillCategory["id"];

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: "All", label: "All categories" },
  ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.label })),
];

export function SkillsSection() {
  const [active, setActive] = useState<FilterOption>("All");

  const tags = SKILL_CATEGORIES.flatMap((cat) =>
    cat.items.map((name) => ({ name, category: cat.id })),
  );

  const count =
    active === "All"
      ? tags.length
      : tags.filter((t) => t.category === active).length;

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12"
      style={{ paddingTop: "clamp(88px, 13vh, 160px)", paddingBottom: "clamp(88px, 13vh, 160px)" }}
    >
      {/* Sticky left filter rail + wide tactile tag cloud */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(240px,340px)_1fr] lg:gap-[6vw]">
        <aside className="scroll-reveal lg:sticky lg:top-24 lg:self-start">
          <span className="section-eyebrow">03 &mdash; Skills</span>
          <h2
            id="skills-title"
            className="mt-3 font-medium tracking-[-0.04em] text-fg"
            style={{ fontSize: "clamp(38px, 5vw, 72px)", lineHeight: 0.96 }}
          >
            Tools &amp; stack
          </h2>
          <p className="mt-3 font-mono text-[11px] text-fg-faint">
            {count} entries
          </p>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="mt-8 flex flex-col border-t border-line-soft"
          >
            {FILTERS.map((f) => {
              const selected = active === f.id;
              const n =
                f.id === "All"
                  ? tags.length
                  : tags.filter((t) => t.category === f.id).length;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(f.id)}
                  className={`flex cursor-pointer items-center justify-between border-b border-line-soft py-3.5 text-left text-[15px] transition-all duration-300 ${
                    selected
                      ? "pl-2 font-medium text-fg"
                      : "text-fg-faint hover:pl-1.5 hover:text-fg-muted"
                  }`}
                  style={{ transitionTimingFunction: "var(--ease-spring)" }}
                >
                  <span>{f.label}</span>
                  <span className="font-mono text-[11px]">{n}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="scroll-reveal flex flex-wrap content-start gap-2.5">
          {tags.map((tag) => {
            const dimmed = active !== "All" && tag.category !== active;
            return (
              <span
                key={`${tag.category}-${tag.name}`}
                className="inline-flex cursor-default flex-col rounded-[16px] border border-line-soft bg-bg-raised px-5 py-3 transition-all duration-300 hover:border-fg/25 hover:bg-bg"
                style={{
                  opacity: dimmed ? 0.16 : 1,
                  transitionTimingFunction: "var(--ease-spring)",
                }}
              >
                <span
                  className="font-medium tracking-[-0.025em] text-fg"
                  style={{ fontSize: "clamp(18px, 2.2vw, 32px)", lineHeight: 1.08 }}
                >
                  {tag.name}
                </span>
                <span className="mt-1 font-mono text-[9.5px] text-fg-faint">
                  {tag.category}
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
