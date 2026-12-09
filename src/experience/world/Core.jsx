import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

// HDR colours (values > 1 feed the bloom pass).
const JADE = new THREE.Color(0.25, 2.4, 1.35);
const EMBER = new THREE.Color(2.6, 0.75, 0.22);
const JADE_SOFT = new THREE.Color("#3dffa8");
const EMBER_SOFT = new THREE.Color("#ff6b2c");

// Three blade-like arcs orbiting the crystal: a nod to three-sword style.
const BLADES = [
  { tilt: [1.15, 0.25, 0], radius: 1.85, arc: 1.35, speed: 0.55 },
  { tilt: [-0.85, 0.9, 0.35], radius: 2.05, arc: 1.15, speed: -0.42 },
  { tilt: [0.25, -1.05, 1.05], radius: 2.25, arc: 1.0, speed: 0.33 },
];

function Blade({ cfg, world, index }) {
  const pivot = useRef();
  const spin = useRef();
  const core = useRef();
  const halo = useRef();
  const geo = useMemo(
    () => new THREE.TorusGeometry(cfg.radius, 0.011, 6, 220, Math.PI * cfg.arc),
    [cfg]
  );
  const haloGeo = useMemo(
    () => new THREE.TorusGeometry(cfg.radius, 0.05, 6, 160, Math.PI * cfg.arc),
    [cfg]
  );

  useFrame((_, dt) => {
    if (!spin.current || !pivot.current || !core.current || !halo.current) return;
    spin.current.rotation.z += dt * cfg.speed * (1 + world.warp * 2.5);
    pivot.current.scale.setScalar(THREE.MathUtils.lerp(0.6, 1, world.intro) * world.spread);
    core.current.color.lerpColors(JADE, EMBER, world.heat);
    halo.current.color.lerpColors(JADE_SOFT, EMBER_SOFT, world.heat);
    halo.current.opacity = 0.08 + 0.04 * Math.sin(performance.now() * 0.002 + index);
  });

  return (
    <group ref={pivot} rotation={cfg.tilt}>
      <group ref={spin} rotation={[0, 0, index * 2.1]}>
        <mesh geometry={geo}>
          <meshBasicMaterial ref={core} toneMapped={false} />
        </mesh>
        <mesh geometry={haloGeo}>
          <meshBasicMaterial
            ref={halo}
            transparent
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function Core({ world, mobile }) {
  const group = useRef();
  const gem = useRef();
  const shell = useRef();
  const heart = useRef();
  const heartMesh = useRef();

  useFrame((state, dt) => {
    const g = group.current;
    if (!g || !gem.current || !shell.current || !heart.current || !heartMesh.current) return;
    const t = state.clock.elapsedTime;
    g.position.copy(world.pos);
    g.position.y += Math.sin(t * 0.8) * 0.06;
    g.scale.setScalar(Math.max(0.001, world.scale * world.intro));
    g.rotation.y = world.px * 0.35;
    g.rotation.x = -world.py * 0.25;

    gem.current.rotation.y += dt * 0.22;
    gem.current.rotation.x += dt * 0.08;
    shell.current.rotation.y -= dt * 0.12;
    shell.current.rotation.z += dt * 0.05;
    heart.current.color.lerpColors(JADE, EMBER, world.heat).multiplyScalar(1.6);
    heartMesh.current.scale.setScalar(0.32 + Math.sin(t * 2.2) * 0.025);
  });

  return (
    <group ref={group}>
      <mesh ref={gem}>
        <icosahedronGeometry args={[1, 0]} />
        {mobile ? (
          <meshPhysicalMaterial
            color="#0d3b29"
            emissive="#0b2a1e"
            metalness={0.3}
            roughness={0.12}
            clearcoat={1}
            flatShading
            transparent
            opacity={0.92}
          />
        ) : (
          <MeshTransmissionMaterial
            samples={4}
            resolution={384}
            thickness={1.1}
            roughness={0.06}
            ior={1.55}
            chromaticAberration={0.18}
            anisotropy={0.25}
            distortion={0.25}
            distortionScale={0.4}
            temporalDistortion={0.08}
            color="#b9ffe0"
            attenuationColor="#3dffa8"
            attenuationDistance={1.6}
            flatShading
          />
        )}
      </mesh>

      <mesh ref={heartMesh}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial ref={heart} toneMapped={false} />
      </mesh>

      <mesh ref={shell} scale={1.42}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#3dffa8" wireframe transparent opacity={0.09} />
      </mesh>

      {BLADES.map((cfg, i) => (
        <Blade key={i} cfg={cfg} world={world} index={i} />
      ))}
    </group>
  );
}
