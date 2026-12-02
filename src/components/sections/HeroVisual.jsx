import { lazy, Suspense, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FaTooth } from "react-icons/fa";
import { FiCpu, FiLayers, FiShoppingCart } from "react-icons/fi";
import { useRichMotion } from "../../hooks/useMediaQuery";

const HeroOrbit = lazy(() => import("../three/HeroOrbit"));

const CHIPS = [
  { label: "PDV + balança", Icon: FiShoppingCart, className: "chip-a", z: 90, delay: 0 },
  { label: "Odontograma 3D", Icon: FaTooth, className: "chip-b", z: 130, delay: 0.8 },
  { label: "RFID + ESP32", Icon: FiCpu, className: "chip-c", z: 70, delay: 1.6 },
  { label: "SaaS multiempresa", Icon: FiLayers, className: "chip-d", z: 110, delay: 2.4 },
];

export default function HeroVisual({ image }) {
  const rich = useRichMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 110, damping: 18, mass: 0.6 });
  const springY = useSpring(pointerY, { stiffness: 110, damping: 18, mass: 0.6 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [13, -13]);
  const glareX = useTransform(springX, [-0.5, 0.5], [15, 85]);
  const glareY = useTransform(springY, [-0.5, 0.5], [10, 90]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.28), rgba(255,255,255,0) 55%)`;

  useEffect(() => {
    if (!rich) return undefined;

    const onMove = (event) => {
      pointerX.set(event.clientX / window.innerWidth - 0.5);
      pointerY.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [rich, pointerX, pointerY]);

  return (
    <motion.div
      className="hero-visual"
      initial={{ opacity: 0, scale: 0.86, rotateX: 18 }}
      animate={{ opacity: 1, scale: 1, rotateX: 0 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
    >
      {rich && (
        <div className="hero-orbit" aria-hidden="true">
          <Suspense fallback={null}>
            <HeroOrbit pointerX={springX} pointerY={springY} />
          </Suspense>
        </div>
      )}

      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-stage">
        <motion.div className="hero-card" style={rich ? { rotateX, rotateY } : undefined}>
          <div className="hero-card-border" aria-hidden="true" />

          <div className="hero-card-inner">
            <img
              src={image}
              alt="Ilustração de João Vitor desenvolvendo sistemas"
              width="900"
              height="600"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
            {rich && <motion.div className="hero-card-glare" style={{ background: glare }} />}
            <div className="hero-card-scan" aria-hidden="true" />
          </div>

          {CHIPS.map((chip) => {
            const { label, className, z, delay } = chip;
            const ChipIcon = chip.Icon;
            return (
              <motion.div
                key={label}
                className={`hero-chip ${className}`}
                style={{ z: rich ? z : 0 }}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={rich ? { opacity: 1, scale: 1, y: [0, -10, 0] } : { opacity: 1, scale: 1 }}
                transition={{
                  opacity: { delay: 0.9 + delay * 0.15, duration: 0.5 },
                  scale: {
                    delay: 0.9 + delay * 0.15,
                    duration: 0.5,
                    type: "spring",
                    stiffness: 220,
                    damping: 14,
                  },
                  y: { delay, duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                }}
              >
                <span className="hero-chip-icon">
                  <ChipIcon aria-hidden="true" />
                </span>
                {label}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.div>
  );
}
