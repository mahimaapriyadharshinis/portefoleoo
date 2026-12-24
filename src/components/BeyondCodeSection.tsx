import { ArrowUpRight } from "lucide-react";
import { BEYOND_CODE } from "@/data/portfolio";

export function BeyondCodeSection() {
  const research = BEYOND_CODE[0];
  const gssoc = BEYOND_CODE[1];
  const tams = BEYOND_CODE[2];

  return (
    <section
      id="beyond"
      aria-labelledby="beyond-title"
      className="section-frame"
      style={{ paddingTop: "clamp(72px, 11vh, 130px)", paddingBottom: "clamp(72px, 11vh, 120px)" }}
    >
      <div className="scroll-reveal rule-draw mb-10 pb-7">
        <span className="section-eyebrow">06 &mdash; Beyond code</span>
        <h2
          id="beyond-title"
          className="mt-3 font-medium tracking-[-0.04em] text-fg"
          style={{ fontSize: "clamp(34px, 5vw, 68px)", lineHeight: 0.98 }}
        >
          Research, open source &amp; leadership
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        {/* Research paper lead card */}
        <article className="scroll-reveal surface-card flex flex-col justify-between p-7 md:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-fg-faint">
              <span>01 / {research.category}</span>
              <span className="rounded-md border border-line-soft bg-bg px-2.5 py-0.5 text-fg-muted">
                {research.status}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-medium tracking-[-0.025em] text-fg">
              {research.title}
            </h3>
            <p className="mt-2.5 max-w-lg text-[14.5px] leading-relaxed text-fg-muted">
              {research.summary}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line-soft pt-4">
            <span className="font-mono text-[13px] font-medium text-fg">
              {research.detail}
            </span>
            {research.repoUrl && (
              <a
                href={research.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="spring-nudge inline-flex items-center gap-1 font-mono text-[11.5px] text-fg hover:underline"
              >
                <span>Simulation Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </article>

        {/* Technical grip-control loop diagram */}
        <div className="scroll-reveal surface-card flex flex-col justify-between p-7 md:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-faint">
            Grip Control Loop &middot; ROS 2 / Gazebo
          </p>

          <svg
            viewBox="0 0 320 156"
            className="my-5 h-auto w-full text-fg"
            role="img"
            aria-label="Grip control loop combining vision and contact sensing to achieve 19 of 20 simulated apple picks"
          >
            <rect x="8" y="16" width="128" height="36" rx="8" fill="var(--bg)" stroke="currentColor" strokeOpacity="0.24" />
            <text x="72" y="38" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              Vision Sensing
            </text>

            <rect x="8" y="68" width="128" height="36" rx="8" fill="var(--bg)" stroke="currentColor" strokeOpacity="0.24" />
            <text x="72" y="90" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="IBM Plex Mono, monospace">
              Contact Sensing
            </text>

            <path d="M136 34 H166 V59 H184" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.3" />
            <path d="M136 86 H166 V63 H184" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.3" />

            <rect x="184" y="40" width="128" height="42" rx="8" fill="var(--fg)" />
            <text x="248" y="65" textAnchor="middle" fill="var(--bg)" fontSize="11" fontWeight="500" fontFamily="IBM Plex Mono, monospace">
              Grip Controller
            </text>

            <path d="M248 82 V114 H72 V104" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="4 4" />
            <text x="160" y="136" textAnchor="middle" fill="currentColor" fillOpacity="0.7" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
              UR5e + DexHand v2 &middot; 19/20 picks
            </text>
          </svg>

          <p className="font-mono text-[11px] text-fg-faint">
            Feedback adjusts finger force before lift
          </p>
        </div>

        {/* GSSoC 2026 */}
        <article className="scroll-reveal surface-card flex flex-col justify-between p-6 md:col-span-6">
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] text-fg-faint">
              <span>02 / {gssoc.category}</span>
              <span>{gssoc.status}</span>
            </div>
            <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-fg">
              {gssoc.title}
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">
              {gssoc.summary}
            </p>
          </div>
          <p className="mt-5 border-t border-line-soft pt-3.5 font-mono text-[11.5px] text-fg-faint">
            {gssoc.detail}
          </p>
        </article>

        {/* TAMS Club */}
        <article className="scroll-reveal surface-card flex flex-col justify-between p-6 md:col-span-6">
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] text-fg-faint">
              <span>03 / {tams.category}</span>
              <span>{tams.status}</span>
            </div>
            <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-fg">
              {tams.title}
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-fg-muted">
              {tams.summary}
            </p>
          </div>
          <p className="mt-5 border-t border-line-soft pt-3.5 font-mono text-[11.5px] text-fg-faint">
            {tams.detail}
          </p>
        </article>
      </div>
    </section>
  );
}
