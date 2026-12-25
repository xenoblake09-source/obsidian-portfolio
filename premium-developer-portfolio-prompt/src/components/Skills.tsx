import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap, prefersReducedMotion } from "../lib/gsapSetup";
import { Eyebrow, Reveal } from "./Section";

interface Skill {
  name: string;
  descriptor: string;
  field: string;
}

const SKILLS: Skill[] = [
  { name: "HTML", descriptor: "Semantic, accessible document architecture", field: "Markup" },
  { name: "CSS", descriptor: "Modern layout, fluid type & design systems", field: "Styling" },
  { name: "JavaScript", descriptor: "ES6+ logic, events & interactive systems", field: "Language" },
  { name: "React", descriptor: "Component-driven interfaces & state design", field: "Framework" },
  { name: "Three.js", descriptor: "Real-time 3D scenes, WebGL & shaders", field: "3D / WebGL" },
  { name: "GSAP", descriptor: "Scroll choreography & cinematic motion", field: "Animation" },
  { name: "UI/UX Design", descriptor: "Visual direction, hierarchy & experience flow", field: "Design" },
  { name: "Responsive Dev", descriptor: "One experience, flawlessly on every screen", field: "Delivery" },
];

export default function Skills() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) {
        gsap.set(".skill-line", { scaleX: 1 });
        return;
      }
      // Accent line grows under each row as it enters.
      gsap.utils.toArray<HTMLElement>(".skill-line").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.3,
            ease: "power3.inOut",
            scrollTrigger: { trigger: line, start: "top 92%", once: true },
          }
        );
      });
      gsap.fromTo(
        ".skills-ghost",
        { yPercent: 30 },
        {
          yPercent: -30,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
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
    <section ref={rootRef} id="skills" className="relative scroll-mt-16 overflow-hidden py-28 lg:py-40" aria-label="Skills and capabilities">
      <span
        aria-hidden="true"
        className="skills-ghost text-stroke-faint pointer-events-none absolute -right-8 top-16 select-none font-display text-[11rem] font-bold uppercase leading-none opacity-60 lg:text-[17rem]"
      >
        Stack
      </span>
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-electric/[0.05] blur-[140px]" />

      <div className="relative mx-auto max-w-[1600px] px-6 sm:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <Eyebrow index="03" text="Capabilities" />
              <h2 className="mt-6 font-display text-[clamp(2.6rem,6.5vw,5.5rem)] font-semibold uppercase leading-[0.95] tracking-tight">
                Tools of
                <br />
                the <span className="font-accent font-normal normal-case italic text-electric-bright">craft</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-mist">
              The stack behind the spectacle — used daily in production work
              and personal experiments. No inflated charts, just craft.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 lg:mt-24" role="list" aria-label="Skill list">
          {SKILLS.map((skill, i) => (
            <Reveal key={skill.name} delay={Math.min(i * 0.05, 0.3)} y={30}>
              <div
                role="listitem"
                className="group relative border-t border-white/10 px-2 py-6 transition-colors duration-500 last:border-b hover:bg-electric/[0.04] sm:px-4 sm:py-8"
                data-hover
              >
                <div className="grid grid-cols-12 items-center gap-3 sm:gap-6">
                  <span className="col-span-2 font-mono text-[11px] tracking-[0.3em] text-faint transition-colors duration-300 group-hover:text-electric-bright sm:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="col-span-10 font-display text-[clamp(1.7rem,4.5vw,3.6rem)] font-medium uppercase leading-none tracking-tight text-white transition-transform duration-500 ease-out group-hover:translate-x-3 sm:col-span-5">
                    {skill.name}
                  </h3>
                  <p className="col-span-10 col-start-3 text-sm leading-relaxed text-mist sm:col-span-4 sm:col-start-auto">
                    {skill.descriptor}
                  </p>
                  <div className="col-span-12 flex items-center justify-between sm:col-span-2 sm:justify-end sm:gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-faint">
                      {skill.field}
                    </span>
                    <ArrowUpRight className="h-5 w-5 -translate-x-2 text-electric-bright opacity-0 transition-all duration-400 group-hover:translate-x-0 group-hover:opacity-100" />
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="skill-line absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-electric to-transparent"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-electric-bright">
              + Always Learning
            </span>
            <p className="font-accent text-xl italic text-ice sm:text-2xl">
              GLSL shaders, advanced WebGL techniques &amp; new forms of scroll-driven narrative.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
