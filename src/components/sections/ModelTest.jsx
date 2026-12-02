import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useFrame, useLoader } from "@react-three/fiber";
import { Environment, Float, Html, Sparkles, useAnimations, useGLTF } from "@react-three/drei";

import InViewCanvas from "../three/InViewCanvas";
import { skills } from "../Skills3D/data";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const normalize = (str = "") =>
  str
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "");

const findKey = (object) => {
  let current = object;
  while (current) {
    if (/^key_/i.test(current.name || "")) return current;
    current = current.parent;
  }
  return null;
};

function Keyboard({ onHoverChange, calm }) {
  const { scene, animations } = useGLTF("/models/keyboard5.glb");
  const { actions } = useAnimations(animations, scene);
  const rig = useRef(null);
  const hovered = useRef(null);
  const nextPress = useRef(0);

  const skillsWithIcon = useMemo(() => skills.filter((skill) => Boolean(skill.icon)), []);
  const icons = useLoader(
    THREE.TextureLoader,
    skillsWithIcon.map((skill) => skill.icon)
  );

  const skillsMap = useMemo(() => {
    const map = {};
    skills.forEach((skill) => {
      map[normalize(skill.id || skill.name)] = { ...skill, texture: null };
    });
    skillsWithIcon.forEach((skill, index) => {
      const id = normalize(skill.id || skill.name);
      if (map[id]) map[id].texture = icons[index];
    });
    return map;
  }, [icons, skillsWithIcon]);

  // teclas do modelo; preenchido no efeito abaixo e animado no useFrame
  const keysRef = useRef([]);

  useEffect(() => {
    if (!actions) return undefined;
    Object.values(actions).forEach((action) => {
      action.reset().setEffectiveWeight(1).setEffectiveTimeScale(0.8).fadeIn(0.35).play();
    });
    return () => Object.values(actions).forEach((action) => action.stop());
  }, [actions]);

  // Materiais, ícones e dados de animação de cada tecla
  useEffect(() => {
    const keys = [];
    scene.traverse((child) => {
      if (!child.isMesh || !/^key_/i.test(child.name || "")) return;
      keys.push(child);

      const skill = skillsMap[normalize(child.name.replace(/^key_/i, ""))] || null;
      const baseColor = skill?.colors?.[0] || "#777";
      const emissiveColor = skill?.emissive || baseColor;

      child.material = new THREE.MeshStandardMaterial({
        color: new THREE.Color(baseColor),
        roughness: 0.32,
        metalness: 0.28,
        emissive: new THREE.Color(emissiveColor === "#000" ? "#60a5fa" : emissiveColor),
        emissiveIntensity: 0.16,
      });

      const geom = child.geometry;
      if (!geom.boundingBox) geom.computeBoundingBox();
      const bbox = geom.boundingBox;
      const keyWidth = bbox.max.x - bbox.min.x;
      const keyHeight = bbox.max.y - bbox.min.y;

      if (!child.userData.base) {
        child.userData.base = child.position.clone();
        // direção "para cima" da tecla no espaço do pai, do tamanho da própria tecla
        child.userData.up = new THREE.Vector3(0, 1, 0)
          .applyQuaternion(child.quaternion)
          .multiplyScalar(Math.max(keyHeight, keyWidth * 0.35) * child.scale.y);
      }
      child.userData.label = skill?.name || child.name.replace(/^key_/i, "");
      child.userData.lift = 0;
      child.userData.press = 0;

      if (skill?.texture && !child.userData.iconAdded) {
        const iconSize = keyWidth * 0.45;
        const iconMesh = new THREE.Mesh(
          new THREE.PlaneGeometry(iconSize, iconSize),
          new THREE.MeshStandardMaterial({
            map: skill.texture,
            transparent: true,
            roughness: 0.6,
            metalness: 0,
            emissive: new THREE.Color("#fff"),
            emissiveIntensity: 0.32,
          })
        );
        iconMesh.rotation.x = -Math.PI / 2;
        iconMesh.position.set(
          (bbox.min.x + bbox.max.x) / 2,
          bbox.max.y + keyWidth * 0.12,
          (bbox.min.z + bbox.max.z) / 2
        );
        iconMesh.renderOrder = 999;
        child.add(iconMesh);
        child.userData.iconAdded = true;
      }
    });
    keysRef.current = keys;
  }, [scene, skillsMap]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const keys = keysRef.current;

    // de vez em quando uma tecla é "digitada" sozinha
    if (!calm && t > nextPress.current && keys.length) {
      const key = keys[Math.floor(Math.random() * keys.length)];
      if (key !== hovered.current) key.userData.press = 1;
      nextPress.current = t + 0.35 + Math.random() * 0.6;
    }

    keys.forEach((key) => {
      const data = key.userData;
      if (!data.base) return;
      data.lift = THREE.MathUtils.damp(data.lift, key === hovered.current ? 1 : 0, 12, delta);
      data.press = Math.max(0, data.press - delta * 2.6);
      const press = Math.sin(data.press * Math.PI);
      key.position.copy(data.base).addScaledVector(data.up, data.lift * 0.9 - press * 0.45);
      if (key.material) key.material.emissiveIntensity = 0.16 + data.lift * 1.1 + press * 0.75;
    });

    // inclina o teclado acompanhando o ponteiro
    if (rig.current) {
      rig.current.rotation.y = THREE.MathUtils.damp(rig.current.rotation.y, state.pointer.x * 0.28, 3, delta);
      rig.current.rotation.x = THREE.MathUtils.damp(rig.current.rotation.x, -state.pointer.y * 0.16, 3, delta);
    }
  });

  const handleMove = (event) => {
    event.stopPropagation();
    const key = findKey(event.object);
    if (key === hovered.current) return;
    hovered.current = key;
    document.body.style.cursor = key ? "pointer" : "";

    if (key) {
      const position = new THREE.Vector3();
      key.getWorldPosition(position);
      onHoverChange({ label: key.userData.label, position: position.toArray() });
    } else {
      onHoverChange(null);
    }
  };

  const handleOut = () => {
    hovered.current = null;
    document.body.style.cursor = "";
    onHoverChange(null);
  };

  useEffect(() => () => {
    document.body.style.cursor = "";
  }, []);

  return (
    <group ref={rig}>
      <primitive
        object={scene}
        scale={16.5}
        position={[-0.5, 0.05, 0.9]}
        rotation={[0.65, 0.45, 0.08]}
        onPointerMove={handleMove}
        onPointerOut={handleOut}
      />
    </group>
  );
}

function Scene() {
  const [hover, setHover] = useState(null);
  // movimento reduzido: sem flutuar, sem teclas sozinhas e sem partículas (o hover continua)
  const calm = usePrefersReducedMotion();

  return (
    <>
      <ambientLight intensity={0.16} />
      <directionalLight position={[-4, 2, -3]} intensity={0.6} color="#88aaff" />
      <pointLight position={[0, 1.2, 1]} intensity={1.8} distance={5} />
      <pointLight position={[1.5, -0.5, 1.5]} intensity={2.5} distance={4} color="#22d3ee" />
      <Environment preset="city" />

      <Float
        speed={calm ? 0 : 1.2}
        rotationIntensity={calm ? 0 : 0.15}
        floatIntensity={calm ? 0 : 0.35}
      >
        <Suspense fallback={null}>
          <Keyboard onHoverChange={setHover} calm={calm} />
        </Suspense>
      </Float>

      {!calm && (
        <Sparkles count={40} scale={[4, 2.5, 2]} size={1.8} speed={0.3} color="#93c5fd" opacity={0.7} />
      )}

      {hover && (
        <Html position={hover.position} center zIndexRange={[50, 0]} style={{ pointerEvents: "none" }}>
          <div className="key-tooltip">{hover.label}</div>
        </Html>
      )}
    </>
  );
}

/** Teclado 3D das tecnologias: teclas reagem ao mouse e "digitam" sozinhas. */
export default function ModelTest() {
  return (
    <InViewCanvas shadows={false} camera={{ position: [0, 0.8, 2.6], fov: 42 }}>
      <Scene />
    </InViewCanvas>
  );
}

useGLTF.preload("/models/keyboard5.glb");
