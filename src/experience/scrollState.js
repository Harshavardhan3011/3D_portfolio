// Mutable, render-free state shared between the DOM scroll layer and the
// WebGL world. Written by the scroll engine, read inside useFrame.
export const scrollState = {
  y: 0,
  vh: typeof window !== "undefined" ? window.innerHeight : 800,
  sections: [], // [{ id, top, height }]
  pointer: { x: 0, y: 0 },
};

export function measureSections() {
  const nodes = document.querySelectorAll("[data-section]");
  const y = window.scrollY;
  scrollState.vh = window.innerHeight;
  scrollState.sections = Array.from(nodes).map((el) => {
    const r = el.getBoundingClientRect();
    return { id: el.dataset.section, top: r.top + y, height: Math.max(1, r.height) };
  });
}

if (typeof window !== "undefined") {
  window.addEventListener(
    "pointermove",
    (e) => {
      scrollState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      scrollState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    },
    { passive: true }
  );
}
