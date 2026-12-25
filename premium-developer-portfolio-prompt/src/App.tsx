import { useCallback, useEffect, useState } from "react";
import { ScrollTrigger, prefersReducedMotion } from "./lib/gsapSetup";
import { initSmoothScroll, stopScroll, startScroll } from "./lib/scroll";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Projects from "./components/Projects";
import About from "./components/About";
import Skills from "./components/Skills";
import Process from "./components/Process";
import Contact from "./components/Contact";

export default function App() {
  const [loading, setLoading] = useState(() => !prefersReducedMotion());
  const [heroStarted, setHeroStarted] = useState(() => prefersReducedMotion());

  // Smooth scrolling (Lenis + GSAP ticker). Skipped for reduced motion.
  useEffect(() => {
    initSmoothScroll();
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => window.clearTimeout(refresh);
  }, []);

  // Lock scroll while the preloader is on screen.
  useEffect(() => {
    if (loading) stopScroll();
    else startScroll();
  }, [loading]);

  const handleReveal = useCallback(() => setHeroStarted(true), []);
  const handleComplete = useCallback(() => {
    setLoading(false);
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="grain relative min-h-screen bg-void font-sans text-white">
      {loading && <Preloader onReveal={handleReveal} onComplete={handleComplete} />}
      <Cursor />
      <Nav />
      <main>
        <Hero started={heroStarted} />
        <Marquee />
        <Projects />
        <About />
        <Skills />
        <Process />
        <Contact />
      </main>
    </div>
  );
}
