"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

export interface ChapterItem {
  id: string;
  index: string;
  label: string;
}

interface LeftRailProps {
  chapters: ChapterItem[];
  activeId: string;
  overInk: boolean;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
  onSelect: (id: string, origin?: { x: number; y: number }) => void;
  onOpenCommand: () => void;
}

/**
 * Minimal left-edge chapter navigation with a gliding active dot.
 */
export function LeftRail({
  chapters,
  activeId,
  overInk,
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
    setDotY(el.offsetTop + el.offsetHeight / 2 - 2);
    setDotReady(true);
  }, [focusedId]);

  const handleClick = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onSelect(id, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  };

  return (
    <>
      {/* Desktop: clean, minimal vertical index */}
      <aside
        aria-label="Chapters"
        data-over-ink={overInk ? "true" : "false"}
        onMouseLeave={() => setHoverId(null)}
        className="rail-adaptive fixed left-7 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-start transition-colors duration-300 lg:flex"
      >
        <div className="relative flex flex-col items-start pl-3.5">
          {dotReady && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-1 w-1 rounded-full bg-fg transition-transform duration-500"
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
                className={`cursor-pointer py-[5px] text-left text-[12.5px] leading-none tracking-[-0.005em] transition-colors duration-200 ${
                  isActive
                    ? "font-medium text-fg"
                    : "font-normal text-fg-faint/75 hover:text-fg"
                }`}
              >
                {ch.label}
              </button>
            );
          })}
        </div>

        {/* Quiet Search icon trigger (replaces Mac ⌘K symbol) */}
        <button
          type="button"
          onClick={onOpenCommand}
          className="mt-5 ml-3.5 inline-flex cursor-pointer items-center gap-1.5 font-mono text-[10.5px] tracking-[0.04em] text-fg-faint/75 transition-colors hover:text-fg"
          aria-label="Open search menu"
        >
          <Search className="h-3.5 w-3.5" />
          <span>Search</span>
        </button>
      </aside>

      {/* Mobile bottom pill dock */}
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
          onClick={onOpenCommand}
          className="shrink-0 cursor-pointer rounded-full border border-line-soft p-1.5 text-fg-muted"
          aria-label="Open search menu"
        >
          <Search className="h-3.5 w-3.5" />
        </button>
      </nav>
    </>
  );
}
