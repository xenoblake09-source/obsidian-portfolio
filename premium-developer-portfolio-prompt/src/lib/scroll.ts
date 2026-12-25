import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "./gsapSetup";

export { gsap, ScrollTrigger, prefersReducedMotion, isFinePointer } from "./gsapSetup";

let lenis: Lenis | null = null;

export function initSmoothScroll(): Lenis | null {
  if (lenis || prefersReducedMotion()) return lenis;
  lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  });
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (time: number) => lenis?.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function getLenis(): Lenis | null {
  return lenis;
}

export function scrollToTarget(target: string | number) {
  if (lenis) {
    lenis.scrollTo(target as never, {
      offset: typeof target === "string" ? -70 : 0,
      duration: 1.5,
      easing: (t: number) => 1 - Math.pow(1 - t, 4),
    });
  } else if (typeof target === "string") {
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
  } else {
    window.scrollTo({ top: target, behavior: "smooth" });
  }
}

export function stopScroll() {
  lenis?.stop();
  document.body.style.overflow = "hidden";
}

export function startScroll() {
  lenis?.start();
  document.body.style.overflow = "";
}
