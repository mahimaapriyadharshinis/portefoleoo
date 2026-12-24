import { SITE_PROFILE, STATS } from "@/data/portfolio";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-frame"
      style={{ paddingTop: "clamp(72px, 11vh, 130px)", paddingBottom: "clamp(72px, 11vh, 120px)" }}
    >
      <div className="scroll-reveal rule-draw mb-10 pb-6">
        <span className="section-eyebrow">01 &mdash; About</span>
        <h2
          id="about-title"
          className="mt-3 max-w-[26ch] font-medium tracking-[-0.03em] text-fg"
          style={{ fontSize: "clamp(26px, 3.8vw, 44px)", lineHeight: 1.15 }}
        >
          {SITE_PROFILE.summary}
        </h2>
      </div>

      {/* Key engineering outcomes shown once (no repetition with Hero/Campus) */}
      <div className="scroll-reveal grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="border-t border-line-soft pt-5">
            <p
              className="font-medium tracking-[-0.04em] text-fg tabular-nums"
              style={{ fontSize: "clamp(32px, 4vw, 52px)", lineHeight: 1 }}
            >
              {stat.value}
              {stat.suffix && (
                <span className="font-normal text-fg-faint">{stat.suffix}</span>
              )}
            </p>
            <p className="mt-2 text-[14px] font-medium text-fg">{stat.label}</p>
            <p className="mt-1 font-mono text-[11.5px] leading-snug text-fg-faint">
              {stat.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
