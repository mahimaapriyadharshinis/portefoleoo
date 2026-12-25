"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Search } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ContactNoteForm } from "./ContactNoteForm";

interface ContactSectionProps {
  onCopyEmail: () => void;
  emailCopied: boolean;
  onResumeClick: () => void;
  onOpenCommand: () => void;
}

const LINKS = [
  {
    label: "GitHub",
    sub: "mahimaapriyadharshinis",
    href: SITE_PROFILE.github,
  },
  {
    label: "LinkedIn",
    sub: "mahimaa-priyadharshini",
    href: SITE_PROFILE.linkedin,
  },
  {
    label: "LeetCode",
    sub: "monamonagasolina",
    href: SITE_PROFILE.leetcode,
  },
];

export function ContactSection({
  onCopyEmail,
  emailCopied,
  onResumeClick,
  onOpenCommand,
}: ContactSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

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

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-title"
      className="relative w-full overflow-hidden text-fg"
      style={{ paddingTop: "clamp(96px, 13vh, 156px)" }}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12">
        {/* Header aligned with LeftRail (07 — Contact) */}
        <div
          className="rule-draw mb-12 flex flex-wrap items-center justify-between gap-4 pb-5 font-mono text-[11px] text-fg-faint"
          data-in={revealed ? "true" : "false"}
        >
          <span className="section-eyebrow">07 &mdash; Contact</span>
          <span>Seeking a SWE internship</span>
        </div>

        {/* Monumental closing heading matching original scale & unclipped descenders */}
        <h2
          id="contact-title"
          className="scroll-reveal max-w-[14ch] pb-2 font-medium tracking-[-0.05em] text-fg"
          style={{ fontSize: "clamp(48px, 10.5vw, 172px)", lineHeight: 0.94 }}
        >
          Let&rsquo;s build together.
        </h2>

        {/* Clean email anchor — zero chunky pill/button chrome */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-line-soft pt-8 sm:flex-row sm:items-end">
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label="Copy email address"
            className="group flex cursor-pointer flex-col items-start gap-2.5 text-left"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              {emailCopied ? (
                <>
                  <Check className="h-3 w-3 text-fg" />
                  <span className="text-fg">Copied to clipboard</span>
                </>
              ) : (
                <span>Email &middot; click to copy</span>
              )}
            </span>
            <span
              className="break-all font-medium tracking-[-0.03em] text-fg underline decoration-fg/25 decoration-1 underline-offset-[8px] transition-opacity group-hover:opacity-70"
              style={{ fontSize: "clamp(20px, 3vw, 40px)", lineHeight: 1.15 }}
            >
              {SITE_PROFILE.email}
            </span>
          </button>

          <button
            type="button"
            onClick={onResumeClick}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[14px] font-medium text-fg underline decoration-fg/35 underline-offset-[5px] transition-opacity hover:opacity-65"
          >
            <span>Download r&eacute;sum&eacute;</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Minimal 4-column ruled links row — all items 100% crisp & visible */}
        <div className="mt-12 grid grid-cols-1 border-y border-line-soft sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-b border-line-soft py-6 pr-5 transition-colors hover:bg-bg-raised/45 sm:border-b-0 sm:border-r lg:pl-5 lg:first:pl-0"
            >
              <div className="min-w-0">
                <p className="text-[18px] font-medium tracking-[-0.02em] text-fg">
                  {link.label}
                </p>
                <p className="mt-0.5 truncate font-mono text-[11px] text-fg-muted">
                  {link.sub}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
            </a>
          ))}

          <button
            type="button"
            onClick={onResumeClick}
            className="group flex cursor-pointer items-center justify-between py-6 text-left transition-colors hover:bg-bg-raised/45 lg:pl-5"
          >
            <div>
              <p className="text-[18px] font-medium tracking-[-0.02em] text-fg">
                R&eacute;sum&eacute;
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-fg-muted">
                PDF
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
          </button>
        </div>

        {/* Working inbox note form (FormSubmit, zero API key) */}
        <ContactNoteForm />

        {/* Quiet minimal footer bar */}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line-soft py-6 font-mono text-[11px] text-fg-faint">
          <span>
            {SITE_PROFILE.name} &middot; {SITE_PROFILE.marqueePrimary}
          </span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenCommand}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-fg"
              aria-label="Open search menu"
            >
              <Search className="h-3 w-3" />
              <span>Search</span>
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1 transition-colors hover:text-fg"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </footer>
      </div>

      {/* Giant edge-to-edge footer wordmark (slightly scaled for cleaner framing) */}
      <div
        aria-hidden="true"
        className="select-none overflow-hidden whitespace-nowrap font-semibold tracking-[-0.058em] text-fg/[0.92]"
        style={{
          fontSize: "17.5vw",
          lineHeight: 0.82,
          paddingInline: "0.02em",
          marginBottom: "-0.03em",
        }}
      >
        Mahimaa
      </div>
    </section>
  );
}
