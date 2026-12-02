import { Bounds, Center, ContactShadows, Environment, Float, PresentationControls, Sparkles, useGLTF } from "@react-three/drei";
import InViewCanvas from "../three/InViewCanvas";
import TypeRotator from "../ui/TypeRotator";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const COMANDOS = [
  "npm run novo-projeto",
  'git commit -m "vamos conversar"',
  "node orcamento.js --sem-compromisso",
  "ssh voce@sua-ideia",
];

function Terminal() {
  const { scene } = useGLTF("/models/terminal.glb");
  return <primitive object={scene} rotation={[0, -Math.PI / 5, 0]} />;
}

/** Terminal retrô em 3D: arraste para girar; o prompt abaixo digita comandos. */
export default function ContactCanvas() {
  const calm = usePrefersReducedMotion();

  return (
    <div className="contact-scene">
      <InViewCanvas camera={{ position: [0, 1.2, 6], fov: 40 }}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[4, 5, 4]} intensity={1.2} />
        <pointLight position={[0, 0.6, 2]} intensity={10} distance={6} color="#22c55e" />
        <pointLight position={[-3, 2, -1]} intensity={14} color="#3b82f6" />

        <PresentationControls
          global
          cursor
          snap
          speed={1.3}
          polar={[-0.15, 0.25]}
          azimuth={[-0.9, 0.9]}
          config={{ mass: 1, tension: 170, friction: 22 }}
        >
          <Float speed={calm ? 0 : 1.4} rotationIntensity={calm ? 0 : 0.2} floatIntensity={calm ? 0 : 0.5}>
            <Bounds fit clip observe margin={1.25}>
              <Center>
                <Terminal />
              </Center>
            </Bounds>
          </Float>
        </PresentationControls>

        <ContactShadows position={[0, -1.6, 0]} opacity={0.5} scale={8} blur={2.4} far={4} color="#020617" />
        {!calm && <Sparkles count={35} scale={[5, 3, 3]} size={1.8} speed={0.3} color="#86efac" opacity={0.6} />}
        <Environment preset="night" />
      </InViewCanvas>

      <div className="contact-prompt" aria-hidden="true">
        <span className="contact-prompt-user">jv@dev</span>
        <span className="contact-prompt-path">:~$</span> <TypeRotator words={COMANDOS} hold={1400} />
      </div>
    </div>
  );
}

useGLTF.preload("/models/terminal.glb");
