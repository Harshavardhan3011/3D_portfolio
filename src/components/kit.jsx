import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "../experience/smoothScroll";

/** Runs GSAP code scoped to a ref and reverts it on cleanup. */
export function useGsap(scope, fn, deps = []) {
  useLayoutEffect(() => {
    const ctx = gsap.context(fn, scope);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export function useIsMobile(query = "(max-width: 767px)") {
  const [m, setM] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return m;
}

/** Letters wrapped in masks so they can slide up into view. */
export function SplitChars({ text, className = "", charClass = "char" }) {
  return (
    <span className={className} aria-label={text} role="text">
      {text.split("").map((c, i) => (
        <span key={i} aria-hidden="true" className="line-mask">
          <span className={`${charClass} inline-block will-change-transform`}>
            {c === " " ? " " : c}
          </span>
        </span>
      ))}
    </span>
  );
}

/** Words as separate spans (for scroll-scrubbed highlighting). */
export function SplitWords({ text, className = "", wordClass = "word" }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className={`${wordClass} inline-block`}>
          {w}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/** Section heading: eyebrow + masked line reveal on scroll. */
export function SectionHead({ index, label, title, align = "left", children }) {
  const ref = useRef(null);
  useGsap(ref, () => {
    gsap.from(".sh-line", {
      yPercent: 105,
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: { trigger: ref.current, start: "top 82%" },
    });
    gsap.from(".sh-fade", {
      autoAlpha: 0,
      y: 18,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.08,
      scrollTrigger: { trigger: ref.current, start: "top 82%" },
    });
  });
  const lines = Array.isArray(title) ? title : [title];
  return (
    <div ref={ref} className={align === "center" ? "text-center" : ""}>
      <p className={`eyebrow sh-fade mb-6 flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        <span className="text-ink/40">{index}</span>
        <span className="h-px w-10 bg-jade/60" />
        {label}
      </p>
      <h2 className="h-section">
        {lines.map((l, i) => (
          <span key={i} className="line-mask block">
            <span className="sh-line block">{l}</span>
          </span>
        ))}
      </h2>
      {children && <div className="sh-fade mt-6">{children}</div>}
    </div>
  );
}

/** Number that counts up when scrolled into view. */
export function CountUp({ to, from = 0, suffix = "", duration = 1.8 }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const obj = { v: from };
    el.textContent = `${from}${suffix}`;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: to,
          duration,
          ease: "power3.out",
          onUpdate: () => (el.textContent = `${Math.round(obj.v)}${suffix}`),
        }),
    });
    return () => st.kill();
  }, [to, from, suffix, duration]);
  return <span ref={ref} />;
}

export function Arrow({ className = "" }) {
  return (
    <svg className={`arrow ${className}`} width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = "" }) {
  return (
    <svg className={`arrow ${className}`} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2 10L10 2M4 2h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function isVideo(src = "") {
  return /\.(mp4|webm|mov)$/i.test(src);
}

/** Image or muted looping video depending on the file type. */
export function Media({ src, alt = "", className = "", autoPlay = false, controls = false, eager = false }) {
  if (isVideo(src)) {
    return (
      <video
        src={src}
        className={className}
        muted={!controls}
        loop
        playsInline
        autoPlay={autoPlay}
        controls={controls}
        preload={autoPlay || controls ? "auto" : "metadata"}
        aria-label={alt}
      />
    );
  }
  return <img src={src} alt={alt} className={className} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
