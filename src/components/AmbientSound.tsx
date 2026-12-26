"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface AmbientSoundProps {
  overInk: boolean;
}

type ClickKind = "hover" | "nav" | "open" | "switch" | "confirm";

/**
 * Click & subtle hover tick Web Audio feedback (zero drone, zero ambient noise,
 * zero scroll sound). Plays crisp minimal mechanical/wood/glass clicks tuned to
 * the element type when Sound is ON. Starts OFF by default.
 */
export function AmbientSound({ overInk }: AmbientSoundProps) {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const noiseBufRef = useRef<AudioBuffer | null>(null);
  const enabledRef = useRef(false);
  const lastHoveredRef = useRef<HTMLElement | null>(null);
  const lastHoverAtRef = useRef(0);

  enabledRef.current = enabled;

  const ensureCtx = useCallback(() => {
    if (ctxRef.current && ctxRef.current.state !== "closed") {
      return ctxRef.current;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    ctxRef.current = ctx;

    // Pre-build a tiny 30ms white-noise buffer strictly for crisp click transients
    const length = Math.floor(ctx.sampleRate * 0.03);
    const buf = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBufRef.current = buf;

    return ctx;
  }, []);

  const playClick = useCallback((kind: ClickKind) => {
    const ctx = ctxRef.current;
    if (!ctx || ctx.state !== "running") return;
    // Small headroom avoids Chrome/Windows dropping the attack right after resume()
    const now = ctx.currentTime + 0.01;

    const tone = (
      fromHz: number,
      toHz: number,
      dur: number,
      gainPeak: number,
      type: OscillatorType = "sine",
      offset = 0,
    ) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const t0 = now + offset;
      osc.type = type;
      osc.frequency.setValueAtTime(fromHz, t0);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, toHz), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gainPeak, t0 + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + dur + 0.015);
    };

    const snap = (
      freqHz: number,
      q: number,
      dur: number,
      gainPeak: number,
      filterType: BiquadFilterType = "bandpass",
      offset = 0,
    ) => {
      const buf = noiseBufRef.current;
      if (!buf) return;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = filterType;
      filter.frequency.setValueAtTime(freqHz, now + offset);
      filter.Q.setValueAtTime(q, now + offset);
      const g = ctx.createGain();
      const t0 = now + offset;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.linearRampToValueAtTime(gainPeak, t0 + 0.0015);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      src.start(t0);
      src.stop(t0 + dur + 0.01);
    };

    if (kind === "hover") {
      // Delicate detent tick when moving the cursor over items & projects
      tone(1450, 820, 0.028, 0.14, "sine");
      snap(3400, 2.2, 0.009, 0.14, "highpass");
    } else if (kind === "nav") {
      // Warm low wooden thock for left-rail / chapter navigation
      tone(340, 118, 0.085, 0.36, "triangle");
      snap(920, 2.4, 0.016, 0.28, "bandpass");
    } else if (kind === "open") {
      // Crisp glass / ceramic tap for links, projects & drawers
      tone(1180, 620, 0.062, 0.28, "triangle");
      snap(2600, 1.8, 0.012, 0.24, "highpass");
    } else if (kind === "switch") {
      // Snappy mechanical micro-switch for tabs, filters & topic toggles
      tone(1620, 420, 0.042, 0.26, "sine");
      snap(3200, 2.8, 0.011, 0.34, "bandpass");
    } else {
      // Clean two-note confirm tap for submit / copy / sound toggle ON
      tone(587.33, 554, 0.095, 0.28, "triangle", 0);
      tone(880, 830, 0.14, 0.24, "sine", 0.062);
      snap(2200, 2.2, 0.01, 0.16, "bandpass", 0);
    }
  }, []);

  const triggerClick = useCallback(
    (kind: ClickKind) => {
      const ctx = ensureCtx();
      if (!ctx) return;
      if (ctx.state === "running") {
        playClick(kind);
      } else {
        ctx
          .resume()
          .then(() => playClick(kind))
          .catch(() => {});
      }
    },
    [ensureCtx, playClick],
  );

  const toggleSound = useCallback(async () => {
    const ctx = ensureCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }
    if (!enabledRef.current) {
      enabledRef.current = true;
      setEnabled(true);
      playClick("confirm");
    } else {
      playClick("switch");
      enabledRef.current = false;
      setEnabled(false);
    }
  }, [ensureCtx, playClick]);

  // Delegated hover ticks & distinct click sounds — zero drone or scroll sound
  useEffect(() => {
    const onPointerOver = (e: PointerEvent) => {
      if (!enabledRef.current || e.pointerType === "touch") return;
      const target = e.target as HTMLElement | null;
      const el = target?.closest(
        "button, a, [role='tab'], [role='radio']",
      ) as HTMLElement | null;
      if (!el || el.closest("[data-sound-toggle]")) {
        lastHoveredRef.current = null;
        return;
      }
      if (el === lastHoveredRef.current) return;
      lastHoveredRef.current = el;

      const nowMs = performance.now();
      if (nowMs - lastHoverAtRef.current < 55) return;
      lastHoverAtRef.current = nowMs;

      triggerClick("hover");
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!enabledRef.current) return;
      const target = e.target as HTMLElement | null;
      if (!target || target.closest("[data-sound-toggle]")) return;

      const el = target.closest(
        "button, a, [role='tab'], [role='radio']",
      ) as HTMLElement | null;
      if (!el) return;

      const role = el.getAttribute("role");
      const type = el.getAttribute("type");
      const aria = (el.getAttribute("aria-label") || "").toLowerCase();

      if (type === "submit" || aria.includes("copy")) {
        triggerClick("confirm");
      } else if (
        role === "tab" ||
        role === "radio" ||
        el.hasAttribute("aria-pressed")
      ) {
        triggerClick("switch");
      } else if (el.closest("aside, nav")) {
        triggerClick("nav");
      } else {
        triggerClick("open");
      }
    };

    document.addEventListener("pointerover", onPointerOver, true);
    document.addEventListener("pointerdown", onPointerDown, true);
    return () => {
      document.removeEventListener("pointerover", onPointerOver, true);
      document.removeEventListener("pointerdown", onPointerDown, true);
    };
  }, [triggerClick]);

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, []);

  return (
    <button
      type="button"
      data-sound-toggle="true"
      data-over-ink={overInk ? "true" : "false"}
      onClick={toggleSound}
      aria-pressed={enabled}
      aria-label={enabled ? "Turn sound off" : "Turn sound on"}
      className="rail-adaptive fixed right-5 top-5 z-40 inline-flex cursor-pointer items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-faint transition-colors duration-300 hover:text-fg lg:bottom-7 lg:left-7 lg:right-auto lg:top-auto"
    >
      <span
        aria-hidden="true"
        className="flex h-3 items-end gap-[2.5px]"
      >
        <span
          className={`block w-[1.5px] bg-current transition-all duration-300 ${
            enabled ? "sound-bar-1" : "h-[4px]"
          }`}
        />
        <span
          className={`block w-[1.5px] bg-current transition-all duration-300 ${
            enabled ? "sound-bar-2" : "h-[7px]"
          }`}
        />
        <span
          className={`block w-[1.5px] bg-current transition-all duration-300 ${
            enabled ? "sound-bar-3" : "h-[5px]"
          }`}
        />
      </span>
      <span>{enabled ? "Sound on" : "Sound off"}</span>
    </button>
  );
}
