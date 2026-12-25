import { useEffect, useRef } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { gsap, prefersReducedMotion } from "../lib/gsapSetup";
import { scrollToTarget } from "../lib/scroll";
import { Eyebrow, Reveal } from "./Section";
import Magnetic from "./Magnetic";

const LIVE_URL = "https://cinematic-ps6-concept.vercel.app/";

const TAGS = ["3D Web", "Interactive Design", "Cinematic Animation"];

export default function Projects() {
  const rootRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const frameRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;
      // Parallax drift on the featured image.
      gsap.fromTo(
        imgRef.current,
        { yPercent: -9 },
        {
          yPercent: 9,
          ease: "none",
          scrollTrigger: {
            trigger: frameRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
      // Ghost index slides in.
      gsap.fromTo(
        ".ghost-num",
        { xPercent: 24, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: frameRef.current, start: "top 75%", once: true },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} id="work" className="relative scroll-mt-16 overflow-hidden py-28 lg:py-40" aria-label="Selected work">
      {/* ambient glow */}
      <div className="pointer-events-none absolute right-[-200px] top-40 h-[560px] w-[560px] rounded-full bg-electric/[0.07] blur-[160px]" />

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow index="01" text="Selected Work" />
              <h2 className="mt-6 font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold uppercase leading-[0.95] tracking-tight">
                Selected
                <br />
                <span className="text-stroke">Work</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-mist">
              Large-scale interactive experiments — designed, engineered and
              animated end to end. <span className="text-white">( 01 live project, 02 in the making )</span>
            </p>
          </div>
        </Reveal>

        {/* ---------------- FEATURED PROJECT ---------------- */}
        <article className="mt-20 lg:mt-28" aria-label="PS6 Concept Experience">
          <Reveal>
            <div className="relative">
              <span
                aria-hidden="true"
                className="ghost-num text-stroke-faint pointer-events-none absolute -top-16 right-0 z-0 select-none font-display text-[9rem] font-bold leading-none sm:text-[13rem] lg:-top-24"
              >
                01
              </span>

              <a
                ref={frameRef}
                href={LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Visit Site"
                className="group relative z-10 block aspect-[4/3] overflow-hidden bg-panel sm:aspect-[16/9] lg:aspect-[21/10]"
                aria-label="Visit the live PS6 Concept Experience website"
              >
                <img
                  ref={imgRef}
                  src="/images/ps6-project.jpg"
                  alt="Monochrome futuristic black gaming console concept with glowing white light strips — PS6 concept experience preview"
                  className="absolute inset-x-0 -top-[15%] h-[130%] w-full scale-[1.06] object-cover"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-void/85 via-transparent to-void/30 transition-opacity duration-500 group-hover:opacity-80" />

                {/* frame meta */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 sm:p-7">
                  <span className="bg-electric px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.25em] text-void">
                    Featured Project
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/80">
                    2026 — Live
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 flex items-center gap-3 p-5 sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-void/40 backdrop-blur-md transition-all duration-500 group-hover:border-electric group-hover:bg-electric">
                    <ArrowUpRight className="h-5 w-5 text-white transition-colors duration-500 group-hover:text-void" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/85">
                    Launch Experience
                  </span>
                </div>
              </a>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-7" delay={0.05}>
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-electric-bright">
                Project 01 — Concept Experience
              </p>
              <h3 className="mt-4 font-display text-[clamp(2.2rem,5vw,4.5rem)] font-semibold uppercase leading-[0.95] tracking-tight">
                PS6 Concept
                <br />
                <span className="font-accent font-normal normal-case italic text-electric-bright">experience</span>
              </h3>
              <ul className="mt-7 flex flex-wrap gap-2.5" aria-label="Project tags">
                {TAGS.map((tag) => (
                  <li
                    key={tag}
                    className="border border-white/15 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ice transition-colors duration-300 hover:border-electric hover:text-white"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.12}>
              <p className="text-base leading-relaxed text-mist sm:text-lg">
                An unofficial futuristic gaming-console concept featuring
                cinematic visuals, interactive 3D elements and scroll-based
                storytelling — a vision of how a next-generation console
                reveal could feel on the web.
              </p>

              <dl className="mt-8 border-t border-white/10">
                {[
                  ["Type", "Interactive Concept"],
                  ["Focus", "3D · Motion · Storytelling"],
                  ["Status", "Live & Public"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between border-b border-white/10 py-3.5">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">{k}</dt>
                    <dd className="font-mono text-[11px] uppercase tracking-[0.18em] text-white">{v}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Magnetic>
                  <a
                    href={LIVE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 bg-electric px-7 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-void shadow-[0_0_36px_rgba(255,255,255,0.14)] transition-shadow duration-300 hover:shadow-[0_0_54px_rgba(255,255,255,0.28)]"
                  >
                    View Live Project
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </Magnetic>
              </div>
              <p className="mt-6 max-w-md text-xs leading-relaxed text-faint">
                Unofficial fan-made concept. Not affiliated with, endorsed by,
                or connected to Sony Interactive Entertainment or PlayStation.
              </p>
            </Reveal>
          </div>
        </article>

        {/* ---------------- FUTURE PROJECTS ---------------- */}
        <div className="mt-28 grid gap-6 lg:mt-36 lg:grid-cols-2">
          {/* 02 — in development */}
          <Reveal>
            <article
              className="group relative block overflow-hidden bg-panel"
              aria-label="Project 02, currently in development"
              data-cursor="Soon"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/project-02.jpg"
                  alt="Abstract black-and-white artwork of flowing white light streams representing a project in development"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 saturate-[0.6] transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-90 group-hover:saturate-100"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
                <span aria-hidden="true" className="text-stroke-faint absolute right-4 top-2 select-none font-display text-[7rem] font-bold leading-none">
                  02
                </span>
                <span className="absolute left-5 top-5 flex items-center gap-2 border border-white/20 bg-void/50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-ice backdrop-blur-md">
                  <Lock className="h-3 w-3 text-electric-bright" /> In Development
                </span>
              </div>
              <div className="relative p-7 sm:p-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-electric-bright">Project 02</p>
                <h3 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-white sm:text-4xl">
                  Currently in <span className="font-accent font-normal normal-case italic text-electric-bright">development</span>
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-mist">
                  A new immersive web experience is being designed and built
                  behind the scenes. The full case study will be revealed on
                  release.
                </p>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.25em] text-faint">
                  WebGL / Storytelling / TBA
                </p>
              </div>
            </article>
          </Reveal>

          {/* 03 — open slot */}
          <Reveal delay={0.12}>
            <button
              onClick={() => scrollToTarget("#contact")}
              className="group relative block w-full overflow-hidden bg-panel text-left"
              aria-label="Project 03 — your project could be here. Go to contact."
              data-cursor="Start Yours"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src="/images/project-03.jpg"
                  alt="Monochrome dark futuristic architecture with glowing white light — an open slot for a future project"
                  className="absolute inset-0 h-full w-full object-cover opacity-70 saturate-[0.6] transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-90 group-hover:saturate-100"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/20 to-transparent" />
                <span aria-hidden="true" className="text-stroke-faint absolute right-4 top-2 select-none font-display text-[7rem] font-bold leading-none">
                  03
                </span>
                <span className="absolute left-5 top-5 flex items-center gap-2 border border-electric/50 bg-void/50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.25em] text-ice backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse-dot" /> Slot Open
                </span>
              </div>
              <div className="relative p-7 sm:p-9">
                <p className="font-mono text-[10px] uppercase tracking-[0.35em] text-electric-bright">Project 03</p>
                <h3 className="mt-3 font-display text-3xl font-semibold uppercase tracking-tight text-white sm:text-4xl">
                  Your project <span className="font-accent font-normal normal-case italic text-electric-bright">here</span>
                </h3>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-mist">
                  This space is intentionally empty — reserved for the next
                  ambitious collaboration. Bring the idea; I&apos;ll build the
                  experience around it.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-white">
                  Start a Project
                  <ArrowUpRight className="h-3.5 w-3.5 text-electric-bright transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
