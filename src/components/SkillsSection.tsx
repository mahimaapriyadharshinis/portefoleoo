"use client";

import { useEffect, useRef, useState } from "react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CategoryFilter = "All" | SkillCategory["id"];

// Strictly verified project/internship usage from résumé & GitHub
const USED_IN: Record<string, string> = {
  Python: "RepoMind \u00b7 GPT Model \u00b7 Virtual Try-On \u00b7 CARESync",
  C: "Parse Bench (C99 compiler, 65 tests)",
  JavaScript: "Saree Chatbot \u00b7 GSSoC 2026",
  TypeScript: "HaLeeCo (web app & extension)",
  React: "HaLeeCo",
  Express: "HaLeeCo (JWT, AES-256-GCM, 50+ tests)",
  FastAPI: "RepoMind \u00b7 Virtual Try-On \u00b7 CARESync",
  "Django REST": "AI Scent Advisor (Titan)",
  PyTorch: "GPT-style transformer (RoPE 2.84 \u2192 2.04)",
  LangGraph: "AI Scent Advisor (9-node recommender)",
  MongoDB: "AI Scent Advisor (Titan)",
  Qdrant: "RepoMind (hybrid search 0.729 Recall@8)",
  "ROS 2": "Robotic apple picking (19/20 picks)",
  Gazebo: "Robotic apple picking simulation",
  n8n: "Saree Chatbot (13,000+ records)",
};

/**
 * Classic Swiss monograph stack index for 04 Skills.
 * Clear taxonomy (oversized numeral + mono uppercase label) separated from
 * bold Onest tools with masked baseline scroll reveals and slot-roll hover.
 */
export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);
  const [activeCat, setActiveCat] = useState<CategoryFilter>("All");
  const [hoveredSkill, setHoveredSkill] = useState<{
    cat: SkillCategory["id"];
    name: string;
  } | null>(null);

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

  const totalCount = SKILL_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12"
      style={{
        paddingTop: "clamp(96px, 14vh, 176px)",
        paddingBottom: "clamp(96px, 14vh, 176px)",
      }}
    >
      {/* Header aligned with LeftRail (04 — Skills) */}
      <div className="scroll-reveal mb-14 flex flex-col justify-between gap-4 border-b border-line-soft pb-7 sm:flex-row sm:items-end">
        <div>
          <span className="section-eyebrow">04 &mdash; Skills</span>
          <h2
            id="skills-title"
            className="mt-3 font-medium tracking-[-0.042em] text-fg"
            style={{ fontSize: "clamp(40px, 6vw, 84px)", lineHeight: 0.96 }}
          >
            Tools &amp; stack
          </h2>
        </div>
        <span className="font-mono text-[11px] tabular-nums text-fg-faint">
          {totalCount} tools &middot; {SKILL_CATEGORIES.length} groups
        </span>
      </div>

      {/* Four ruled editorial rows with clear topic vs. tool hierarchy */}
      <div>
        {SKILL_CATEGORIES.map((cat, catIdx) => {
          const isSelected = activeCat === cat.id;
          const catDimmed = activeCat !== "All" && !isSelected;
          const rowHover =
            hoveredSkill && hoveredSkill.cat === cat.id ? hoveredSkill : null;
          const rowNote = rowHover ? USED_IN[rowHover.name] : null;

          return (
            <div
              key={cat.id}
              onMouseLeave={() =>
                setHoveredSkill((prev) => (prev?.cat === cat.id ? null : prev))
              }
              className={`rule-draw grid grid-cols-1 gap-7 py-10 transition-opacity duration-300 lg:grid-cols-[minmax(250px,330px)_1fr] lg:items-start lg:gap-14 lg:py-12 ${
                catDimmed ? "opacity-22" : "opacity-100"
              }`}
              data-in={revealed ? "true" : "false"}
            >
              {/* Left: Distinct taxonomy topic (oversized numeral + mono uppercase label) */}
              <button
                type="button"
                onClick={() =>
                  setActiveCat((prev) => (prev === cat.id ? "All" : cat.id))
                }
                aria-pressed={isSelected}
                className="group flex cursor-pointer items-baseline gap-4 text-left"
              >
                <span
                  className={`font-light leading-none tracking-[-0.05em] tabular-nums transition-colors duration-300 ${
                    isSelected
                      ? "text-fg"
                      : rowHover
                        ? "text-fg/75"
                        : "text-fg/22 group-hover:text-fg/60"
                  }`}
                  style={{ fontSize: "clamp(34px, 3.6vw, 48px)" }}
                >
                  {cat.index}
                </span>

                <span className="flex flex-col">
                  <span className="font-mono text-[14px] font-medium uppercase tracking-[0.16em] text-fg sm:text-[15.5px]">
                    {cat.label}
                  </span>
                  <span className="mt-1 font-mono text-[11px] tabular-nums text-fg-faint">
                    {String(cat.items.length).padStart(2, "0")} entries
                  </span>
                </span>
              </button>

              {/* Right: Bold Onest tools with baseline reveal & vertical slot-roll hover */}
              <div>
                <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2.5 sm:gap-x-9 sm:gap-y-3">
                  {cat.items.map((skill, sIdx) => {
                    const isHovered =
                      hoveredSkill?.cat === cat.id &&
                      hoveredSkill.name === skill;
                    const siblingDimmed =
                      hoveredSkill !== null && !isHovered;

                    return (
                      <span
                        key={`${cat.id}-${skill}`}
                        onMouseEnter={() =>
                          setHoveredSkill({ cat: cat.id, name: skill })
                        }
                        onFocus={() =>
                          setHoveredSkill({ cat: cat.id, name: skill })
                        }
                        tabIndex={0}
                        className={`skill-roll cursor-default font-medium tracking-[-0.03em] transition-opacity duration-200 ${
                          siblingDimmed ? "opacity-22" : "opacity-100"
                        }`}
                        style={{
                          fontSize: "clamp(22px, 2.35vw, 31px)",
                          lineHeight: 1.18,
                        }}
                      >
                        <span
                          className="sharp-rise block"
                          data-in={revealed ? "true" : "false"}
                          style={{
                            transitionDelay: `${catIdx * 90 + sIdx * 28}ms`,
                          }}
                        >
                          <span className="skill-roll-a text-fg">
                            {skill}
                          </span>
                          <span
                            aria-hidden="true"
                            className="skill-roll-b text-fg"
                          >
                            {skill}
                          </span>
                        </span>
                      </span>
                    );
                  })}
                </div>

                {/* Inline quiet footnote revealing verified project usage right under the row */}
                <p
                  className={`mt-4 min-h-[1.4em] font-mono text-[11px] transition-opacity duration-300 ${
                    rowNote ? "opacity-100" : "opacity-0"
                  }`}
                >
                  {rowNote ? (
                    <>
                      <span className="text-fg">&rarr; {rowHover?.name}</span>
                      <span className="text-fg-faint"> &middot; {rowNote}</span>
                    </>
                  ) : (
                    "\u00a0"
                  )}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
