"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, FileDown, Hash, Sparkles } from "lucide-react";
import {
  PROJECTS,
  SITE_PROFILE,
  type ProjectItem,
} from "@/data/portfolio";

interface ActionItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: "section" | "project" | "copy" | "resume" | "external";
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
      const t = window.setTimeout(() => setMounted(false), 320);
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
        { id: "beyond", index: "06", label: "Beyond" },
        { id: "contact", index: "07", label: "Contact" },
      ].map((item) => ({
        id: `nav-${item.id}`,
        group: "Chapters",
        label: `${item.index} ${item.label}`,
        hint: "Dissolve →",
        icon: "section" as const,
        onSelect: () => {
          onClose();
          onNavigateChapter(item.id);
        },
      })),
      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: "Case Studies",
        label: `${project.title} — ${project.subtitle}`,
        hint: project.metricValue,
        icon: "project" as const,
        onSelect: () => {
          onClose();
          onSelectProject(project);
        },
      })),
      {
        id: "copy-email",
        group: "Quick Actions",
        label: emailCopied ? "Email copied" : `Copy ${SITE_PROFILE.email}`,
        hint: "Email",
        icon: "copy",
        onSelect: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: "resume",
        group: "Quick Actions",
        label: "Download Résumé (PDF)",
        hint: "PDF",
        icon: "resume",
        onSelect: () => {
          onClose();
          onResumeClick();
        },
      },
      {
        id: "github",
        group: "Links",
        label: "GitHub — mahimaapriyadharshinis",
        hint: "↗",
        icon: "external",
        onSelect: () => {
          window.open(SITE_PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "linkedin",
        group: "Links",
        label: "LinkedIn — S. Mahimaa Priyadharshini",
        hint: "↗",
        icon: "external",
        onSelect: () => {
          window.open(SITE_PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "leetcode",
        group: "Links",
        label: "LeetCode — monamonagasolina",
        hint: "↗",
        icon: "external",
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
        a.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => setIdx(0), [query]);

  useEffect(() => {
    if (!isOpen) return;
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
    return () => window.removeEventListener("keydown", onKey);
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
      aria-label="Command menu"
      data-open={open ? "true" : "false"}
      onClick={onClose}
      className="overlay-scrim fixed inset-0 z-[90] flex items-start justify-center px-4 pt-[12vh]"
    >
      <div
        data-open={open ? "true" : "false"}
        onClick={(e) => e.stopPropagation()}
        className="palette-sheet w-full max-w-[560px] overflow-hidden rounded-[18px] border border-line-soft bg-bg-raised shadow-[0_32px_90px_-20px_rgba(0,0,0,0.28)]"
      >
        <div className="flex items-center gap-3 border-b border-line-soft px-4 py-3.5">
          <span className="font-mono text-sm text-fg-faint">&gt;</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, open case study, copy email..."
            className="w-full bg-transparent text-sm text-fg placeholder:text-fg-faint focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="kbd-cap cursor-pointer px-2 text-[10px]"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[56vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-10 text-center font-mono text-xs text-fg-faint">
              No results for &ldquo;{query}&rdquo;
            </p>
          ) : (
            Object.entries(grouped).map(([group, items]) => (
              <div key={group} className="mb-1.5 last:mb-0">
                <p className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
                  {group}
                </p>
                {items.map((item) => {
                  cursor += 1;
                  const flatIdx = cursor;
                  const active = flatIdx === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setIdx(flatIdx)}
                      onClick={item.onSelect}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-left transition-colors duration-150 ${
                        active
                          ? "bg-fg text-bg"
                          : "text-fg-muted hover:bg-bg"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-[13.5px]">
                        {item.icon === "section" && (
                          <Hash className="h-3.5 w-3.5 text-fg-faint" />
                        )}
                        {item.icon === "project" && (
                          <Sparkles className="h-3.5 w-3.5 text-fg-faint" />
                        )}
                        {item.icon === "copy" &&
                          (emailCopied ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5 opacity-60" />
                          ))}
                        {item.icon === "resume" && (
                          <FileDown className="h-3.5 w-3.5 text-fg-faint" />
                        )}
                        {item.icon === "external" && (
                          <ArrowUpRight className="h-3.5 w-3.5 text-fg-faint" />
                        )}
                        <span className="truncate">{item.label}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] text-fg-faint">
                        {item.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line-soft bg-bg px-4 py-2 font-mono text-[10px] text-fg-faint">
          <span>↑↓ Navigate &middot; ↵ Open &middot; Esc Close</span>
          <span>⌘K</span>
        </div>
      </div>
    </div>
  );
}
