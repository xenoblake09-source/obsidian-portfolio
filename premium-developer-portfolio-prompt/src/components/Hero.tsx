import { useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { gsap, prefersReducedMotion } from "../lib/gsapSetup";
import { scrollToTarget } from "../lib/scroll";
import Scene3D from "./Scene3D";
import Magnetic from "./Magnetic";

interface HeroProps {
  started: boolean;
}

export default function Hero({ started }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!started) return;
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(".hero-line-inner, .hero-fade", { y: 0, opacity: 1 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.fromTo(
        ".hero-line-inner",
        { yPercent: 115 },
        { yPercent: 0, duration: 1.25, stagger: 0.12 }
      )
        .fromTo(
          ".hero-fade",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.09 },
          "-=0.7"
        );
    }, rootRef);
    return () => ctx.revert();
  }, [started]);

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden"
      aria-label="Introduction"
    >
      {/* 3D backdrop, biased to the right on larger screens */}
      <div className="absolute inset-0 md:left-[26%] lg:left-[36%]">
        <Scene3D />
      </div>

      {/* cinematic lighting / legibility gradients */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-void via-void/72 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-void/70 via-transparent to-void" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[480px] w-[480px] rounded-full bg-electric/[0.06] blur-[140px]" />

      {/* content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-1 flex-col justify-center px-6 pb-28 pt-36 sm:px-10 lg:pb-32">
        <div className="hero-fade mb-10 flex flex-wrap items-center gap-x-6 gap-y-3 opacity-0">
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-electric-bright sm:text-[11px]">
            [ Obsidian — Creative Developer ]
          </p>
          <span className="hidden h-px w-16 bg-white/25 sm:block" aria-hidden="true" />
          <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-mist sm:text-[11px]">
            Portfolio © 2026
          </p>
        </div>

        <h1 className="font-display font-semibold uppercase leading-[0.94] tracking-tight text-white">
          <span className="block overflow-hidden pb-1">
            <span className="hero-line-inner block text-[clamp(3rem,10vw,9rem)]">I Create</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <span className="hero-line-inner block text-[clamp(3rem,10vw,9rem)]">
              <em className="font-accent font-normal normal-case italic tracking-normal text-electric-bright">
                digital
              </em>
            </span>
          </span>
          <span className="block overflow-hidden pb-1">
            <span className="hero-line-inner block text-[clamp(3rem,10vw,9rem)]">
              Experiences<span className="text-electric">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="hero-fade max-w-md text-base leading-relaxed text-mist opacity-0 sm:text-lg">
            Designing and developing immersive websites through creative code,
            motion and technology — interfaces that feel less like pages and
            more like <span className="font-accent text-[1.15em] italic text-ice">places</span>.
          </p>

          <div className="hero-fade flex flex-wrap items-center gap-4 opacity-0">
            <Magnetic>
              <button
                onClick={() => scrollToTarget("#work")}
                className="group flex items-center gap-3 bg-electric px-7 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-void shadow-[0_0_36px_rgba(255,255,255,0.14)] transition-shadow duration-300 hover:shadow-[0_0_54px_rgba(255,255,255,0.28)]"
              >
                View Selected Work
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => scrollToTarget("#contact")}
                className="group flex items-center gap-3 border border-white/25 px-7 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white backdrop-blur-sm transition-colors duration-300 hover:border-electric-bright hover:text-ice"
              >
                Let&apos;s Build Something
                <ArrowUpRight className="h-4 w-4 text-electric-bright transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>
          </div>
        </div>

        <p className="hero-fade mt-14 font-mono text-[10px] uppercase tracking-[0.3em] text-faint opacity-0">
          React &nbsp;/&nbsp; Three.js &nbsp;/&nbsp; GSAP &nbsp;—&nbsp; Creative Stack
        </p>
      </div>

      {/* bottom meta bar */}
      <div className="hero-fade relative z-10 opacity-0">
        <div className="mx-auto flex max-w-[1600px] items-end justify-between px-6 pb-8 sm:px-10">
          <p className="hidden font-mono text-[10px] uppercase leading-relaxed tracking-[0.3em] text-faint sm:block">
            Folio — Vol. 01
            <br />
            <span className="text-mist">Immersive Interfaces</span>
          </p>

          <button
            onClick={() => scrollToTarget("#work")}
            className="group mx-auto flex flex-col items-center gap-3 sm:mx-0"
            aria-label="Scroll down to selected work"
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-mist transition-colors group-hover:text-white">
              Scroll
            </span>
            <span className="relative block h-14 w-px overflow-hidden bg-white/15">
              <span className="animate-scroll-cue absolute left-0 top-0 h-full w-full bg-electric-bright" />
            </span>
          </button>

          <p className="hidden text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.3em] text-faint sm:block">
            Independent Practice
            <br />
            <span className="text-mist">Working Worldwide</span>
          </p>
        </div>
      </div>
    </section>
  );
}
