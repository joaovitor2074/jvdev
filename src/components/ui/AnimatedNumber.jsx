import { useEffect, useRef } from "react";
import { animate, useInView } from "framer-motion";

/** Conta de 0 até `value` quando aparece na tela. */
export default function AnimatedNumber({ value, duration = 1.6, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView || !ref.current) return undefined;

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        if (ref.current) ref.current.textContent = `${Math.round(latest)}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [inView, value, duration, suffix]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
