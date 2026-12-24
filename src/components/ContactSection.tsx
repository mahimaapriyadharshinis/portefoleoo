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
      style={{ paddingTop: "clamp(76px, 11vh, 130px)" }}
    >
      <div className="section-frame">
        <div className="scroll-reveal rule-draw mb-8 flex flex-wrap items-center justify-between gap-4 pb-5 font-mono text-[11.5px] text-fg-faint">
          <span>07 &mdash; Contact</span>
          <span className="inline-flex items-center gap-2 text-fg-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-[#3db634]" />
            <span>{SITE_PROFILE.status}</span>
          </span>
        </div>

        <h2
          id="contact-title"
          className="scroll-reveal max-w-[14ch] font-medium tracking-[-0.045em] text-fg"
          style={{ fontSize: "clamp(42px, 8vw, 124px)", lineHeight: 0.94 }}
        >
          Let&rsquo;s build together.
        </h2>

        <div className="scroll-reveal mt-12 flex flex-col items-start justify-between gap-6 border-t border-line-soft pt-8 sm:flex-row sm:items-end">
          <button
            type="button"
            onClick={onCopyEmail}
            aria-label="Copy email address"
            className="group flex cursor-pointer flex-col items-start gap-1.5 text-left"
          >
            <span className="font-mono text-[11px] text-fg-faint">
              {emailCopied ? "Copied to clipboard" : "Click email to copy"}
            </span>
            <span
              className="break-all font-medium tracking-[-0.03em] text-fg underline decoration-fg/35 decoration-1 underline-offset-[6px] transition-opacity group-hover:opacity-75"
              style={{ fontSize: "clamp(19px, 3vw, 38px)", lineHeight: 1.2 }}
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
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>{emailCopied ? "Copied" : "Copy"}</span>
            </button>
            <button
              type="button"
              onClick={onResumeClick}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-fg px-4 text-[13.5px] font-medium text-bg transition-opacity hover:opacity-85"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>Résumé</span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 border-y border-line-soft sm:grid-cols-2 lg:grid-cols-4">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between border-b border-line-soft py-5 pr-4 transition-colors hover:bg-bg-raised/50 sm:border-b-0 sm:border-r lg:pl-4 lg:first:pl-0"
            >
              <div className="min-w-0">
                <p className="spring-nudge text-[17px] font-medium text-fg">
                  {link.label}
                </p>
                <p className="truncate font-mono text-[11px] text-fg-faint">
                  {link.sub}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
            </a>
          ))}

          <button
            type="button"
            onClick={onResumeClick}
            className="group flex cursor-pointer items-center justify-between py-5 text-left transition-colors hover:bg-bg-raised/50 sm:pl-4"
          >
            <div>
              <p className="spring-nudge text-[17px] font-medium text-fg">
                Résumé
              </p>
              <p className="font-mono text-[11px] text-fg-faint">View / Print PDF</p>
            </div>
            <FileDown className="h-4 w-4 shrink-0 text-fg-faint transition-transform group-hover:translate-y-0.5 group-hover:text-fg" />
          </button>
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-4 py-7 font-mono text-[11.5px] text-fg-faint">
          <span>{SITE_PROFILE.name}</span>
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

      <div
        aria-hidden="true"
        className="select-none overflow-hidden whitespace-nowrap font-semibold tracking-[-0.06em] text-fg/[0.9]"
        style={{
          fontSize: "19vw",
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
