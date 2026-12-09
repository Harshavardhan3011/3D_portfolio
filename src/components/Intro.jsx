import { useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, startScroll, stopScroll, reduceMotion } from "../experience/smoothScroll";
import { useUI } from "../store/useUI";
import { SplitChars } from "./kit";

const SEEN_KEY = "hv-intro-seen";

// The cut runs from (0, 62%) to (100, 38%); both halves are clipped along it
// so the whole intro screen looks sliced in two when they separate.
const CUT_TOP = "polygon(0 0, 100% 0, 100% 38%, 0 62%)";
const CUT_BOTTOM = "polygon(0 62%, 100% 38%, 100% 100%, 0 100%)";

function Face() {
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-[#040605] p-6 md:p-10">
      <div className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.28em] text-mute">
        <span>Harsha Vardhan — Portfolio</span>
        <span className="hidden sm:block">Visakhapatnam, IN</span>
      </div>

      <div className="text-center">
        <p className="intro-sub mb-5 font-mono text-[11px] uppercase tracking-[0.4em] text-jade">
          Design · Code · Play
        </p>
        <h1 className="font-display font-bold leading-[0.9] tracking-[-0.04em] text-ink" style={{ fontSize: "clamp(2.8rem, 11vw, 10rem)" }}>
          <SplitChars text="HARSHA" charClass="intro-char" className="block" />
          <SplitChars text="VARDHAN" charClass="intro-char" className="block text-outline" />
        </h1>
      </div>

      <div className="flex items-end justify-between">
        <span className="intro-meta font-mono text-[11px] uppercase tracking-[0.28em] text-mute">
          Loading the world
        </span>
        <span className="intro-meta font-display text-5xl font-light tabular-nums text-ink md:text-7xl">
          <span className="intro-count">0</span>
          <span className="text-jade">%</span>
        </span>
      </div>
    </div>
  );
}

export default function Intro() {
  const root = useRef(null);
  const tlRef = useRef(null);
  const [gone, setGone] = useState(false);
  const setIntroDone = useUI((s) => s.setIntroDone);
  const setScrollReady = useUI((s) => s.setScrollReady);

  useLayoutEffect(() => {
    const quick = reduceMotion || sessionStorage.getItem(SEEN_KEY) === "1";
    stopScroll();
    window.scrollTo(0, 0);

    const ctx = gsap.context(() => {
      const counters = root.current.querySelectorAll(".intro-count");
      const n = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem(SEEN_KEY, "1");
          startScroll();
          setGone(true);
          ScrollTrigger.refresh();
          setScrollReady();
        },
      });
      tlRef.current = tl;

      if (quick) {
        gsap.set(".intro-meta, .slash-svg", { autoAlpha: 0 });
        counters.forEach((c) => (c.textContent = "100"));
        tl.from(".intro-char", { yPercent: 110, duration: 0.7, ease: "expo.out", stagger: 0.025 });
      } else {
        tl.to(n, {
          v: 100,
          duration: 2.1,
          ease: "power2.inOut",
          onUpdate: () => counters.forEach((c) => (c.textContent = Math.round(n.v))),
        })
          .from(".intro-char", { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.045 }, 0.25)
          .from(".intro-sub", { autoAlpha: 0, y: 12, duration: 0.7, ease: "power3.out" }, 0.9)
          .to(".intro-meta", { autoAlpha: 0, duration: 0.3 }, "+=0.1")
          .fromTo(
            ".slash",
            { strokeDashoffset: 1 },
            { strokeDashoffset: 0, duration: 0.2, ease: "power4.in", stagger: 0.14 },
            "-=0.1"
          )
          .fromTo(".intro-flash", { opacity: 0 }, { opacity: 0.55, duration: 0.06, yoyo: true, repeat: 1 }, "-=0.05");
      }

      tl.addLabel("split", quick ? "-=0.1" : "+=0.12")
        .set(root.current, { pointerEvents: "none" }, "split")
        .call(setIntroDone, [], "split")
        .to(".half-top", { yPercent: -70, xPercent: -6, rotate: -2, duration: 1.25, ease: "expo.inOut" }, "split")
        .to(".half-bottom", { yPercent: 70, xPercent: 6, rotate: -2, duration: 1.25, ease: "expo.inOut" }, "split")
        .to(".slash-svg", { autoAlpha: 0, duration: 0.25 }, "split");
    }, root);

    return () => {
      ctx.revert();
      startScroll();
    };
  }, [setIntroDone, setScrollReady]);

  if (gone) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[100] overflow-hidden" role="presentation">
      <div className="half-top absolute inset-0 will-change-transform" style={{ clipPath: CUT_TOP }}>
        <Face />
      </div>
      <div className="half-bottom absolute inset-0 will-change-transform" style={{ clipPath: CUT_BOTTOM }} aria-hidden="true">
        <Face />
      </div>

      <svg className="slash-svg pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[
          [8, 0, 70, 100],
          [100, 18, 0, 88],
          [0, 62, 100, 38],
        ].map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            className="slash"
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
            stroke={i === 2 ? "#e8f0eb" : "#3dffa8"}
            strokeWidth={i === 2 ? 2 : 1.4}
            vectorEffect="non-scaling-stroke"
            style={{ filter: "drop-shadow(0 0 6px #3dffa8)" }}
          />
        ))}
      </svg>

      <div className="intro-flash pointer-events-none absolute inset-0 bg-jade opacity-0 mix-blend-screen" />

      <button
        type="button"
        onClick={() => tlRef.current?.timeScale(4)}
        className="absolute right-6 top-14 z-10 font-mono text-[11px] uppercase tracking-[0.28em] text-mute transition-colors hover:text-jade md:right-10 md:top-16"
      >
        Skip intro
      </button>
    </div>
  );
}
