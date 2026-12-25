import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "../lib/gsapSetup";
import { Eyebrow, Reveal } from "./Section";

const PRINCIPLES = [
  {
    n: "01",
    title: "Design With Intent",
    text: "Every pixel earns its place. Interfaces are composed like film frames — hierarchy, rhythm and negative space before decoration.",
  },
  {
    n: "02",
    title: "Motion With Meaning",
    text: "Animation is a language, not a garnish. Movement guides the eye, explains state and gives digital objects weight and physics.",
  },
  {
    n: "03",
    title: "Code As Craft",
    text: "Clean, performant engineering underneath the spectacle — because an experience is only as premium as it is fast and accessible.",
  },
];

export default function About() {
  const rootRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: frameRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="about" className="relative scroll-mt-16 overflow-hidden py-28 lg:py-40" aria-label="About">
      <div className="pointer-events-none absolute left-[-220px] top-1/3 h-[520px] w-[520px] rounded-full bg-electric/[0.06] blur-[150px]" />

      <div className="relative mx-auto grid max-w-[1600px] gap-16 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10">
        {/* left — sticky headline + portrait */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow index="02" text="About" />
              <h2 className="mt-6 font-display text-[clamp(2.6rem,6vw,5rem)] font-semibold uppercase leading-[0.95] tracking-tight">
                Beyond
                <br />
                the <span className="font-accent font-normal normal-case italic text-electric-bright">screen.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.15} className="mt-12 hidden lg:block">
              <div
                ref={frameRef}
                className="relative aspect-[4/5] max-w-md overflow-hidden bg-panel"
                data-cursor="Hello"
              >
                <img
                  ref={imgRef}
                  src="/images/about.jpg"
                  alt="Monochrome dark creative workspace lit by an ultrawide monitor glowing with white code and 3D graphics"
                  className="absolute inset-x-0 -top-[12%] h-[124%] w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.3em] text-white/75">
                  One developer — every discipline
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* right — editorial copy */}
        <div className="lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="font-display text-2xl font-medium leading-snug text-white sm:text-[2rem] sm:leading-[1.3]">
              I&apos;m an independent creative developer building websites at
              the intersection of <span className="text-electric-bright">design</span>,{" "}
              <span className="text-electric-bright">motion</span> and{" "}
              <span className="text-electric-bright">technology</span> — digital
              experiences engineered to feel like they arrived early from the
              future.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-10 grid gap-8 text-base leading-relaxed text-mist sm:grid-cols-2">
              <p>
                My work starts where the template ends. Instead of assembling
                pages from familiar patterns, I compose scenes: cinematic
                pacing, real-time 3D, scroll-driven narrative and interfaces
                that respond with physicality. The goal is always the same —
                the moment a website stops feeling like a document and starts
                feeling like a place you can step into.
              </p>
              <p>
                From the first sketch of a visual direction to the final line
                of production code, I handle the full arc of a project. That
                independence keeps the vision intact: no hand-offs, no diluted
                compromises — just one obsessive standard applied to design,
                animation and engineering alike.
              </p>
            </div>
          </Reveal>

          {/* about image on mobile */}
          <Reveal className="mt-12 lg:hidden">
            <div className="relative aspect-[16/10] overflow-hidden bg-panel">
              <img
                src="/images/about.jpg"
                alt="Monochrome dark creative workspace lit by an ultrawide monitor glowing with white code and 3D graphics"
                className="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.3em] text-white/75">
                One developer — every discipline
              </p>
            </div>
          </Reveal>

          {/* principles */}
          <div className="mt-16">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-faint">
                Operating Principles
              </p>
            </Reveal>
            <div className="mt-6">
              {PRINCIPLES.map((p, i) => (
                <Reveal key={p.n} delay={i * 0.08}>
                  <div className="group grid gap-3 border-t border-white/10 py-7 transition-colors duration-500 last:border-b hover:bg-white/[0.015] sm:grid-cols-12 sm:gap-6 sm:px-4">
                    <span className="font-mono text-xs tracking-[0.3em] text-electric-bright sm:col-span-2">
                      / {p.n}
                    </span>
                    <h3 className="font-display text-xl font-medium uppercase tracking-wide text-white sm:col-span-4 sm:text-2xl">
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-mist sm:col-span-6">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-col gap-4 border border-electric/25 bg-electric/[0.05] p-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-electric-bright">Currently</p>
                <p className="mt-2 font-display text-lg font-medium text-white">
                  Booking new projects for 2026
                </p>
              </div>
              <p className="max-w-xs text-sm leading-relaxed text-mist">
                Exploring deeper WebGL shaders and advanced scroll-driven
                storytelling.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
