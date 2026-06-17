"use client";
import { useEffect, useRef } from "react";

const experiences = [
  {
    company: "4 Axis Solutions (PVT) LTD",
    role: "Intern QA Engineer",
    period: "2025-03 — 2025-08",
    branch: "HEAD → main",
    hash: "a3f8c2d",
    type: "internship",
    color: "var(--color-accent)",
    insertions: 95,
    deletions: 8,
    filesChanged: 10,
    bullets: [
      "Experience in manual testing of Android and web applications, including functional and UI validation",
      "Created and executed test cases, test plans, and reported defects using standard QA processes",
      "Exposure to automation testing tools and frameworks to support test execution and regression testing",
    ],
    stack: ["Playwright", "Selenium", "Android Testing", "Web Testing", "Manual QA"],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="reveal flex items-center gap-3 mb-4">
          <span className="text-accent font-mono text-sm font-semibold">04.</span>
          <h2 className="text-bright font-bold text-2xl sm:text-3xl font-mono">Experience.log</h2>
          <div className="flex-1 h-px bg-line ml-2 max-w-xs" />
        </div>
        <p className="reveal text-muted font-mono text-sm mb-14">
          <span className="text-dim">// </span>
          git log --all --oneline --graph --author=&quot;himash&quot;
        </p>

        {/* ── Alternating timeline ── */}
        <div className="relative">

          {/* Center spine — visible on md+ */}
          <div
            className="absolute left-1/2 -translate-x-px top-0 bottom-0 w-px hidden md:block"
            style={{
              background: "linear-gradient(to bottom, var(--color-accent), var(--color-accent-2), var(--color-accent-3), transparent)",
            }}
          />

          <div className="space-y-16">
            {experiences.map((exp, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={i} className="reveal relative">

                  {/* Timeline node (center) */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-6 w-7 h-7 rounded-full border-2 items-center justify-center font-mono text-xs hidden md:flex z-10"
                    style={{
                      borderColor: exp.color,
                      background: "var(--color-base)",
                      color: exp.color,
                      boxShadow: `0 0 12px ${exp.color}50`,
                    }}
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth={2}/>
                      <path strokeLinecap="round" strokeWidth={2} d="M16 2v4M8 2v4M3 10h18"/>
                    </svg>
                  </div>

                  {/* Grid: left card | center | right date  OR  left date | center | right card */}
                  <div className="grid md:grid-cols-[1fr_60px_1fr] gap-4 items-center">

                    {/* Left slot */}
                    <div className={isLeft ? "md:block" : "md:flex md:justify-end"}>
                      {isLeft ? (
                        <ExpCard exp={exp} />
                      ) : (
                        <DateBadge period={exp.period} branch={exp.branch} color={exp.color} align="right" />
                      )}
                    </div>

                    {/* Center spacer */}
                    <div className="hidden md:block" />

                    {/* Right slot */}
                    <div className={!isLeft ? "md:block" : "md:flex"}>
                      {!isLeft ? (
                        <ExpCard exp={exp} />
                      ) : (
                        <DateBadge period={exp.period} branch={exp.branch} color={exp.color} align="left" />
                      )}
                    </div>
                  </div>

                  {/* Mobile: always full-width */}
                  <div className="md:hidden mt-3">
                    <DateBadge period={exp.period} branch={exp.branch} color={exp.color} align="left" />
                  </div>
                </div>
              );
            })}

            {/* Initial commit footer */}
            <div className="reveal relative flex flex-col items-center gap-2 pt-4">
              <div
                className="w-px h-8"
                style={{ background: "linear-gradient(to bottom, var(--color-accent-3), transparent)" }}
              />
              <div
                className="flex items-center gap-2 px-4 py-2 rounded-full border font-mono text-xs"
                style={{
                  borderColor: "var(--color-line-2)",
                  background: "var(--color-surface)",
                  color: "var(--color-muted)",
                }}
              >
                <span style={{ color: "var(--color-accent)" }}>⊡-○</span>
                Initial Commit (Hello World)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Sub-components ─────────────────────────────────────────── */
type Exp = typeof experiences[number];

function ExpCard({ exp }: { exp: Exp }) {
  return (
    <div
      className="bg-surface border border-line rounded-xl overflow-hidden transition-all duration-300"
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = exp.color;
        (e.currentTarget as HTMLElement).style.boxShadow  = `0 0 20px ${exp.color}18`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "";
        (e.currentTarget as HTMLElement).style.boxShadow  = "";
      }}
    >
      {/* Commit hash header */}
      <div className="px-4 py-2.5 border-b border-line bg-surface-2 flex flex-wrap items-center gap-2 font-mono text-xs">
        <span style={{ color: exp.color }}>{exp.hash}</span>
        <span
          className="px-1.5 py-0.5 rounded text-[10px]"
          style={{ background: `${exp.color}18`, color: exp.color, border: `1px solid ${exp.color}40` }}
        >
          {exp.branch}
        </span>
        <span className="ml-auto text-dim">{exp.type}</span>
      </div>

      <div className="p-5">
        {/* Role + Company */}
        <h3 className="text-bright font-semibold font-mono text-sm mb-0.5">{exp.role}</h3>
        <p className="font-mono text-xs mb-4" style={{ color: exp.color }}>@ {exp.company}</p>

        {/* Bullets */}
        <ul className="space-y-1.5 mb-4">
          {exp.bullets.map((b, bi) => (
            <li key={bi} className="flex items-start gap-2 text-body text-xs font-mono leading-5">
              <span className="mt-0.5 shrink-0" style={{ color: exp.color }}>▸</span>
              {b}
            </li>
          ))}
        </ul>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 py-3 border-t border-b border-line mb-3">
          {exp.stack.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 text-[10px] font-mono rounded"
              style={{ color: exp.color, background: `${exp.color}10`, border: `1px solid ${exp.color}25` }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* git diff stats */}
        <div className="flex items-center gap-3 font-mono text-xs text-muted">
          <span>📄 {exp.filesChanged} files changed</span>
          <span className="text-green-400 font-semibold">+{exp.insertions} insertions</span>
          <span className="text-red-400 font-semibold">-{exp.deletions} deletions</span>
        </div>
      </div>
    </div>
  );
}

function DateBadge({
  period, branch, color, align,
}: { period: string; branch: string; color: string; align: "left" | "right" }) {
  return (
    <div className={`hidden md:flex flex-col gap-1 font-mono text-xs ${align === "right" ? "items-end text-right" : "items-start"}`}>
      <div
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border"
        style={{ borderColor: color, color, background: `${color}10` }}
      >
        <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth={2}/>
          <path strokeLinecap="round" strokeWidth={2} d="M16 2v4M8 2v4M3 10h18"/>
        </svg>
        {period}
      </div>
    </div>
  );
}
