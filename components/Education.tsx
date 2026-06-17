"use client";
import { useEffect, useRef } from "react";

const education = [
  {
    institution: "University of Moratuwa",
    degree: "BSc (Hons) in Information Technology",
    period: "2022 May — Present",
    branch: "HEAD → degree",
    hash: "d4e9b1c",
    type: "undergraduate",
    color: "var(--color-accent)",
    bullets: [
      "Current GPA: 3.52 — Dean's List in L2S1 (3.90) and L2S2 (3.85)",
      "Year 4 Semester 2 — final year of the IT degree programme",
    ],
    tags: ["Java", "Python", "React", "NestJS", "MySQL", "Docker", "AWS"],
  },
  {
    institution: "IJSE — Institute Of Software Engineering",
    degree: "CAME — Certified AL & ML Engineer",
    period: "2025 Nov — Present",
    branch: "HEAD → certification",
    hash: "f2a7c3e",
    type: "certification",
    color: "var(--color-accent-2)",
    bullets: [
      "Python for Machine Learning, Linear Algebra, Probability & Statistics",
      "Regression, Classification, Clustering, Deep Learning, Neural Networks",
      "Production ML Systems",
    ],
    tags: ["Python", "Scikit-learn", "PyTorch", "MLflow", "Numpy", "Pandas"],
  },
];

export default function Education() {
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
    <section id="education" ref={sectionRef} className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="reveal flex items-center gap-3 mb-4">
          <span className="text-accent font-mono text-sm font-semibold">03.</span>
          <h2 className="text-bright font-bold text-2xl sm:text-3xl font-mono">Education.log</h2>
          <div className="flex-1 h-px bg-line ml-2 max-w-xs" />
        </div>
        <p className="reveal text-muted font-mono text-sm mb-14">
          <span className="text-dim">// </span>
          git log --all --oneline --graph --author=&quot;himash&quot; --grep=&quot;education&quot;
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu) => (
            <div
              key={edu.hash}
              className="reveal bg-surface border border-line rounded-xl overflow-hidden transition-all duration-300"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = edu.color;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 20px ${edu.color}18`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "";
                (e.currentTarget as HTMLElement).style.boxShadow = "";
              }}
            >
              {/* Card header */}
              <div className="px-4 py-2.5 border-b border-line bg-surface-2 flex flex-wrap items-center gap-2 font-mono text-xs">
                <span style={{ color: edu.color }}>{edu.hash}</span>
                <span
                  className="px-1.5 py-0.5 rounded text-[10px]"
                  style={{ background: `${edu.color}18`, color: edu.color, border: `1px solid ${edu.color}40` }}
                >
                  {edu.branch}
                </span>
                <span className="ml-auto text-dim">{edu.type}</span>
              </div>

              <div className="p-5">
                {/* Degree + Institution */}
                <h3 className="text-bright font-semibold font-mono text-sm mb-0.5">{edu.degree}</h3>
                <p className="font-mono text-xs mb-1" style={{ color: edu.color }}>@ {edu.institution}</p>

                {/* Period badge */}
                <div className="flex items-center gap-1.5 mb-4">
                  <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: edu.color }}>
                    <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth={2} />
                    <path strokeLinecap="round" strokeWidth={2} d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                  <span className="font-mono text-[11px] text-muted">{edu.period}</span>
                </div>

                {/* Bullets */}
                <ul className="space-y-1.5 mb-4">
                  {edu.bullets.map((b, bi) => (
                    <li key={bi} className="flex items-start gap-2 text-body text-xs font-mono leading-5">
                      <span className="mt-0.5 shrink-0" style={{ color: edu.color }}>▸</span>
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-line">
                  {edu.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] font-mono rounded"
                      style={{ color: edu.color, background: `${edu.color}10`, border: `1px solid ${edu.color}25` }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
