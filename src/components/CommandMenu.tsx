"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, FileDown, Search, X } from "lucide-react";
import {
  PROJECTS,
  SITE_PROFILE,
  type ProjectItem,
} from "@/data/portfolio";

interface ActionItem {
  id: string;
  group: string;
  index?: string;
  label: string;
  hint: string;
  kind: "chapter" | "project" | "copy" | "resume" | "external";
  onSelect: () => void;
}

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onNavigateChapter: (id: string) => void;
  onResumeClick: () => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

/**
 * Minimal dark-ink command menu (sharp 90° corners, zero sparkle/pill clutter).
 * Triggered via Ctrl/Cmd+K or the Search button in the left rail / footer.
 */
export function CommandMenu({
  isOpen,
  onClose,
  onSelectProject,
  onNavigateChapter,
  onResumeClick,
  onCopyEmail,
  emailCopied,
}: CommandMenuProps) {
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const [mounted, setMounted] = useState(isOpen);
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      setQuery("");
      setIdx(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setOpen(true);
          inputRef.current?.focus();
        });
      });
    } else {
      setOpen(false);
      const t = window.setTimeout(() => setMounted(false), 300);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  const actions = useMemo<ActionItem[]>(() => {
    return [
      ...[
        { id: "top", index: "00", label: "Home" },
        { id: "about", index: "01", label: "About" },
        { id: "work", index: "02", label: "Work" },
        { id: "campus", index: "03", label: "Campus" },
        { id: "skills", index: "04", label: "Skills" },
        { id: "experience", index: "05", label: "Experience" },
        { id: "beyond", index: "06", label: "Beyond Classroom" },
        { id: "contact", index: "07", label: "Contact" },
      ].map((item) => ({
        id: `nav-${item.id}`,
        group: "Sections",
        index: item.index,
        label: item.label,
        hint: "Jump",
        kind: "chapter" as const,
        onSelect: () => {
          onClose();
          onNavigateChapter(item.id);
        },
      })),
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: "Projects",
        index: project.index,
        label: `${project.title} — ${project.subtitle}`,
        hint: project.metricValue,
        kind: "project" as const,
        onSelect: () => {
          onClose();
          onSelectProject(project);
        },
      })),
      {
        id: "copy-email",
        group: "Actions",
        label: emailCopied ? "Email copied" : `Copy ${SITE_PROFILE.email}`,
        hint: "Email",
        kind: "copy",
        onSelect: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "resume",
        group: "Actions",
        label: "Download résumé",
        hint: "PDF",
        kind: "resume",
        onSelect: () => {
          onClose();
          onResumeClick();
        },
      },
      {
        id: "github",
        group: "Links",
        label: "GitHub — mahimaapriyadharshinis",
        hint: "External",
        kind: "external",
        onSelect: () => {
          window.open(SITE_PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "linkedin",
        group: "Links",
        label: "LinkedIn — S. Mahimaa Priyadharshini",
        hint: "External",
        kind: "external",
        onSelect: () => {
          window.open(SITE_PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "leetcode",
        group: "Links",
        label: "LeetCode — monamonagasolina",
        hint: "External",
        kind: "external",
        onSelect: () => {
          window.open(SITE_PROFILE.leetcode, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];
  }, [emailCopied, onClose, onCopyEmail, onNavigateChapter, onResumeClick, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        (a.index ?? "").includes(q),
    );
  }, [actions, query]);

  useEffect(() => setIdx(0), [query]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setIdx((p) => (filtered.length ? (p + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIdx((p) =>
          filtered.length ? (p - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === "Enter" && filtered[idx]) {
        e.preventDefault();
        filtered[idx].onSelect();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [filtered, idx, isOpen, onClose]);

  if (!mounted) return null;

  const grouped = filtered.reduce<Record<string, ActionItem[]>>((acc, item) => {
    (acc[item.group] ??= []).push(item);
    return acc;
  }, {});

  let cursor = -1;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search menu"
      data-open={open ? "true" : "false"}
      onClick={onClose}
      className="overlay-scrim fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]"
    >
      <div
        data-open={open ? "true" : "false"}
        onClick={(e) => e.stopPropagation()}
        className="surface-ink palette-sheet w-full max-w-[540px] overflow-hidden rounded-none border border-fg/20 bg-bg text-fg shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
      >
        {/* Minimal search input bar */}
        <div className="flex items-center gap-3 border-b border-line-soft px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-fg-faint" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search sections, projects, links..."
            className="w-full bg-transparent text-[14.5px] text-fg placeholder:text-fg-faint/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search menu"
            className="inline-flex cursor-pointer items-center gap-1 font-mono text-[10.5px] text-fg-faint transition-colors hover:text-fg"
          >
            <span>Esc</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Clean hairline result list — zero sparkle icons, zero rounded pills */}
        <div className="max-h-[58vh] overflow-y-auto py-3">
          {filtered.length === 0 ? (
            <p className="px-5 py-8 text-center font-mono text-[11.5px] text-fg-faint">
              No matches for &ldquo;{query}&rdquo;
            </p>
          ) : (
            Object.entries(grouped).map(([group, items], gi) => (
              <div
                key={group}
                className={gi > 0 ? "mt-3 border-t border-line-soft pt-3" : ""}
              >
                <p className="px-5 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
                  {group}
                </p>
                {items.map((item) => {
                  cursor += 1;
                  const myIdx = cursor;
                  const active = myIdx === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setIdx(myIdx)}
                      onClick={item.onSelect}
                      className={`flex w-full cursor-pointer items-center justify-between gap-4 border-l-2 px-5 py-2.5 text-left transition-colors ${
                        active
                          ? "border-fg bg-fg/[0.08] text-fg"
                          : "border-transparent text-fg-muted hover:text-fg"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3.5">
                        {item.index ? (
                          <span
                            className={`w-5 shrink-0 font-mono text-[10.5px] tabular-nums ${
                              active ? "text-fg" : "text-fg-faint"
                            }`}
                          >
                            {item.index}
                          </span>
                        ) : item.kind === "copy" ? (
                          emailCopied ? (
                            <Check className="h-3.5 w-3.5 shrink-0 text-fg" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 shrink-0 text-fg-faint" />
                          )
                        ) : item.kind === "resume" ? (
                          <FileDown className="h-3.5 w-3.5 shrink-0 text-fg-faint" />
                        ) : (
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-fg-faint" />
                        )}
                        <span className="truncate text-[14px] font-medium tracking-[-0.01em]">
                          {item.label}
                        </span>
                      </span>

                      <span
                        className={`shrink-0 font-mono text-[10.5px] tabular-nums ${
                          active ? "text-fg" : "text-fg-faint"
                        }`}
                      >
                        {item.kind === "external" ? (
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        ) : (
                          item.hint
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Quiet minimal footer hints */}
        <div className="flex items-center justify-between border-t border-line-soft px-5 py-3 font-mono text-[10px] text-fg-faint">
          <span>&uarr;&darr; navigate &middot; Enter open &middot; Esc close</span>
          <span>Ctrl + K</span>
        </div>
      </div>
    </div>
  );
}
