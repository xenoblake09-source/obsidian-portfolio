
import { useEffect, useRef } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { gsap, prefersReducedMotion } from "../lib/gsapSetup";
import { Eyebrow, Reveal } from "./Section";
import { projects } from "../data/projects";

export default function Projects() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReducedMotion()) return;

      gsap.fromTo(
        ".project-card",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const liveCount = projects.filter(
    (project) => project.status === "Live"
  ).length;

  return (
    <section
      ref={rootRef}
      id="work"
      className="relative scroll-mt-16 overflow-hidden py-28 lg:py-40"
      aria-label="Selected work"
    >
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
              Digital experiences designed, engineered and animated
              from concept to launch.

              <span className="text-white">
                {" "}({String(liveCount).padStart(2, "0")} live projects)
              </span>
            </p>
          </div>
        </Reveal>

        <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:mt-28">

          {projects.map((project) => {
            const CardContent = (
              <>
                <div className="relative aspect-[16/10] overflow-hidden bg-panel">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-[1.05] group-hover:opacity-100"
                    loading="lazy"
                    decoding="async"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-void/20" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                    <span className="bg-electric px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-void">
                      {project.status === "Live"
                        ? "Live Project"
                        : "In Development"}
                    </span>

                    <span className="font-mono text-[10px] text-white/80">
                      {project.year}
                    </span>
                  </div>

                  <div className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-void/40 backdrop-blur-md transition-all duration-300 group-hover:border-electric group-hover:bg-electric">
                    {project.status === "Live" ? (
                      <ArrowUpRight className="h-5 w-5 text-white group-hover:text-void" />
                    ) : (
                      <Lock className="h-4 w-4 text-white" />
                    )}
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-electric-bright">
                    Project {project.number} — {project.category}
                  </p>

                  <h3 className="mt-4 font-display text-3xl font-semibold uppercase tracking-tight text-white sm:text-4xl">
                    {project.title}
                    <br />
                    <span className="font-accent font-normal normal-case italic text-electric-bright">
                      {project.subtitle}
                    </span>
                  </h3>

                  <p className="mt-5 text-sm leading-relaxed text-mist">
                    {project.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-white/15 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.15em] text-ice"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-faint">
                      {project.status}
                    </span>

                    <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                      {project.status === "Live"
                        ? "View Project"
                        : "Coming Soon"}
                      <ArrowUpRight className="h-4 w-4 text-electric-bright" />
                    </span>
                  </div>
                </div>
              </>
            );

            return (
              <Reveal key={project.id}>
                <article className="project-card h-full overflow-hidden bg-panel">
                  {project.status === "Live" && project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block h-full"
                      aria-label={`Visit ${project.title}`}
                    >
                      {CardContent}
                    </a>
                  ) : (
                    <div className="group h-full">
                      {CardContent}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}

        </div>
      </div>
    </section>
  );
}
