"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface MorphParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  targets: [number, number][]; // [scene0: M, scene1: atoms, scene2: isometric grid, scene3: loss wave]
}

const SCENES = [
  {
    line1: "S. Mahimaa Priyadharshini,",
    line2: "Software Engineer — AI/ML & Full-Stack.",
    sub: "VIT Vellore '28 · Interned at Titan",
  },
  {
    line1: "Everything starts from tokens, code, and systems.",
    line2: "",
    sub: "LLM applications · Compilers · Full-stack products",
  },
  {
    line1: "Grounded with line-level citations.",
    line2: "",
    sub: "RepoMind Recall@8 raised 0.589 → 0.729",
  },
  {
    line1: "Tuned down to 2.04 validation loss.",
    line2: "",
    sub: "GPT-style transformer · RoPE cut loss from 2.84 → 2.04",
  },
];

function gaussian(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/**
 * Exact ennisz.com-inspired 4-scene pinned scroll-morphing particle story,
 * tailored strictly to Mahimaa's elements:
 *   Scene 0: Giant dense stippled "M" monogram (Mahimaa)
 *   Scene 1: Vast atmospheric cloud of floating atoms / tokens
 *   Scene 2: Tilted 3D isometric voxel/citation matrix blocks
 *   Scene 3: Sweeping 3D perspective dot-mesh loss curve wave (2.84 -> 2.04)
 * Uses strictly the exact 2 theme colors (var(--bg) & var(--dot-rgb)).
 */
export function ParticleMorphHero() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const [sceneIdx, setSceneIdx] = useState(0);
  const progressRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let particles: MorphParticle[] = [];
    const mouse = { x: -9999, y: -9999, active: false };

    const buildScenes = () => {
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 640 ? 1150 : 2500;

      // --- Scene 0: Giant bold geometric "M" monogram (dense stippled edges like Screenshot 1) ---
      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.floor(w));
      off.height = Math.max(1, Math.floor(h));
      const octx = off.getContext("2d");
      const mPts: [number, number][] = [];
      if (octx) {
        const mSize = Math.min(w * 0.68, h * 0.88);
        octx.fillStyle = "#000";
        octx.textAlign = "center";
        octx.textBaseline = "middle";
        octx.font = `700 ${mSize}px "Onest", system-ui, sans-serif`;
        octx.fillText("M", w * 0.56, h * 0.52);
        const img = octx.getImageData(0, 0, off.width, off.height).data;
        const step = w < 640 ? 5 : 5;
        for (let y = 0; y < off.height; y += step) {
          for (let x = 0; x < off.width; x += step) {
            if (img[(y * off.width + x) * 4 + 3] > 120) {
              mPts.push([
                x + gaussian() * 3.8,
                y + gaussian() * 3.8,
              ]);
            }
          }
        }
      }

      // --- Scene 1: Vast atmospheric cloud of scattered atoms (Screenshot 2) ---
      const cloudPts: [number, number][] = [];
      for (let i = 0; i < count; i++) {
        // Dense organic bands across the full viewport
        const cluster = i % 3;
        const cx = cluster === 0 ? w * 0.25 : cluster === 1 ? w * 0.68 : w * 0.5;
        const cy = cluster === 0 ? h * 0.65 : cluster === 1 ? h * 0.38 : h * 0.5;
        cloudPts.push([
          cx + gaussian() * w * 0.28,
          cy + gaussian() * h * 0.3,
        ]);
      }

      // --- Scene 2: Tilted 3D isometric voxel/matrix blocks (Screenshot 3 feel) ---
      const blocks: [number, number][] = [
        [-1.3, -1.5], [-0.4, -1.2], [0.5, -0.8], [1.4, -0.4],
        [-1.3, -0.4], [-0.4, -0.1], [0.5, 0.3], [1.4, 0.7],
        [-1.3, 0.7], [-0.4, 1.0], [0.5, 1.4],
        [0.1, 2.0], [1.0, 2.4],
      ];
      const blockScale = Math.min(w, h) * 0.115;
      const voxelPts: [number, number][] = [];
      for (let i = 0; i < count; i++) {
        const [bx, by] = blocks[i % blocks.length];
        const cx = w * 0.52 + bx * blockScale;
        const cy = h * 0.46 + by * blockScale * 0.85;
        voxelPts.push([
          cx + gaussian() * (blockScale * 0.28),
          cy + gaussian() * (blockScale * 0.28),
        ]);
      }

      // --- Scene 3: Sweeping 3D perspective dot-mesh loss wave (Screenshot 4!) ---
      const wavePts: [number, number][] = [];
      const rows = w < 640 ? 18 : 26;
      const cols = Math.ceil(count / rows);
      for (let i = 0; i < count; i++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const u = c / Math.max(1, cols - 1); // 0 -> 1 across screen
        const v = r / Math.max(1, rows - 1); // 0 -> 1 depth

        // Perspective projection matching Screenshot 4's sweeping curve
        const persp = 0.58 + v * 0.62;
        const baseX = w * 0.5 + (u - 0.5) * w * 1.15 * persp;
        const ridge = Math.exp(-Math.pow((u - 0.19) / 0.11, 2)) * h * (0.44 - v * 0.2);
        const drop = (1 - Math.exp(-u * 5.2)) * h * 0.04;
        const baseY = h * 0.48 + v * h * 0.27 - ridge + drop + Math.sin(u * 4 + v * 2.5) * 6;
        wavePts.push([baseX, baseY]);
      }

      // Build unified morphable particle pool
      const next: MorphParticle[] = [];
      for (let i = 0; i < count; i++) {
        const mTarget: [number, number] = mPts.length
          ? mPts[Math.floor((i / count) * mPts.length) % mPts.length]
          : [w * 0.5 + gaussian() * 140, h * 0.5 + gaussian() * 140];

        next.push({
          x: reducedMotion ? mTarget[0] : mTarget[0] + gaussian() * 120,
          y: reducedMotion ? mTarget[1] : mTarget[1] + gaussian() * 120,
          vx: 0,
          vy: 0,
          size: 0.9 + Math.pow(Math.random(), 2) * 1.65,
          alpha: 0.42 + Math.random() * 0.52,
          targets: [mTarget, cloudPts[i], voxelPts[i], wavePts[i]],
        });
      }
      particles = next;
    };

    buildScenes();

    const onScroll = () => {
      const r = container.getBoundingClientRect();
      const total = Math.max(1, container.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -r.top / total));
      progressRef.current = p;

      const idx = p < 0.22 ? 0 : p < 0.5 ? 1 : p < 0.78 ? 2 : 3;
      setSceneIdx((prev) => (prev === idx ? prev : idx));
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", buildScenes);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    onScroll();

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Read live exact 2-color theme dot RGB from CSS variable
      const rgb = getComputedStyle(document.documentElement)
        .getPropertyValue("--dot-rgb")
        .trim() || "28, 26, 23";

      const p = progressRef.current;
      // Continuous smooth morph between the 4 scenes
      const scaled = p * 3;
      const fromIdx = Math.min(2, Math.floor(scaled));
      const toIdx = Math.min(3, fromIdx + 1);
      const rawFrac = scaled - fromIdx;
      // Smoothstep easing between scenes
      const frac = rawFrac * rawFrac * (3 - 2 * rawFrac);

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        const a = pt.targets[fromIdx];
        const b = pt.targets[toIdx];
        const tx = a[0] + (b[0] - a[0]) * frac;
        const ty = a[1] + (b[1] - a[1]) * frac;

        if (!reducedMotion) {
          pt.vx += (tx - pt.x) * 0.085;
          pt.vy += (ty - pt.y) * 0.085;

          if (mouse.active) {
            const mdx = pt.x - mouse.x;
            const mdy = pt.y - mouse.y;
            const md = Math.hypot(mdx, mdy);
            if (md > 0 && md < 110) {
              const push = (1 - md / 110) * 2.2;
              pt.vx += (mdx / md) * push;
              pt.vy += (mdy / md) * push;
            }
          }

          pt.vx *= 0.78;
          pt.vy *= 0.78;
          pt.x += pt.vx;
          pt.y += pt.vy;
        } else {
          pt.x = tx;
          pt.y = ty;
        }

        ctx.fillStyle = `rgba(${rgb}, ${pt.alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(buildScenes);
    }
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", buildScenes);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion]);

  const active = SCENES[sceneIdx];

  return (
    <section
      id="top"
      ref={containerRef}
      aria-label="Introduction"
      className="relative w-full"
      style={{ height: reducedMotion ? "100svh" : "360vh" }}
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-bg">
        {/* Dense 2,500-dot scroll-morphing particle canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />

        {/* Quiet top-left identity lockup matching screenshot 2 */}
        <div className="relative z-10 px-6 pt-6 sm:px-8 sm:pt-7">
          <p className="text-[13.5px] font-medium tracking-[-0.015em] text-fg">
            S. Mahimaa Priyadharshini
          </p>
          <p className="text-[12.5px] text-fg-faint">
            Software engineer &middot; VIT Vellore &rsquo;28
          </p>
        </div>

        {/* Clean centered story sentence over the morphing particles */}
        <div className="relative z-10 mx-auto my-auto max-w-xl px-6 text-center pointer-events-none">
          <h1
            key={sceneIdx}
            className="tab-content-in text-[22px] font-medium leading-[1.32] tracking-[-0.025em] text-fg sm:text-[26px]"
          >
            <span className="block">{active.line1}</span>
            {active.line2 && <span className="block">{active.line2}</span>}
          </h1>
          <p
            key={`sub-${sceneIdx}`}
            className="tab-content-in mt-2.5 font-mono text-[11px] text-fg-faint"
          >
            {active.sub}
          </p>
        </div>

        {/* Quiet bottom-right caption matching screenshots 2 & 4 */}
        <div className="relative z-10 flex items-end justify-between px-6 pb-6 sm:px-8 sm:pb-7">
          <div className="flex items-center gap-1.5 pl-16 sm:pl-24">
            {SCENES.map((_, i) => (
              <span
                key={i}
                className="h-1 rounded-full transition-all duration-500"
                style={{
                  width: i === sceneIdx ? 18 : 5,
                  backgroundColor:
                    i === sceneIdx ? "var(--fg)" : "var(--line-soft)",
                  transitionTimingFunction: "var(--ease-spring)",
                }}
              />
            ))}
          </div>

          <p className="max-w-[210px] text-right text-[11.5px] leading-snug text-fg-faint">
            Scroll to morph &middot; Move cursor to scatter dots
          </p>
        </div>
      </div>
    </section>
  );
}
