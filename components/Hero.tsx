"use client";
import { useState, useEffect, useRef } from "react";

const ROLES = [
  "Software Engineer",
  "IT Undergraduate",
];

const MODULES = ["REACT", "JAVA", "NODE.JS", "TYPESCRIPT", "PYTHON", "NESTJS"];

const CODE_LINES = [
  { txt: "// Welcome to my workspace",        cls: "text-muted"     },
  { txt: "import { Developer } from './universe';", cls: "text-body" },
  { txt: "",                                  cls: ""               },
  { txt: "const Portfolio = () => {",         cls: "text-body"      },
  { txt: "  return (",                        cls: "text-body"      },
  { txt: "    <Developer",                    cls: "text-accent-2"  },
  { txt: '      name="Himash Ruwanga"',        cls: "text-accent"    },
  { txt: '      role="Software Engineer"',    cls: "text-accent"    },
  { txt: '      passion="Beyond Boundaries"', cls: "text-accent"    },
  { txt: "    />",                            cls: "text-accent-2"  },
  { txt: "  );",                              cls: "text-body"      },
  { txt: "};",                                cls: "text-body"      },
];

export default function Hero() {
  const [roleIdx, setRoleIdx]   = useState(0);
  const [displayed, setDisplay] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [visLines, setVisLines] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* typing effect */
  useEffect(() => {
    const target = ROLES[roleIdx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < target.length)
      t = setTimeout(() => setDisplay(target.slice(0, displayed.length + 1)), 75);
    else if (!deleting && displayed.length === target.length)
      t = setTimeout(() => setDeleting(true), 2200);
    else if (deleting && displayed.length > 0)
      t = setTimeout(() => setDisplay(displayed.slice(0, -1)), 40);
    else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(t);
  }, [displayed, deleting, roleIdx]);

  /* code panel line-by-line reveal */
  useEffect(() => {
    const iv = setInterval(
      () => setVisLines((n) => (n < CODE_LINES.length ? n + 1 : n)),
      150
    );
    return () => clearInterval(iv);
  }, []);

  /* boot progress bar */
  useEffect(() => {
    progressRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(progressRef.current!); return 100; }
        return p + Math.random() * 4;
      });
    }, 80);
    return () => clearInterval(progressRef.current!);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-line-2) 1px, transparent 1px), linear-gradient(90deg, var(--color-line-2) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      {/* Radial glows */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,255,136,0.05) 0%, transparent 70%)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,212,255,0.04) 0%, transparent 70%)" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ─── Left: text ─────────────────────────────────── */}
          <div className="space-y-6">
            {/* System badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-line bg-surface font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-accent tracking-widest">SYSTEM.KERNEL :: v2.5.0 ONLINE</span>
            </div>

            {/* Name */}
            <div>
              <h1 className="font-mono font-bold leading-tight">
                <span className="block text-body text-3xl sm:text-4xl lg:text-5xl">Hello, I&apos;m</span>
                <span
                  className="block text-4xl sm:text-5xl lg:text-6xl mt-1"
                  style={{
                    background: "linear-gradient(90deg, #ff8c00 0%, #a855f7 55%, #00d4ff 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Himash Ruwanga
                </span>
              </h1>
            </div>

            {/* JSX-style role tag */}
            <div className="flex items-center gap-1 font-mono text-base sm:text-lg">
              <span style={{ color: "var(--color-accent-2)" }}>&lt;</span>
              <span className="text-accent font-semibold">{displayed}</span>
              <span className="text-accent animate-blink">|</span>
              <span style={{ color: "var(--color-accent-2)" }}>/&gt;</span>
            </div>

            {/* Description */}
            <p className="text-muted font-mono text-sm leading-7 max-w-lg">
              Final-year IT undergraduate at{" "}
              <span className="text-accent font-medium">University of Moratuwa</span> passionate about{" "}
              <span className="text-accent-2 font-medium">software engineering</span>, clean code, and problem{" "}
              solving.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              {/* Initialize OS — with progress bar */}
              <a
                href="#projects"
                className="group relative flex items-center gap-3 px-5 py-2.5 rounded-lg border font-mono text-sm overflow-hidden"
                style={{ borderColor: "var(--color-accent)", background: "var(--color-surface)" }}
              >
                <span className="text-accent text-base">▶</span>
                <div className="flex flex-col items-start">
                  <span className="text-bright font-semibold text-xs">Initialize OS</span>
                  <div className="w-28 h-0.5 mt-1 rounded-full overflow-hidden" style={{ background: "var(--color-line)" }}>
                    <div
                      className="h-full rounded-full transition-all duration-100"
                      style={{ width: `${Math.min(100, progress)}%`, background: "var(--color-accent)" }}
                    />
                  </div>
                  <span className="text-muted text-[10px] mt-0.5 font-mono">
                    {progress >= 100 ? "> ready_" : `> sudo boot_gui`}
                  </span>
                </div>
                <svg className="w-3.5 h-3.5 text-muted ml-auto shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>

              {/* Check out GitHub */}
              <a
                href="https://github.com/himashreigns"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border font-mono text-sm transition-all duration-200"
                style={{ borderColor: "var(--color-line)", color: "var(--color-muted)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--color-accent-2)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-accent-2)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--color-line)";
                  (e.currentTarget as HTMLElement).style.color = "var(--color-muted)";
                }}
              >
                <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.92.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                Check out GitHub
              </a>
            </div>

            {/* LOADED_MODULES */}
            <div className="pt-2">
              <span className="text-dim font-mono text-xs tracking-widest">LOADED_MODULES:</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {MODULES.map((m) => (
                  <span
                    key={m}
                    className="px-2.5 py-1 rounded text-xs font-mono border"
                    style={{
                      borderColor: "var(--color-accent)40",
                      color: "var(--color-accent)",
                      background: "var(--color-accent)0d",
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* while(alive) { code() } */}
            <div className="font-mono text-xs" style={{ color: "var(--color-accent)60" }}>
              while(alive) {"{ code() }"}
            </div>
          </div>

          {/* ─── Right: code panel ─────────────────────────── */}
          <div className="hidden lg:block">
            <div
              className="terminal-window animate-float"
              style={{ boxShadow: "0 0 40px rgba(0,255,136,0.06), 0 20px 60px rgba(0,0,0,0.4)" }}
            >
              <div className="terminal-header">
                <div className="terminal-dot" style={{ background: "#ff5f57" }} />
                <div className="terminal-dot" style={{ background: "#febc2e" }} />
                <div className="terminal-dot" style={{ background: "#28c840" }} />
                <span className="ml-3 text-xs font-mono" style={{ color: "var(--color-accent-2)" }}>
                  ● portfolio.tsx
                </span>
              </div>
              <div className="p-5 font-mono text-sm leading-6 min-h-[280px]">
                {CODE_LINES.map((line, i) => (
                  <div
                    key={i}
                    className={`${line.cls} transition-opacity duration-300 ${i < visLines ? "opacity-100" : "opacity-0"}`}
                  >
                    <span className="text-dim select-none mr-4 text-xs">{String(i + 1).padStart(2, "0")}</span>
                    {line.txt || " "}
                  </div>
                ))}
                {visLines >= CODE_LINES.length && (
                  <div className="flex items-center gap-1 mt-3 pt-3 border-t border-line">
                    <span className="text-accent text-xs">▶</span>
                    <span className="text-muted text-xs">Run Profile</span>
                    <span className="ml-4 text-muted text-xs">⊟ View Projects</span>
                  </div>
                )}
              </div>
            </div>

            {/* Scroll hint */}
            <div className="flex flex-col items-center gap-1 mt-6 animate-bounce opacity-50">
              <span className="text-dim text-xs font-mono">scroll down</span>
              <svg className="w-4 h-4 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
