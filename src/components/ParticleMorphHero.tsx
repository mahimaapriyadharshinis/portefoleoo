"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SpherePoint {
  sx: number; // unit sphere x
  sy: number; // unit sphere y
  sz: number; // unit sphere z
  isRing: boolean; // subtle meridian/equator ring accent
}

interface MorphParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  sphere: SpherePoint;
  targets: [number, number][]; // [scene1: atoms, scene2: isometric grid, scene3: loss wave]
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
 * 4-scene scroll-morphing particle hero:
 *   Scene 0: Rotating 3D HOLLOW stippled sphere with depth-faded front/back shell
 *   Scene 1: Vast atmospheric cloud of floating atoms / tokens
 *   Scene 2: Tilted 3D isometric citation / matrix blocks
 *   Scene 3: Sweeping 3D perspective loss-curve wave ribbon (2.84 -> 2.04)
 * Reads live --dot-rgb from its parent surface polarity so dots stay light
 * on the dark #1c1a17 opening hero (and crisp in both Light & Dark Mode).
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
    const mouse = { x: -9999, y: -9999, nx: 0, ny: 0, active: false };

    const buildScenes = () => {
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 640 ? 1150 : 2400;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      // --- Scene 0: Hollow 3D Fibonacci spherical shell + delicate latitude/equator accent ---
      const shellCount = Math.floor(count * 0.86);
      const spheres: SpherePoint[] = [];
      for (let i = 0; i < count; i++) {
        if (i < shellCount) {
          // Even Fibonacci distribution strictly on the hollow outer shell (r = 1)
          const y = 1 - (i / Math.max(1, shellCount - 1)) * 2;
          const ringR = Math.sqrt(Math.max(0, 1 - y * y));
          const theta = goldenAngle * i;
          spheres.push({
            sx: Math.cos(theta) * ringR,
            sy: y,
            sz: Math.sin(theta) * ringR,
            isRing: false,
          });
        } else {
          // Thin drifting hollow orbital meridian ring around the sphere
          const ringIdx = i - shellCount;
          const ringTotal = count - shellCount;
          const a = (ringIdx / ringTotal) * Math.PI * 2;
          const tilt = 0.42;
          const rx = Math.cos(a) * 1.24;
          const rz = Math.sin(a) * 1.24;
          spheres.push({
            sx: rx,
            sy: rz * Math.sin(tilt),
            sz: rz * Math.cos(tilt),
            isRing: true,
          });
        }
      }

      // --- Scene 1: Vast atmospheric cloud of scattered atoms ---
      const cloudPts: [number, number][] = [];
      for (let i = 0; i < count; i++) {
        const cluster = i % 3;
        const cx = cluster === 0 ? w * 0.25 : cluster === 1 ? w * 0.68 : w * 0.5;
        const cy = cluster === 0 ? h * 0.65 : cluster === 1 ? h * 0.38 : h * 0.5;
        cloudPts.push([
          cx + gaussian() * w * 0.28,
          cy + gaussian() * h * 0.3,
        ]);
      }

      // --- Scene 2: Tilted 3D isometric voxel/matrix blocks ---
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

      // --- Scene 3: Sweeping 3D perspective dot-mesh loss wave (2.84 -> 2.04) ---
      const wavePts: [number, number][] = [];
      const rows = w < 640 ? 18 : 26;
      const cols = Math.ceil(count / rows);
      for (let i = 0; i < count; i++) {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const u = c / Math.max(1, cols - 1);
        const v = r / Math.max(1, rows - 1);
        const persp = 0.58 + v * 0.62;
        const baseX = w * 0.5 + (u - 0.5) * w * 1.15 * persp;
        const ridge = Math.exp(-Math.pow((u - 0.19) / 0.11, 2)) * h * (0.44 - v * 0.2);
        const drop = (1 - Math.exp(-u * 5.2)) * h * 0.04;
        const baseY = h * 0.48 + v * h * 0.27 - ridge + drop + Math.sin(u * 4 + v * 2.5) * 6;
        wavePts.push([baseX, baseY]);
      }

      const R = Math.min(w, h) * (w < 640 ? 0.34 : 0.33);
      particles = spheres.map((sp, i) => ({
        x: w * 0.5 + sp.sx * R,
        y: h * 0.5 + sp.sy * R,
        vx: 0,
        vy: 0,
        size: sp.isRing ? 1.1 : 0.95 + Math.random() * 0.85,
        alpha: sp.isRing ? 0.55 : 0.72 + Math.random() * 0.24,
        sphere: sp,
        targets: [cloudPts[i], voxelPts[i], wavePts[i]],
      }));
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
      mouse.nx = (mouse.x / Math.max(1, w) - 0.5) * 2;
      mouse.ny = (mouse.y / Math.max(1, h) - 0.5) * 2;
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

    let rotY = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Read live --dot-rgb from the Hero's surface-ink wrapper
      const rgb =
        getComputedStyle(container).getPropertyValue("--dot-rgb").trim() ||
        "228, 226, 223";

      const p = progressRef.current;
      const scaled = p * 3;
      const fromIdx = Math.min(2, Math.floor(scaled));
      const toIdx = Math.min(3, fromIdx + 1);
      const rawFrac = scaled - fromIdx;
      const frac = rawFrac * rawFrac * (3 - 2 * rawFrac);

      // Live rotating hollow sphere coordinates (Scene 0)
      if (!reducedMotion) {
        rotY += 0.0048;
      }
      const tiltX = 0.26 + (mouse.active ? mouse.ny * 0.28 : 0);
      const angleY = rotY + (mouse.active ? mouse.nx * 0.42 : 0);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * (w < 640 ? 0.34 : 0.33);
      const fov = 3.2;

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];

        // Rotate sphere shell point in 3D with perspective
        const sp = pt.sphere;
        const rx = sp.sx * cosY + sp.sz * sinY;
        const rz1 = -sp.sx * sinY + sp.sz * cosY;
        const ry = sp.sy * cosX - rz1 * sinX;
        const rz = sp.sy * sinX + rz1 * cosX;
        const depthScale = fov / (fov - rz);
        const sX = cx + rx * R * depthScale;
        const sY = cy + ry * R * depthScale;

        // Back-face fade keeps the sphere clearly hollow and 3-dimensional!
        const depthAlpha = Math.max(0.12, Math.min(1, (rz + 1.15) / 2.05));
        const depthSize = Math.max(0.55, depthScale * 0.92);

        // Compute target (Scene 0 -> 1 -> 2 -> 3)
        let tx = sX;
        let ty = sY;
        let alphaFactor = depthAlpha;
        let sizeFactor = depthSize;

        if (fromIdx === 0) {
          const [bx, by] = pt.targets[0];
          tx = sX + (bx - sX) * frac;
          ty = sY + (by - sY) * frac;
          alphaFactor = depthAlpha + (0.85 - depthAlpha) * frac;
          sizeFactor = depthSize + (1 - depthSize) * frac;
        } else {
          const [ax, ay] = pt.targets[fromIdx - 1];
          const [bx, by] = pt.targets[toIdx - 1];
          tx = ax + (bx - ax) * frac;
          ty = ay + (by - ay) * frac;
          alphaFactor = 0.85;
          sizeFactor = 1;
        }

        if (!reducedMotion) {
          pt.vx += (tx - pt.x) * 0.1;
          pt.vy += (ty - pt.y) * 0.1;

          if (mouse.active) {
            const mdx = pt.x - mouse.x;
            const mdy = pt.y - mouse.y;
            const md = Math.hypot(mdx, mdy);
            if (md > 0 && md < 105) {
              const push = (1 - md / 105) * 2.1;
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

        // Slightly clear dot opacity right behind the centered text so legibility stays crisp
        const dxC = pt.x - cx;
        const dyC = pt.y - cy;
        const centerFade =
          fromIdx === 0 && frac < 0.45 && Math.abs(dxC) < 230 && Math.abs(dyC) < 70
            ? 0.24
            : 1;

        ctx.fillStyle = `rgba(${rgb}, ${pt.alpha * alphaFactor * centerFade})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * sizeFactor, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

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
        {/* Rotating hollow 3D sphere -> atoms -> isometric matrix -> loss wave */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />

        {/* Quiet top-left identity lockup */}
        <div className="relative z-10 px-6 pt-6 sm:px-8 sm:pt-7">
          <p className="text-[13.5px] font-medium tracking-[-0.015em] text-fg">
            S. Mahimaa Priyadharshini
          </p>
          <p className="text-[12.5px] text-fg-faint">
            Software engineer &middot; VIT Vellore &rsquo;28
          </p>
        </div>

        {/* Clean centered story sentence framed inside the hollow sphere */}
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

        {/* Quiet bottom progress dots + hint */}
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

          <p className="max-w-[220px] text-right text-[11.5px] leading-snug text-fg-faint">
            Scroll to morph &middot; Move cursor to tilt &amp; scatter
          </p>
        </div>
      </div>
    </section>
  );
}
