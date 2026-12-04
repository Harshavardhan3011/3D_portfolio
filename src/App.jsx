import { useEffect, useRef } from "react";
import { BrowserRouter as Router, useLocation, useNavigate } from "react-router-dom";
import Scene from "./experience/Scene";
import { resolveSegment } from "./experience/sections";
import { navFlags } from "./experience/navFlags";
import { ScrollTrigger, scrollToSection } from "./experience/smoothScroll";
import { measureSections } from "./experience/scrollState";
import { useIsMobile } from "./components/kit";
import { useUI } from "./store/useUI";
import Intro from "./components/Intro";
import Nav from "./components/Nav";
import Cursor from "./components/Cursor";
import SEO from "./components/SEO";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Arena from "./sections/Arena";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";
import { socialLinks } from "./data/socialLinks";
import { resumeData } from "./data/resume";

function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-void/80 backdrop-blur-xl">
      <div className="container-x flex flex-col items-start justify-between gap-6 py-8 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-ink">
            {socialLinks.fullName}
          </p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
            © {new Date().getFullYear()} · Visakhapatnam, IN
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
          <a href={socialLinks.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-jade">
            GitHub
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-jade">
            LinkedIn
          </a>
          <a href={socialLinks.instagram} target="_blank" rel="noreferrer" className="transition-colors hover:text-jade">
            Instagram
          </a>
          <a href={resumeData.pdfPath} target="_blank" rel="noreferrer" className="transition-colors hover:text-jade">
            Resume
          </a>
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="rounded-full border border-white/15 px-3.5 py-1.5 text-ink transition-colors hover:border-jade hover:text-jade"
          >
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}

function Experience() {
  const mobile = useIsMobile();
  const scrollReady = useUI((s) => s.scrollReady);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const didInitialRoute = useRef(false);

  useEffect(() => {
    measureSections();
    ScrollTrigger.refresh();
    let active = true;
    document.fonts?.ready.then(() => {
      if (!active) return;
      measureSections();
      ScrollTrigger.refresh();
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!scrollReady) return;
    const segment = pathname.replace(/^\/+|\/+$/g, "").split("/")[0] || "";
    const target = resolveSegment(segment);

    if (!target) {
      navigate("/", { replace: true });
      return;
    }

    if (pathname !== target.path) {
      navigate(target.path, { replace: true });
    }

    if (navFlags.skipRouteScroll) {
      navFlags.skipRouteScroll = false;
      didInitialRoute.current = true;
      return;
    }

    if (!didInitialRoute.current) {
      didInitialRoute.current = true;
      if (target.id !== "hero") {
        requestAnimationFrame(() => scrollToSection(target.id, { immediate: true }));
      }
      return;
    }

    scrollToSection(target.id);
  }, [pathname, scrollReady, navigate]);

  return (
    <>
      <SEO />
      <Scene mobile={mobile} />
      <div className="grain" aria-hidden="true" />
      <Intro />
      <Cursor />
      <Nav />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Arena />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Experience />
    </Router>
  );
}
