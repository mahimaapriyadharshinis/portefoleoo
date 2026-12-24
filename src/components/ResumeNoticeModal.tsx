"use client";

import { useEffect, useState } from "react";
import { Printer, X } from "lucide-react";
import {
  BEYOND_CODE,
  CAMPUS_INFO,
  EXPERIENCE_ITEMS,
  EXPERIENCE_META,
  PROJECTS,
  SITE_PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

interface ResumeNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Printable in-app résumé viewer served cleanly whenever public/resume.pdf
 * has not been placed on disk, so recruiters never hit a broken download dialog.
 */
export function ResumeNoticeModal({ isOpen, onClose }: ResumeNoticeModalProps) {
  const [mounted, setMounted] = useState(isOpen);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMounted(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setOpen(true));
      });
    } else {
      setOpen(false);
      const t = window.setTimeout(() => setMounted(false), 300);
      return () => window.clearTimeout(t);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-view-title"
      data-open={open ? "true" : "false"}
      onClick={onClose}
      className="overlay-scrim print-overlay fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
    >
      <div
        data-open={open ? "true" : "false"}
        onClick={(e) => e.stopPropagation()}
        className="palette-sheet print-sheet flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[20px] border border-line-soft bg-bg-raised text-fg shadow-[0_30px_90px_rgba(0,0,0,0.4)]"
      >
        <div className="print-hide flex items-center justify-between border-b border-line-soft px-6 py-4">
          <span id="resume-view-title" className="font-mono text-[11.5px] text-fg-faint">
            Résumé &middot; {SITE_PROFILE.name}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="kbd-cap cursor-pointer px-3 text-fg"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close résumé"
              className="kbd-cap cursor-pointer p-1.5"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="print-body space-y-5 overflow-y-auto px-6 py-6 text-[13.5px] leading-relaxed sm:px-8">
          <header className="border-b border-line-soft pb-4">
            <h2 className="text-2xl font-semibold tracking-tight text-fg">
              {SITE_PROFILE.name}
            </h2>
            <p className="mt-1 font-mono text-[11px] text-fg-muted">
              {SITE_PROFILE.email} &middot; github.com/mahimaapriyadharshinis &middot; linkedin.com/in/mahimaa-priyadharshini-b58b15363 &middot; leetcode.com/u/monamonagasolina
            </p>
          </header>

          <section>
            <h3 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-faint">
              Profile Summary
            </h3>
            <p className="text-fg-muted">
              Third-year Computer Science student at VIT Vellore with internship
              experience at Titan. Skilled in Java, Python, Data Structures and
              Algorithms, and Object-Oriented Programming, with experience in
              full-stack web development, REST APIs, and LLM applications.
            </p>
          </section>

          <section>
            <h3 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-faint">
              Education
            </h3>
            <div className="flex flex-wrap justify-between gap-2">
              <strong className="font-medium text-fg">
                {CAMPUS_INFO.institution} — {CAMPUS_INFO.degree}
              </strong>
              <span className="font-mono text-[11px] text-fg-faint">
                {CAMPUS_INFO.expected}
              </span>
            </div>
            <p className="text-fg-muted">
              CGPA: {CAMPUS_INFO.cgpa}{CAMPUS_INFO.cgpaMax} &middot; Class XII: 92% &middot; Class X: 94%
            </p>
          </section>

          <section>
            <h3 className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-faint">
              Skills
            </h3>
            <div className="space-y-1 text-fg-muted">
              {SKILL_CATEGORIES.map((c) => (
                <p key={c.id}>
                  <strong className="font-medium text-fg">{c.label}:</strong>{" "}
                  {c.items.join(", ")}
                </p>
              ))}
              <p>
                <strong className="font-medium text-fg">Coursework:</strong>{" "}
                {CAMPUS_INFO.coursework.join(", ")}
              </p>
            </div>
          </section>

          <section>
            <h3 className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-faint">
              Experience
            </h3>
            <div className="mb-2 flex flex-wrap justify-between gap-2">
              <strong className="font-medium text-fg">
                {EXPERIENCE_META.role}, {EXPERIENCE_META.company}, {EXPERIENCE_META.location}
              </strong>
              <span className="font-mono text-[11px] text-fg-faint">
                {EXPERIENCE_META.period}
              </span>
            </div>
            <ul className="space-y-1.5 text-fg-muted">
              {EXPERIENCE_ITEMS.map((item) => (
                <li key={item.id}>
                  <strong className="font-medium text-fg">{item.title}</strong>{" "}
                  ({item.stack.join(", ")}): {item.description}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-faint">
              Projects
            </h3>
            <ul className="space-y-2.5 text-fg-muted">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <div className="flex flex-wrap justify-between gap-2">
                    <strong className="font-medium text-fg">
                      {p.title}: {p.subtitle} ({p.stack.join(", ")})
                    </strong>
                    <span className="font-mono text-[11px] text-fg-faint">
                      {p.date}
                    </span>
                  </div>
                  <p>{p.summary}</p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="mb-2 font-mono text-[11px] uppercase tracking-[0.08em] text-fg-faint">
              Research, Open Source &amp; Leadership
            </h3>
            <ul className="space-y-1.5 text-fg-muted">
              {BEYOND_CODE.map((b) => (
                <li key={b.id}>
                  <strong className="font-medium text-fg">{b.title}</strong>{" "}
                  ({b.status}): {b.summary} ({b.detail})
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
