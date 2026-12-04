import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const NEAR = 6;
const FAR = -34;
const DEPTH = NEAR - FAR;

function dotTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.35, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Dust({ world, count = 2200 }) {
  const points = useRef();
  const mat = useRef();
  const map = useMemo(dotTexture, []);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.5 + Math.pow(Math.random(), 0.6) * 13;
      const a = Math.random() * Math.PI * 2;
      arr[i * 3] = Math.cos(a) * r;
      arr[i * 3 + 1] = Math.sin(a) * r * 0.62;
      arr[i * 3 + 2] = FAR + Math.random() * DEPTH;
    }
    return arr;
  }, [count]);

  const jade = useMemo(() => new THREE.Color("#a9ffd6"), []);
  const ember = useMemo(() => new THREE.Color("#ffb08a"), []);

  useFrame((state, dt) => {
    if (!points.current || !mat.current) return;
    const speed = (0.35 + world.warp * 26) * Math.min(dt, 0.05);
    const attr = points.current.geometry.attributes.position;
    const a = attr.array;
    for (let i = 2; i < a.length; i += 3) {
      a[i] += speed;
      if (a[i] > NEAR) a[i] -= DEPTH;
    }
    attr.needsUpdate = true;
    points.current.rotation.z = state.clock.elapsedTime * 0.015;
    mat.current.size = 0.045 + world.warp * 0.05;
    mat.current.color.lerpColors(jade, ember, world.heat);
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        ref={mat}
        map={map}
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
