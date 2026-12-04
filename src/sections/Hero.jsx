import { useRef } from "react";
import { gsap, scrollToSection } from "../experience/smoothScroll";
import { useUI } from "../store/useUI";
import { SplitChars, useGsap, Arrow } from "../components/kit";
import { socialLinks } from "../data/socialLinks";

export default function Hero() {
  const root = useRef(null);
  const introDone = useUI((s) => s.introDone);

  useGsap(
    root,
    () => {
      if (!introDone) {
        gsap.set(".hero-char", { yPercent: 115 });
        gsap.set(".hero-fade", { autoAlpha: 0, y: 24 });
        return;
      }
      gsap
        .timeline({ delay: 0.35 })
        .fromTo(".hero-char", { yPercent: 115 }, { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.04 })
        .fromTo(
          ".hero-fade",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.09 },
          "-=0.9"
        );

      // Parallax the type away as the camera leaves the hero.
      gsap.to(".hero-name", {
        yPercent: -35,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-inner", {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "35% top", end: "85% top", scrub: true },
      });
    },
    [introDone]
  );

  return (
    <section ref={root} data-section="hero" id="top" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <div className="hero-inner container-x relative pb-10 pt-32 md:pb-14">
        <p className="hero-fade eyebrow mb-6 flex items-center gap-3">
          <span className="pulse-dot h-2 w-2 rounded-full bg-jade" />
          Full-stack developer &amp; product designer
        </p>

        <h1
          className="hero-name font-display font-bold leading-[0.86] tracking-[-0.045em] text-ink"
          style={{ fontSize: "clamp(3.4rem, 13.5vw, 13.5rem)" }}
        >
          <SplitChars text="HARSHA" charClass="hero-char" className="block" />
          <SplitChars text="VARDHAN" charClass="hero-char" className="block text-outline" />
        </h1>

        <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12 md:items-end">
          <p className="hero-fade lede max-w-md md:col-span-5">
            I build fast, clean and responsive web experiences — React on the front, solid
            fundamentals underneath, and an eye for interfaces that feel alive.
          </p>

          <div className="hero-fade flex flex-wrap gap-3 md:col-span-4">
            <button type="button" className="btn-primary" onClick={() => scrollToSection("work")}>
              See the work <Arrow />
            </button>
            <button type="button" className="btn-ghost" onClick={() => scrollToSection("contact")}>
              Get in touch
            </button>
          </div>

          <div className="hero-fade hidden items-center justify-end gap-4 md:col-span-3 md:flex">
            <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-mute">Scroll</span>
            <span className="relative h-14 w-px overflow-hidden bg-white/10">
              <span className="scroll-cue absolute inset-0 bg-jade" />
            </span>
          </div>
        </div>

        <div className="hero-fade mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
          <span>Based in {socialLinks.location.split(",").slice(0, 2).join(",")}</span>
          <span>B.Tech CSE · Class of 2026</span>
          <span className="text-jade">Open to work</span>
        </div>
      </div>
    </section>
  );
}
