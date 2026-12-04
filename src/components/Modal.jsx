import { useEffect, useLayoutEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { gsap, startScroll, stopScroll } from "../experience/smoothScroll";

export default function Modal({ onClose, label, children, accent = "#3dffa8" }) {
  const shell = useRef(null);
  const panel = useRef(null);

  useLayoutEffect(() => {
    stopScroll();
    const tl = gsap.timeline();
    tl.fromTo(shell.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }).fromTo(
      panel.current,
      { y: 60, rotateX: 12, autoAlpha: 0 },
      { y: 0, rotateX: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out" },
      0.05
    );
    return () => {
      tl.kill();
      startScroll();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    panel.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <div
      ref={shell}
      className="fixed inset-0 z-[90] flex items-end justify-center bg-black/70 p-0 backdrop-blur-md md:items-center md:p-8"
      onClick={onClose}
      style={{ perspective: "1400px" }}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-[28px] border border-white/10 bg-[#070c0a] outline-none md:rounded-[28px]"
        style={{ boxShadow: `0 40px 120px -40px ${accent}55` }}
      >
        <button
          type="button"
          onClick={onClose}
          className="sticky right-4 top-4 z-10 float-right m-4 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/60 backdrop-blur transition-colors hover:border-jade hover:text-jade"
          aria-label="Close"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M2 2l10 10M12 2L2 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
