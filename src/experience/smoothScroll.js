import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollState, measureSections } from "./scrollState";

gsap.registerPlugin(ScrollTrigger);

export const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let lenis = null;
let initialised = false;

export function initSmoothScroll() {
  if (initialised) return;
  initialised = true;

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  ScrollTrigger.addEventListener("refresh", measureSections);
  window.addEventListener("resize", () => ScrollTrigger.refresh());

  if (reduceMotion) {
    window.addEventListener(
      "scroll",
      () => {
        scrollState.y = window.scrollY;
      },
      { passive: true }
    );
    return;
  }

  lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, touchMultiplier: 1.3 });
  lenis.on("scroll", (e) => {
    scrollState.y = e.animatedScroll;
    ScrollTrigger.update();
  });
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function stopScroll() {
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
}

export function startScroll() {
  document.documentElement.style.overflow = "";
  lenis?.start();
}

export function scrollToSection(id, { immediate = false } = {}) {
  const el = document.querySelector(`[data-section="${id}"]`);
  if (!el) return;
  const top = id === "hero" ? 0 : el.getBoundingClientRect().top + window.scrollY;
  if (lenis) {
    lenis.scrollTo(top, {
      immediate,
      duration: 1.6,
      easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    });
  } else {
    window.scrollTo({ top, behavior: immediate || reduceMotion ? "auto" : "smooth" });
  }
}

export { gsap, ScrollTrigger };
