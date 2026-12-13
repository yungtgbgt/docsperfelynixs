import * as React from "react";

/**
 * Signature 5px fixed viewport frame featuring:
 * - Four luminous ambient arc rails (top, right, bottom, left)
 * - Dual vertical light beacons tracking scroll position while scrolling
 * - Crisp radial click cue flashed onto the perimeter edge
 */
export function ViewportFrame() {
  const clickCueRef = React.useRef<HTMLDivElement | null>(null);
  const animRef = React.useRef<Animation | null>(null);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onPointerDown = (e: PointerEvent) => {
      const el = clickCueRef.current;
      if (!el) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      // Snap cue glow toward nearest viewport edge from click point
      const dLeft = e.clientX;
      const dRight = w - e.clientX;
      const dTop = e.clientY;
      const dBottom = h - e.clientY;
      const min = Math.min(dLeft, dRight, dTop, dBottom);

      let x = (e.clientX / w) * 100;
      let y = (e.clientY / h) * 100;
      if (min === dLeft) x = 0;
      else if (min === dRight) x = 100;
      else if (min === dTop) y = 0;
      else y = 100;

      el.style.setProperty("--cue-x", `${x.toFixed(1)}%`);
      el.style.setProperty("--cue-y", `${y.toFixed(1)}%`);

      animRef.current?.cancel();
      animRef.current = el.animate(
        [
          { opacity: 0.72 },
          { opacity: 0.28, offset: 0.4 },
          { opacity: 0 },
        ],
        { duration: 680, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
      );
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      animRef.current?.cancel();
    };
  }, []);

  return (
    <div className="hw-frame" aria-hidden="true">
      <div className="hw-frame-ambient top" />
      <div className="hw-frame-ambient right" />
      <div className="hw-frame-ambient bottom" />
      <div className="hw-frame-ambient left" />
      <div id="hw-frame-scroll" className="hw-frame-scroll" />
      <div ref={clickCueRef} className="hw-frame-click" />
    </div>
  );
}
