export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t border-line py-8"
      style={{ background: "var(--color-surface)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Left */}
          <div className="font-mono text-xs text-muted text-center sm:text-left">
            <span className="text-accent">$</span> echo &quot;Designed &amp; Built by{" "}
            <span className="text-bright">Himash Ruwanga</span>&quot;
            <br />
            <span className="text-dim mt-1 block">
              Built with{" "}
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-2 hover:glow-cyan transition-all duration-200"
              >
                Next.js
              </a>{" "}
              +{" "}
              <a
                href="https://www.typescriptlang.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-3 hover:glow-purple transition-all duration-200"
              >
                TypeScript
              </a>{" "}
              +{" "}
              <a
                href="https://tailwindcss.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:glow-green transition-all duration-200"
              >
                Tailwind CSS
              </a>
            </span>
          </div>

          {/* Center */}
          <div className="font-mono text-xs text-dim text-center">
            © {year} Himash Ruwanga. All rights reserved.
          </div>

          {/* Right — social + back to top */}
          <div className="flex items-center gap-4">
            {[
              { label: "GitHub",    href: "https://github.com/himashreigns"        },
              { label: "LinkedIn",  href: "https://linkedin.com/in/himash-ruwanga" },
              { label: "Portfolio", href: "http://www.himashruwanga.online/"        },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent font-mono text-xs transition-colors duration-200"
              >
                {s.label}
              </a>
            ))}
            <a
              href="#home"
              className="ml-2 w-8 h-8 rounded border border-line flex items-center justify-center text-muted hover:text-accent hover:border-accent transition-all duration-200"
              aria-label="Back to top"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
