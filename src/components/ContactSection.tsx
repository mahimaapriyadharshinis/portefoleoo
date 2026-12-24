"use client";

import { ArrowUp, ArrowUpRight, Check, Copy, FileDown } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";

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
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative w-full overflow-hidden text-fg"
      style={{ padding: "clamp(96px, 13vh, 150px) var(--pad) 0" }}
    >
      <div className="mx-auto max-w-[1360px] lg:pl-24">
        <div className="scroll-reveal rule-draw mb-8 flex flex-wrap items-center justify-between gap-4 pb-4 font-mono text-[11px] text-fg-faint">
          <span>05 &mdash; Contact</span>
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-fg" />
            <span>Seeking a SWE internship</span>
          </span>
        </div>

        <h2
          id="contact-title"
          className="scroll-reveal max-w-[14ch] font-medium tracking-[-0.05em] text-fg"
          style={{ fontSize: "clamp(48px, 10.5vw, 172px)", lineHeight: 0.92 }}
        >
          Let&rsquo;s build together.
        </h2>

        <div className="scroll-reveal mt-14 flex flex-col items-start justify-between gap-6 border-t border-line-soft pt-8 sm:flex-row sm:items-end">
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label="Copy email address"
            className="group flex cursor-pointer flex-col items-start gap-2 text-left"
          >
            <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              {emailCopied ? "Copied to clipboard" : "Click email to copy"}
            </span>
            <span
              className="break-all font-medium tracking-[-0.03em] text-fg underline decoration-fg/30 decoration-1 underline-offset-[8px] transition-opacity group-hover:opacity-75"
              style={{ fontSize: "clamp(20px, 3.2vw, 44px)", lineHeight: 1.15 }}
            >
              {SITE_PROFILE.email}
            </span>
          </button>

          <div className="flex shrink-0 gap-2.5">
            <button
              type="button"
              onClick={onCopyEmail}
              className="kbd-cap h-10 cursor-pointer px-4 text-fg"
            >
              {emailCopied ? (
                <Check className="h-3.5 w-3.5 text-fg" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{emailCopied ? "Copied" : "Copy"}</span>
            </button>
            <button
              type="button"
              onClick={onResumeClick}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-fg px-4 text-[13px] font-medium text-bg transition-opacity hover:opacity-85"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Résumé PDF</span>
            </button>
          </div>
        </div>

        {/* anshveersingh.in 4-column ruled links grid */}
        <div className="mt-14 grid grid-cols-1 border-y border-line-soft sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-b border-line-soft py-6 pr-5 transition-colors hover:bg-bg/60 sm:border-b-0 sm:border-r lg:pl-5 lg:first:pl-0"
            >
              <div className="min-w-0">
                <p className="spring-nudge text-[19px] font-medium text-fg">
                  {link.label}
                </p>
                <p className="truncate font-mono text-[11px] text-fg-faint">
                  {link.sub}
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-fg-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
            </a>
          ))}

          <button
            type="button"
            onClick={onResumeClick}
            className="group flex cursor-pointer items-center justify-between py-6 text-left transition-colors hover:bg-bg/60 sm:pl-5"
          >
            <div>
              <p className="spring-nudge text-[19px] font-medium text-fg">
                Résumé
              </p>
              <p className="font-mono text-[11px] text-fg-faint">Download PDF</p>
            </div>
            <FileDown className="h-5 w-5 shrink-0 text-fg-faint transition-transform group-hover:translate-y-0.5 group-hover:text-fg" />
          </button>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 py-6 font-mono text-[11px] text-fg-faint">
          <span>
            {SITE_PROFILE.name} &middot; {SITE_PROFILE.marqueePrimary}
          </span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenCommand}
              className="kbd-cap cursor-pointer"
            >
              ⌘K
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1 text-fg-muted transition-colors hover:text-fg"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </footer>
      </div>

      {/* anshveersingh.in giant edge-to-edge footer wordmark in calm dark Onest */}
      <div
        aria-hidden="true"
        className="select-none overflow-hidden whitespace-nowrap font-semibold tracking-[-0.06em] text-fg/[0.92]"
        style={{
          fontSize: "20.5vw",
          lineHeight: 0.78,
          marginInline: "-0.02em",
          marginBottom: "-0.05em",
        }}
      >
        Mahimaa
      </div>
    </section>
  );
}
