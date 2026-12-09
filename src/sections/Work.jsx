import { useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../experience/smoothScroll";
import { useGsap, ArrowUpRight, Arrow } from "../components/kit";
import Modal from "../components/Modal";
import { projects } from "../data/projects";
import { socialLinks } from "../data/socialLinks";

function ProjectDetail({ project, onClose }) {
  const [shot, setShot] = useState(0);
  return (
    <Modal onClose={onClose} label={project.title} accent={project.accentColor}>
      <div className="p-6 md:p-10">
        <p className="eyebrow mb-3" style={{ color: project.accentColor }}>
          {project.type} · {project.year}
        </p>
        <h3 className="max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
          {project.title}
        </h3>
        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-black">
          <img src={project.images[shot]} alt={`${project.title} screenshot ${shot + 1}`} className="max-h-[56vh] w-full object-contain" />
        </div>
        {project.images.length > 1 && (
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {project.images.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setShot(i)}
                className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border transition ${
                  i === shot ? "border-jade" : "border-white/10 opacity-50 hover:opacity-100"
                }`}
                aria-label={`Show screenshot ${i + 1}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        )}
        <div className="mt-10 grid gap-10 md:grid-cols-5">
          <div className="md:col-span-3">
            <p className="lede">{project.desc}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer" className="btn-primary mt-8">
                Visit live site <ArrowUpRight />
              </a>
            )}
          </div>
          <ul className="space-y-3 md:col-span-2">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 border-b border-white/10 pb-3 text-sm text-ink/85">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: project.accentColor }} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  );
}

export default function Work() {
  const root = useRef(null);
  const pin = useRef(null);
  const track = useRef(null);
  const [open, setOpen] = useState(null);

  useGsap(root, () => {
    const cards = gsap.utils.toArray(".work-card");
    const distance = () => Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth);

    gsap.to(track.current, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: pin.current,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    });

    // Bend cards around an invisible cylinder based on distance from centre.
    const bend = () => {
      const vw = window.innerWidth;
      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        if (r.right < -vw * 0.5 || r.left > vw * 1.5) return;
        const off = (r.left + r.width / 2 - vw / 2) / vw;
        const clamped = gsap.utils.clamp(-1.2, 1.2, off);
        if (!card.firstElementChild) return;
        gsap.set(card.firstElementChild, {
          transformPerspective: 1400,
          rotateY: clamped * -32,
          z: -Math.abs(clamped) * 220,
          opacity: 1 - Math.min(Math.abs(clamped) * 0.45, 0.55),
        });
      });
    };
    gsap.ticker.add(bend);
    ScrollTrigger.addEventListener("refresh", bend);

    gsap.from(".work-intro > *", {
      autoAlpha: 0,
      y: 40,
      duration: 1,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: pin.current, start: "top 70%" },
    });

    return () => {
      gsap.ticker.remove(bend);
      ScrollTrigger.removeEventListener("refresh", bend);
    };
  });

  return (
    <section ref={root} data-section="work" id="work" className="relative">
      <div ref={pin} className="relative flex h-[100svh] items-center overflow-hidden">
        <div ref={track} className="flex h-full items-center gap-6 pl-5 pr-[10vw] will-change-transform md:gap-10 md:pl-10">
          <div className="work-intro flex w-[82vw] shrink-0 flex-col justify-center sm:w-[60vw] lg:w-[38vw]">
            <p className="eyebrow mb-6 flex items-center gap-3">
              <span className="text-ink/40">03</span>
              <span className="h-px w-10 bg-jade/60" />
              Selected work
            </p>
            <h2 className="h-section">Things I&apos;ve built.</h2>
            <p className="lede mt-6 max-w-md">
              Dashboards, tools and experiences — each one shipped, deployed and live. Keep
              scrolling to move through them.
            </p>
            <p className="mt-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-mute">
              Scroll <Arrow className="text-jade" />
            </p>
          </div>

          {projects.map((p, i) => (
            <article key={p.slug} className="work-card w-[84vw] shrink-0 sm:w-[64vw] lg:w-[46vw]" style={{ transformStyle: "preserve-3d" }}>
              <div className="group relative will-change-transform" style={{ transformStyle: "preserve-3d" }}>
                <button
                  type="button"
                  onClick={() => setOpen(p)}
                  className="block w-full text-left"
                  aria-label={`Open details for ${p.title}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] border border-white/10 bg-black">
                    <img
                      src={p.images[0]}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                    <span className="absolute left-5 top-5 font-display text-6xl font-bold text-white/15 md:text-8xl">
                      0{i + 1}
                    </span>
                    <span
                      className="absolute right-5 top-5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-void"
                      style={{ background: p.accentColor }}
                    >
                      {p.status}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">
                        {p.type} · {p.year}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold leading-tight tracking-tight md:text-3xl">
                        {p.title}
                      </h3>
                    </div>
                  </div>
                </button>
                <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <p className="max-w-md text-sm leading-relaxed text-mute">{p.shortDesc}</p>
                  <div className="flex shrink-0 gap-2">
                    <button type="button" onClick={() => setOpen(p)} className="btn-ghost !px-4 !py-2.5 text-xs">
                      Details
                    </button>
                    {p.link && (
                      <a href={p.link} target="_blank" rel="noreferrer" className="btn-primary !px-4 !py-2.5 text-xs">
                        Live <ArrowUpRight />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div className="flex w-[70vw] shrink-0 flex-col justify-center sm:w-[40vw] lg:w-[26vw]">
            <p className="font-display text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
              More experiments live on GitHub.
            </p>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" className="btn-ghost mt-8 self-start">
              github.com/Harshavardhan3011 <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      {open && <ProjectDetail project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
