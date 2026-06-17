"use client";
import { useEffect, useRef } from "react";
import SkillsGlobe from "./SkillsGlobe";

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{ background: "var(--color-surface)" }}
    >
      {/* Faint dot-grid bg */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, var(--color-accent) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className="reveal flex items-center gap-3 mb-3">
          <span className="text-accent font-mono text-sm font-semibold">02.</span>
          <h2 className="text-bright font-bold text-2xl sm:text-3xl font-mono">
            # Skills.json
          </h2>
          <div className="flex-1 h-px bg-line ml-2 max-w-xs" />
        </div>
        <p className="reveal text-muted font-mono text-sm mb-10">
          <span className="text-dim">// </span>Drag the sphere to explore my tech universe
        </p>

        {/* 3-D Globe */}
        <div className="reveal">
          <SkillsGlobe />
        </div>

        {/* Category legend below globe */}
        <div className="reveal grid grid-cols-2 sm:grid-cols-4 gap-3 mt-10">
          {[
            { label: "Frontend",    color: "#61dafb", items: "React.js · Next.js · TypeScript · HTML/CSS"   },
            { label: "Backend",     color: "#68a063", items: "Java · NestJS · Node.js · Python"              },
            { label: "Database",    color: "#47a248", items: "MySQL · MSSQL · MongoDB"                       },
            { label: "DevOps & QA", color: "#ff9900", items: "AWS · Azure · Docker · Playwright · Selenium" },
          ].map((cat) => (
            <div
              key={cat.label}
              className="bg-base border border-line rounded-lg p-4 group hover:border-opacity-60 transition-all duration-300"
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = cat.color; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = ""; }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                <span className="text-bright text-xs font-mono font-semibold">{cat.label}</span>
              </div>
              <p className="text-muted text-xs font-mono leading-5">{cat.items}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
