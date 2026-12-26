"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const LEAD_LINE_1 = ["I\u2019m", "Mahimaa,", "a", "developer"];
const LEAD_LINE_2 = ["who", "doesn\u2019t", "stop", "at", "\u201cit", "works.\u201d"];

const BODY_LINES = [
  "I dig into how things behave under the hood,",
  "from data structures to databases to language models.",
  "I build full-stack and AI software that\u2019s tested,",
  "secure and able to back up its answers.",
];

const PUNCH_WORDS = ["Give", "me", "the", "hard", "part."];

/**
 * Editorial About manifesto in pure solid Onest type.
 * Sharp masked baseline reveals settle cleanly into effortless readability.
 */
export function DustManifesto() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setRevealed(true);
      return;
    }
    const el = wrapRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.22 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={wrapRef} className="max-w-[1040px]">
      {/* Pure solid display headline with crisp masked baseline word reveals */}
      <h2
        className="font-medium tracking-[-0.038em] text-fg"
        style={{ fontSize: "clamp(32px, 4.6vw, 68px)", lineHeight: 1.08 }}
      >
        <span className="block">
          {LEAD_LINE_1.map((word, wi) => (
            <span
              key={`l1-${wi}`}
              className="mr-[0.23em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0"
            >
              <span
                className="sharp-rise inline-block"
                data-in={revealed ? "true" : "false"}
                style={{ transitionDelay: `${wi * 55}ms` }}
              >
                {word}
              </span>
            </span>
          ))}
        </span>

        <span className="block">
          {LEAD_LINE_2.map((word, wi) => {
            const isMutedQuote = wi >= 4;
            return (
              <span
                key={`l2-${wi}`}
                className="mr-[0.23em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0"
              >
                <span
                  className={`sharp-rise inline-block ${
                    isMutedQuote ? "text-fg-muted font-normal" : ""
                  }`}
                  data-in={revealed ? "true" : "false"}
                  style={{ transitionDelay: `${160 + wi * 55}ms` }}
                >
                  {word}
                </span>
              </span>
            );
          })}
        </span>
      </h2>

      {/* Supporting lines: calm horizontal clip-wipes, zero distraction */}
      <p className="mt-8 max-w-[54ch] text-[18px] font-normal leading-[1.62] tracking-[-0.015em] text-fg-muted sm:mt-10 sm:text-[22px] lg:text-[24px]">
        {BODY_LINES.map((line, li) => (
          <span
            key={`body-${li}`}
            className="sharp-wipe block md:whitespace-nowrap"
            data-in={revealed ? "true" : "false"}
            style={{ transitionDelay: `${420 + li * 95}ms` }}
          >
            {line}
          </span>
        ))}
      </p>

      {/* Closing punch line: pure solid authority, zero noisy underline */}
      <p
        className="mt-8 font-medium tracking-[-0.032em] text-fg sm:mt-10"
        style={{ fontSize: "clamp(26px, 3vw, 42px)", lineHeight: 1.12 }}
      >
        {PUNCH_WORDS.map((word, wi) => (
          <span
            key={`p-${wi}`}
            className="mr-[0.23em] inline-block overflow-hidden pb-[0.12em] align-bottom last:mr-0"
          >
            <span
              className="sharp-rise inline-block"
              data-in={revealed ? "true" : "false"}
              style={{ transitionDelay: `${780 + wi * 55}ms` }}
            >
              {word}
            </span>
          </span>
        ))}
      </p>
    </div>
  );
}

