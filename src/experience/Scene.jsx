import { Component, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { easing } from "maath";
import * as THREE from "three";
import Core from "./world/Core";
import Dust from "./world/Dust";
import SkillGlobe from "./world/SkillGlobe";
import { createWorldState, sampleKeyframes } from "./world/keyframes";
import { scrollState } from "./scrollState";
import { useUI } from "../store/useUI";

const JADE = new THREE.Color("#3dffa8");
const EMBER = new THREE.Color("#ff6b2c");

// Runs first every frame: turns scroll + pointer into a damped world state
// that every other object reads.
function Director({ world, mobile }) {
  const target = useMemo(() => createWorldState(), []);
  const key = useRef();

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.1);
    sampleKeyframes(target, mobile);
    const introDone = useUI.getState().introDone;

    easing.damp3(world.pos, target.pos, 0.45, d);
    easing.damp(world, "scale", target.scale, 0.4, d);
    easing.damp(world, "globe", target.globe, 0.35, d);
    easing.damp(world, "warp", target.warp, 0.5, d);
    easing.damp(world, "heat", target.heat, 0.5, d);
    easing.damp(world, "spread", target.spread, 0.5, d);
    easing.damp(world, "px", scrollState.pointer.x, 0.6, d);
    easing.damp(world, "py", scrollState.pointer.y, 0.6, d);
    easing.damp(world, "intro", introDone ? 1 : 0, 0.7, d);

    const cam = state.camera;
    easing.damp3(cam.position, [world.px * 0.4, world.py * 0.25, 7], 0.5, d);
    cam.lookAt(0, 0, -1);

    if (key.current) key.current.color.lerpColors(JADE, EMBER, world.heat);
  });

  return <pointLight ref={key} position={[-4, 2, 3]} intensity={30} distance={14} />;
}

function World({ mobile }) {
  const world = useMemo(() => createWorldState(), []);
  return (
    <>
      <Director world={world} mobile={mobile} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <pointLight position={[4, -2, -2]} color="#5d7bff" intensity={18} distance={12} />

      {!mobile && (
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={2.5} position={[0, 3, -6]} scale={[10, 2, 1]} />
          <Lightformer form="rect" intensity={1.5} color="#3dffa8" position={[-5, 0, -2]} scale={[2, 8, 1]} />
          <Lightformer form="ring" intensity={2} color="#ffffff" position={[4, 1, 2]} scale={2} />
        </Environment>
      )}

      <Core world={world} mobile={mobile} />
      <SkillGlobe world={world} mobile={mobile} />
      <Dust world={world} count={mobile ? 900 : 2200} />
    </>
  );
}

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn("3D scene disabled:", err?.message);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function Scene({ mobile }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <SceneBoundary>
        <Canvas
          dpr={[1, mobile ? 1.5 : 1.75]}
          camera={{ position: [0, 0, 7], fov: 42, near: 0.1, far: 60 }}
          gl={{ antialias: false, powerPreference: "high-performance", alpha: false }}
        >
          <color attach="background" args={["#050807"]} />
          <fog attach="fog" args={["#050807", 9, 30]} />
          <World mobile={mobile} />
          {!mobile && (
            <EffectComposer multisampling={0}>
              <Bloom mipmapBlur luminanceThreshold={0.6} luminanceSmoothing={0.2} intensity={1.15} />
              <Vignette eskil={false} offset={0.2} darkness={0.75} />
            </EffectComposer>
          )}
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
