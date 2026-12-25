import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "../lib/gsapSetup";
import { scrollToTarget, stopScroll, startScroll } from "../lib/scroll";
import Magnetic from "./Magnetic";

const LINKS = [
  { label: "Work", hash: "#work", index: "01" },
  { label: "About", hash: "#about", index: "02" },
  { label: "Skills", hash: "#skills", index: "03" },
  { label: "Process", hash: "#process", index: "04" },
  { label: "Contact", hash: "#contact", index: "05" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let st: ScrollTrigger | undefined;
    if (barRef.current && !prefersReducedMotion()) {
      st = ScrollTrigger.create({
        start: 0,
        end: () => document.documentElement.scrollHeight - window.innerHeight,
        onUpdate: (self) => {
          if (barRef.current)
            barRef.current.style.transform = `scaleX(${self.progress})`;
        },
      });
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      st?.kill();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    stopScroll();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlayRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power4.inOut" }
      );
      gsap.fromTo(
        ".mobile-link",
        { y: 44, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, delay: 0.25, ease: "power3.out" }
      );
    }, overlayRef);
    return () => {
      ctx.revert();
      startScroll();
    };
  }, [open ]);

  const go = (hash: string) => {
    setOpen(false);
    // Wait for the overlay to release scroll lock before navigating.
    window.setTimeout(() => scrollToTarget(hash), open ? 350 : 0);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.06] bg-void/70 backdrop-blur-xl"
            : "border-b border-transparent"
        }`}
      >
        {/* scroll progress */}
        <div
          ref={barRef}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-electric via-electric-bright to-electric"
          style={{ transform: "scaleX(0)" }}
        />
        <nav
          className="mx-auto flex h-[70px] max-w-[1600px] items-center justify-between px-6 sm:px-10"
          aria-label="Main navigation"
        >
          <button
            onClick={() => go("#top")}
            className="font-display text-[15px] font-semibold tracking-[0.22em] text-white"
            aria-label="Obsidian — back to top"
          >
            <span className="text-mist">[</span>OBSIDIAN<span className="text-mist">]</span>
          </button>

          <ul className="hidden items-center gap-9 lg:flex">
            {LINKS.map((link) => (
              <li key={link.hash}>
                <button
                  onClick={() => go(link.hash)}
                  className="group relative flex items-baseline gap-1.5 py-2 font-mono text-[11px] uppercase tracking-[0.25em] text-mist transition-colors duration-300 hover:text-white"
                >
                  <span className="text-[9px] text-electric">{link.index}</span>
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-electric transition-transform duration-400 ease-out group-hover:origin-left group-hover:scale-x-100" />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <div className="hidden items-center gap-2.5 md:flex" aria-label="Available for new projects">
              <span className="h-2 w-2 rounded-full bg-white animate-pulse-dot" />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
                Open for projects
              </span>
            </div>
            <Magnetic strength={0.3} className="hidden lg:block">
              <button
                onClick={() => go("#contact")}
                className="group flex items-center gap-2 border border-white/20 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-electric hover:bg-electric/10"
              >
                Let&apos;s Talk
                <ArrowUpRight className="h-3.5 w-3.5 text-electric transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>
            <button
              className="flex h-10 w-10 items-center justify-center text-white lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </nav>
      </header>

      {/* mobile overlay */}
      {open && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[95] flex flex-col bg-abyss/95 backdrop-blur-2xl lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex h-[70px] items-center justify-between px-6 sm:px-10">
            <span className="font-display text-[15px] font-semibold tracking-[0.22em]">
              <span className="text-mist">[</span>OBSIDIAN<span className="text-mist">]</span>
            </span>
            <button
              className="flex h-10 w-10 items-center justify-center text-white"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <ul className="flex flex-1 flex-col justify-center gap-2 px-8">
            {LINKS.map((link) => (
              <li key={link.hash} className="overflow-hidden">
                <button
                  onClick={() => go(link.hash)}
                  className="mobile-link flex items-baseline gap-4 py-2 text-left font-display text-5xl font-semibold uppercase tracking-tight text-white"
                >
                  <span className="font-mono text-xs tracking-[0.3em] text-electric">{link.index}</span>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mobile-link px-8 pb-12">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-faint">
              Creative Developer — Portfolio © 2026
            </p>
            <p className="mt-3 font-accent text-xl italic text-ice">
              I build digital experiences that feel from the future.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
