"use client";

import { useEffect, useRef } from "react";
import type { VizKind } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface WorkDotStageProps {
  viz: VizKind;
}

interface StageDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  delay: number;
  seed: number;
  // Precomputed normalized positions [0..1, 0..1] for each project sculpture
  ml: { nx: number; ny: number; cited: boolean };
  security: { nx: number; ny: number; isNode: boolean; curveIdx: number };
  asm: { nx: number; ny: number; stage: number; speed: number };
  cloud: { nx: number; ny: number; isHub: boolean; linkIdx: number; tOff: number };
}

const MESH_NODES: [number, number][] = [
  [0.5, 0.5], // hub
  [0.18, 0.28], [0.5, 0.16], [0.82, 0.28],
  [0.86, 0.62], [0.64, 0.84], [0.34, 0.82],
  [0.14, 0.58], [0.32, 0.36], [0.7, 0.42],
];

const MESH_LINKS: [number, number, boolean][] = [
  [0, 1, true], [0, 2, false], [0, 3, true], [0, 4, true],
  [0, 5, false], [0, 6, true], [0, 7, false], [0, 8, false],
  [0, 9, true], [1, 2, false], [2, 3, false], [3, 4, true],
  [4, 5, false], [5, 6, false], [6, 7, true], [7, 1, false],
  [8, 9, true],
];

/**
 * Live monochrome dot-matrix sculpture stage that morphs cleanly between
 * four project-specific diagrams:
 *   ml       -> RepoMind citation beam matrix
 *   security -> HaLeeCo SM-2 spaced-repetition forgetting curve
 *   asm      -> Parse Bench 4-stage compiler pipeline funnel
 *   cloud    -> CARESync urgency-filtered hospital mesh
 */
export function WorkDotStage({ viz }: WorkDotStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const vizRef = useRef<VizKind>(viz);

  useEffect(() => {
    vizRef.current = viz;
  }, [viz]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    const COUNT = 560;

    // Build deterministic particle targets for all 4 sculptures
    const dots: StageDot[] = [];
    for (let i = 0; i < COUNT; i++) {
      const h1 = (((Math.sin(i * 12.9898) * 43758.5453) % 1) + 1) % 1;
      const h2 = (((Math.cos(i * 78.233) * 19412.231) % 1) + 1) % 1;

      // --- ml (RepoMind): 14 stacked code lines; row 5 & 6 form cited block ---
      const mlRows = 14;
      const mlCols = 40;
      const row = Math.floor(i / mlCols) % mlRows;
      const col = i % mlCols;
      const lineLen = 0.42 + ((Math.sin(row * 4.1) * 0.5 + 0.5) * 0.36);
      const indent = (row % 3 === 1 ? 0.05 : row % 4 === 2 ? 0.09 : 0);
      const cited = row === 5 || row === 6;
      const mlX = 0.1 + indent + (col / (mlCols - 1)) * lineLen;
      const mlY = 0.16 + (row / (mlRows - 1)) * 0.68;

      // --- security (HaLeeCo): 4 progressive SM-2 exponential curves ---
      const curveIdx = i % 4;
      const segStart = [0.08, 0.28, 0.5, 0.72][curveIdx];
      const segEnd = [0.28, 0.5, 0.72, 0.94][curveIdx];
      const tLocal = Math.floor(i / 4) / Math.max(1, Math.floor(COUNT / 4) - 1);
      const decayRate = [3.6, 2.2, 1.35, 0.75][curveIdx];
      const baseHeight = [0.16, 0.24, 0.3, 0.35][curveIdx];
      const smX = segStart + tLocal * (segEnd - segStart);
      const smY =
        0.78 -
        (0.58 * Math.exp(-tLocal * decayRate) + (1 - Math.exp(-tLocal * decayRate)) * baseHeight);
      const isNode = tLocal < 0.06;

      // --- asm (Parse Bench): 4 tightening compiler pipeline stages ---
      const stage = i % 4; // 0: lex, 1: parse tree, 2: IR bars, 3: x86-64 COFF grid
      const localIdx = Math.floor(i / 4);
      const localN = Math.floor(COUNT / 4);
      let ax = 0;
      let ay = 0;
      if (stage === 0) {
        ax = 0.08 + h1 * 0.16;
        ay = 0.22 + h2 * 0.56;
      } else if (stage === 1) {
        const level = localIdx % 4;
        const countOnLevel = Math.pow(2, level);
        const pos = Math.floor(localIdx / 4) % countOnLevel;
        ax = 0.31 + level * 0.045 + (h1 - 0.5) * 0.015;
        ay = 0.2 + ((pos + 0.5) / countOnLevel) * 0.6;
      } else if (stage === 2) {
        const rIr = localIdx % 8;
        const cIr = Math.floor(localIdx / 8) / Math.max(1, Math.floor(localN / 8));
        ax = 0.54 + cIr * 0.14;
        ay = 0.24 + (rIr / 7) * 0.52;
      } else {
        const rObj = localIdx % 12;
        const cObj = Math.floor(localIdx / 12) % 12;
        ax = 0.75 + (cObj / 11) * 0.17;
        ay = 0.26 + (rObj / 11) * 0.48;
      }

      // --- cloud (CARESync): Hospital mesh nodes + traveling pulse dots ---
      const isHub = i < 45;
      const isNodeDot = i >= 45 && i < 200;
      let cx = 0.5;
      let cy = 0.5;
      let linkIdx = i % MESH_LINKS.length;
      if (isHub) {
        const a = (i / 45) * Math.PI * 2;
        const rRing = i % 2 === 0 ? 0.05 : 0.082;
        cx = MESH_NODES[0][0] + Math.cos(a) * rRing;
        cy = MESH_NODES[0][1] + Math.sin(a) * rRing * 1.15;
      } else if (isNodeDot) {
        const nIdx = 1 + ((i - 45) % (MESH_NODES.length - 1));
        const a = h1 * Math.PI * 2;
        const rad = 0.012 + h2 * 0.028;
        cx = MESH_NODES[nIdx][0] + Math.cos(a) * rad;
        cy = MESH_NODES[nIdx][1] + Math.sin(a) * rad * 1.1;
      } else {
        const [aI, bI] = MESH_LINKS[linkIdx];
        const t = h1;
        cx = MESH_NODES[aI][0] + (MESH_NODES[bI][0] - MESH_NODES[aI][0]) * t;
        cy = MESH_NODES[aI][1] + (MESH_NODES[bI][1] - MESH_NODES[aI][1]) * t;
      }

      dots.push({
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 1.3 + h1 * 0.9,
        alpha: 0.72 + h2 * 0.25,
        delay: h1,
        seed: h2 * Math.PI * 2,
        ml: { nx: mlX, ny: mlY, cited },
        security: { nx: smX, ny: smY, isNode, curveIdx },
        asm: { nx: ax, ny: ay, stage, speed: 0.4 + h1 * 0.7 },
        cloud: { nx: cx, ny: cy, isHub: isHub || isNodeDot, linkIdx, tOff: h1 },
      });
    }

    const resize = () => {
      const r = canvas.parentElement?.getBoundingClientRect();
      w = Math.max(240, Math.floor(r?.width || 420));
      h = Math.max(220, Math.floor(r?.height || 300));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      for (const d of dots) {
        if (d.x === 0 && d.y === 0) {
          d.x = d.ml.nx * w;
          d.y = d.ml.ny * h;
        }
      }
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave);

    let time = 0;

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      if (!reducedMotion) time += 0.016;

      const rgb =
        getComputedStyle(canvas).getPropertyValue("--dot-rgb").trim() ||
        "28, 26, 23";
      const activeViz = vizRef.current;

      // Minimal technical-notebook ink guides & real micro-labels (no card chrome)
      ctx.save();
      ctx.strokeStyle = `rgba(${rgb}, 0.14)`;
      ctx.fillStyle = `rgba(${rgb}, 0.42)`;
      ctx.lineWidth = 1;
      ctx.font = '10px "IBM Plex Mono", ui-monospace, monospace';
      ctx.textBaseline = "top";

      if (activeViz === "ml") {
        // Subtle cited-line bracket + calm, slow scan hairline
        const scanX = w * (0.1 + ((time * 0.075) % 0.78));
        ctx.beginPath();
        ctx.moveTo(w * 0.065, h * 0.39);
        ctx.lineTo(w * 0.065, h * 0.525);
        ctx.strokeStyle = `rgba(${rgb}, 0.5)`;
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(scanX, h * 0.12);
        ctx.lineTo(scanX, h * 0.87);
        ctx.strokeStyle = `rgba(${rgb}, 0.12)`;
        ctx.stroke();

        ctx.fillText("L42–L48  cited", w * 0.1, h * 0.9);
        ctx.textAlign = "right";
        ctx.fillText("0.589 → 0.729", w * 0.92, h * 0.9);
      } else if (activeViz === "security") {
        // Clean hairline SM-2 axes + day ticks
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.79);
        ctx.lineTo(w * 0.94, h * 0.79);
        ctx.moveTo(w * 0.08, h * 0.16);
        ctx.lineTo(w * 0.08, h * 0.79);
        ctx.stroke();

        ctx.setLineDash([2, 5]);
        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.54);
        ctx.lineTo(w * 0.94, h * 0.54);
        ctx.strokeStyle = `rgba(${rgb}, 0.16)`;
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillText("recall", w * 0.08, h * 0.08);
        ctx.fillText("day 1", w * 0.08, h * 0.83);
        ctx.fillText("day 3", w * 0.28, h * 0.83);
        ctx.fillText("day 7", w * 0.5, h * 0.83);
        ctx.fillText("day 16", w * 0.72, h * 0.83);
      } else if (activeViz === "asm") {
        // Clean compiler stage labels + vertical hairlines
        [0.275, 0.5, 0.715].forEach((fx) => {
          ctx.beginPath();
          ctx.moveTo(w * fx, h * 0.18);
          ctx.lineTo(w * fx, h * 0.8);
          ctx.stroke();
        });
        ctx.fillText("lex", w * 0.12, h * 0.84);
        ctx.fillText("ll(1)", w * 0.34, h * 0.84);
        ctx.fillText("ir", w * 0.58, h * 0.84);
        ctx.fillText("coff", w * 0.8, h * 0.84);
      } else {
        // Minimal graph edges (urgent paths sharper, idle links faint)
        MESH_LINKS.forEach(([aI, bI, urgent]) => {
          ctx.beginPath();
          ctx.moveTo(MESH_NODES[aI][0] * w, MESH_NODES[aI][1] * h);
          ctx.lineTo(MESH_NODES[bI][0] * w, MESH_NODES[bI][1] * h);
          ctx.strokeStyle = `rgba(${rgb}, ${urgent ? 0.22 : 0.07})`;
          ctx.stroke();
        });
        ctx.fillText("urgent sync", w * 0.08, h * 0.9);
        ctx.textAlign = "right";
        ctx.fillText("−31.6% traffic", w * 0.92, h * 0.9);
      }
      ctx.restore();

      // Update and render all 560 dots
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        let tx = 0;
        let ty = 0;
        let alphaMul = 1;
        let sizeMul = 1;

        if (activeViz === "ml") {
          tx = d.ml.nx * w;
          ty = d.ml.ny * h;
          if (d.ml.cited) {
            alphaMul = 0.96;
            sizeMul = 1.24;
          } else {
            alphaMul = 0.24;
            sizeMul = 0.8;
          }
        } else if (activeViz === "security") {
          tx = d.security.nx * w;
          const waveBreath = reducedMotion
            ? 0
            : Math.sin(time * 0.72 - d.security.curveIdx * 0.7 + d.delay * 2) * 0.75;
          ty = d.security.ny * h + waveBreath;
          if (d.security.isNode) {
            alphaMul = 0.95;
            sizeMul = 1.38;
          } else {
            alphaMul = 0.54 + d.security.curveIdx * 0.08;
          }
        } else if (activeViz === "asm") {
          const drift = reducedMotion ? 0 : Math.sin(time * 0.55 * d.asm.speed + d.seed) * 0.4;
          tx = d.asm.nx * w + drift;
          ty = d.asm.ny * h + (d.asm.stage === 0 && !reducedMotion ? Math.cos(time * 0.45 + d.seed) * 0.8 : 0);
          alphaMul = d.asm.stage === 3 ? 0.88 : 0.46 + d.asm.stage * 0.1;
          sizeMul = d.asm.stage === 3 ? 1.1 : 0.9;
        } else {
          if (d.cloud.isHub) {
            tx = d.cloud.nx * w;
            ty = d.cloud.ny * h;
            alphaMul = 0.86;
            sizeMul = 1.1;
          } else {
            const [aI, bI, urgent] = MESH_LINKS[d.cloud.linkIdx];
            const flow = reducedMotion ? d.cloud.tOff : (d.cloud.tOff + time * (urgent ? 0.14 : 0.035)) % 1;
            tx = (MESH_NODES[aI][0] + (MESH_NODES[bI][0] - MESH_NODES[aI][0]) * flow) * w;
            ty = (MESH_NODES[aI][1] + (MESH_NODES[bI][1] - MESH_NODES[aI][1]) * flow) * h;
            alphaMul = urgent ? 0.78 : 0.14;
            sizeMul = urgent ? 1.14 : 0.68;
          }
        }

        if (!reducedMotion) {
          d.vx += (tx - d.x) * 0.095;
          d.vy += (ty - d.y) * 0.095;

          if (mouse.active) {
            const dx = d.x - mouse.x;
            const dy = d.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < 52) {
              const push = (1 - dist / 52) * 1.05;
              d.vx += (dx / dist) * push;
              d.vy += (dy / dist) * push;
            }
          }

          d.vx *= 0.74;
          d.vy *= 0.74;
          d.x += d.vx;
          d.y += d.vy;
        } else {
          d.x = tx;
          d.y = ty;
        }

        ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, d.alpha * alphaMul * 0.86)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size * sizeMul, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="block h-full w-full cursor-crosshair"
    />
  );
}
