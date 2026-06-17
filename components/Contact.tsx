"use client";
import { useEffect, useRef, useState } from "react";

const contactInfo = [
  { key: "email", val: "himashreigns@gmail.com", href: "mailto:himashreigns@gmail.com" },
  { key: "github", val: "@himashreigns", href: "https://github.com/himashreigns" },
  { key: "linkedin", val: "in/himash-ruwanga", href: "https://linkedin.com/in/himash-ruwanga" },
  { key: "phone", val: "+94770191680", href: "tel:+94770191680" },
  { key: "location", val: "Galle, Sri Lanka", href: null },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setStatus("idle"), 4000);
  };

  const inputClass =
    "w-full bg-base border border-line rounded-lg px-4 py-2.5 text-body font-mono text-sm focus:outline-none focus:border-accent focus:ring-1 transition-all duration-200 placeholder:text-dim";

  return (
    <section id="contact" ref={sectionRef} className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="reveal flex items-center gap-3 mb-4">
          <span className="text-accent font-mono text-sm font-semibold">06.</span>
          <h2 className="text-bright font-bold text-2xl sm:text-3xl font-mono">Contact.exe</h2>
          <div className="flex-1 h-px bg-line ml-2 max-w-xs" />
        </div>
        <p className="reveal text-muted font-mono text-sm mb-12">
          <span className="text-dim">// </span>./contact --send-message &quot;let&apos;s build something great&quot;
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — contact info */}
          <div className="reveal space-y-6">
            <div>
              <h3 className="text-bright font-semibold font-mono text-lg mb-2">
                Let&apos;s work together
              </h3>
              <p className="text-muted font-mono text-sm leading-7">
                I&apos;m always interested in hearing about new opportunities, interesting
                projects, or just a chat about technology. My inbox is open!
              </p>
            </div>

            {/* JSON contact card */}
            <div className="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot" style={{ background: "#ff5f57" }} />
                <div className="terminal-dot" style={{ background: "#febc2e" }} />
                <div className="terminal-dot" style={{ background: "#28c840" }} />
                <span className="ml-3 text-xs text-muted font-mono">contact.json</span>
              </div>
              <div className="p-5 font-mono text-sm">
                <span className="text-body">{"{"}</span>
                <div className="ml-6 space-y-1.5 my-2">
                  {contactInfo.map(({ key, val, href }) => (
                    <div key={key} className="flex items-center gap-2 flex-wrap">
                      <span className="text-accent-2">&quot;{key}&quot;</span>
                      <span className="text-body">:</span>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("mailto") ? undefined : "_blank"}
                          rel="noopener noreferrer"
                          className="text-accent hover:glow-green transition-all duration-200"
                        >
                          &quot;{val}&quot;
                        </a>
                      ) : (
                        <span className="text-accent">&quot;{val}&quot;</span>
                      )}
                    </div>
                  ))}
                </div>
                <span className="text-body">{"}"}</span>
              </div>
            </div>

            {/* Response time note */}
            <div className="flex items-center gap-2 text-xs font-mono text-muted">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Usually responds within 24 hours
            </div>
          </div>

          {/* Right — contact form */}
          <div className="reveal">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="terminal-window">
                <div className="terminal-header">
                  <div className="terminal-dot" style={{ background: "#ff5f57" }} />
                  <div className="terminal-dot" style={{ background: "#febc2e" }} />
                  <div className="terminal-dot" style={{ background: "#28c840" }} />
                  <span className="ml-3 text-xs text-muted font-mono">new-message.sh</span>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-muted text-xs font-mono mb-1.5">
                        <span className="text-accent">$</span> name
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className={inputClass}
                        style={{ ["--tw-ring-color" as string]: "var(--color-accent)" }}
                      />
                    </div>
                    <div>
                      <label className="block text-muted text-xs font-mono mb-1.5">
                        <span className="text-accent">$</span> email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-muted text-xs font-mono mb-1.5">
                      <span className="text-accent">$</span> subject
                    </label>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Let's collaborate on..."
                      required
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className="block text-muted text-xs font-mono mb-1.5">
                      <span className="text-accent">$</span> message
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Hi Himash, I'd love to discuss..."
                      required
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending" || status === "sent"}
                    className="w-full py-2.5 rounded-lg font-mono font-semibold text-sm transition-all duration-300 relative overflow-hidden group"
                    style={{
                      background: status === "sent"
                        ? "var(--color-accent)"
                        : "transparent",
                      border: "1px solid var(--color-accent)",
                      color: status === "sent" ? "var(--color-base)" : "var(--color-accent)",
                    }}
                  >
                    <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-300 opacity-0 group-hover:opacity-100" />
                    <span className="relative z-10 group-hover:text-base transition-colors duration-300">
                      {status === "sending" && "Sending..."}
                      {status === "sent" && "✓ Message sent!"}
                      {status === "error" && "✗ Error — try again"}
                      {status === "idle" && "./send-message.sh"}
                    </span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
