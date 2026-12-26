"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HERO_MARQUEE_ITEMS, SITE_PROFILE, type ProjectItem } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { DustStageCanvas, type TransitionPulse } from "./DustStageCanvas";
import { AmbientSound } from "./AmbientSound";
import { LeftRail, type ChapterItem } from "./LeftRail";
import { ParticleMorphHero } from "./ParticleMorphHero";
import { AboutSection } from "./AboutSection";
import { WorkSection } from "./WorkSection";
import { CampusSection } from "./CampusSection";
import { CodeDustInterlude } from "./CodeDustInterlude";
import { SkillsSection } from "./SkillsSection";
import { ExperienceSection } from "./ExperienceSection";
import { BeyondCodeSection } from "./BeyondCodeSection";
import { ContactSection } from "./ContactSection";
import { CaseStudyDrawer } from "./CaseStudyDrawer";
import { CommandMenu } from "./CommandMenu";
import { ResumeNoticeModal } from "./ResumeNoticeModal";

const SECTIONS: (ChapterItem & { polarity: "paper" | "ink" })[] = [
  { id: "top", index: "00", label: "Home", polarity: "ink" },
  { id: "about", index: "01", label: "About", polarity: "ink" },
  { id: "work", index: "02", label: "Work", polarity: "paper" },
  { id: "campus", index: "03", label: "Campus", polarity: "ink" },
  { id: "skills", index: "04", label: "Skills", polarity: "paper" },
  { id: "experience", index: "05", label: "Experience", polarity: "ink" },
  { id: "beyond", index: "06", label: "Beyond", polarity: "paper" },
  { id: "contact", index: "07", label: "Contact", polarity: "ink" },
];

export function PortfolioClient() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const seqRef = useRef(0);

  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeId, setActiveId] = useState<string>("top");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [pulse, setPulse] = useState<TransitionPulse | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeNoticeOpen, setResumeNoticeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Sync Light (#e4e2df / #1c1a17) <-> Dark (#0a0a0d / #e3e5ea) theme attribute
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
    if (!reducedMotion) {
      seqRef.current += 1;
      setPulse({
        x: 60,
        y: window.innerHeight - 40,
        dir: -1,
        seq: seqRef.current,
      });
    }
  }, [reducedMotion]);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  }, []);

  const navigateToSection = useCallback(
    (targetId: string, clickOrigin?: { x: number; y: number }) => {
      const target = document.getElementById(targetId);
      if (!target) return;
      const fromIdx = SECTIONS.findIndex((s) => s.id === activeId);
      const toIdx = SECTIONS.findIndex((s) => s.id === targetId);
      const dir: 1 | -1 = toIdx >= fromIdx ? 1 : -1;

      if (!reducedMotion) {
        seqRef.current += 1;
        setPulse({
          x: clickOrigin?.x ?? window.innerWidth / 2,
          y: clickOrigin?.y ?? window.innerHeight / 2,
          dir,
          seq: seqRef.current,
        });
      }

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [activeId, reducedMotion],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );
    elements.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  // Top hairline scroll progress bar sync
  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const nodes = Array.from(
      root.querySelectorAll<HTMLElement>(".scroll-reveal, .rule-draw, .wipe-reveal"),
    );
    if (reducedMotion) {
      nodes.forEach((el) => {
        el.dataset.in = "true";
      });
      return;
    }

    nodes.forEach((el) => {
      el.dataset.in = "false";
    });

    const obs = new IntersectionObserver(
      (entries) => {
        let idx = 0;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.setProperty("--rd", `${Math.min(idx * 65, 220)}ms`);
            el.dataset.in = "true";
            idx += 1;
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" },
    );

    nodes.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [reducedMotion]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE_PROFILE.email);
      setEmailCopied(true);
      showToast("Email copied");
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      showToast(SITE_PROFILE.email);
    }
  }, [showToast]);

  const handleResumeClick = useCallback(async () => {
    try {
      const res = await fetch(SITE_PROFILE.resumePath, { method: "HEAD" });
      if (res.ok) {
        const a = document.createElement("a");
        a.href = SITE_PROFILE.resumePath;
        a.download = "S_Mahimaa_Priyadharshini_Resume.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast("Downloading résumé");
      } else {
        setResumeNoticeOpen(true);
      }
    } catch {
      setResumeNoticeOpen(true);
    }
  }, [showToast]);

  const marqueeRepeated = [
    ...HERO_MARQUEE_ITEMS,
    ...HERO_MARQUEE_ITEMS,
  ];

  const activeSectionMeta = SECTIONS.find((s) => s.id === activeId);
  const overInk = activeSectionMeta?.polarity === "ink";

  return (
    <div ref={rootRef} className="relative min-h-screen bg-bg text-fg">
      {/* Top 2px adaptive scroll progress hairline */}
      <div
        aria-hidden="true"
        data-over-ink={overInk ? "true" : "false"}
        className="rail-adaptive scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Subtle ambient dust layer */}
      <DustStageCanvas pulse={pulse} overInk={overInk} />

      {/* Click-only Web Audio feedback (starts OFF) */}
      <AmbientSound overInk={overInk} />

      <LeftRail
        chapters={SECTIONS}
        activeId={activeId}
        overInk={overInk}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelect={navigateToSection}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main className="relative z-10 pb-20 lg:pb-0">
        {/* 00 — DARK INK: Rotating hollow 3D sphere -> atoms -> matrix -> loss wave */}
        <div className="surface-ink sheet-band-first">
          <ParticleMorphHero />
        </div>

        {/* Overlapping DARK INK sheet: Marquee + 01 About + By the Numbers */}
        <div className="surface-ink sheet-band z-[2] overflow-hidden border-t border-line-soft pb-10">
          <div
            aria-hidden="true"
            className="marquee-wrap overflow-hidden border-b border-line-soft py-7 select-none sm:py-9"
          >
            <div className="marquee-track items-center">
              {marqueeRepeated.map((item, i) => (
                <span key={`${item}-${i}`} className="marquee-item inline-flex items-center">
                  <span
                    className="marquee-word font-medium tracking-[-0.036em]"
                    style={{ fontSize: "clamp(30px, 4.5vw, 62px)", lineHeight: 1.06 }}
                  >
                    {item}
                  </span>
                  <span className="marquee-sep mx-7 font-mono text-xl text-fg-faint sm:mx-10 sm:text-2xl">
                    /
                  </span>
                </span>
              ))}
            </div>
          </div>
          <AboutSection />
        </div>

        {/* Overlapping LIGHT PAPER sheet: 02 Selected Work */}
        <div className="surface-paper sheet-band z-[3] pb-10">
          <WorkSection onSelectProject={setSelectedProject} />
        </div>

        {/* Overlapping DARK INK sheet: 03 Campus */}
        <div className="surface-ink sheet-band z-[4] pb-10">
          <CampusSection />
        </div>

        {/* Overlapping LIGHT PAPER sheet: Code typewriter interlude -> 04 Skills */}
        <div className="surface-paper sheet-band z-[5] pb-10">
          <CodeDustInterlude />
          <SkillsSection />
        </div>

        {/* Overlapping DARK INK sheet: 05 Experience */}
        <div className="surface-ink sheet-band z-[6] pb-10">
          <ExperienceSection />
        </div>

        {/* Overlapping LIGHT PAPER sheet: 06 Beyond Code */}
        <div className="surface-paper sheet-band z-[7] pb-10">
          <BeyondCodeSection />
        </div>

        {/* Overlapping DARK INK closing sheet: 07 Contact + Giant Wordmark */}
        <div className="surface-ink sheet-band z-[8] overflow-hidden">
          <ContactSection
            onCopyEmail={handleCopyEmail}
            emailCopied={emailCopied}
            onResumeClick={handleResumeClick}
            onOpenCommand={() => setCommandOpen(true)}
          />
        </div>
      </main>

      <CaseStudyDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandMenu
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
        onNavigateChapter={navigateToSection}
        onResumeClick={handleResumeClick}
        onCopyEmail={handleCopyEmail}
        emailCopied={emailCopied}
      />

      <ResumeNoticeModal
        isOpen={resumeNoticeOpen}
        onClose={() => setResumeNoticeOpen(false)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="tab-content-in glass-pill fixed bottom-16 left-1/2 z-[95] -translate-x-1/2 px-4 py-2 lg:bottom-6"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
