import { CAMPUS_INFO } from "@/data/portfolio";

export function CampusSection() {
  return (
    <section
      id="campus"
      aria-labelledby="campus-title"
      className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:pl-44 lg:pr-12"
      style={{ paddingTop: "clamp(88px, 13vh, 160px)", paddingBottom: "clamp(88px, 13vh, 160px)" }}
    >
      <div className="scroll-reveal rule-draw mb-12 flex flex-wrap items-baseline justify-between gap-4 pb-8">
        <div>
          <span className="section-eyebrow">02 &mdash; Campus</span>
          <h2
            id="campus-title"
            className="mt-3 font-medium tracking-[-0.04em] text-fg"
            style={{ fontSize: "clamp(38px, 5.6vw, 84px)", lineHeight: 0.96 }}
          >
            {CAMPUS_INFO.shortName} &rsquo;28
          </h2>
        </div>
        <span className="font-mono text-[11px] text-fg-faint">
          {CAMPUS_INFO.location}
        </span>
      </div>

      <div className="scroll-reveal grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="surface-card surface-card-interactive flex flex-col justify-between p-8 lg:col-span-5">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
            Cumulative GPA
          </p>
          <div className="my-8 flex items-baseline">
            <span
              className="font-medium leading-none tracking-[-0.05em] text-fg tabular-nums"
              style={{ fontSize: "clamp(64px, 7.2vw, 112px)" }}
            >
              {CAMPUS_INFO.cgpa}
            </span>
            <span className="ml-1 font-mono text-2xl text-fg-faint">
              {CAMPUS_INFO.cgpaMax}
            </span>
          </div>
          <div>
            <p className="text-[16px] font-medium text-fg">
              {CAMPUS_INFO.institution}
            </p>
            <p className="mt-1 text-[14px] text-fg-muted">
              {CAMPUS_INFO.degree} &middot; {CAMPUS_INFO.expected}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:col-span-7">
          <div className="surface-card surface-card-interactive flex flex-col justify-between p-8">
            <p className="mb-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
              Relevant Coursework
            </p>
            <div className="flex flex-wrap gap-2.5">
              {CAMPUS_INFO.coursework.map((course) => (
                <span
                  key={course}
                  className="rounded-xl border border-line-soft bg-bg px-4 py-2.5 text-[14px] font-medium text-fg transition-colors hover:border-fg/30"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CAMPUS_INFO.schooling.map((item) => (
              <div
                key={item.label}
                className="surface-card surface-card-interactive flex flex-col justify-between p-7"
              >
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-fg-faint">
                  {item.label}
                </span>
                <span className="mt-6 text-5xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums">
                  {item.score}
                </span>
                <span className="mt-2 font-mono text-[10.5px] text-fg-faint">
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
