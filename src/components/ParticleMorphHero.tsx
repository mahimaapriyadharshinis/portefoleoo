"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, FileDown, Github } from "lucide-react";
import { SITE_PROFILE } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SpherePoint {
  sx: number;
  sy: number;
  sz: number;
  isRing: boolean;
  size: number;
  alpha: number;
}

interface ParticleMorphHeroProps {
  onOpenResume: () => void;
  onNavigateWork: (origin?: { x: number; y: number }) => void;
}

/**
 * Single-screen hero featuring a rotating 3D hollow particle sphere.
 * Particles stay softly cleared behind the central headline so text
 * remains sharply legible on both desktop and mobile screens.
 */
export function ParticleMorphHero({
  onOpenResume,
  onNavigateWork,
}: ParticleMorphHeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let points: SpherePoint[] = [];
    const mouse = { nx: 0, ny: 0, active: false };

    const build = () => {
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 640 ? 640 : 1250;
      const shellCount = Math.floor(count * 0.85);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const next: SpherePoint[] = [];

      for (let i = 0; i < count; i++) {
        if (i < shellCount) {
          const y = 1 - (i / Math.max(1, shellCount - 1)) * 2;
          const ringR = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = goldenAngle * i;
          next.push({
            sx: Math.cos(theta) * ringR,
            sy: y,
            sz: Math.sin(theta) * ringR,
            isRing: false,
            size: 0.9 + Math.random() * 0.75,
            alpha: 0.65 + Math.random() * 0.25,
          });
        } else {
          const k = i - shellCount;
          const total = count - shellCount;
          const a = (k / total) * Math.PI * 2;
          const tilt = 0.44;
          const rx = Math.cos(a) * 1.24;
          const rz = Math.sin(a) * 1.24;
          next.push({
            sx: rx,
            sy: rz * Math.sin(tilt),
            sz: rz * Math.cos(tilt),
            isRing: true,
            size: 1.0,
            alpha: 0.48,
          });
        }
      }
      points = next;
    };

    build();

    const onMove = (e: PointerEvent) => {
      mouse.nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      mouse.ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", build);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let rotY = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);

      const rgb =
        getComputedStyle(container).getPropertyValue("--dot-rgb").trim() ||
        "228, 226, 223";

      if (!reducedMotion) {
        rotY += 0.0042;
      }

      const tiltX = 0.24 + (mouse.active ? mouse.ny * 0.22 : 0);
      const angleY = rotY + (mouse.active ? mouse.nx * 0.34 : 0);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);

      // Position sphere gracefully to the right on desktop so the headline stays crystal-clear
      const cx = w >= 1024 ? w * 0.72 : w * 0.5;
      const cy = w >= 1024 ? h * 0.5 : h * 0.52;
      const R = w >= 1024 ? Math.min(w * 0.24, h * 0.36) : Math.min(w * 0.38, h * 0.26);
      const fov = 3.2;

      for (let i = 0; i < points.length; i++) {
        const sp = points[i];
        const rx = sp.sx * cosY + sp.sz * sinY;
        const rz1 = -sp.sx * sinY + sp.sz * cosY;
        const ry = sp.sy * cosX - rz1 * sinX;
        const rz = sp.sy * sinX + rz1 * cosX;
        const scale = fov / (fov - rz);
        const px = cx + rx * R * scale;
        const py = cy + ry * R * scale;

        const depthAlpha = Math.max(0.1, Math.min(1, (rz + 1.15) / 2.05));
        // Softly dim dots behind the text block on narrow mobile viewports
        const mobileMask = w < 1024 ? 0.24 : 1;
        const a = sp.alpha * depthAlpha * mobileMask;

        ctx.fillStyle = `rgba(${rgb}, ${a})`;
        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.55, sp.size * scale * 0.9), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        raf = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", build);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion]);

  return (
    <section
      id="top"
      ref={containerRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-bg pb-12 pt-10"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />

      {/* Top metadata line */}
      <div className="section-frame relative z-10 flex items-center justify-between gap-4 font-mono text-[11.5px] text-fg-faint">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#3db634]" />
          <span>{SITE_PROFILE.status}</span>
        </span>
        <span className="hidden sm:inline">{SITE_PROFILE.location}</span>
      </div>

      {/* Main hero content — single screen, readable, clear CTAs */}
      <div className="section-frame relative z-10 my-auto py-12">
        <div className="max-w-2xl">
          <p className="mb-4 font-mono text-[12px] text-fg-faint">
            VIT Vellore &rsquo;28 &middot; Ex-Titan Software Dev Intern
          </p>

          <h1
            id="hero-title"
            className="font-medium tracking-[-0.04em] text-fg"
            style={{ fontSize: "clamp(38px, 6.2vw, 76px)", lineHeight: 1.04 }}
          >
            {SITE_PROFILE.name}
          </h1>

          <p className="mt-4 text-[18px] font-medium tracking-[-0.015em] text-fg-muted sm:text-[22px]">
            {SITE_PROFILE.role}
          </p>

          <p className="mt-4 max-w-[52ch] text-[15.5px] leading-relaxed text-fg-muted">
            Building grounded LLM applications, compilers, and full-stack
            products backed by retrieval evaluation and automated tests.
          </p>

          {/* Primary above-the-fold CTAs: Résumé, GitHub, Projects */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-fg px-5 text-[14px] font-medium text-bg transition-opacity hover:opacity-85"
            >
              <FileDown className="h-4 w-4" />
              <span>Résumé</span>
            </button>

            <a
              href={SITE_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-fg/25 bg-bg-raised px-5 text-[14px] font-medium text-fg transition-colors hover:border-fg/55"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-fg-faint" />
            </a>

            <button
              type="button"
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                onNavigateWork({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
              }}
              className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg px-4 text-[14px] font-medium text-fg-muted transition-colors hover:text-fg"
            >
              <span>Projects</span>
              <ArrowDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom cue */}
      <div className="section-frame relative z-10 flex items-center justify-between font-mono text-[11px] text-fg-faint">
        <span>Scroll to explore</span>
        <span className="hidden sm:inline">Press ⌘K to jump anywhere</span>
      </div>
    </section>
  );
}
