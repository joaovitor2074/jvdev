import { useEffect } from "react";
import { motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { useRichMotion } from "../../hooks/useMediaQuery";

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

function CursorGlow() {
  const x = useMotionValue(-600);
  const y = useMotionValue(-600);
  const springX = useSpring(x, { stiffness: 90, damping: 20, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 90, damping: 20, mass: 0.6 });

  useEffect(() => {
    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [x, y]);

  return <motion.div className="cursor-glow" style={{ x: springX, y: springY }} aria-hidden="true" />;
}

/** Efeitos que valem para o site todo. */
export default function MotionLayer() {
  const rich = useRichMotion();

  return (
    <>
      <ScrollProgress />
      {rich && <CursorGlow />}
    </>
  );
}
