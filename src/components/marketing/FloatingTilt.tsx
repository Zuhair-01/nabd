"use client";
import React from "react";

/**
 * Wraps the hero product-mockup card with two real, transform-only motions
 * split across two nested elements on purpose — a CSS `animation` and a JS-
 * driven inline `transform` both targeting the same element's `transform`
 * property fight each other, so the slow continuous float (outer, CSS
 * keyframes, translateY only — already neutralized project-wide for
 * prefers-reduced-motion by the global rule in globals.css) and the
 * pointer-driven 3D tilt (inner, JS-set inline transform, needs its own
 * explicit reduced-motion check since the CSS blanket rule can't reach an
 * inline style) live on separate layers. Tilt range is deliberately small
 * (max 6deg) and eases back to flat on pointer-leave — a card that visibly
 * *swings* reads as a toy, not a product.
 */
export function FloatingTilt({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [reduceMotion, setReduceMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const maxDeg = 6;
    ref.current.style.transform = `rotateX(${(-py * maxDeg).toFixed(2)}deg) rotateY(${(px * maxDeg).toFixed(2)}deg)`;
  };

  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div style={{ perspective: "1200px" }}>
      <div className={reduceMotion ? undefined : "hero-float"}>
        <div
          ref={ref}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          style={{
            transformStyle: "preserve-3d",
            transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
