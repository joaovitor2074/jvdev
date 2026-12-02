import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Center, ContactShadows, Environment, Float, PresentationControls, Sparkles, useGLTF } from "@react-three/drei";
import InViewCanvas from "../three/InViewCanvas";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const STEAM_PUFFS = 7;

function useSoftTexture() {
  return useMemo(() => {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255,255,255,0.9)");
    gradient.addColorStop(0.4, "rgba(255,255,255,0.35)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }, []);
}

/** Vapor: puffs suaves que sobem, abrem e somem em loop. */
function Steam({ top }) {
  const texture = useSoftTexture();
  const sprites = useRef([]);
  const phases = useMemo(() => Array.from({ length: STEAM_PUFFS }, (_, i) => i / STEAM_PUFFS), []);

  useFrame((state) => {
    const time = state.clock.elapsedTime * 0.32;
    sprites.current.forEach((sprite, index) => {
      if (!sprite) return;
      const t = (time + phases[index]) % 1;
      sprite.position.set(Math.sin(t * 5 + index) * 0.12, top + t * 1.5, Math.cos(t * 4 + index) * 0.06);
      const scale = 0.25 + t * 0.85;
      sprite.scale.set(scale, scale, scale);
      sprite.material.opacity = Math.sin(t * Math.PI) * 0.5;
    });
  });

  return phases.map((_, index) => (
    <sprite
      key={index}
      ref={(el) => {
        sprites.current[index] = el;
      }}
    >
      <spriteMaterial map={texture} transparent depthWrite={false} opacity={0} color="#dbeafe" />
    </sprite>
  ));
}

function Coffee({ calm }) {
  const { scene } = useGLTF("/models/coffee.glb");
  const [top, setTop] = useState(null);

  return (
    <>
      <Center onCentered={({ height }) => setTop(height / 2)}>
        <primitive object={scene} scale={3} />
      </Center>
      {top !== null && !calm && <Steam top={top} />}
    </>
  );
}

export default function CoffeeScene() {
  const calm = usePrefersReducedMotion();

  return (
    <InViewCanvas camera={{ position: [0, 0.6, 8], fov: 38 }}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} />
      <pointLight position={[-3, 1, 2]} intensity={12} color="#60a5fa" />
      <pointLight position={[3, -1, 2]} intensity={8} color="#f59e0b" />

      <PresentationControls
        global
        cursor
        snap
        speed={1.4}
        polar={[-0.2, 0.3]}
        azimuth={[-0.8, 0.8]}
        config={{ mass: 1, tension: 170, friction: 22 }}
      >
        <group position={[0, -0.75, 0]} scale={0.85}>
          <Float speed={calm ? 0 : 1.6} rotationIntensity={calm ? 0 : 0.35} floatIntensity={calm ? 0 : 0.6}>
            <Coffee calm={calm} />
          </Float>
        </group>
      </PresentationControls>

      <ContactShadows position={[0, -2, 0]} opacity={0.45} scale={6} blur={2.6} far={3} color="#020617" />
      {!calm && <Sparkles count={30} scale={[4, 3, 2]} size={1.6} speed={0.25} color="#fcd34d" opacity={0.6} />}
      <Environment preset="night" />
    </InViewCanvas>
  );
}

useGLTF.preload("/models/coffee.glb");
