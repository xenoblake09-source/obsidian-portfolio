import { useEffect, useRef } from "react";
import { Compass, PenTool, Braces, Rocket, ArrowUpRight } from "lucide-react";
import { gsap, prefersReducedMotion } from "../lib/gsapSetup";
import { scrollToTarget } from "../lib/scroll";
import { Eyebrow, Reveal } from "./Section";

const STAGES = [
  {
    n: "01",
    icon: Compass,
    title: "Discover",
    text: "Understand the idea and vision. Before a single pixel, we define what the experience must make people feel — and what success looks like.",
    items: ["Vision & Goals", "Audience & References", "Technical Scoping"],
  },
  {
    n: "02",
    icon: PenTool,
    title: "Design",
    text: "Develop the visual direction and interface. Typography, colour, composition and motion language are composed into a distinctive world.",
    items: ["Art Direction", "Layout & Typography", "Motion Concepts"],
  },
  {
    n: "03",
    icon: Braces,
    title: "Develop",
    text: "Build the interactive experience. Semantic code, real-time 3D and choreographed animation — engineered for speed on every device.",
    items: ["Creative Development", "3D & Interaction", "Performance Budgeting"],
  },
  {
    n: "04",
    icon: Rocket,
    title: "Launch",
    text: "Test, optimize and publish. Every breakpoint, browser and frame rate is verified before the experience meets the world.",
    items: ["Cross-Device Testing", "Optimisation Passes", "Deployment & Polish"],
  },
];

export default function Process() {
  const rootRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      if (!track) return;
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinRef.current,
          start: "top top+=84",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressRef.current)
              progressRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    mm.add("(max-width: 1023px)", () => {
      gsap.utils.toArray<HTMLElement>(".process-panel").forEach((panel, i) => {
        gsap.fromTo(
          panel,
          { y: 56, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: (i % 2) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: panel, start: "top 88%", once: true },
          }
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} id="process" className="relative scroll-mt-16 overflow-hidden py-28 lg:py-40" aria-label="Creative process">
      <div className="pointer-events-none absolute right-[-160px] top-24 h-[460px] w-[460px] rounded-full bg-electric/[0.06] blur-[150px]" />

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow index="04" text="Creative Process" />
              <h2 className="mt-6 font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold uppercase leading-[0.95] tracking-tight">
                From idea
                <br />
                to <span className="font-accent font-normal normal-case italic text-electric-bright">immersion</span>
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm leading-relaxed text-mist lg:block">
              Four deliberate stages, one continuous vision — scroll to travel
              through the journey every project takes.
            </p>
          </div>
        </Reveal>
      </div>

      {/* horizontal track (pinned on desktop) */}
      <div ref={pinRef} className="relative mt-16 lg:mt-20">
        <div
          ref={trackRef}
          className="flex flex-col gap-6 px-6 sm:px-10 lg:w-max lg:flex-row lg:items-stretch lg:gap-8 lg:pl-[max(2.5rem,calc((100vw-1600px)/2+2.5rem))] lg:pr-24"
        >
          {STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <article
                key={stage.n}
                className="process-panel group relative flex flex-col overflow-hidden border border-white/10 bg-panel/70 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-electric/40 sm:p-10 lg:h-[58vh] lg:w-[34vw] lg:min-w-[420px]"
              >
                <span
                  aria-hidden="true"
                  className="text-stroke-faint pointer-events-none absolute -right-2 -top-6 select-none font-display text-[8.5rem] font-bold leading-none"
                >
                  {stage.n}
                </span>
                <div className="relative flex h-14 w-14 items-center justify-center border border-electric/40 bg-electric/[0.07]">
                  <Icon className="h-6 w-6 text-electric-bright" aria-hidden="true" />
                </div>
                <p className="relative mt-10 font-mono text-[10px] uppercase tracking-[0.35em] text-electric-bright">
                  Stage — {stage.n}
                </p>
                <h3 className="relative mt-3 font-display text-4xl font-semibold uppercase tracking-tight text-white sm:text-5xl">
                  {stage.title}
                </h3>
                <p className="relative mt-5 max-w-md leading-relaxed text-mist">{stage.text}</p>
                <ul className="relative mt-auto space-y-0 pt-10">
                  {stage.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-t border-white/[0.08] py-3 font-mono text-[10px] uppercase tracking-[0.25em] text-ice/80"
                    >
                      <span className="h-1 w-1 rotate-45 bg-electric" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}

          {/* closing CTA panel */}
          <div className="process-panel relative flex flex-col justify-center overflow-hidden bg-electric p-8 text-void sm:p-10 lg:h-[58vh] lg:w-[26vw] lg:min-w-[340px]">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-void/10 blur-3xl" />
            <p className="relative font-mono text-[10px] uppercase tracking-[0.35em] text-void/55">
              Stage — 05 / Yours
            </p>
            <h3 className="relative mt-4 font-display text-4xl font-semibold uppercase leading-[0.95] tracking-tight text-void sm:text-5xl">
              Your idea
              <br />
              <span className="font-accent font-normal normal-case italic text-void/70">starts here</span>
            </h3>
            <p className="relative mt-5 leading-relaxed text-void/70">
              Every immersive experience begins as a single conversation.
            </p>
            <button
              onClick={() => scrollToTarget("#contact")}
              className="group relative mt-9 inline-flex w-fit items-center gap-3 bg-void px-6 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-white transition-transform duration-300 hover:scale-[1.03]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>

        {/* progress rail (desktop) */}
        <div className="mx-auto mt-12 hidden max-w-[1600px] px-10 lg:block" aria-hidden="true">
          <div className="h-px w-full bg-white/10">
            <div
              ref={progressRef}
              className="h-full origin-left bg-electric"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <div className="mt-3 flex justify-between font-mono text-[9px] uppercase tracking-[0.3em] text-faint">
            <span>Discover</span>
            <span>Design</span>
            <span>Develop</span>
            <span>Launch</span>
          </div>
        </div>
      </div>
    </section>
  );
}
