import { useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

/**
 * Canvas que só monta quando chega perto da tela e pausa o loop de
 * renderização quando sai dela (economiza GPU e bateria).
 */
export default function InViewCanvas({
  children,
  className,
  style,
  rootMargin = "200px",
  ...canvasProps
}) {
  const wrapperRef = useRef(null);
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = wrapperRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return (
    <div ref={wrapperRef} className={className} style={{ width: "100%", height: "100%", ...style }}>
      {seen && (
        <Canvas frameloop={visible ? "always" : "never"} dpr={[1, 1.5]} {...canvasProps}>
          {children}
        </Canvas>
      )}
    </div>
  );
}
