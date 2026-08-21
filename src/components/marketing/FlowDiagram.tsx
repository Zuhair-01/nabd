"use client";
import React from "react";
import { Radar, UserPlus, Gauge, Send } from "lucide-react";
import { cn } from "@/lib/cn";

const NODES = [
  { Icon: Radar, tag: "Detect", title: "A signal appears", body: "NABD watches funding, hiring, leadership and intent across your market." },
  { Icon: UserPlus, tag: "Identify", title: "It expands into a prospect", body: "The account is enriched and the real buyer is named." },
  { Icon: Gauge, tag: "Score", title: "The score updates", body: "FIT × SIGNAL × TIMING resolves to one number you can act on." },
  { Icon: Send, tag: "Act", title: "The opportunity path", body: "A drafted, sourced message waits for your approval." },
] as const;

/**
 * A 3D-tilt node track connected by an animated SVG path with a traveling pulse —
 * built from CSS 3D transforms + SVG (no chart/animation library installed;
 * rung 4 of the ladder covers this).
 */
export function FlowDiagram() {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setVisible(true), io.disconnect()), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={trackRef} className="relative" style={{ perspective: "1400px" }}>
      {/* Connector — desktop: horizontal path with a traveling pulse */}
      <svg
        viewBox="0 0 1200 60"
        className="pointer-events-none absolute inset-x-0 top-10 hidden w-full text-border-strong md:block"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          id="flow-path"
          d="M75 30 H1125"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="1050"
          strokeDashoffset={visible ? 0 : 1050}
          style={{ transition: "stroke-dashoffset 1.4s var(--ease-nabd) 0.1s" }}
        />
        {visible && (
          <circle r="5" fill="var(--color-accent)">
            <animateMotion dur="3.2s" repeatCount="indefinite" path="M75 30 H1125" begin="1.5s" />
          </circle>
        )}
      </svg>

      <div className="relative grid gap-10 md:grid-cols-4 md:gap-6">
        {NODES.map((n, i) => (
          <FlowNode key={n.tag} {...n} index={i} visible={visible} />
        ))}
      </div>
    </div>
  );
}

function FlowNode({
  Icon,
  tag,
  title,
  body,
  index,
  visible,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  tag: string;
  title: string;
  body: string;
  index: number;
  visible: boolean;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ x: py * -10, y: px * 12 });
  };

  return (
    <div
      className={cn("transition-all duration-700 ease-nabd", visible ? "opacity-100" : "translate-y-6 opacity-0")}
      style={{ transitionDelay: `${index * 140}ms` }}
    >
      {/* Node marker sits on the connector line */}
      <div className="mb-4 hidden items-center justify-center md:flex">
        <span className="relative z-10 grid h-10 w-10 place-items-center rounded-avatar bg-primary text-small font-bold text-white shadow-md">
          {index + 1}
        </span>
      </div>

      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
        className="rounded-card border border-border bg-surface p-5 shadow-sm transition-shadow duration-300 will-change-transform hover:shadow-lg"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 150ms ease-out, box-shadow 300ms ease",
        }}
      >
        <span
          className="grid h-9 w-9 place-items-center rounded-button bg-secondary/10 text-secondary md:hidden"
          style={{ transform: "translateZ(20px)" }}
        >
          <span className="text-label font-bold">{index + 1}</span>
        </span>
        <div style={{ transform: "translateZ(24px)" }}>
          <Icon className="mt-3 h-6 w-6 text-secondary md:mt-0" />
          <p className="mt-3 text-label font-bold uppercase text-text-muted">{tag}</p>
          <h3 className="mt-1 text-h3">{title}</h3>
          <p className="mt-2 text-small leading-relaxed text-text-muted">{body}</p>
        </div>
      </div>
    </div>
  );
}
