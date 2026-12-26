"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface CodeDot {
  hx: number; // settled code pixel x
  hy: number; // settled code pixel y
  dx: number; // scattered dust x
  dy: number; // scattered dust y
  vx: number;
  vy: number;
  x: number;
  y: number;
  order: number; // 0..1 typing reveal sequence
  lineIdx: number;
  size: number;
  alpha: number;
  seed: number;
}

const CODE_LINES = [
  "def solve(noise):",
  "  signal = trace(noise)",
  "  if not evidence:",
  "    return refuse()",
  "",
  "  model = build(signal)",
  "  return verify(model, proof=True)",
];

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * Scroll-driven particle typewriter interlude before 04 Skills.
 * Scattered monochrome dust locks into real stippled IBM Plex Mono code
 * behind a living dotted cursor bar, holds briefly, then dissolves outward
 * into open paper leading straight into the Skills section.
 */
export function CodeDustInterlude() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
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
    let dots: CodeDot[] = [];
    let lineMeta: { y: number; minX: number; maxX: number; height: number }[] = [];
    let progress = reducedMotion ? 0.65 : 0;
    let alive = true;

    const buildDots = () => {
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Compute clean code layout (fits all 34 chars on narrow phones without altering desktop)
      const padLeft = w >= 1024 ? Math.max(150, w * 0.14) : w * 0.08;
      const availW = Math.max(240, w - padLeft - w * 0.08);
      const fontSize =
        w < 640
          ? Math.round(Math.max(11, Math.min(20, (w - 32) / 21.8)))
          : Math.round(Math.max(16, Math.min(44, availW / 19.5, h * 0.068)));
      const lineH = Math.round(fontSize * 1.48);
      const totalH = CODE_LINES.length * lineH;
      const startY = Math.round((h - totalH) * 0.5);
      const startX =
        w < 640
          ? Math.max(16, Math.round((w - fontSize * 20.6) * 0.5))
          : Math.round(
              w >= 1024
                ? Math.max(padLeft, (w - fontSize * 19.2) * 0.52)
                : (w - Math.min(availW, fontSize * 19.2)) * 0.5,
            );

      // Offscreen raster canvas sampled line-by-line so typing order is exact
      const off = document.createElement("canvas");
      off.width = Math.max(1, Math.floor(w));
      off.height = Math.max(1, Math.floor(h));
      const octx = off.getContext("2d");
      if (!octx) return;

      const step = fontSize >= 36 ? 3 : fontSize >= 24 ? 2 : 2;
      const collected: CodeDot[] = [];
      const metas: { y: number; minX: number; maxX: number; height: number }[] = [];

      const nonEmptyIndices = CODE_LINES.map((l, i) => (l.trim() ? i : -1)).filter(
        (i) => i >= 0,
      );
      const maxNonEmpty = Math.max(1, nonEmptyIndices.length);

      CODE_LINES.forEach((line, li) => {
        const ly = startY + li * lineH;
        if (!line.trim()) {
          metas.push({ y: ly, minX: startX, maxX: startX, height: fontSize });
          return;
        }

        octx.clearRect(0, 0, off.width, off.height);
        octx.fillStyle = "#ffffff";
        octx.textBaseline = "top";
        octx.font = `600 ${fontSize}px "IBM Plex Mono", ui-monospace, monospace`;
        octx.fillText(line, startX, ly);

        const y0 = Math.max(0, ly - 2);
        const y1 = Math.min(off.height, ly + Math.ceil(fontSize * 1.25));
        const img = octx.getImageData(0, y0, off.width, y1 - y0).data;
        const rowW = off.width;

        let minX = off.width;
        let maxX = 0;
        const linePts: { x: number; y: number }[] = [];

        for (let py = 0; py < y1 - y0; py += step) {
          for (let px = 0; px < rowW; px += step) {
            const a = img[(py * rowW + px) * 4 + 3];
            if (a > 100) {
              if (px < minX) minX = px;
              if (px > maxX) maxX = px;
              // Slight organic stipple jitter creates authentic particle-ink look
              const hash =
                (((Math.sin(px * 12.9898 + (y0 + py) * 78.233) * 43758.5453) % 1) + 1) % 1;
              if (fontSize >= 32 && hash < 0.14) continue;
              linePts.push({ x: px + (hash - 0.5) * 1.1, y: y0 + py + (hash - 0.5) * 1.1 });
            }
          }
        }

        if (minX > maxX) {
          minX = startX;
          maxX = startX + fontSize * 2;
        }
        metas.push({ y: ly, minX, maxX, height: fontSize });

        const rank = nonEmptyIndices.indexOf(li);
        const segStart = rank / maxNonEmpty;
        const segSpan = 1 / maxNonEmpty;
        const xSpan = Math.max(1, maxX - minX);

        for (let j = 0; j < linePts.length; j++) {
          const pt = linePts[j];
          const h1 = (((Math.sin((pt.x + j) * 19.13) * 29481.2) % 1) + 1) % 1;
          const h2 = (((Math.cos((pt.y + j) * 41.77) * 18312.7) % 1) + 1) % 1;

          // Wide atmospheric dust home position spanning the whole viewport
          const spreadAngle = h1 * Math.PI * 2;
          const spreadR = (0.15 + Math.pow(h2, 0.72) * 0.92) * Math.max(w, h) * 0.52;
          const dx = w * 0.5 + Math.cos(spreadAngle) * spreadR;
          const dy = h * 0.55 + Math.sin(spreadAngle) * spreadR * 0.72;

          const xFrac = (pt.x - minX) / xSpan;
          const order = segStart + xFrac * segSpan;

          collected.push({
            hx: pt.x,
            hy: pt.y,
            dx,
            dy,
            vx: 0,
            vy: 0,
            x: reducedMotion ? pt.x : dx,
            y: reducedMotion ? pt.y : dy,
            order,
            lineIdx: li,
            size: fontSize >= 32 ? 1.18 + h1 * 0.72 : 0.95 + h1 * 0.55,
            alpha: 0.72 + h2 * 0.28,
            seed: h1 * Math.PI * 2,
          });
        }
      });

      // Cap dot count smoothly on very high-res screens for rock-solid 60fps
      const maxDots = w < 640 ? 2200 : 4200;
      if (collected.length > maxDots) {
        const stride = collected.length / maxDots;
        const downsampled: CodeDot[] = [];
        for (let i = 0; i < maxDots; i++) {
          downsampled.push(collected[Math.floor(i * stride)]);
        }
        dots = downsampled;
      } else {
        dots = collected;
      }
      lineMeta = metas;
    };

    const init = async () => {
      try {
        await document.fonts.ready;
      } catch {
        // Proceed with fallback font metrics if fonts API unavailable
      }
      if (!alive) return;
      buildDots();
    };
    init();

    const onScroll = () => {
      if (reducedMotion) return;
      const r = container.getBoundingClientRect();
      const total = Math.max(1, container.offsetHeight - window.innerHeight);
      progress = Math.max(0, Math.min(1, -r.top / total));
    };

    const onResize = () => buildDots();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();

    // Generate deterministic dotted cursor block offsets
    const cursorSeeds = Array.from({ length: 42 }, (_, i) => ({
      ox: ((((Math.sin(i * 17.3) * 4321) % 1) + 1) % 1) - 0.5,
      oy: i / 41,
      s: 1.0 + (i % 3) * 0.38,
      p: i * 0.7,
    }));

    let time = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      if (!reducedMotion) time += 0.02;

      const rgb =
        getComputedStyle(container).getPropertyValue("--dot-rgb").trim() ||
        "28, 26, 23";

      const p = progress;
      // Clean pure-paper opening -> dots slowly awaken (0.10..0.28) -> type (0.16..0.64) -> hold -> dissolve (0.78..1.0)
      const dotFadeIn = reducedMotion ? 1 : smoothstep((p - 0.08) / 0.2);
      const typeHead = Math.max(0, Math.min(1.04, (p - 0.16) / 0.48));
      const dissolve = smoothstep((p - 0.78) / 0.22);
      const dissolveFadeOut = 1 - smoothstep((p - 0.84) / 0.16);

      // Keep centered headline dominant on entry, softly yielding as code types in
      if (titleRef.current && !reducedMotion) {
        const yieldCode = smoothstep((p - 0.2) / 0.2);
        const returnEnd = smoothstep((p - 0.78) / 0.16);
        const titleOp = 1 - yieldCode * 0.82 * (1 - returnEnd);
        const titleScale = 1 - yieldCode * 0.04 * (1 - returnEnd);
        titleRef.current.style.opacity = titleOp.toFixed(3);
        titleRef.current.style.transform = `scale(${titleScale.toFixed(3)})`;
      }

      // Compute active dotted cursor position tracking the typing frontier
      let cursorX = w * 0.5;
      let cursorY = h * 0.5;
      let cursorH = 32;
      let showCursor = !reducedMotion && p > 0.15 && p < 0.8;

      if (showCursor && lineMeta.length > 0) {
        const nonEmpty = CODE_LINES.map((l, i) => (l.trim() ? i : -1)).filter((i) => i >= 0);
        const clampedHead = Math.min(0.999, Math.max(0, typeHead));
        const activeRank = Math.floor(clampedHead * nonEmpty.length);
        const li = nonEmpty[activeRank] ?? nonEmpty[nonEmpty.length - 1];
        const meta = lineMeta[li];
        const localFrac = (clampedHead * nonEmpty.length) - activeRank;
        if (meta) {
          cursorX = meta.minX + (meta.maxX - meta.minX) * localFrac + 10;
          cursorY = meta.y;
          cursorH = meta.height * 1.12;
        }
        // Subtle blink once typing finishes and holds
        if (typeHead >= 1 && Math.sin(time * 3.8) < -0.15) {
          showCursor = false;
        }
      }

      // Skip drawing entirely during the pure clean-paper opening
      const globalAlpha = dotFadeIn * dissolveFadeOut;
      if (globalAlpha > 0.004) {
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const typedAmt = smoothstep((typeHead - d.order + 0.055) / 0.08);
          const locked = typedAmt * (1 - dissolve);

          // Ambient gentle drift when in dust state
          const driftX = reducedMotion ? 0 : Math.sin(time * 0.45 + d.seed) * 14 * (1 - locked);
          const driftY = reducedMotion ? 0 : Math.cos(time * 0.38 + d.seed) * 12 * (1 - locked);

          // Outward burst vector during dissolve phase
          const outX = (d.dx - w * 0.5) * 1.28 + w * 0.5;
          const outY = (d.dy - h * 0.5) * 1.28 + h * 0.5;
          const dustX = dissolve > 0 ? d.dx + (outX - d.dx) * dissolve : d.dx;
          const dustY = dissolve > 0 ? d.dy + (outY - d.dy) * dissolve : d.dy;

          const tx = dustX + driftX + (d.hx - (dustX + driftX)) * locked;
          const ty = dustY + driftY + (d.hy - (dustY + driftY)) * locked;

          if (!reducedMotion) {
            d.vx += (tx - d.x) * 0.16;
            d.vy += (ty - d.y) * 0.16;
            d.vx *= 0.72;
            d.vy *= 0.72;
            d.x += d.vx;
            d.y += d.vy;
          } else {
            d.x = tx;
            d.y = ty;
          }

          // Keep untyped background specks subtle & fade behind desktop left rail
          const dustAlpha = 0.12 * (1 - dissolve * 0.4);
          const baseAlpha = dustAlpha + (d.alpha * 0.9 - dustAlpha) * locked;
          const railFade =
            w >= 1024 && d.x < 168
              ? Math.max(0.08, (d.x - 108) / 60)
              : 1;
          // Clear specks softly behind centered headline during early entry
          const titleClear =
            p < 0.28
              ? Math.min(
                  1,
                  Math.max(
                    0.1,
                    Math.hypot((d.x - w * 0.5) / 260, (d.y - h * 0.5) / 64),
                  ),
                )
              : 1;

          const finalAlpha = baseAlpha * globalAlpha * railFade * titleClear;
          if (finalAlpha < 0.01) continue;

          ctx.fillStyle = `rgba(${rgb}, ${finalAlpha})`;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size * (0.68 + locked * 0.34), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw dense dotted vertical typewriter cursor bar tracking the active char
      if (showCursor && globalAlpha > 0.05) {
        const barW = Math.max(4, cursorH * 0.14);
        ctx.fillStyle = `rgba(${rgb}, ${0.88 * globalAlpha})`;
        for (let k = 0; k < cursorSeeds.length; k++) {
          const cs = cursorSeeds[k];
          const cxDot = cursorX + cs.ox * barW + Math.sin(time * 2.2 + cs.p) * 0.7;
          const cyDot = cursorY + cs.oy * cursorH;
          ctx.beginPath();
          ctx.arc(cxDot, cyDot, cs.s, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={containerRef}
      aria-label="Engineering transition"
      className="relative w-full"
      style={{ height: reducedMotion ? "70svh" : "210vh" }}
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden bg-bg">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />

        {/* Prominent centered thesis line commanding the pure paper opening */}
        <p
          ref={titleRef}
          className="pointer-events-none relative z-10 px-6 text-center font-medium tracking-[-0.036em] text-fg transition-[opacity,transform] duration-150 will-change-[opacity,transform]"
          style={{
            fontSize: "clamp(28px, 4.4vw, 56px)",
            lineHeight: 1.08,
          }}
        >
          <span
            className="inline-block px-6 py-2"
            style={{
              background:
                "radial-gradient(ellipse closest-side, color-mix(in srgb, var(--bg) 88%, transparent) 62%, transparent 100%)",
            }}
          >
            Then I write it in code.
          </span>
        </p>
      </div>
    </section>
  );
}
