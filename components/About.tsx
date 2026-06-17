"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.12 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section heading — matches reference style */}
        <div className="reveal flex items-center gap-3 mb-12">
          <span className="text-accent font-mono text-base">
            <span className="text-accent-2">&gt;_</span>
          </span>
          <h2 className="text-bright font-bold text-2xl sm:text-3xl font-mono">
            # About.system
          </h2>
          <div className="flex-1 h-px bg-line ml-2 max-w-xs" />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* ── Left: profile card ── */}
          <div className="reveal">
            <div
              className="rounded-2xl border p-6 space-y-5"
              style={{
                background: "var(--color-surface)",
                borderColor: "var(--color-accent-2)40",
                boxShadow: "0 0 30px rgba(0,212,255,0.05)",
              }}
            >
              {/* Avatar */}
              <div className="flex justify-center">
                <div className="relative">
                  <div
                    className="w-32 h-32 rounded-full border-2 overflow-hidden"
                    style={{
                      borderColor: "var(--color-accent-2)",
                      boxShadow: "0 0 24px rgba(0,212,255,0.2)",
                    }}
                  >
                    <Image
                      src="/himash.png"
                      alt="Himash Ruwanga"
                      width={128}
                      height={128}
                      className="w-full h-full object-cover object-top"
                      priority
                    />
                  </div>
                  {/* Online dot */}
                  <span
                    className="absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 animate-pulse"
                    style={{ background: "var(--color-accent)", borderColor: "var(--color-surface)" }}
                  />
                </div>
              </div>

              {/* Fields — OPERATOR / ROLE / LOCATION / STATUS */}
              <div className="space-y-3 font-mono text-sm">
                {[
                  { key: "OPERATOR", val: "HIMASH RUWANGA",             valColor: "var(--color-accent)"   },
                  { key: "ROLE",     val: "SOFTWARE_ENGINEER",           valColor: "var(--color-accent-2)" },
                  { key: "LOCATION", val: "Galle, Sri Lanka",           valColor: "var(--color-body)"     },
                  { key: "STATUS",   val: null,                          valColor: ""                     },
                ].map(({ key, val, valColor }) => (
                  <div key={key} className="flex items-center justify-between gap-4 border-b border-line pb-2">
                    <span className="text-muted text-xs tracking-widest">{key}</span>
                    {key === "STATUS" ? (
                      <span
                        className="px-3 py-0.5 rounded text-xs font-semibold tracking-widest border"
                        style={{
                          color: "var(--color-accent)",
                          borderColor: "var(--color-accent)",
                          background: "var(--color-accent)15",
                        }}
                      >
                        OPEN
                      </span>
                    ) : (
                      <span className="font-semibold text-right text-xs" style={{ color: valColor }}>
                        {val}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Social links */}
              <div className="flex justify-center gap-3 pt-1">
                {[
                  { label: "GitHub",    href: "https://github.com/himashreigns",          c: "var(--color-accent)"   },
                  { label: "LinkedIn",  href: "https://linkedin.com/in/himash-ruwanga",   c: "var(--color-accent-2)" },
                  { label: "Portfolio", href: "http://www.himashruwanga.online/",          c: "var(--color-accent-3)" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted text-xs font-mono px-3 py-1 rounded border border-line transition-all duration-200"
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.color = s.c;
                      (e.currentTarget as HTMLElement).style.borderColor = s.c;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.color = "";
                      (e.currentTarget as HTMLElement).style.borderColor = "";
                    }}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Right: terminal bio ── */}
          <div className="reveal space-y-5">
            {/* user_profile.log header */}
            <div className="flex items-center gap-2 font-mono text-xs text-muted mb-1">
              <span className="text-accent">&gt;_</span>
              <span>user_profile.log</span>
            </div>

            {/* whoami block */}
            <div
              className="rounded-xl border p-5 font-mono text-sm leading-7 space-y-2"
              style={{ background: "var(--color-surface)", borderColor: "var(--color-line)" }}
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-accent-3">→</span>
                <span className="text-accent-2 font-semibold">whoami</span>
              </div>
              <p className="text-body text-sm leading-7">
                Final-year IT undergraduate with a strong passion for{" "}
                <span className="text-accent font-medium">software engineering</span> and{" "}
                <span className="text-accent-2 font-medium">problem-solving</span>. Experienced in{" "}
                full-stack web development and building practical software solutions using modern technologies.
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "</>",label: "PROJECTS",  val: "6+",   unit: "DEP" },
                { icon: "🏆", label: "AWARDS",    val: "5+",   unit: "ACH" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border p-4 text-center font-mono group transition-all duration-300"
                  style={{ background: "var(--color-surface)", borderColor: "var(--color-line)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "var(--color-accent)";
                    (e.currentTarget as HTMLElement).style.boxShadow = "0 0 12px rgba(0,255,136,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = "";
                    (e.currentTarget as HTMLElement).style.boxShadow = "";
                  }}
                >
                  <div className="text-accent text-xs mb-1 opacity-60">{s.icon}</div>
                  <div className="text-muted text-[10px] tracking-widest mb-1">{s.label}</div>
                  <div className="text-bright text-xl font-bold">
                    {s.val}
                    <span className="text-accent text-xs ml-1">{s.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
