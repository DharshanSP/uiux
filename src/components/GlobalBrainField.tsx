import { useEffect, useMemo, useRef } from "react";
import { useRouter } from "../router";

export type BrainVariant =
  | "ecosystem"
  | "student"
  | "companies"
  | "college"
  | "pricing"
  | "about"
  | "auth";

type NodeItem = {
  id: number;
  bx: number; // base x in 0..1440
  by: number; // base y in 0..900
  r: number;  // base radius
  fill: string;
  baseOpacity: number;
  phase: number;
  driftX: number;
  driftY: number;
  speed: number;
};

type LinkItem = {
  a: number;
  b: number;
  baseOpacity: number;
};

type RingItem = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  rotate: number;
  stroke: string;
  dash?: string;
};

const W = 1440;
const H = 900;

function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function getVariantForPath(path: string): BrainVariant {
  if (path === "/student") return "student";
  if (path === "/companies") return "companies";
  if (path === "/college") return "college";
  if (path === "/pricing") return "pricing";
  if (path === "/about") return "about";
  if (
    path === "/login" ||
    path === "/student/login" ||
    path === "/college/login" ||
    path === "/admin/login" ||
    path === "/signin" ||
    path === "/signin/company"
  ) {
    return "auth";
  }
  return "ecosystem";
}

function buildScene(variant: BrainVariant): {
  nodes: NodeItem[];
  links: LinkItem[];
  rings: RingItem[];
  glowColor: string;
  glowPos: { cx: number; cy: number; r: number };
} {
  const rand = seeded(
    variant === "ecosystem"
      ? 101
      : variant === "student"
        ? 202
        : variant === "companies"
          ? 303
          : variant === "college"
            ? 404
            : variant === "pricing"
              ? 505
              : variant === "about"
                ? 606
                : 707,
  );

  const palettes: Record<BrainVariant, string[]> = {
    ecosystem: ["#003a7d", "#0a58b8", "#00979c", "#0e84cc", "#38bdf8"],
    student: ["#00979c", "#0d9488", "#06b6d4", "#0284c7", "#38bdf8"],
    companies: ["#002e6e", "#003a7d", "#0a4db3", "#0e63ba", "#0284c7"],
    college: ["#0a4696", "#0a58b8", "#007b82", "#00979c", "#14b8a6"],
    pricing: ["#003d8f", "#0a62be", "#0e84cc", "#00979c", "#4fc3c7"],
    about: ["#0a58b8", "#007b82", "#00979c", "#2563eb", "#38bdf8"],
    auth: ["#0a58b8", "#00979c", "#0e84cc", "#38bdf8"],
  };

  const palette = palettes[variant];
  const nodes: NodeItem[] = [];
  const rings: RingItem[] = [];
  let glowColor = "#7dd3fc";
  let glowPos = { cx: 720, cy: 420, r: 480 };

  const pushNode = (bx: number, by: number, r: number, i: number, opacity = 0.62) => {
    nodes.push({
      id: i,
      bx,
      by,
      r,
      fill: palette[i % palette.length],
      baseOpacity: opacity,
      phase: rand() * Math.PI * 2,
      driftX: 8 + rand() * 14,
      driftY: 8 + rand() * 14,
      speed: 0.4 + rand() * 0.6,
    });
  };

  if (variant === "ecosystem") {
    // Full-page organic sweeping neural spread + central nexus
    const count = 170;
    for (let i = 0; i < count; i++) {
      const spread = i < 75 ? 0.42 : 1;
      const angle = rand() * Math.PI * 2;
      const dist = Math.pow(rand(), 0.7) * (spread === 1 ? 680 : 280);
      const bx = W * 0.5 + Math.cos(angle) * dist * 1.12;
      const by = H * 0.48 + Math.sin(angle) * dist * 0.72;
      pushNode(bx, by, 1.8 + rand() * 3.4, i, 0.34 + rand() * 0.48);
    }
    rings.push(
      { cx: 720, cy: 430, rx: 490, ry: 170, rotate: -11, stroke: "rgba(10, 88, 184, 0.13)", dash: "4 7" },
      { cx: 720, cy: 430, rx: 380, ry: 120, rotate: 18, stroke: "rgba(0, 151, 156, 0.14)" },
    );
    glowColor = "#7dd3fc";
    glowPos = { cx: 720, cy: 430, r: 520 };
  } else if (variant === "student") {
    // Ascending career momentum wave sweeping diagonally bottom-left -> top-right
    const count = 155;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const bx = 40 + t * (W - 80) + (rand() - 0.5) * 140;
      const wave = Math.sin(t * Math.PI * 2.2) * 110;
      const by = H * 0.8 - t * H * 0.62 + wave + (rand() - 0.5) * 230;
      pushNode(bx, by, 1.8 + rand() * 3.6, i, 0.36 + rand() * 0.48);
    }
    rings.push(
      { cx: 720, cy: 470, rx: 640, ry: 150, rotate: -22, stroke: "rgba(0, 151, 156, 0.14)", dash: "5 8" },
      { cx: 680, cy: 420, rx: 500, ry: 95, rotate: -16, stroke: "rgba(14, 132, 204, 0.12)" },
    );
    glowColor = "#67e8f9";
    glowPos = { cx: 920, cy: 360, r: 520 };
  } else if (variant === "companies") {
    // Crisp architectural hexagonal / lattice precision grid across whole viewport
    let idx = 0;
    const cols = 14;
    const rows = 9;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rand() < 0.22) continue;
        const offsetX = r % 2 === 0 ? 0 : W / cols / 2;
        const bx = (c / (cols - 1)) * (W - 100) + 50 + offsetX + (rand() - 0.5) * 26;
        const by = (r / (rows - 1)) * (H - 80) + 40 + (rand() - 0.5) * 22;
        pushNode(bx, by, 2 + rand() * 2.8, idx++, 0.3 + rand() * 0.46);
      }
    }
    rings.push(
      { cx: 720, cy: 450, rx: 520, ry: 280, rotate: 0, stroke: "rgba(0, 58, 125, 0.11)", dash: "3 7" },
      { cx: 720, cy: 450, rx: 330, ry: 330, rotate: 0, stroke: "rgba(10, 88, 184, 0.1)" },
    );
    glowColor = "#93c5fd";
    glowPos = { cx: 720, cy: 440, r: 540 };
  } else if (variant === "college") {
    // Three interconnected campus hubs orbiting across the whole layout
    const hubs = [
      { cx: 290, cy: 310 },
      { cx: 720, cy: 470 },
      { cx: 1150, cy: 290 },
    ];
    let idx = 0;
    for (const hub of hubs) {
      for (let i = 0; i < 48; i++) {
        const angle = rand() * Math.PI * 2;
        const dist = 18 + Math.pow(rand(), 0.72) * 270;
        pushNode(
          hub.cx + Math.cos(angle) * dist,
          hub.cy + Math.sin(angle) * dist * 0.85,
          1.9 + rand() * 3.2,
          idx++,
          0.34 + rand() * 0.48,
        );
      }
      rings.push({
        cx: hub.cx,
        cy: hub.cy,
        rx: 210,
        ry: 140,
        rotate: hub.cx === 720 ? 12 : -15,
        stroke: "rgba(0, 151, 156, 0.15)",
        dash: "4 7",
      });
    }
    glowColor = "#7dd3fc";
    glowPos = { cx: 720, cy: 430, r: 560 };
  } else if (variant === "pricing") {
    // Symmetrical concentric harmonic ripple rings radiating outward
    let idx = 0;
    const layers = [140, 250, 370, 500, 640];
    for (const rad of layers) {
      const count = Math.round(rad / 17);
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + rad * 0.01;
        const bx = W * 0.5 + Math.cos(angle) * rad * 1.08 + (rand() - 0.5) * 18;
        const by = H * 0.5 + Math.sin(angle) * rad * 0.68 + (rand() - 0.5) * 18;
        pushNode(bx, by, 1.9 + rand() * 3, idx++, 0.34 + rand() * 0.46);
      }
      rings.push({
        cx: 720,
        cy: 450,
        rx: rad * 1.08,
        ry: rad * 0.68,
        rotate: 0,
        stroke: rad % 250 === 0 ? "rgba(0, 151, 156, 0.14)" : "rgba(10, 88, 184, 0.1)",
        dash: rad > 400 ? "4 8" : undefined,
      });
    }
    glowColor = "#99f6e4";
    glowPos = { cx: 720, cy: 450, r: 500 };
  } else if (variant === "about") {
    // Twin organic DNA/helix ribbons flowing across the full viewport
    let idx = 0;
    const steps = 68;
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const bx = 40 + t * (W - 80);
      const yA = H * 0.5 + Math.sin(t * Math.PI * 3.1) * 185 + (rand() - 0.5) * 45;
      const yB = H * 0.5 - Math.sin(t * Math.PI * 3.1) * 185 + (rand() - 0.5) * 45;
      pushNode(bx, yA, 2 + rand() * 3.2, idx++, 0.38 + rand() * 0.45);
      pushNode(bx, yB, 1.8 + rand() * 2.8, idx++, 0.32 + rand() * 0.45);
    }
    rings.push(
      { cx: 720, cy: 450, rx: 640, ry: 210, rotate: 6, stroke: "rgba(10, 88, 184, 0.11)", dash: "4 8" },
    );
    glowColor = "#7dd3fc";
    glowPos = { cx: 720, cy: 450, r: 520 };
  } else {
    // Calm focused ring framing Login / Sign Up
    let idx = 0;
    for (let i = 0; i < 110; i++) {
      const angle = (i / 110) * Math.PI * 2 + (rand() - 0.5) * 0.25;
      const dist = 260 + Math.pow(rand(), 0.7) * 390;
      pushNode(
        W * 0.5 + Math.cos(angle) * dist * 1.15,
        H * 0.5 + Math.sin(angle) * dist * 0.78,
        1.8 + rand() * 3,
        idx++,
        0.28 + rand() * 0.42,
      );
    }
    rings.push(
      { cx: 720, cy: 450, rx: 430, ry: 290, rotate: -6, stroke: "rgba(10, 88, 184, 0.14)", dash: "4 8" },
      { cx: 720, cy: 450, rx: 560, ry: 370, rotate: 8, stroke: "rgba(0, 151, 156, 0.12)" },
    );
    glowColor = "#bae6fd";
    glowPos = { cx: 720, cy: 450, r: 480 };
  }

  // Build crisp nearest-neighbor constellation links
  const links: LinkItem[] = [];
  const maxDist = variant === "companies" ? 155 : variant === "about" ? 130 : 128;
  const maxDistSq = maxDist * maxDist;

  for (let i = 0; i < nodes.length; i++) {
    let added = 0;
    for (let j = i + 1; j < nodes.length; j++) {
      if (added >= 3) break;
      const dx = nodes[i].bx - nodes[j].bx;
      const dy = nodes[i].by - nodes[j].by;
      const d2 = dx * dx + dy * dy;
      if (d2 < maxDistSq) {
        const strength = 1 - Math.sqrt(d2) / maxDist;
        links.push({
          a: i,
          b: j,
          baseOpacity: 0.08 + strength * 0.18,
        });
        added++;
      }
    }
  }

  return { nodes, links, rings, glowColor, glowPos };
}

export function GlobalBrainField() {
  const { path } = useRouter();
  const variant = getVariantForPath(path);
  const scene = useMemo(() => buildScene(variant), [variant]);

  const svgRef = useRef<SVGSVGElement>(null);
  const nodeRefs = useRef<(SVGCircleElement | null)[]>([]);
  const linkRefs = useRef<(SVGLineElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const pointer = { x: -9999, y: -9999, active: false };
    const positions = scene.nodes.map((n) => ({ x: n.bx, y: n.by }));

    const onPointerMove = (event: PointerEvent) => {
      const rect = svg.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      // Map client viewport coordinates to 1440x900 SVG viewBox (with slice scaling handled cleanly)
      const scale = Math.max(rect.width / W, rect.height / H);
      const offsetX = (rect.width - W * scale) / 2;
      const offsetY = (rect.height - H * scale) / 2;
      pointer.x = (event.clientX - rect.left - offsetX) / scale;
      pointer.y = (event.clientY - rect.top - offsetY) / scale;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    let rafId = 0;
    let running = false;
    let onScreen = true;
    const influenceR = 210;
    const influenceRSq = influenceR * influenceR;
    const start = performance.now();

    const tick = (now: number) => {
      const t = (now - start) * 0.001;
      const scrollDrift = (window.scrollY || 0) * 0.06;

      for (let i = 0; i < scene.nodes.length; i++) {
        const n = scene.nodes[i];
        const el = nodeRefs.current[i];
        if (!el) continue;

        let tx = n.bx + Math.sin(t * n.speed + n.phase) * n.driftX;
        let ty =
          n.by +
          Math.cos(t * n.speed * 0.85 + n.phase) * n.driftY -
          (scrollDrift % 140) * 0.4;

        let scale = 1;
        let boost = 0;

        if (pointer.active) {
          const dx = tx - pointer.x;
          const dy = ty - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < influenceRSq && d2 > 0.001) {
            const d = Math.sqrt(d2);
            const f = 1 - d / influenceR;
            const ease = f * f;
            // Enlarge softly + gentle living push/float on mouse over
            tx += (dx / d) * ease * 36;
            ty += (dy / d) * ease * 36;
            scale = 1 + ease * 1.45;
            boost = ease * 0.42;
          }
        }

        const prev = positions[i];
        prev.x += (tx - prev.x) * 0.14;
        prev.y += (ty - prev.y) * 0.14;

        el.setAttribute("cx", prev.x.toFixed(1));
        el.setAttribute("cy", prev.y.toFixed(1));
        el.setAttribute("r", (n.r * scale).toFixed(2));
        el.setAttribute("fill-opacity", Math.min(0.98, n.baseOpacity + boost).toFixed(2));
      }

      for (let i = 0; i < scene.links.length; i++) {
        const l = scene.links[i];
        const el = linkRefs.current[i];
        if (!el) continue;
        const pa = positions[l.a];
        const pb = positions[l.b];
        el.setAttribute("x1", pa.x.toFixed(1));
        el.setAttribute("y1", pa.y.toFixed(1));
        el.setAttribute("x2", pb.x.toFixed(1));
        el.setAttribute("y2", pb.y.toFixed(1));

        if (pointer.active) {
          const mx = (pa.x + pb.x) * 0.5 - pointer.x;
          const my = (pa.y + pb.y) * 0.5 - pointer.y;
          const md2 = mx * mx + my * my;
          if (md2 < influenceRSq) {
            const f = 1 - Math.sqrt(md2) / influenceR;
            el.setAttribute(
              "stroke-opacity",
              Math.min(0.62, l.baseOpacity + f * 0.36).toFixed(2),
            );
          } else {
            el.setAttribute("stroke-opacity", l.baseOpacity.toFixed(2));
          }
        } else {
          el.setAttribute("stroke-opacity", l.baseOpacity.toFixed(2));
        }
      }

      if (running) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (running || document.hidden || !onScreen) return;
      running = true;
      rafId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const intersectionObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              onScreen = entries[0]?.isIntersecting ?? true;
              if (onScreen) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0 },
          );

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibilityChange);
    intersectionObserver?.observe(svg);
    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      intersectionObserver?.disconnect();
    };
  }, [scene]);

  return (
    <div className="global-brain" data-variant={variant} aria-hidden="true">
      <div className="global-brain-grid" />
      <svg
        ref={svgRef}
        className="global-brain-svg"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`brain-glow-${variant}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={scene.glowColor} stopOpacity="0.46" />
            <stop offset="55%" stopColor="#bae6fd" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#f0f7ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx={scene.glowPos.cx}
          cy={scene.glowPos.cy}
          r={scene.glowPos.r}
          fill={`url(#brain-glow-${variant})`}
        />

        {scene.rings.map((ring, i) => (
          <ellipse
            key={i}
            cx={ring.cx}
            cy={ring.cy}
            rx={ring.rx}
            ry={ring.ry}
            transform={`rotate(${ring.rotate} ${ring.cx} ${ring.cy})`}
            stroke={ring.stroke}
            strokeWidth="1"
            strokeDasharray={ring.dash}
          />
        ))}

        <g stroke={variant === "student" ? "#00979c" : "#0a58b8"} strokeWidth="0.7">
          {scene.links.map((l, idx) => (
            <line
              key={idx}
              ref={(el) => {
                linkRefs.current[idx] = el;
              }}
              x1={scene.nodes[l.a].bx.toFixed(1)}
              y1={scene.nodes[l.a].by.toFixed(1)}
              x2={scene.nodes[l.b].bx.toFixed(1)}
              y2={scene.nodes[l.b].by.toFixed(1)}
              strokeOpacity={l.baseOpacity.toFixed(2)}
            />
          ))}
        </g>

        <g>
          {scene.nodes.map((n, idx) => (
            <circle
              key={n.id}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              cx={n.bx.toFixed(1)}
              cy={n.by.toFixed(1)}
              r={n.r.toFixed(2)}
              fill={n.fill}
              fillOpacity={n.baseOpacity.toFixed(2)}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
