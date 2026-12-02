import { useCallback } from "react";
import { useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRichMotion } from "./useMediaQuery";

/**
 * Luz que segue o mouse dentro de um elemento: grava a posição do ponteiro
 * nas variáveis CSS --mx e --my (em px), sem re-render.
 */
export function useSpotlight() {
  const onPointerMove = useCallback((event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }, []);

  return { onPointerMove };
}

/**
 * Inclinação 3D + luz para cards. Devolve `style` (rotateX/rotateY com mola)
 * e os handlers de ponteiro. Em toque ou movimento reduzido fica parado.
 */
export function useTilt(max = 8) {
  const rich = useRichMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 160, damping: 16 });
  const springY = useSpring(y, { stiffness: 160, damping: 16 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [max, -max]);

  const onPointerMove = useCallback(
    (event) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const px = event.clientX - rect.left;
      const py = event.clientY - rect.top;
      event.currentTarget.style.setProperty("--mx", `${px}px`);
      event.currentTarget.style.setProperty("--my", `${py}px`);
      if (!rich) return;
      x.set(px / rect.width - 0.5);
      y.set(py / rect.height - 0.5);
    },
    [rich, x, y]
  );

  const onPointerLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  return {
    style: rich ? { rotateX, rotateY, transformPerspective: 900 } : undefined,
    handlers: { onPointerMove, onPointerLeave },
  };
}
