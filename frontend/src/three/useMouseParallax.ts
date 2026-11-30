import { useEffect, useRef } from "react";

/**
 * Returns a ref holding {x, y} normalized cursor offsets in [-1, 1].
 * Intended to be read inside useFrame for parallax effects.
 */
export function useMouseParallax() {
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      target.current.x = x;
      target.current.y = y;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return target;
}