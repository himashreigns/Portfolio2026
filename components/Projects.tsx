"use client";
import { useEffect, useRef } from "react";

const projects = [
  {
    number: "01",
    title: "Medichive – Healthcare Management System",
    description:
      "Comprehensive doctor channeling system as a healthcare management web application, optimizing patient-doctor interactions and appointment scheduling. Built as a team project.",
    stack: ["ReactJS", "NestJS", "MySQL"],
    color: "var(--color-accent)",
    github: "https://github.com/himashreigns",
    live: "https://www.linkedin.com/posts/himash-ruwanga/medichive",
    featured: true,
    stats: "Team project · Full-stack web app",
  },
  {
    number: "02",
    title: "AgroPredict – AI Agricultural Price Forecasting",
    description:
      "AI-based forecasting system to predict vegetable and fruit prices in Sri Lanka using historical market data (2019–2025). Features SHAP-based explainability and interactive dashboards.",
    stack: ["Python", "LightGBM", "SHAP", "FastAPI", "React", "Vite", "Plotly"],
    color: "var(--color-accent-2)",
    github: "https://github.com/himashreigns/AgroPredict",
    live: null,
    featured: true,
    stats: "AI/ML project · 6 years of market data",
  },
  {
    number: "03",
    title: "Legacy Estate – Real Estate Web App",
    description:
      "MERN stack-based real estate web app with user authentication, property search filters, and interactive maps using Google Maps API. Focuses on responsive design and seamless UX.",
    stack: ["MongoDB", "Express", "React", "Node.js", "Google Maps API"],
    color: "var(--color-accent-3)",
    github: "https://github.com/himashreigns/realEstate",
    live: null,
    featured: false,
    stats: "Ongoing · Full-stack MERN",
  },
  {
    number: "04",
    title: "Ceylon Fitness – POS System",
    description:
      "Stand-alone point-of-sale system tailored for a supplement store, streamlining sales processes and enhancing inventory management.",
    stack: ["Java", "JavaFX", "Scene Builder", "MySQL"],
    color: "var(--color-accent-yellow)",
    github: "https://github.com/himashreigns",
    live: "https://www.linkedin.com/posts/himash-ruwanga/ceylonfitness",
    featured: false,
    stats: "Individual project · Desktop app",
  },
];

function ExternalIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.92.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd" />
    </svg>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.08 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 relative"
      style={{ background: "var(--color-surface)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-4">
          <span className="text-accent font-mono text-sm font-semibold">05.</span>
          <h2 className="text-bright font-bold text-2xl sm:text-3xl font-mono">Projects.repo</h2>
          <div className="flex-1 h-px bg-line ml-2 max-w-xs" />
        </div>
        <p className="reveal text-muted font-mono text-sm mb-12">
          <span className="text-dim">// </span>gh repo list --visibility=public --limit=4
        </p>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((p) => (
            <div
              key={p.number}
              className="reveal group bg-base border border-line rounded-xl overflow-hidden transition-all duration-300 flex flex-col"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = p.color;
                (e.currentTarget as HTMLElement).style.boxShadow = `0 0 24px ${p.color}18, 0 8px 32px rgba(0,0,0,0.3)`;
                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "";
                (e.currentTarget as HTMLElement).style.boxShadow = "";
                (e.currentTarget as HTMLElement).style.transform = "";
              }}
            >
              {/* Card header */}
              <div className="px-5 py-3 border-b border-line bg-surface flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span style={{ color: p.color }}>#{p.number}</span>
                  <span className="text-dim">repo</span>
                </div>
                {p.featured && (
                  <span
                    className="px-2 py-0.5 rounded text-xs font-mono"
                    style={{ color: p.color, background: `${p.color}15`, border: `1px solid ${p.color}40` }}
                  >
                    featured
                  </span>
                )}
              </div>

              <div className="p-5 flex flex-col flex-1">
                {/* Title & links */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="text-bright font-semibold font-mono text-base group-hover:transition-colors" style={{}}>
                    {p.title}
                  </h3>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-bright transition-colors"
                      aria-label="GitHub"
                    >
                      <GithubIcon />
                    </a>
                    {p.live && (
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors"
                        style={{ color: p.color }}
                        aria-label="Live demo"
                      >
                        <ExternalIcon />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted text-sm font-mono leading-6 flex-1 mb-4">
                  {p.description}
                </p>

                {/* Stats */}
                <div className="text-xs font-mono mb-4" style={{ color: p.color }}>
                  <span className="text-dim">// </span>{p.stats}
                </div>

                {/* Stack */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-line">
                  {p.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-xs font-mono rounded transition-colors"
                      style={{
                        color: p.color,
                        background: `${p.color}0e`,
                        border: `1px solid ${p.color}25`,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all link */}
        <div className="reveal text-center mt-10">
          <a
            href="https://github.com/himashreigns"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-accent hover:glow-green font-mono text-sm transition-all duration-200 group border border-line hover:border-accent rounded-lg px-5 py-2.5"
          >
            <GithubIcon />
            View all projects on GitHub
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
