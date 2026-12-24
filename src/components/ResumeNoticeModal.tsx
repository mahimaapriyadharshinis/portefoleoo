"use client";

import { useEffect, useState } from "react";
import { FileText, X } from "lucide-react";

interface ResumeNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      data-open={open ? "true" : "false"}
      onClick={onClose}
      className="overlay-scrim fixed inset-0 z-[90] flex items-center justify-center px-4"
    >
      <div
        data-open={open ? "true" : "false"}
        onClick={(e) => e.stopPropagation()}
        className="palette-sheet w-full max-w-md rounded-[20px] border border-line-soft bg-bg-raised p-7 shadow-[0_30px_90px_rgba(0,0,0,0.28)]"
      >
        <div className="flex items-center justify-between border-b border-line-soft pb-4">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-muted">
            <FileText className="h-3.5 w-3.5 text-fg-faint" />
            Résumé PDF Pending
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="kbd-cap cursor-pointer p-1.5"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <h3 id="resume-modal-title" className="mt-5 text-xl font-medium text-fg">
          Add your résumé file
        </h3>
        <p className="mt-2.5 text-[14px] leading-relaxed text-fg-muted">
          Place your résumé PDF at the path below so the download button serves
          your real file:
        </p>
        <pre className="mt-4 overflow-x-auto rounded-xl border border-line-soft bg-bg px-4 py-3 font-mono text-xs text-fg">
          public/resume.pdf
        </pre>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full cursor-pointer rounded-lg bg-fg py-2.5 font-mono text-[11px] uppercase tracking-[0.12em] text-bg transition-opacity hover:opacity-85"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
