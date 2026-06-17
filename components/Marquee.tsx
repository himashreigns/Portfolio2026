const ITEMS = [
  "while(alive) { code() }",
  "const future = await engineer.build()",
  "git commit -m 'ship it'",
  "npm run make-magic",
  "docker compose up --dreams",
  "SELECT * FROM ideas WHERE implemented = false",
  "kubectl scale --replicas=∞",
  "ssh root@production # living dangerously",
  "while(alive) { code() }",
  "const future = await engineer.build()",
  "git commit -m 'ship it'",
  "npm run make-magic",
  "docker compose up --dreams",
  "SELECT * FROM ideas WHERE implemented = false",
  "kubectl scale --replicas=∞",
  "ssh root@production # living dangerously",
];

export default function Marquee() {
  return (
    <div
      className="py-3 overflow-hidden border-y"
      style={{ borderColor: "var(--color-line)", background: "var(--color-surface)" }}
    >
      <div className="flex whitespace-nowrap">
        {/* Two identical sets for seamless loop */}
        <span className="animate-marquee flex shrink-0 gap-0">
          {ITEMS.map((item, i) => (
            <span key={i} className="font-mono text-xs text-muted mx-6">
              <span style={{ color: "var(--color-accent)" }}>$</span> {item}
            </span>
          ))}
        </span>
        <span className="animate-marquee2 flex shrink-0 gap-0" aria-hidden="true">
          {ITEMS.map((item, i) => (
            <span key={i} className="font-mono text-xs text-muted mx-6">
              <span style={{ color: "var(--color-accent)" }}>$</span> {item}
            </span>
          ))}
        </span>
      </div>
    </div>
  );
}
