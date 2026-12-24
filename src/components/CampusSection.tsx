import { CAMPUS_INFO } from "@/data/portfolio";

export function CampusSection() {
  return (
    <section
      id="campus"
      aria-labelledby="campus-title"
      className="section-frame"
      style={{ paddingTop: "clamp(72px, 11vh, 130px)", paddingBottom: "clamp(72px, 11vh, 120px)" }}
    >
      <div className="scroll-reveal rule-draw mb-10 flex flex-wrap items-baseline justify-between gap-4 pb-7">
        <div>
          <span className="section-eyebrow">03 &mdash; Campus</span>
          <h2
            id="campus-title"
            className="mt-3 font-medium tracking-[-0.04em] text-fg"
            style={{ fontSize: "clamp(34px, 5vw, 68px)", lineHeight: 0.98 }}
          >
            {CAMPUS_INFO.institution}
          </h2>
        </div>
        <span className="font-mono text-[11.5px] text-fg-faint">
          {CAMPUS_INFO.location} &middot; {CAMPUS_INFO.expected}
        </span>
      </div>

      <div className="scroll-reveal grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="surface-card surface-card-interactive flex flex-col justify-between p-7 lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-faint">
            CGPA
          </p>
          <div className="my-5 flex items-baseline">
            <span
              className="font-medium leading-none tracking-[-0.05em] text-fg tabular-nums"
              style={{ fontSize: "clamp(54px, 6vw, 88px)" }}
            >
              {CAMPUS_INFO.cgpa}
            </span>
            <span className="ml-1 font-mono text-xl text-fg-faint">
              {CAMPUS_INFO.cgpaMax}
            </span>
          </div>
          <p className="text-[14.5px] text-fg-muted">{CAMPUS_INFO.degree}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:col-span-7">
          <div className="surface-card p-6 sm:p-7">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.06em] text-fg-faint">
              Coursework
            </p>
            <div className="flex flex-wrap gap-2">
              {CAMPUS_INFO.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-lg border border-line-soft bg-bg px-3.5 py-2 text-[14px] text-fg"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {CAMPUS_INFO.schooling.map((item) => (
              <div
                key={item.label}
                className="surface-card flex flex-col justify-between p-6"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-fg-faint">
                  {item.label}
                </span>
                <span className="mt-4 text-4xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
                  {item.score}
                </span>
                <span className="mt-1.5 font-mono text-[11px] text-fg-faint">
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
