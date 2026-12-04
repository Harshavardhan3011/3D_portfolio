import { useEffect, useRef } from "react";
import { gsap } from "../experience/smoothScroll";

// Soft ring cursor that trails the pointer and swells over interactive elements.
export default function Cursor() {
  const ring = useRef(null);
  const dot = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.08 });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.08 });

    const move = (e) => {
      rx(e.clientX);
      ry(e.clientY);
      dx(e.clientX);
      dy(e.clientY);
    };
    const over = (e) => {
      const hit = e.target.closest("a, button, [data-cursor]");
      gsap.to(ring.current, { scale: hit ? 2.2 : 1, duration: 0.35, ease: "power3.out" });
      ring.current.classList.toggle("bg-jade/10", !!hit);
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    gsap.to([ring.current, dot.current], { autoAlpha: 1, duration: 0.4 });
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        className="pointer-events-none invisible fixed left-0 top-0 z-[120] -ml-4 -mt-4 h-8 w-8 rounded-full border border-jade/70 mix-blend-difference"
        aria-hidden="true"
      />
      <div
        ref={dot}
        className="pointer-events-none invisible fixed left-0 top-0 z-[120] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-jade"
        aria-hidden="true"
      />
    </>
  );
}
