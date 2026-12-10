import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { SECTIONS } from "../experience/sections";
import { gsap, ScrollTrigger, scrollToSection, startScroll, stopScroll } from "../experience/smoothScroll";
import { useUI } from "../store/useUI";
import { resumeData } from "../data/resume";
import { navFlags } from "../experience/navFlags";

const LINKS = SECTIONS.filter((s) => s.id !== "hero");

export default function Nav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const bar = useRef(null);
  const header = useRef(null);
  const menu = useRef(null);
  const inner = useRef(null);
  const pendingSection = useRef(null);
  const [open, setOpen] = useState(false);
  const active = useUI((s) => s.active);
  const setActive = useUI((s) => s.setActive);
  const introDone = useUI((s) => s.introDone);

  // Progress bar, hide-on-scroll header, active-section tracking.
  useEffect(() => {
    const triggers = [];
    triggers.push(
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          if (bar.current) bar.current.style.transform = `scaleX(${self.progress})`;
          const hide = self.direction === 1 && self.scroll() > 240;
          header.current?.classList.toggle("-translate-y-full", hide);
        },
      })
    );
    document.querySelectorAll("[data-section]").forEach((el) => {
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(el.dataset.section),
        })
      );
    });
    return () => triggers.forEach((t) => t.kill());
  }, [setActive]);

  useEffect(() => {
    if (!introDone) return;
    gsap.fromTo(inner.current, { yPercent: -100, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1, ease: "expo.out", delay: 0.6 });
  }, [introDone]);

  useLayoutEffect(() => {
    if (!open) {
      const section = pendingSection.current;
      pendingSection.current = null;
      if (section) scrollToSection(section);
      return;
    }

    stopScroll();
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    closeOnDesktop();
    const animation = gsap.context(() => {
      gsap.fromTo(menu.current, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.inOut" });
      gsap.fromTo(menu.current.querySelectorAll(".m-link"), { yPercent: 110 }, { yPercent: 0, duration: 0.8, ease: "expo.out", stagger: 0.05, delay: 0.25 });
    }, menu.current);

    return () => {
      animation.revert();
      desktop.removeEventListener("change", closeOnDesktop);
      startScroll();
    };
  }, [open]);

  const go = (section) => (e) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (pathname !== section.path) {
      navFlags.skipRouteScroll = true;
      navigate(section.path);
    }
    if (open) {
      // Scroll after the menu has closed and released the page scroll lock.
      pendingSection.current = section.id;
      setOpen(false);
    } else {
      scrollToSection(section.id);
    }
  };

  return (
    <>
      <header
        ref={header}
        className="fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out"
      >
        <div ref={inner} className="invisible">
        <div className="absolute inset-x-0 top-0 h-[2px] bg-white/5">
          <div ref={bar} className="h-full origin-left scale-x-0 bg-jade" />
        </div>
        <nav className="container-x flex items-center justify-between py-5" aria-label="Primary">
          <a href="/" onClick={go(SECTIONS[0])} className="group flex items-center gap-3" aria-label="Back to top">
            <span className="grid h-10 w-10 place-items-center rounded-full border border-white/15 font-display text-[13px] font-semibold transition-colors group-hover:border-jade group-hover:text-jade">
              HV
            </span>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-mute sm:block">
              Harsha Vardhan
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-white/10 bg-black/30 p-1.5 backdrop-blur-xl lg:flex">
            {LINKS.map((s) => (
              <li key={s.id}>
                <a
                  href={s.path}
                  onClick={go(s)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={`block rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                    active === s.id ? "bg-white/10 text-ink" : "text-mute hover:text-ink"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={resumeData.pdfPath}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full border border-white/15 px-5 py-2.5 text-[13px] font-semibold transition-colors hover:border-jade hover:text-jade sm:block"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="relative z-[70] grid h-10 w-10 place-items-center rounded-full border border-white/15 lg:hidden"
              aria-expanded={open}
              aria-controls={open ? "mobile-navigation" : undefined}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`} />
              <span className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`} />
            </button>
          </div>
        </nav>
        </div>
      </header>

      {open && (
        <nav
          ref={menu}
          id="mobile-navigation"
          aria-label="Mobile navigation"
          data-lenis-prevent
          className="fixed inset-0 z-[45] flex flex-col justify-between gap-6 overflow-y-auto overscroll-contain bg-[#060a08] px-6 pb-10 pt-28 lg:hidden"
        >
          <ul className="space-y-2">
            {LINKS.map((s, i) => (
              <li key={s.id} className="line-mask block">
                <a href={s.path} onClick={go(s)} className="m-link flex items-baseline gap-4 font-display text-[11vw] font-semibold leading-[1.05] tracking-tight">
                  <span className="font-mono text-xs text-jade">0{i + 1}</span>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={resumeData.pdfPath} target="_blank" rel="noreferrer" className="btn-primary shrink-0 self-start">
            Download resume
          </a>
        </nav>
      )}
    </>
  );
}
