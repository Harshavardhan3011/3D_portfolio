import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { skills } from "../../data/skills";

const RADIUS = 2.35;

function labelTexture(text) {
  const font = '600 44px "JetBrains Mono", ui-monospace, monospace';
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + 64;
  c.width = w;
  c.height = 80;
  ctx.font = font;
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#3dffa8";
  ctx.beginPath();
  ctx.arc(16, 40, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e8f0eb";
  ctx.fillText(text, 36, 42);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return { tex, aspect: w / 80 };
}

export default function SkillGlobe({ world, mobile }) {
  const group = useRef();
  const [labels, setLabels] = useState([]);

  useEffect(() => {
    let cancelled = false;
    let made = [];
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (cancelled) return;
      const n = skills.length;
      made = skills.map((s, i) => {
        // Fibonacci sphere distribution
        const y = 1 - (i / (n - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const phi = i * Math.PI * (3 - Math.sqrt(5));
        const { tex, aspect } = labelTexture(s.name);
        return {
          key: s.name,
          tex,
          aspect,
          pos: [Math.cos(phi) * r * RADIUS, y * RADIUS * 0.92, Math.sin(phi) * r * RADIUS],
        };
      });
      setLabels(made);
    });
    return () => {
      cancelled = true;
      made.forEach((l) => l.tex.dispose());
    };
  }, []);

  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const vis = world.globe * world.intro;
    g.visible = vis > 0.01;
    if (!g.visible) return;
    g.position.copy(world.pos);
    g.scale.setScalar(0.55 + vis * 0.45);
    g.rotation.y += dt * (0.18 + world.px * 0.25);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -world.py * 0.35, 0.05);
    const base = mobile ? 0.45 : 1;
    g.children.forEach((sprite) => {
      sprite.getWorldPosition(tmp);
      // Fade labels on the far side of the globe for depth.
      const depth = THREE.MathUtils.clamp((tmp.z - (world.pos.z - RADIUS)) / (RADIUS * 2), 0, 1);
      sprite.material.opacity = vis * base * (0.18 + depth * 0.82);
    });
  });

  return (
    <group ref={group} visible={false}>
      {labels.map((l) => (
        <sprite key={l.key} position={l.pos} scale={[0.32 * l.aspect, 0.32, 1]}>
          <spriteMaterial map={l.tex} transparent depthWrite={false} opacity={0} />
        </sprite>
      ))}
    </group>
  );
}
