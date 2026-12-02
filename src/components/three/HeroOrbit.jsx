import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import InViewCanvas from "./InViewCanvas";

const RINGS = [
  { radius: 2.35, color: "#3b82f6", speed: 0.32, tilt: [1.15, 0.2, 0], satellites: 2 },
  { radius: 2.75, color: "#22d3ee", speed: -0.22, tilt: [1.35, -0.55, 0.3], satellites: 1 },
  { radius: 3.15, color: "#a78bfa", speed: 0.16, tilt: [1.05, 0.7, -0.2], satellites: 3 },
];

function Ring({ radius, color, speed, tilt, satellites }) {
  const spin = useRef(null);

  useFrame((_, delta) => {
    if (spin.current) spin.current.rotation.z += delta * speed;
  });

  return (
    <group rotation={tilt}>
      <group ref={spin}>
        <mesh>
          <torusGeometry args={[radius, 0.011, 12, 220]} />
          <meshBasicMaterial color={color} transparent opacity={0.6} toneMapped={false} />
        </mesh>

        {Array.from({ length: satellites }, (_, index) => {
          const angle = (index / satellites) * Math.PI * 2;
          const position = [Math.cos(angle) * radius, Math.sin(angle) * radius, 0];
          return (
            <group key={index} position={position}>
              <mesh>
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshBasicMaterial color="#ffffff" toneMapped={false} />
              </mesh>
              <mesh>
                <sphereGeometry args={[0.17, 16, 16]} />
                <meshBasicMaterial
                  color={color}
                  transparent
                  opacity={0.35}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                  toneMapped={false}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

function Scene({ pointerX, pointerY }) {
  const rig = useRef(null);
  const shell = useRef(null);

  useFrame((state, delta) => {
    const x = pointerX?.get?.() ?? 0;
    const y = pointerY?.get?.() ?? 0;

    if (rig.current) {
      rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, x * 0.9, 3, delta);
      rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, y * 0.6, 3, delta);
    }

    if (shell.current) {
      shell.current.rotation.y += delta * 0.08;
      shell.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 4]} intensity={30} color="#60a5fa" />
      <pointLight position={[-4, -2, 2]} intensity={20} color="#a78bfa" />

      <group ref={rig}>
        <Float speed={1.3} rotationIntensity={0.4} floatIntensity={1.1}>
          <mesh position={[2.95, -2.15, -0.7]}>
            <icosahedronGeometry args={[0.52, 12]} />
            <MeshDistortMaterial
              color="#4338ca"
              emissive="#6366f1"
              emissiveIntensity={0.7}
              roughness={0.2}
              metalness={0.6}
              distort={0.42}
              speed={2}
            />
          </mesh>
        </Float>

        <Float speed={1.7} rotationIntensity={0.6} floatIntensity={1.4}>
          <mesh position={[-3.25, -0.55, -0.4]}>
            <octahedronGeometry args={[0.34, 0]} />
            <meshStandardMaterial
              color="#0e7490"
              emissive="#22d3ee"
              emissiveIntensity={0.9}
              roughness={0.3}
              metalness={0.4}
              flatShading
            />
          </mesh>
        </Float>

        <mesh ref={shell} position={[0, 0, -1.6]}>
          <icosahedronGeometry args={[3.4, 1]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.07} toneMapped={false} />
        </mesh>

        {RINGS.map((ring) => (
          <Ring key={ring.radius} {...ring} />
        ))}

        <Sparkles count={80} scale={[8, 6, 4]} size={2.4} speed={0.35} color="#93c5fd" opacity={0.8} />
      </group>
    </>
  );
}

/** Fundo 3D do Hero: anéis em órbita, satélites e núcleo distorcido. */
export default function HeroOrbit({ pointerX, pointerY }) {
  return (
    <InViewCanvas
      camera={{ position: [0, 0, 7.6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Scene pointerX={pointerX} pointerY={pointerY} />
    </InViewCanvas>
  );
}
