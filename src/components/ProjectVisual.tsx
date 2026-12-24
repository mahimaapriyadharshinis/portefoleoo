"use client";

import type { VizKind } from "@/data/portfolio";

interface ProjectVisualProps {
  kind: VizKind;
  compact?: boolean;
  className?: string;
}

/** Minimal two-color architecture overview graphic for each project. */
export function ProjectVisual({
  kind,
  compact = false,
  className = "",
}: ProjectVisualProps) {
  if (kind === "ml") {
    return (
      <div
        className={`viz-bg-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[12px] p-4 text-fg ${className}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-fg-faint">
          <span>Hybrid Retrieval &middot; Qdrant</span>
          <span className="text-fg">Cited</span>
        </div>

        <div className="my-auto space-y-2 py-3 font-mono text-[11px]">
          <div className="flex items-center justify-between rounded-lg bg-bg-raised px-3 py-1.5 text-fg-muted">
            <span>BM25 baseline</span>
            <span>0.589</span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-fg/25 bg-bg-raised px-3 py-1.5 text-fg">
            <span>Hybrid Recall@8</span>
            <span className="font-semibold">0.729</span>
          </div>
          {!compact && (
            <div className="h-1 overflow-hidden rounded-full bg-line-soft">
              <div className="h-full w-[72.9%] rounded-full bg-fg" />
            </div>
          )}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-fg-faint">
          <span>28 held-out questions</span>
          <span>Refuses w/o evidence</span>
        </div>
      </div>
    );
  }

  if (kind === "security") {
    return (
      <div
        className={`viz-bg-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[12px] p-4 text-fg ${className}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-fg-faint">
          <span>HaLeeCo &middot; SM-2 &amp; Auth</span>
          <span className="text-fg">50+ tests</span>
        </div>

        <div className="my-auto grid grid-cols-2 gap-2 py-3 font-mono text-[10px]">
          <div className="rounded-lg bg-bg-raised p-2.5">
            <p className="text-fg-faint">Auth</p>
            <p className="mt-1 text-fg">JWT + Rate limit</p>
          </div>
          <div className="rounded-lg border border-fg/20 bg-bg-raised p-2.5">
            <p className="text-fg-faint">Encryption</p>
            <p className="mt-1 text-fg">AES-256-GCM</p>
          </div>
          <div className="col-span-2 flex items-center justify-between rounded-lg bg-bg-raised px-3 py-1.5">
            <span className="text-fg-muted">Two-step Gemini quiz verify</span>
            <span className="text-fg">OK</span>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-fg-faint">
          <span>Web app + extension</span>
          <span>SM-2 cards</span>
        </div>
      </div>
    );
  }

  if (kind === "asm") {
    const rows = [
      { stage: "01", label: "DFA Lexer", out: "tokens[]" },
      { stage: "02", label: "LL(1) Parser", out: "FIRST/FOLLOW" },
      { stage: "03", label: "Semantic + IR", out: "3-addr" },
      { stage: "04", label: "x86-64 + COFF", out: ".obj" },
    ];
    return (
      <div
        className={`viz-bg-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[12px] p-4 text-fg ${className}`}
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-fg-faint">
          <span>Parse Bench &middot; C99</span>
          <span className="text-fg">65 tests</span>
        </div>

        <div className="my-auto space-y-1.5 py-2 font-mono text-[11px]">
          {rows.map((r) => (
            <div
              key={r.stage}
              className="flex items-center justify-between rounded-md bg-bg-raised px-2.5 py-1"
            >
              <span className="flex items-center gap-2">
                <span className="text-fg-faint">{r.stage}</span>
                <span className="text-fg">{r.label}</span>
              </span>
              <span className="text-fg-faint">{r.out}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-fg-faint">
          <span>x86-64 back end</span>
          <span>COFF writer</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`viz-bg-surface relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[12px] p-4 text-fg ${className}`}
    >
      <div className="flex items-center justify-between font-mono text-[10px] text-fg-faint">
        <span>CARESync &middot; SDN Simulation</span>
        <span className="text-fg">&minus;31.6% msgs</span>
      </div>

      <div className="my-auto flex items-center justify-center py-2">
        <svg viewBox="0 0 220 88" className="h-20 w-full max-w-[220px]">
          <line x1="34" y1="44" x2="110" y2="18" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="34" y1="44" x2="110" y2="70" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          <line x1="110" y1="18" x2="186" y2="44" stroke="currentColor" strokeOpacity="0.85" strokeWidth="1.5" />
          <line x1="110" y1="70" x2="186" y2="44" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.2" />
          <circle cx="34" cy="44" r="6" fill="var(--bg)" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.3" />
          <circle cx="110" cy="18" r="7" fill="currentColor" />
          <circle cx="110" cy="70" r="5" fill="var(--bg)" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" />
          <circle cx="186" cy="44" r="6" fill="var(--bg)" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-fg-faint">
        <span>Urgency-based sync</span>
        <span>Python &middot; FastAPI</span>
      </div>
    </div>
  );
}
