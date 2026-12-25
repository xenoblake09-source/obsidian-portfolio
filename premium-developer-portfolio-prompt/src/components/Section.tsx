import { useEffect, useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsapSetup";

/** Mono eyebrow label used at the top of every section. */
export function Eyebrow({ index, text, className = "" }: { index: string; text: string; className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="font-mono text-[11px] tracking-[0.3em] text-electric-bright">
        ( {index} )
      </span>
      <span className="h-px w-12 bg-electric/60" aria-hidden="true" />
      <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-mist">{text}</span>
    </div>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "span";
}

/** Scroll-triggered fade/rise reveal. Respects reduced motion. */
export function Reveal({ children, className = "", delay = 0, y = 44 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    const tween = gsap.fromTo(
      el,
      { y, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.05,
        delay,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, y]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
