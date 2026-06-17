"use client";
import { useEffect, useRef } from "react";

const SKILLS = [
  { name: "React",       color: "#61dafb", abbr: "⚛"   },
  { name: "Java",        color: "#f89820", abbr: "☕"  },
  { name: "TypeScript",  color: "#3178c6", abbr: "TS"  },
  { name: "Python",      color: "#ffd43b", abbr: "Py"  },
  { name: "Node.js",     color: "#68a063", abbr: "⬡"   },
  { name: "NestJS",      color: "#e0234e", abbr: "N"   },
  { name: "Docker",      color: "#0db7ed", abbr: "🐳"  },
  { name: "AWS",         color: "#ff9900", abbr: "AWS" },
  { name: "Next.js",     color: "#ffffff", abbr: "▲"   },
  { name: "MongoDB",     color: "#47a248", abbr: "🍃"  },
  { name: "MySQL",       color: "#00758f", abbr: "SQL" },
  { name: "Azure",       color: "#0078d4", abbr: "Az"  },
  { name: "Linux",       color: "#fcc624", abbr: "🐧"  },
  { name: "Playwright",  color: "#2ead33", abbr: "PW"  },
  { name: "Selenium",    color: "#43b02a", abbr: "Se"  },
  { name: "PyTorch",     color: "#ee4c2c", abbr: "Pt"  },
  { name: "Scikit-learn",color: "#f7931e", abbr: "Sk"  },
  { name: "React Native",color: "#61dafb", abbr: "RN"  },
  { name: "Git",         color: "#f05032", abbr: "Git" },
  { name: "JavaScript",  color: "#f7df1e", abbr: "JS"  },
];

type Vec3 = { x: number; y: number; z: number };

/* Fibonacci sphere — evenly distributes N points on unit sphere */
function fibSphere(n: number): Vec3[] {
  const pts: Vec3[] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = phi * i;
    pts.push({ x: r * Math.cos(theta), y, z: r * Math.sin(theta) });
  }
  return pts;
}

/* Rotate point around Y then X */
function rotate(p: Vec3, rx: number, ry: number): Vec3 {
  // Y-axis rotation
  const x1 = p.x * Math.cos(ry) + p.z * Math.sin(ry);
  const z1 = -p.x * Math.sin(ry) + p.z * Math.cos(ry);
  // X-axis rotation
  const y2 = p.y * Math.cos(rx) - z1 * Math.sin(rx);
  const z2 = p.y * Math.sin(rx) + z1 * Math.cos(rx);
  return { x: x1, y: y2, z: z2 };
}

/* Build icosahedron edges for geodesic wireframe */
function buildGeodesic(subdivisions: number) {
  const t = (1 + Math.sqrt(5)) / 2;
  const rawVerts: Vec3[] = [
    { x: -1, y:  t, z:  0 }, { x:  1, y:  t, z:  0 },
    { x: -1, y: -t, z:  0 }, { x:  1, y: -t, z:  0 },
    { x:  0, y: -1, z:  t }, { x:  0, y:  1, z:  t },
    { x:  0, y: -1, z: -t }, { x:  0, y:  1, z: -t },
    { x:  t, y:  0, z: -1 }, { x:  t, y:  0, z:  1 },
    { x: -t, y:  0, z: -1 }, { x: -t, y:  0, z:  1 },
  ].map((v) => { const l = Math.hypot(v.x, v.y, v.z); return { x: v.x/l, y: v.y/l, z: v.z/l }; });

  let faces: [number, number, number][] = [
    [0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],
    [1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],
    [3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],
    [4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1],
  ];
  let verts = rawVerts.slice();

  for (let s = 0; s < subdivisions; s++) {
    const next: [number, number, number][] = [];
    const cache = new Map<string, number>();
    const mid = (a: number, b: number) => {
      const key = a < b ? `${a}_${b}` : `${b}_${a}`;
      if (cache.has(key)) return cache.get(key)!;
      const v = verts[a], w = verts[b];
      const l = Math.hypot(v.x+w.x, v.y+w.y, v.z+w.z);
      verts.push({ x:(v.x+w.x)/l, y:(v.y+w.y)/l, z:(v.z+w.z)/l });
      const idx = verts.length - 1;
      cache.set(key, idx);
      return idx;
    };
    for (const [a, b, c] of faces) {
      const ab = mid(a,b), bc = mid(b,c), ca = mid(c,a);
      next.push([a,ab,ca],[b,bc,ab],[c,ca,bc],[ab,bc,ca]);
    }
    faces = next;
  }

  /* deduplicate edges */
  const edgeSet = new Set<string>();
  const edges: [number, number][] = [];
  for (const [a, b, c] of faces) {
    for (const [p, q] of [[a,b],[b,c],[c,a]] as [number,number][]) {
      const key = p < q ? `${p}_${q}` : `${q}_${p}`;
      if (!edgeSet.has(key)) { edgeSet.add(key); edges.push([p,q]); }
    }
  }
  return { verts, edges };
}

const GEO = buildGeodesic(1); // 1 subdivision → nice geodesic mesh
const BASE_POS = fibSphere(SKILLS.length);

export default function SkillsGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const labelsRef    = useRef<HTMLDivElement>(null);
  const animRef      = useRef(0);
  const rot          = useRef({ x: 0.25, y: 0 });
  const drag         = useRef({ active: false, lx: 0, ly: 0, vx: 0, vy: 0 });

  useEffect(() => {
    const canvas    = canvasRef.current!;
    const labels    = labelsRef.current!;
    const container = containerRef.current!;
    const ctx       = canvas.getContext("2d")!;

    /* ── resize ── */
    const resize = () => {
      const size = Math.min(container.clientWidth, 600);
      canvas.width  = size;
      canvas.height = size;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    /* ── draw geodesic wireframe ── */
    const drawWire = () => {
      const W = canvas.width, H = canvas.height;
      const R = W * 0.36;
      const cx = W / 2, cy = H / 2;
      const { x: rx, y: ry } = rot.current;

      ctx.clearRect(0, 0, W, H);

      for (const [ai, bi] of GEO.edges) {
        const ra = rotate(GEO.verts[ai], rx, ry);
        const rb = rotate(GEO.verts[bi], rx, ry);
        /* depth-based opacity — back edges fade out */
        const avgZ = (ra.z + rb.z) / 2;
        const alpha = 0.06 + Math.max(0, avgZ) * 0.18;
        ctx.beginPath();
        ctx.moveTo(cx + ra.x * R, cy + ra.y * R);
        ctx.lineTo(cx + rb.x * R, cy + rb.y * R);
        ctx.strokeStyle = `rgba(200, 90, 20, ${alpha})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    };

    /* ── position skill labels ── */
    const updateLabels = () => {
      const W = canvas.width, H = canvas.height;
      const R = W * 0.36;
      const cx = W / 2, cy = H / 2;
      const { x: rx, y: ry } = rot.current;
      const els = labels.children;

      for (let i = 0; i < SKILLS.length; i++) {
        const rp = rotate(BASE_POS[i], rx, ry);
        const sx  = cx + rp.x * R;
        const sy  = cy + rp.y * R;
        const depth  = (rp.z + 1) / 2;           // 0..1
        const scale  = 0.55 + depth * 0.65;       // 0.55..1.2
        const opacity = 0.2 + depth * 0.8;        // 0.2..1.0
        const el = els[i] as HTMLElement;
        if (!el) continue;
        el.style.transform = `translate(-50%,-50%) translate(${sx}px,${sy}px) scale(${scale})`;
        el.style.opacity   = String(opacity.toFixed(3));
        el.style.zIndex    = String(Math.round(depth * 100));
      }
    };

    /* ── animation loop ── */
    const frame = () => {
      const d = drag.current;
      if (!d.active) {
        rot.current.y += 0.004;
        if (Math.abs(d.vx) > 0.0005) { rot.current.y += d.vx; d.vx *= 0.92; }
        if (Math.abs(d.vy) > 0.0005) { rot.current.x += d.vy; d.vy *= 0.92; }
      }
      drawWire();
      updateLabels();
      animRef.current = requestAnimationFrame(frame);
    };
    frame();

    /* ── pointer events ── */
    const onDown = (e: PointerEvent) => {
      drag.current = { active: true, lx: e.clientX, ly: e.clientY, vx: 0, vy: 0 };
      container.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!drag.current.active) return;
      const dx = (e.clientX - drag.current.lx) * 0.006;
      const dy = (e.clientY - drag.current.ly) * 0.006;
      rot.current.y += dx;
      rot.current.x += dy;
      drag.current.vx = dx;
      drag.current.vy = dy;
      drag.current.lx = e.clientX;
      drag.current.ly = e.clientY;
    };
    const onUp = () => { drag.current.active = false; };

    container.addEventListener("pointerdown",  onDown);
    container.addEventListener("pointermove",  onMove);
    container.addEventListener("pointerup",    onUp);
    container.addEventListener("pointercancel",onUp);

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
      container.removeEventListener("pointerdown",  onDown);
      container.removeEventListener("pointermove",  onMove);
      container.removeEventListener("pointerup",    onUp);
      container.removeEventListener("pointercancel",onUp);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[600px] mx-auto cursor-grab active:cursor-grabbing select-none"
      style={{ aspectRatio: "1" }}
    >
      {/* Wireframe canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Skill labels — positioned by JS each frame */}
      <div ref={labelsRef} className="absolute inset-0 pointer-events-none">
        {SKILLS.map((sk) => (
          <div
            key={sk.name}
            className="absolute top-0 left-0 flex flex-col items-center gap-1"
            style={{ willChange: "transform, opacity" }}
          >
            {/* Icon badge */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-base font-bold border"
              style={{
                background: `${sk.color}18`,
                borderColor: `${sk.color}55`,
                color: sk.color,
                boxShadow: `0 0 8px ${sk.color}30`,
              }}
            >
              {sk.abbr}
            </div>
            {/* Label */}
            <span
              className="text-[10px] font-mono whitespace-nowrap"
              style={{ color: sk.color, textShadow: `0 0 6px ${sk.color}60` }}
            >
              {sk.name}
            </span>
          </div>
        ))}
      </div>

      {/* Hint text */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 text-muted text-xs font-mono pointer-events-none">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01"/>
        </svg>
        Drag to explore skills universe
      </div>
    </div>
  );
}
