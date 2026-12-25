"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Vec4 {
  x: number;
  y: number;
  z: number;
  w: number;
}

interface TesseractPt {
  edgeIdx: number;
  t: number; // 0..1 along edge
  isVertex: boolean;
}

interface KnotPt {
  u: number; // centerline parameter 0..2pi
  theta: number; // tube ring angle 0..2pi
}

interface WavePt {
  u: number; // -1..1 full viewport width normalized
  v: number; // -1..1 full viewport height normalized
  jitterX: number;
  jitterY: number;
  phaseOff: number;
}

interface MorphParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  delay: number; // 0..1 staggered morph offset
  // Scattered dark-dust starting state for the opening wave awakening
  dustX: number;
  dustY: number;
  dustDriftX: number;
  dustDriftY: number;
  wave: WavePt;
  lorenzIdx: number;
  clifford: { u: number; v: number };
  tesseract: TesseractPt;
  knot: KnotPt;
  chladniA: Vec3;
  chladniB: Vec3;
}

interface HeroSceneMeta {
  index: string;
  lead: string;       // crisp primary words
  accent: string;     // lighter or delayed contrast phrase
  line2?: string;     // optional second monumental line
  sizeClass: string;
  tracking: string;
  accentTone: "muted" | "bright";
  wordStepMs: number;
}

const SCENES: HeroSceneMeta[] = [
  {
    index: "01",
    lead: "Welcome. I\u2019m S. Mahimaa Priyadharshini,",
    accent: "and I build what I\u2019m curious about.",
    sizeClass: "text-[28px] sm:text-[44px] lg:text-[56px]",
    tracking: "-0.036em",
    accentTone: "bright",
    wordStepMs: 80,
  },
  {
    index: "02",
    lead: "Where others see chaos,",
    accent: "I look for the pattern.",
    sizeClass: "text-[26px] sm:text-[38px] lg:text-[46px]",
    tracking: "-0.03em",
    accentTone: "muted",
    wordStepMs: 65,
  },
  {
    index: "03",
    lead: "I follow a problem around",
    accent: "until it opens up.",
    sizeClass: "text-[26px] sm:text-[38px] lg:text-[46px]",
    tracking: "-0.028em",
    accentTone: "muted",
    wordStepMs: 62,
  },
  {
    index: "04",
    lead: "Then I build it,",
    accent: "edge by edge, layer by layer.",
    sizeClass: "text-[26px] sm:text-[38px] lg:text-[46px]",
    tracking: "-0.032em",
    accentTone: "muted",
    wordStepMs: 58,
  },
  {
    index: "05",
    lead: "I weave logic and learning",
    accent: "into one thread.",
    sizeClass: "text-[26px] sm:text-[38px] lg:text-[46px]",
    tracking: "-0.026em",
    accentTone: "muted",
    wordStepMs: 72,
  },
  {
    index: "06",
    lead: "When the noise settles,",
    accent: "you\u2019ll find me.",
    line2: "Come closer \u2193",
    sizeClass: "text-[28px] sm:text-[42px] lg:text-[50px]",
    tracking: "-0.032em",
    accentTone: "bright",
    wordStepMs: 72,
  },
];

// --- Scene 1 helper: Deterministic Lorenz strange attractor path ---
function buildLorenzPath(count: number): Vec3[] {
  const sigma = 10;
  const rho = 28;
  const beta = 8 / 3;
  const dt = 0.0052;
  let x = 0.1;
  let y = 0;
  let z = 0;

  // Settle onto the attractor
  for (let i = 0; i < 650; i++) {
    const dx = sigma * (y - x);
    const dy = x * (rho - z) - y;
    const dz = x * y - beta * z;
    x += dx * dt;
    y += dy * dt;
    z += dz * dt;
  }

  // Record 2x dense points then downsample to keep both butterfly wings full
  const oversample = 2;
  const totalSteps = count * oversample;
  const raw: Vec3[] = [];
  for (let i = 0; i < totalSteps; i++) {
    const dx = sigma * (y - x);
    const dy = x * (rho - z) - y;
    const dz = x * y - beta * z;
    x += dx * dt;
    y += dy * dt;
    z += dz * dt;
    if (i % oversample === 0) {
      raw.push({ x, y, z });
    }
  }

  // Center and normalize to unit scale
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  let minZ = Infinity, maxZ = -Infinity;
  for (const p of raw) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
    if (p.z < minZ) minZ = p.z;
    if (p.z > maxZ) maxZ = p.z;
  }
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const cz = (minZ + maxZ) * 0.5;
  const span = Math.max(maxX - minX, maxY - minY, maxZ - minZ) * 0.5;

  return raw.map((p) => ({
    x: (p.x - cx) / span,
    y: -(p.z - cz) / span, // upright butterfly silhouette
    z: (p.y - cy) / span,
  }));
}

// --- Scene 3 helper: 16 vertices & 32 edges of a 4D Tesseract ---
const TESSERACT_VERTS: Vec4[] = [];
for (let i = 0; i < 16; i++) {
  TESSERACT_VERTS.push({
    x: i & 1 ? 1 : -1,
    y: i & 2 ? 1 : -1,
    z: i & 4 ? 1 : -1,
    w: i & 8 ? 1 : -1,
  });
}

const TESSERACT_EDGES: [number, number][] = [];
for (let i = 0; i < 16; i++) {
  for (let bit = 0; bit < 4; bit++) {
    const j = i ^ (1 << bit);
    if (j > i) TESSERACT_EDGES.push([i, j]);
  }
}

// --- Scene 4 helper: Torus Knot (p=3, q=5) centerline ---
function knotPoint(u: number): Vec3 {
  const p = 3;
  const q = 5;
  const r = Math.cos(q * u) + 2.35;
  return {
    x: r * Math.cos(p * u),
    y: r * Math.sin(p * u),
    z: -Math.sin(q * u) * 1.35,
  };
}

function knotRingPos(u: number, theta: number, tubeR: number): Vec3 {
  const eps = 0.004;
  const c = knotPoint(u);
  const cNext = knotPoint(u + eps);
  let tx = cNext.x - c.x;
  let ty = cNext.y - c.y;
  let tz = cNext.z - c.z;
  const tLen = Math.hypot(tx, ty, tz) || 1;
  tx /= tLen; ty /= tLen; tz /= tLen;

  // Stable up reference vector to form local orthonormal frame (T, N, B)
  const upX = Math.abs(tz) < 0.9 ? 0 : 1;
  const upY = 0;
  const upZ = Math.abs(tz) < 0.9 ? 1 : 0;

  let nx = ty * upZ - tz * upY;
  let ny = tz * upX - tx * upZ;
  let nz = tx * upY - ty * upX;
  const nLen = Math.hypot(nx, ny, nz) || 1;
  nx /= nLen; ny /= nLen; nz /= nLen;

  const bx = ty * nz - tz * ny;
  const by = tz * nx - tx * nz;
  const bz = tx * ny - ty * nx;

  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);
  const scale = 0.34;
  return {
    x: (c.x + (nx * cosT + bx * sinT) * tubeR) * scale,
    y: (c.y + (ny * cosT + by * sinT) * tubeR) * scale,
    z: (c.z + (nz * cosT + bz * sinT) * tubeR) * scale,
  };
}

// --- Scene 5 helper: Chladni acoustic nodal pattern sampling ---
function sampleChladni(count: number, n: number, m: number): Vec3[] {
  const pts: Vec3[] = [];
  let seed = n * 97 + m * 31 + 13;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let attempts = 0;
  const maxAttempts = count * 90;
  while (pts.length < count && attempts < maxAttempts) {
    attempts++;
    const x = rand() * 2 - 1;
    const z = rand() * 2 - 1;
    // Slight circular/rounded square envelope feels like a real acoustic plate
    const val =
      Math.cos(n * Math.PI * x) * Math.cos(m * Math.PI * z) -
      Math.cos(m * Math.PI * x) * Math.cos(n * Math.PI * z);
    const absV = Math.abs(val);
    if (absV < 0.085 || (absV < 0.16 && rand() < 0.12)) {
      pts.push({
        x: x * 1.18,
        y: val * 0.22,
        z: z * 1.18,
      });
    }
  }

  // Deterministic fill if fewer samples hit threshold
  while (pts.length < count) {
    const src = pts[pts.length % Math.max(1, pts.length)];
    pts.push({
      x: src.x + (rand() - 0.5) * 0.025,
      y: src.y,
      z: src.z + (rand() - 0.5) * 0.025,
    });
  }
  return pts;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

/**
 * 6-step scroll-morphing mathematical particle hero:
 *   01 Dual-Wave Interference Field (full-viewport moiré lattice)
 *   02 Lorenz Strange Attractor (live trajectory streaming)
 *   03 4D Clifford Torus (stereographic Villarceau spirals)
 *   04 4D Rotating Tesseract (XW + ZW dual-plane hypercube)
 *   05 Hollow (3, 5) Torus Knot Tube
 *   06 Chladni Acoustic Resonance Plate (interactive harmonic modes)
 */
export function ParticleMorphHero() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();
  const [sceneIdx, setSceneIdx] = useState(0);
  const progressRef = useRef(0);

  const jumpToScene = (idx: number) => {
    const el = containerRef.current;
    if (!el) return;
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetFrac = idx / (SCENES.length - 1);
    const sectionTop = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: sectionTop + total * targetFrac,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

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
    let lorenzPath: Vec3[] = [];
    const mouse = { x: -9999, y: -9999, nx: 0, ny: 0, active: false };

    const buildScenes = () => {
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 640 ? 1280 : 2560;

      lorenzPath = buildLorenzPath(count);
      const chladniA = sampleChladni(count, 3, 5);
      const chladniB = sampleChladni(count, 2, 5);

      // Full-screen lattice dimensions for Beat 01 (Dual-Wave Interference Field)
      const wCols = w < 640 ? 40 : 64;
      const wRows = Math.max(1, Math.floor(count / wCols));

      const fibers = 32; // Villarceau spiral rings on Clifford torus
      const perEdge = Math.max(1, Math.floor(count / TESSERACT_EDGES.length));
      const knotRings = w < 640 ? 80 : 128;
      const knotPerRing = Math.max(8, Math.floor(count / knotRings));

      particles = [];

      for (let i = 0; i < count; i++) {
        // Scene 0: Edge-to-edge wide interference field with subtle organic jitter
        const col = i % wCols;
        const row = Math.floor(i / wCols) % wRows;
        const hashA = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
        const hashB = ((Math.cos(i * 78.233) * 19412.231) % 1 + 1) % 1;
        const u = (col / Math.max(1, wCols - 1)) * 2 - 1;
        const v = (row / Math.max(1, wRows - 1)) * 2 - 1;
        const wave: WavePt = {
          u: u * 1.12,
          v: v * 1.12,
          jitterX: (hashA - 0.5) * 12,
          jitterY: (hashB - 0.5) * 10,
          phaseOff: hashA * Math.PI * 2,
        };

        // Initial scattered dark-dust drift position spanning entire canvas
        const dustX = hashA * w;
        const dustY = hashB * h;
        const dustDriftX = (hashA - 0.5) * 18;
        const dustDriftY = (hashB - 0.5) * 16;

        // Scene 2: Clifford torus parameterized along diagonal Villarceau fibers
        const fiberIdx = i % fibers;
        const along = Math.floor(i / fibers) / Math.max(1, Math.floor(count / fibers));
        const cu = along * Math.PI * 2;
        const cv = cu + (fiberIdx / fibers) * Math.PI * 2;

        // Scene 3: 4D Tesseract edges + vertex sparkles
        const edgeIdx = i % TESSERACT_EDGES.length;
        const posOnEdge = Math.floor(i / TESSERACT_EDGES.length);
        const edgeT = (posOnEdge + 0.5) / Math.max(1, perEdge);
        const isVertex = posOnEdge === 0 || posOnEdge === perEdge - 1;

        // Scene 4: Hollow (3, 5) Torus Knot tube
        const ringIdxK = Math.floor(i / knotPerRing) % knotRings;
        const ptInRing = i % knotPerRing;
        const ku = (ringIdxK / knotRings) * Math.PI * 2;
        const kTheta =
          (ptInRing / knotPerRing) * Math.PI * 2 +
          (ringIdxK % 2) * (Math.PI / knotPerRing);

        // Staggered phase offset based on golden ratio hash for organic unspooling
        const delay = ((i * 0.61803398875) % 1) * 0.32;

        particles.push({
          x: reducedMotion ? w * 0.5 + wave.u * w * 0.5 : dustX,
          y: reducedMotion ? h * 0.5 + wave.v * h * 0.5 : dustY,
          vx: 0,
          vy: 0,
          size: 0.9 + hashA * 0.72,
          alpha: 0.66 + hashB * 0.28,
          delay,
          dustX,
          dustY,
          dustDriftX,
          dustDriftY,
          wave,
          lorenzIdx: i,
          clifford: { u: cu, v: cv },
          tesseract: { edgeIdx, t: edgeT, isVertex },
          knot: { u: ku, theta: kTheta },
          chladniA: chladniA[i],
          chladniB: chladniB[i],
        });
      }
    };

    buildScenes();

    const onScroll = () => {
      const r = container.getBoundingClientRect();
      const total = Math.max(1, container.offsetHeight - window.innerHeight);
      const p = Math.max(0, Math.min(1, -r.top / total));
      progressRef.current = p;
      const idx = Math.min(
        SCENES.length - 1,
        Math.floor(p * SCENES.length),
      );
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

    let time = 0;
    let introElapsed = reducedMotion ? 10 : 0;
    let lastTs = performance.now();
    let chladniBlendSmooth = 0;

    const project3D = (
      px: number,
      py: number,
      pz: number,
      cosY: number,
      sinY: number,
      cosX: number,
      sinX: number,
      cx: number,
      cy: number,
      R: number,
      fov: number,
    ): [number, number, number, number] => {
      const rx = px * cosY + pz * sinY;
      const rz1 = -px * sinY + pz * cosY;
      const ry = py * cosX - rz1 * sinX;
      const rz = py * sinX + rz1 * cosX;
      const dScale = fov / (fov - rz);
      return [cx + rx * R * dScale, cy + ry * R * dScale, rz, dScale];
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      const rgb =
        getComputedStyle(container).getPropertyValue("--dot-rgb").trim() ||
        "228, 226, 223";

      const p = progressRef.current;
      // Map scroll [0..1] across 5 morph intervals with slight dwell plateau per beat
      const maxSeg = SCENES.length - 1;
      const scaled = p * maxSeg;
      const fromIdx = Math.min(maxSeg - 1, Math.floor(scaled));
      const rawSeg = scaled - fromIdx;

      const nowTs = performance.now();
      const dtSec = Math.min(0.05, Math.max(0, (nowTs - lastTs) / 1000));
      lastTs = nowTs;

      if (!reducedMotion) {
        time += 0.011;
        introElapsed += dtSec;
      }

      const cx = w * 0.5;
      const cy = h * 0.5;
      const R = Math.min(w, h) * (w < 640 ? 0.34 : 0.335);
      const fov = 3.2;

      const mYaw = mouse.active ? mouse.nx * 0.42 : 0;
      const mPitch = mouse.active ? mouse.ny * 0.28 : 0;

      // Dual-Wave Interference Field parameters (spread full edge-to-edge)
      const wavePhase = reducedMotion ? 0 : time * 2.1;
      const src1X = -0.62 * (w * 0.5) + (mouse.active ? mouse.nx * w * 0.035 : 0);
      const src1Y = -0.18 * (h * 0.5) + (mouse.active ? mouse.ny * h * 0.035 : 0);
      const src2X = 0.62 * (w * 0.5) - (mouse.active ? mouse.nx * w * 0.035 : 0);
      const src2Y = 0.18 * (h * 0.5) - (mouse.active ? mouse.ny * h * 0.035 : 0);
      const kWave = w < 640 ? 0.088 : 0.056;
      const mouseRelX = mouse.x - cx;
      const mouseRelY = mouse.y - cy;

      const lorenzCosY = Math.cos(time * 0.32 + mYaw * 1.1 + 0.55);
      const lorenzSinY = Math.sin(time * 0.32 + mYaw * 1.1 + 0.55);
      const lorenzCosX = Math.cos(0.18 + mPitch * 0.9);
      const lorenzSinX = Math.sin(0.18 + mPitch * 0.9);
      const lorenzShift = reducedMotion ? 0 : Math.floor(time * 165);
      const lLen = lorenzPath.length;

      // 4D angles for Clifford Torus
      const cA = time * 0.38 + mYaw * 0.5;
      const cB = time * 0.24 + mPitch * 0.4;
      const cCosA = Math.cos(cA), cSinA = Math.sin(cA);
      const cCosB = Math.cos(cB), cSinB = Math.sin(cB);
      const cCosY = Math.cos(time * 0.2 + mYaw * 0.6);
      const cSinY = Math.sin(time * 0.2 + mYaw * 0.6);
      const cCosX = Math.cos(0.32 + mPitch * 0.6);
      const cSinX = Math.sin(0.32 + mPitch * 0.6);

      // 4D Tesseract rotated vertices precomputed once per frame
      const tA = time * 0.42 + mYaw * 0.7;
      const tB = time * 0.27 + mPitch * 0.55;
      const tCosA = Math.cos(tA), tSinA = Math.sin(tA);
      const tCosB = Math.cos(tB), tSinB = Math.sin(tB);
      const tCosY = Math.cos(time * 0.22 + mYaw * 0.5 + 0.45);
      const tSinY = Math.sin(time * 0.22 + mYaw * 0.5 + 0.45);
      const tCosX = Math.cos(0.36 + mPitch * 0.5);
      const tSinX = Math.sin(0.36 + mPitch * 0.5);

      const projectedVerts: Vec3[] = TESSERACT_VERTS.map((v) => {
        // XW rotation
        const x1 = v.x * tCosA - v.w * tSinA;
        const w1 = v.x * tSinA + v.w * tCosA;
        // ZW rotation
        const z2 = v.z * tCosB - w1 * tSinB;
        const w2 = v.z * tSinB + w1 * tCosB;
        // 4D -> 3D perspective projection
        const p4 = 1.95 / (3.1 - w2);
        return { x: x1 * p4, y: v.y * p4, z: z2 * p4 };
      });

      // Torus Knot rotation
      const kCosY = Math.cos(time * 0.34 + mYaw * 0.9);
      const kSinY = Math.sin(time * 0.34 + mYaw * 0.9);
      const kCosX = Math.cos(0.55 + mPitch * 0.8 + Math.sin(time * 0.25) * 0.14);
      const kSinX = Math.sin(0.55 + mPitch * 0.8 + Math.sin(time * 0.25) * 0.14);

      // Chladni Plate tilt + interactive cursor harmonic blend (n=3,m=5 <-> n=2,m=5)
      const targetBlend = mouse.active
        ? Math.max(0, Math.min(1, (mouse.nx + 1) * 0.5))
        : 0.5 + Math.sin(time * 0.45) * 0.5;
      chladniBlendSmooth += (targetBlend - chladniBlendSmooth) * 0.04;
      const chCosY = Math.cos(time * 0.12 + mYaw * 0.45);
      const chSinY = Math.sin(time * 0.12 + mYaw * 0.45);
      const chCosX = Math.cos(0.68 + mPitch * 0.35);
      const chSinX = Math.sin(0.68 + mPitch * 0.35);

      const getScenePos = (
        sIdx: number,
        pt: MorphParticle,
      ): [number, number, number, number, number] => {
        if (sIdx === 0) {
          const wp = pt.wave;
          // Wide edge-to-edge coordinates with subtle drift and gentle tilt parallax
          const baseX = wp.u * (w * 0.52) + wp.jitterX + (mouse.active ? wp.v * mouse.nx * 14 : 0);
          const baseY = wp.v * (h * 0.54) + wp.jitterY + (mouse.active ? wp.u * mouse.ny * 10 : 0);

          // Exact two-source wave superposition (constructive crests <-> dark moiré troughs)
          const d1 = Math.hypot(baseX - src1X, (baseY - src1Y) * 1.12);
          const d2 = Math.hypot(baseX - src2X, (baseY - src2Y) * 1.12);
          let field = Math.sin(d1 * kWave - wavePhase) + Math.sin(d2 * kWave - wavePhase);

          // Subtle live third ripple emitted softly beneath the cursor
          if (mouse.active && !reducedMotion) {
            const dm = Math.hypot(baseX - mouseRelX, baseY - mouseRelY);
            const mEnv = Math.exp(-dm * 0.0055);
            field += Math.sin(dm * kWave * 1.6 - wavePhase * 1.7) * mEnv * 0.9;
          }

          const crest = smoothstep((field + 1.85) / 3.7); // 0 in dark trough, 1 on glowing ridge
          const lift = -field * (h < 600 ? 7.5 : 13.5);
          const sway = Math.cos(wp.phaseOff + time * 0.5) * 3.5;

          const sx = cx + baseX + sway * 0.35;
          const sy = cy + baseY + lift;

          // Edge vignette keeps corners airy while filling the entire dark canvas
          const edgeDist = Math.hypot(wp.u * 0.78, wp.v * 0.85);
          const edgeMask = Math.max(0.18, Math.min(1, 1.25 - edgeDist * 0.55));
          const waveAlpha = (0.12 + crest * 0.86) * edgeMask;
          const waveSize = 0.45 + crest * 1.08;

          // Opening awakening: waves radiate inward from both wings and collide across the center
          if (!reducedMotion && introElapsed < 3.0) {
            const wingNorm = Math.min(d1, d2) / Math.max(1, w * 0.65);
            const reveal = smoothstep((introElapsed - 0.12 - wingNorm * 1.15) / 0.85 + p * 5);
            const dxStart = pt.dustX + pt.dustDriftX * Math.sin(introElapsed * 0.6 + wp.phaseOff);
            const dyStart = pt.dustY + pt.dustDriftY * Math.cos(introElapsed * 0.5 + wp.phaseOff);
            const gx = dxStart + (sx - dxStart) * reveal;
            const gy = dyStart + (sy - dyStart) * reveal;
            const ga = 0.14 + (waveAlpha - 0.14) * reveal;
            const gs = 0.55 + (waveSize - 0.55) * reveal;
            return [gx, gy, ga, gs, 1];
          }

          return [sx, sy, waveAlpha, waveSize, 1];
        }
        if (sIdx === 1) {
          const lp = lorenzPath[(pt.lorenzIdx + lorenzShift) % lLen];
          const [sx, sy, rz, dScale] = project3D(
            lp.x * 1.18, lp.y * 1.08, lp.z * 1.08,
            lorenzCosY, lorenzSinY, lorenzCosX, lorenzSinX,
            cx, cy, R, fov,
          );
          const alpha = Math.max(0.16, Math.min(1, (rz + 1.2) / 2.1));
          return [sx, sy, alpha, Math.max(0.6, dScale * 0.9), 1];
        }
        if (sIdx === 2) {
          const invSqrt2 = 0.70710678;
          const x0 = Math.cos(pt.clifford.u) * invSqrt2;
          const y0 = Math.sin(pt.clifford.u) * invSqrt2;
          const z0 = Math.cos(pt.clifford.v) * invSqrt2;
          const w0 = Math.sin(pt.clifford.v) * invSqrt2;
          // 4D dual rotation (XW + YZ)
          const x1 = x0 * cCosA - w0 * cSinA;
          const w1 = x0 * cSinA + w0 * cCosA;
          const y1 = y0 * cCosB - z0 * cSinB;
          const z1 = y0 * cSinB + z0 * cCosB;
          const s4 = 0.96 / (1.82 - w1);
          const [sx, sy, rz, dScale] = project3D(
            x1 * s4, y1 * s4, z1 * s4,
            cCosY, cSinY, cCosX, cSinX,
            cx, cy, R, fov,
          );
          const alpha = Math.max(0.16, Math.min(1, (rz + 1.25) / 2.15));
          return [sx, sy, alpha, Math.max(0.58, dScale * 0.88), 1];
        }
        if (sIdx === 3) {
          const [aIdx, bIdx] = TESSERACT_EDGES[pt.tesseract.edgeIdx];
          const a = projectedVerts[aIdx];
          const b = projectedVerts[bIdx];
          const t = pt.tesseract.t;
          const px = (a.x + (b.x - a.x) * t) * 1.1;
          const py = (a.y + (b.y - a.y) * t) * 1.1;
          const pz = (a.z + (b.z - a.z) * t) * 1.1;
          const [sx, sy, rz, dScale] = project3D(
            px, py, pz,
            tCosY, tSinY, tCosX, tSinX,
            cx, cy, R, fov,
          );
          const baseAlpha = Math.max(0.22, Math.min(1, (rz + 1.25) / 2.1));
          const sizeBoost = pt.tesseract.isVertex ? 1.45 : 0.9;
          return [sx, sy, baseAlpha, Math.max(0.65, dScale * sizeBoost), 1];
        }
        if (sIdx === 4) {
          const kp = knotRingPos(pt.knot.u, pt.knot.theta, 0.34);
          const [sx, sy, rz, dScale] = project3D(
            kp.x * 1.05, kp.y * 1.05, kp.z * 1.05,
            kCosY, kSinY, kCosX, kSinX,
            cx, cy, R, fov,
          );
          const alpha = Math.max(0.15, Math.min(1, (rz + 1.2) / 2.05));
          return [sx, sy, alpha, Math.max(0.58, dScale * 0.88), 1];
        }
        // Scene 5: Chladni Resonance Plate
        const ca = pt.chladniA;
        const cb = pt.chladniB;
        const b = chladniBlendSmooth;
        const px = ca.x + (cb.x - ca.x) * b;
        const pz = ca.z + (cb.z - ca.z) * b;
        const ripple = reducedMotion
          ? 0
          : Math.sin(Math.hypot(px, pz) * 7 - time * 2.1) * 0.032;
        const py = ca.y + (cb.y - ca.y) * b + ripple;
        const [sx, sy, rz, dScale] = project3D(
          px * 1.15, py, pz * 1.15,
          chCosY, chSinY, chCosX, chSinX,
          cx, cy, R, fov,
        );
        const alpha = Math.max(0.22, Math.min(1, (rz + 1.35) / 2.15));
        return [sx, sy, alpha, Math.max(0.62, dScale * 0.94), 1];
      };

      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];

        // Staggered organic morph fraction with short dwell at start/end of each beat
        const morphWindow = (rawSeg - 0.14 - pt.delay * 0.35) / 0.52;
        const frac = smoothstep(morphWindow);

        const [ax, ay, aa, as] = getScenePos(fromIdx, pt);
        let tx = ax;
        let ty = ay;
        let alphaFactor = aa;
        let sizeFactor = as;

        if (frac > 0.001) {
          const [bx, by, ba, bs] = getScenePos(fromIdx + 1, pt);
          tx = ax + (bx - ax) * frac;
          ty = ay + (by - ay) * frac;
          alphaFactor = aa + (ba - aa) * frac;
          sizeFactor = as + (bs - as) * frac;
        }

        if (!reducedMotion) {
          pt.vx += (tx - pt.x) * 0.11;
          pt.vy += (ty - pt.y) * 0.11;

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

          pt.vx *= 0.77;
          pt.vy *= 0.77;
          pt.x += pt.vx;
          pt.y += pt.vy;
        } else {
          pt.x = tx;
          pt.y = ty;
        }

        // Smooth elliptical clearing behind centered typography so words stay razor-sharp
        const dxC = pt.x - cx;
        const dyC = pt.y - cy;
        const clearRx = w < 640 ? 175 : 310;
        const clearRy = fromIdx === 0 && rawSeg < 0.5 ? (w < 640 ? 85 : 108) : (w < 640 ? 64 : 84);
        const normDist = Math.hypot(dxC / clearRx, dyC / clearRy);
        const centerFade = normDist < 1 ? 0.14 + normDist * normDist * 0.86 : 1;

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
      style={{ height: reducedMotion ? "100svh" : "520vh" }}
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-bg">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />

        {/* Quiet top-left identity lockup */}
        <div className="relative z-10 px-6 pt-6 sm:px-8 sm:pt-7 lg:pl-44">
          <p className="text-[13.5px] font-medium tracking-[-0.015em] text-fg">
            S. Mahimaa Priyadharshini
          </p>
          <p className="text-[12.5px] text-fg-faint">
            Software engineer &middot; VIT Vellore &rsquo;28
          </p>
        </div>

        {/* Soft edge-less radial veil behind typography (adapts automatically in Light & Dark mode) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5]"
          style={{
            background:
              "radial-gradient(ellipse 52% 30% at 50% 50%, color-mix(in srgb, var(--bg) 74%, transparent) 0%, color-mix(in srgb, var(--bg) 34%, transparent) 55%, transparent 100%)",
          }}
        />

        {/* Choreographed word-mask typography synced to each sculpture */}
        <div className="pointer-events-none relative z-10 mx-auto my-auto max-w-5xl px-6 text-center">
          {sceneIdx === 0 ? (
            <h1 key="scene-0" className="text-fg">
              {/* Part 1: Soft de-blur emerge as the twin waves awaken */}
              <span
                className="hero-part block text-[15px] font-normal tracking-[0.06em] text-fg-muted sm:text-[18px]"
                style={{ animationDelay: "380ms" }}
              >
                Welcome.
              </span>

              {/* Part 2: Monumental word-by-word masked baseline rise as waves collide */}
              <span
                className="mt-3 block text-[28px] font-medium leading-[1.08] tracking-[-0.036em] sm:mt-4 sm:text-[46px] lg:text-[58px]"
              >
                {["I\u2019m", "S.", "Mahimaa", "Priyadharshini,"].map((word, wi) => (
                  <span
                    key={`name-${wi}`}
                    className="mr-[0.22em] inline-block overflow-hidden align-bottom last:mr-0"
                  >
                    <span
                      className={`hero-word ${wi >= 1 ? "font-semibold" : "font-normal text-fg-muted"}`}
                      style={{ animationDelay: `${1150 + wi * 95}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
              </span>

              {/* Part 3: Quiet secondary emerge settling underneath */}
              <span
                className="hero-part mt-3.5 block text-[17px] font-normal tracking-[-0.015em] text-fg-muted sm:mt-5 sm:text-[22px]"
                style={{ animationDelay: "2150ms" }}
              >
                and I build what I&rsquo;m curious about.
              </span>
            </h1>
          ) : (
            <h1
              key={sceneIdx}
              className={`${active.sizeClass} font-medium leading-[1.08] text-fg`}
              style={{ letterSpacing: active.tracking }}
            >
              <span className="block">
                {active.lead.split(" ").map((word, wi) => (
                  <span
                    key={`l-${wi}`}
                    className="mr-[0.24em] inline-block overflow-hidden align-bottom"
                  >
                    <span
                      className="hero-word"
                      style={{ animationDelay: `${wi * active.wordStepMs}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                ))}
                {active.accent.split(" ").map((word, wi) => {
                  const delay = (active.lead.split(" ").length + wi) * active.wordStepMs + 60;
                  return (
                    <span
                      key={`a-${wi}`}
                      className="mr-[0.24em] inline-block overflow-hidden align-bottom last:mr-0"
                    >
                      <span
                        className={`hero-word ${
                          active.accentTone === "muted"
                            ? "font-normal text-fg-muted"
                            : "font-semibold text-fg"
                        }`}
                        style={{ animationDelay: `${delay}ms` }}
                      >
                        {word}
                      </span>
                    </span>
                  );
                })}
              </span>

              {active.line2 && (
                <span className="mt-2.5 block text-[17px] font-normal tracking-[-0.015em] text-fg-muted sm:mt-3.5 sm:text-[21px]">
                  {active.line2.split(" ").map((word, wi) => (
                    <span
                      key={`s2-${wi}`}
                      className="mr-[0.24em] inline-block overflow-hidden align-bottom last:mr-0"
                    >
                      <span
                        className="hero-word"
                        style={{ animationDelay: `${360 + wi * 55}ms` }}
                      >
                        {word}
                      </span>
                    </span>
                  ))}
                </span>
              )}
            </h1>
          )}

          {/* Symmetrically drawing hairline rule beneath headline */}
          <div
            key={`rule-${sceneIdx}`}
            className="hero-rule mx-auto mt-6 h-px w-16 bg-fg/30 sm:w-20"
            style={{ animationDelay: sceneIdx === 0 ? "2650ms" : "380ms" }}
          />
        </div>

        {/* Bottom progress rail (clickable) + subtle interaction hint */}
        <div className="relative z-10 flex items-end justify-between gap-4 px-6 pb-20 sm:px-8 lg:pb-7 lg:pl-44">
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Story chapters">
            {SCENES.map((sc, i) => {
              const isCurrent = i === sceneIdx;
              return (
                <button
                  key={sc.index}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Jump to chapter ${sc.index}: ${sc.lead} ${sc.accent}`}
                  onClick={() => jumpToScene(i)}
                  className="group flex h-6 items-center py-2 cursor-pointer"
                >
                  <span
                    className="block h-[3px] rounded-full transition-all duration-500"
                    style={{
                      width: isCurrent ? 24 : 7,
                      backgroundColor: isCurrent ? "var(--fg)" : "var(--line-soft)",
                      transitionTimingFunction: "var(--ease-spring)",
                    }}
                  />
                </button>
              );
            })}
            <span className="ml-2 shrink-0 whitespace-nowrap font-mono text-[10.5px] tabular-nums text-fg-faint">
              {active.index} / 06
            </span>
          </div>

          <p className="shrink-0 whitespace-nowrap text-right text-[11.5px] leading-snug text-fg-faint">
            <span>Scroll to morph</span>
            <span className="hidden sm:inline"> &middot; Move cursor to tilt &amp; resonate</span>
          </p>
        </div>
      </div>
    </section>
  );
}
