"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface TransitionPulse {
  x: number;
  y: number;
  dir: 1 | -1;
  seq: number;
}

interface DustGrain {
  x: number;
  y: number;
  vx: number;
  vy: number;
  tx: number;
  ty: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  delay: number;
  kind: "dissolve" | "wake" | "ambient";
}

function gaussian(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/**
 * Refined ennisz.com-style monochrome dust engine:
 * Fine chalk-white (#e3e5ea) micro-grains drift across #0a0a0d with gentle
 * curl turbulence — dissolving smoothly from the click origin and softly
 * re-settling onto the incoming chapter band. No neon lasers or gimmicks.
 */
export function DustStageCanvas({
  pulse,
  overInk = false,
}: {
  pulse: TransitionPulse | null;
  overInk?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const grainsRef = useRef<DustGrain[]>([]);
  const lastSeq = useRef(0);
  const overInkRef = useRef(overInk);
  overInkRef.current = overInk;

  useEffect(() => {
    if (!pulse || reducedMotion) return;
    if (pulse.seq === lastSeq.current) return;
    lastSeq.current = pulse.seq;

    const w = window.innerWidth;
    const h = window.innerHeight;
    // Dialed-back subtle ennisz.com whisper (supports crisp sheet glides without overpowering)
    const count = w < 640 ? 90 : 160;
    const batch: DustGrain[] = [];

    for (let i = 0; i < count; i++) {
      // Sample softly across the reading band
      const sx = w * 0.5 + gaussian() * Math.min(w * 0.28, 340);
      const sy = h * 0.5 + gaussian() * Math.min(h * 0.24, 240);
      const dist = Math.hypot(sx - pulse.x, sy - pulse.y);
      const maxD = Math.hypot(w, h) * 0.65;
      const delay = (dist / maxD) * 160 + Math.random() * 60;

      // Gentle directional drift matching chapter travel direction
      const driftAngle = Math.atan2(sy - pulse.y, sx - pulse.x) + (Math.random() - 0.5) * 0.9;
      const speed = 1.2 + Math.random() * 2.8;

      const tx = w * 0.5 + gaussian() * Math.min(w * 0.25, 320);
      const ty = h * 0.5 + gaussian() * Math.min(h * 0.22, 220);

      batch.push({
        x: sx,
        y: sy,
        vx: Math.cos(driftAngle) * speed,
        vy: Math.sin(driftAngle) * speed - pulse.dir * 1.15,
        tx,
        ty,
        size: 0.65 + Math.random() * 0.75,
        alpha: 0.16 + Math.random() * 0.24,
        life: 0,
        maxLife: 760 + Math.random() * 260,
        delay,
        kind: "dissolve",
      });
    }

    grainsRef.current.push(...batch);
  }, [pulse, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    let lastWake = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const keep = grainsRef.current.filter((g) => g.kind !== "ambient");
      const count = w < 640 ? 18 : 34;
      const ambient: DustGrain[] = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.05,
        vy: -0.03 - Math.random() * 0.05,
        tx: 0,
        ty: 0,
        size: 0.55 + Math.random() * 0.6,
        alpha: 0.05 + Math.random() * 0.08,
        life: 0,
        maxLife: 999999,
        delay: 0,
        kind: "ambient",
      }));
      grainsRef.current = [...ambient, ...keep];
    };

    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastWake < 32) return;
      lastWake = now;
      grainsRef.current.push({
        x: e.clientX + (Math.random() - 0.5) * 6,
        y: e.clientY + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.45,
        vy: -0.18 - Math.random() * 0.35,
        tx: 0,
        ty: 0,
        size: 0.75 + Math.random() * 0.6,
        alpha: 0.22 + Math.random() * 0.16,
        life: 0,
        maxLife: 580,
        delay: 0,
        kind: "wake",
      });
      if (grainsRef.current.length > 820) {
        const idx = grainsRef.current.findIndex((g) => g.kind === "wake");
        if (idx !== -1) grainsRef.current.splice(idx, 1);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let prev = performance.now();
    const render = (now: number) => {
      const dt = Math.min(34, now - prev);
      prev = now;
      ctx.clearRect(0, 0, w, h);

      const t = now * 0.001;
      const alive: DustGrain[] = [];
      const isDarkTheme =
        document.documentElement.getAttribute("data-theme") === "dark";
      const rgb =
        overInkRef.current || isDarkTheme ? "228, 226, 223" : "28, 26, 23";

      for (let i = 0; i < grainsRef.current.length; i++) {
        const g = grainsRef.current[i];

        if (g.kind === "ambient") {
          g.x += g.vx + Math.sin(t * 0.28 + i) * 0.04;
          g.y += g.vy;
          if (g.y < -8) g.y = h + 8;
          if (g.x < -8) g.x = w + 8;
          if (g.x > w + 8) g.x = -8;
          const tw = 0.62 + Math.sin(t * 0.85 + i * 1.1) * 0.38;
          ctx.fillStyle = `rgba(${rgb}, ${g.alpha * tw})`;
          ctx.beginPath();
          ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
          ctx.fill();
          alive.push(g);
          continue;
        }

        if (g.delay > 0) {
          g.delay -= dt;
          alive.push(g);
          continue;
        }

        g.life += dt;
        const p = g.life / g.maxLife;
        if (p >= 1) continue;

        if (g.kind === "dissolve") {
          // Subtle curl flow-field turbulence
          const curlX = Math.sin(g.y * 0.008 + t * 1.4) * 0.22;
          const curlY = Math.cos(g.x * 0.008 + t * 1.4) * 0.22;

          if (p < 0.42) {
            g.vx = g.vx * 0.94 + curlX;
            g.vy = g.vy * 0.94 + curlY;
          } else {
            // Pull gently back inward to materialize next chapter
            g.vx += (g.tx - g.x) * 0.0085 + curlX * 0.4;
            g.vy += (g.ty - g.y) * 0.0085 + curlY * 0.4;
            g.vx *= 0.86;
            g.vy *= 0.86;
          }

          g.x += g.vx;
          g.y += g.vy;

          const env =
            p < 0.22
              ? p / 0.22
              : p > 0.68
                ? (1 - p) / 0.32
                : 1;
          ctx.fillStyle = `rgba(${rgb}, ${g.alpha * Math.max(0, env)})`;
        } else {
          g.x += g.vx;
          g.y += g.vy;
          g.vx *= 0.96;
          g.vy *= 0.96;
          const fade = 1 - p;
          ctx.fillStyle = `rgba(${rgb}, ${g.alpha * fade * fade})`;
        }

        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.fill();
        alive.push(g);
      }

      grainsRef.current = alive;
      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
    />
  );
}
