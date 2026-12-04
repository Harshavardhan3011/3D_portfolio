import * as THREE from "three";
import { scrollState } from "../scrollState";

// What the world looks like while each section is centred in the viewport.
// pos: where the crystal core sits · scale: its size · globe: skill-globe
// visibility · warp: particle speed · heat: emerald → ember colour shift ·
// spread: how far the three blade-rings open up.
const DESKTOP = {
  hero: { pos: [2.15, 0.05, 0], scale: 1.15, globe: 0, warp: 0, heat: 0, spread: 1 },
  about: { pos: [-2.7, 0.15, -1.4], scale: 0.9, globe: 0, warp: 0, heat: 0, spread: 1.35 },
  skills: { pos: [2.45, 0, -0.6], scale: 0.45, globe: 1, warp: 0, heat: 0, spread: 0.75 },
  work: { pos: [0, 0.3, -6], scale: 0.7, globe: 0, warp: 1, heat: 0, spread: 1.8 },
  arena: { pos: [0, 0.1, -5], scale: 0.85, globe: 0, warp: 0.2, heat: 1, spread: 2.3 },
  journey: { pos: [0, 0, -5.5], scale: 0.6, globe: 0, warp: 0, heat: 0, spread: 1.2 },
  contact: { pos: [0, 0.55, -1], scale: 1.05, globe: 0, warp: 0, heat: 0, spread: 0.95 },
};

function forMobile(k) {
  return {
    ...k,
    pos: [k.pos[0] * 0.15, k.pos[1] + (k.globe ? 0 : 1.1), k.pos[2] - 1.6],
    scale: k.scale * 0.85,
  };
}

const MOBILE = Object.fromEntries(Object.entries(DESKTOP).map(([k, v]) => [k, forMobile(v)]));

const smooth = (t) => t * t * (3 - 2 * t);

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();

// Fills `out` with the blended keyframe for the current scroll position.
export function sampleKeyframes(out, mobile) {
  const table = mobile ? MOBILE : DESKTOP;
  const { y, vh, sections } = scrollState;
  if (!sections.length) {
    assign(out, table.hero, table.hero, 0);
    return out;
  }

  const probe = y + vh * 0.5;
  let f = 0;
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i];
    if (probe >= s.top) f = i + Math.min(1, (probe - s.top) / s.height);
  }
  // Shift so that a section's centre maps exactly onto its keyframe.
  const g = Math.max(0, f - 0.5);
  const i = Math.min(Math.floor(g), sections.length - 1);
  const t = Math.min(1, g - i);
  const a = table[sections[i].id] || table.hero;
  const b = table[sections[Math.min(i + 1, sections.length - 1)].id] || a;
  assign(out, a, b, smooth(t));
  return out;
}

function assign(out, a, b, t) {
  _a.fromArray(a.pos);
  _b.fromArray(b.pos);
  out.pos.lerpVectors(_a, _b, t);
  out.scale = THREE.MathUtils.lerp(a.scale, b.scale, t);
  out.globe = THREE.MathUtils.lerp(a.globe, b.globe, t);
  out.warp = THREE.MathUtils.lerp(a.warp, b.warp, t);
  out.heat = THREE.MathUtils.lerp(a.heat, b.heat, t);
  out.spread = THREE.MathUtils.lerp(a.spread, b.spread, t);
}

export function createWorldState() {
  return {
    pos: new THREE.Vector3(...DESKTOP.hero.pos),
    scale: 0.001, // grows in after the intro
    globe: 0,
    warp: 0,
    heat: 0,
    spread: 1,
    px: 0,
    py: 0,
    intro: 0,
  };
}
