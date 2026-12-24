"use client";

import { useEffect, useRef, useState } from "react";

export interface ChapterItem {
  id: string;
  index: string;
  label: string;
}

interface LeftRailProps {
  chapters: ChapterItem[];
  activeId: string;
  overInk: boolean;
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onSelect: (id: string, origin?: { x: number; y: number }) => void;
  onOpenCommand: () => void;
}

/**
 * Exact ennisz.com floating left-edge vertical index with gliding dot +
 * bottom-left Mode Light/Dark switch (automatically adapts contrast over
 * alternating #e4e2df paper and #1c1a17 ink bands).
 */
export function LeftRail({
  chapters,
  activeId,
  overInk,
  theme,
  onToggleTheme,
  onSelect,
  onOpenCommand,
}: LeftRailProps) {
  const [hoverId, setHoverId] = useState<string | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [dotY, setDotY] = useState(0);
  const [dotReady, setDotReady] = useState(false);

  const focusedId = hoverId ?? activeId;

  useEffect(() => {
    const el = itemRefs.current[focusedId];
    if (!el) return;
    setDotY(el.offsetTop + el.offsetHeight / 2 - 2.5);
    setDotReady(true);
  }, [focusedId]);

  const handleClick = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onSelect(id, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  return (
    <>
      {/* Desktop: vertical left index */}
      <aside
        aria-label="Chapters"
        data-over-ink={overInk ? "true" : "false"}
        onMouseLeave={() => setHoverId(null)}
        className="rail-adaptive fixed left-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-start gap-1 transition-colors duration-300 lg:flex"
      >
        <div className="relative flex flex-col items-start pl-3.5">
          {dotReady && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-[5px] w-[5px] rounded-full bg-fg transition-transform duration-500"
              style={{
                transform: `translate3d(0, ${dotY}px, 0)`,
                transitionTimingFunction: "var(--ease-spring)",
              }}
            />
          )}

          {chapters.map((ch) => {
            const isActive = ch.id === activeId;
            return (
              <button
                key={ch.id}
                ref={(node) => {
                  itemRefs.current[ch.id] = node;
                }}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onMouseEnter={() => setHoverId(ch.id)}
                onClick={(e) => handleClick(ch.id, e)}
                className="group relative flex cursor-pointer items-center py-1 text-left text-[13px]"
              >
                <span
                  className="lit-text spring-nudge font-medium tracking-[-0.01em]"
                  data-lit={isActive ? "true" : "false"}
                >
                  <span className="lit-base">{ch.label}</span>
                  <span aria-hidden="true" className="lit-over">
                    {ch.label}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenCommand}
          className="kbd-cap mt-4 ml-3.5 cursor-pointer text-[10px]"
          aria-label="Open command menu"
        >
          ⌘K
        </button>
      </aside>

      {/* Bottom-left Mode toggle matching screenshots 2 & 4 */}
      <button
        type="button"
        data-over-ink={overInk ? "true" : "false"}
        onClick={onToggleTheme}
        aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        className="rail-adaptive fixed left-6 bottom-6 z-40 hidden cursor-pointer items-center gap-2 text-[12.5px] font-medium text-fg-muted transition-colors duration-300 hover:text-fg lg:inline-flex"
      >
        <span className="relative flex h-4 w-7 items-center rounded-full border border-fg/25 bg-bg-raised p-0.5">
          <span
            className="h-2.5 w-2.5 rounded-full bg-fg transition-transform duration-300"
            style={{
              transform: theme === "dark" ? "translateX(12px)" : "translateX(0px)",
              transitionTimingFunction: "var(--ease-spring)",
            }}
          />
        </span>
        <span>Mode</span>
      </button>

      {/* Mobile bottom pill dock + Mode switch */}
      <nav
        aria-label="Chapters"
        className="fixed bottom-4 left-1/2 z-40 flex max-w-[94vw] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-line-soft bg-bg-raised/90 p-1.5 backdrop-blur-md lg:hidden no-scrollbar"
      >
        {chapters.map((ch) => {
          const isActive = ch.id === activeId;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={(e) => handleClick(ch.id, e)}
              className={`shrink-0 cursor-pointer rounded-full px-3 py-1.5 font-mono text-[10.5px] transition-all duration-300 ${
                isActive ? "bg-fg text-bg font-medium" : "text-fg-faint"
              }`}
            >
              {ch.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={onToggleTheme}
          className="shrink-0 cursor-pointer rounded-full border border-line-soft px-2.5 py-1.5 font-mono text-[10px] text-fg-muted"
          aria-label="Toggle light or dark mode"
        >
          {theme === "light" ? "Dark" : "Light"}
        </button>
      </nav>
    </>
  );
}
