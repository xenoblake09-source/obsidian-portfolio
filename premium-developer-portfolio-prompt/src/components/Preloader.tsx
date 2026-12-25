import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsapSetup";

interface PreloaderProps {
  onReveal: () => void;
  onComplete: () => void;
}

/** Cinematic intro: brand mark + counter, then a two-panel curtain lift. */
export default function Preloader({ onReveal, onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const done = useRef(false);

  useEffect(() => {
    const finish = () => {
      if (done.current) return;
      done.current = true;
      onComplete();
    };

    if (prefersReducedMotion()) {
      onReveal();
      finish();
      return;
    }

    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      const tl = gsap.timeline({
        defaults: { ease: "power4.inOut" },
        onComplete: finish,
      });

      tl.fromTo(
        wordRef.current,
        { yPercent: 120 },
        { yPercent: 0, duration: 0.9, ease: "power4.out" },
        0.15
      )
        .to(
          counter,
          {
            v: 100,
            duration: 1.5,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current)
                counterRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
              if (barRef.current)
                barRef.current.style.transform = `scaleX(${counter.v / 100})`;
            },
          },
          0.2
        )
        .to(wordRef.current, { yPercent: -120, duration: 0.6, ease: "power3.in" }, "+=0.15")
        .add(() => onReveal(), "-=0.2")
        .to(".pre-content", { autoAlpha: 0, duration: 0.32, ease: "power2.out" }, "<")
        .to(".pre-panel", { yPercent: -100, duration: 0.9, stagger: 0.08 }, "<0.05");
    }, rootRef);

    // Hard safety: never trap the user behind the loader.
    const safety = window.setTimeout(() => {
      onReveal();
      finish();
    }, 4500);

    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[110]"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="pre-panel absolute inset-0 bg-void" />
      <div className="pre-panel absolute inset-0 bg-abyss" style={{ clipPath: "inset(0 0 0 0)" }} />
      <div className="pre-content absolute inset-0 flex flex-col items-center justify-center">
        <div className="overflow-hidden">
          <div ref={wordRef} className="font-display text-2xl tracking-[0.35em] text-white sm:text-3xl">
            <span className="font-semibold">
              <span className="text-mist">[</span>OBSIDIAN<span className="text-mist">]</span>
            </span>
          </div>
        </div>
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.4em] text-mist">
          Creative Developer
        </p>
      </div>
      <div className="absolute bottom-10 left-6 right-6 sm:left-10 sm:right-10">
        <div className="flex items-end justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
            Loading Experience
          </span>
          <span ref={counterRef} className="font-display text-5xl font-semibold text-white/90 sm:text-6xl">
            000
          </span>
        </div>
        <div className="mt-4 h-px w-full bg-white/10">
          <div
            ref={barRef}
            className="h-full origin-left bg-electric"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>
    </div>
  );
}
