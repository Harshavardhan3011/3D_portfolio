import { useRef } from "react";
import { gsap } from "../experience/smoothScroll";
import { useGsap, SplitWords, CountUp } from "../components/kit";
import { resumeData } from "../data/resume";
import { projects } from "../data/projects";
import { skills } from "../data/skills";

const PHOTO = "/assets/profile/harsha.jpg";

const STATEMENT =
  "I'm Harsha — a developer who treats every interface like a boss fight: learn the pattern, find the opening, land it clean. React, Tailwind and JavaScript are my three swords. Python, C and SQL keep the edge sharp.";

const STATS = [
  { to: projects.length, suffix: "+", label: "Projects shipped" },
  { to: skills.length, suffix: "", label: "Skills in the arsenal" },
  { to: 20, suffix: "+", label: "Coding challenges solved" },
  { to: 2026, from: 2019, suffix: "", label: "Graduating, B.Tech CSE" },
];

export default function About() {
  const root = useRef(null);

  useGsap(root, () => {
    gsap.fromTo(
      ".about-word",
      { opacity: 0.12 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.08,
        scrollTrigger: { trigger: ".about-statement", start: "top 78%", end: "bottom 40%", scrub: true },
      }
    );

    gsap.fromTo(
      ".about-card",
      { rotateY: -24, rotateX: 10, z: -120 },
      {
        rotateY: 14,
        rotateX: -6,
        z: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
    gsap.fromTo(
      ".about-photo",
      { scale: 1.3, yPercent: -8 },
      {
        scale: 1.05,
        yPercent: 8,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      }
    );
    gsap.fromTo(".about-card", { clipPath: "inset(100% 0% 0% 0% round 28px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 28px)",
      duration: 1.4,
      ease: "expo.out",
      scrollTrigger: { trigger: ".about-card", start: "top 85%" },
    });
    gsap.from(".about-stat", {
      y: 50,
      autoAlpha: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: ".about-stats", start: "top 85%" },
    });
  });

  return (
    <section ref={root} data-section="about" id="about" className="relative py-28 md:py-44">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5" style={{ perspective: "1200px" }}>
            <figure
              className="about-card relative mx-auto aspect-[4/5] w-full max-w-[420px] overflow-hidden rounded-[28px] border border-white/10 bg-black/40"
              style={{ transformStyle: "preserve-3d" }}
            >
              <img
                src={PHOTO}
                alt="Portrait of Harsha Vardhan"
                className="about-photo h-full w-full object-cover object-top"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-void via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                <div>
                  <p className="font-display text-lg font-semibold">{resumeData.name}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-jade">Developer · Designer · Gamer</p>
                </div>
              </figcaption>
              {["left-4 top-4 border-l border-t", "right-4 top-4 border-r border-t", "left-4 bottom-4 border-l border-b", "right-4 bottom-4 border-r border-b"].map((c) => (
                <span key={c} className={`absolute h-5 w-5 border-jade/70 ${c}`} aria-hidden="true" />
              ))}
            </figure>
          </div>

          <div className="lg:col-span-7 lg:pl-6">
            <p className="eyebrow mb-8 flex items-center gap-3">
              <span className="text-ink/40">01</span>
              <span className="h-px w-10 bg-jade/60" />
              About
            </p>
            <p
              className="about-statement font-display font-medium leading-[1.18] tracking-[-0.02em] text-ink"
              style={{ fontSize: "clamp(1.55rem, 3.1vw, 2.9rem)" }}
            >
              <SplitWords text={STATEMENT} wordClass="about-word" />
            </p>
            <p className="lede mt-10 max-w-xl">{resumeData.summary}</p>
            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-6 border-t border-white/10 pt-8 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Based in</dt>
                <dd className="mt-1">Visakhapatnam, India</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Studying</dt>
                <dd className="mt-1">B.Tech, Computer Science</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Focus</dt>
                <dd className="mt-1">Front-end &amp; UI systems</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">Status</dt>
                <dd className="mt-1 text-jade">Open to opportunities</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="about-stats mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 md:mt-32 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="about-stat bg-void/90 p-6 backdrop-blur md:p-10">
              <p className="font-display text-4xl font-semibold tracking-tight text-ink md:text-6xl">
                <CountUp to={s.to} from={s.from ?? 0} suffix={s.suffix} />
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
