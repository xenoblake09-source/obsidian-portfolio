import { useEffect, useRef, useState } from "react";
import { isFinePointer, prefersReducedMotion } from "../lib/gsapSetup";

/**
 * Custom cursor: precise dot + trailing ring.
 * Grows over interactive elements; shows a label over [data-cursor] targets.
 * Desktop (fine pointer) only, disabled with reduced motion.
 */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) return;
    setEnabled(true);
    document.body.classList.add("custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let hovering = false;
    let label = "";
    let visible = false;
    let raf = 0;

    const render = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      const scale = label ? 3.4 : hovering ? 2 : 1;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%) scale(${scale})`;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      const target = e.target as HTMLElement;
      const labelled = target.closest<HTMLElement>("[data-cursor]");
      const interactive = target.closest("a, button, input, textarea, select, [role='button']");
      const newLabel = labelled?.dataset.cursor ?? "";
      if (newLabel !== label) {
        label = newLabel;
        if (labelRef.current) labelRef.current.textContent = label;
        ring.style.backgroundColor = label ? "rgba(244,244,245,0.96)" : "transparent";
        ring.style.borderColor = label ? "rgba(244,244,245,0)" : "rgba(255,255,255,0.5)";
        ring.style.mixBlendMode = label ? "normal" : "difference";
      }
      hovering = Boolean(interactive) && !label;
      dot.style.opacity = label ? "0" : "1";
    };

    const onLeave = () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] flex h-10 w-10 items-center justify-center rounded-full border opacity-0 transition-[background-color,border-color] duration-300"
        style={{ borderColor: "rgba(255,255,255,0.5)", mixBlendMode: "difference" }}
      >
        <span
          ref={labelRef}
          className="font-mono text-[4.5px] font-medium uppercase tracking-[0.18em] text-void"
        />
      </div>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[120] h-1.5 w-1.5 rounded-full bg-electric-bright opacity-0"
      />
    </>
  );
}
