import { useRef, useState} from "react";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "../lib/cn";

interface TiltProps {
  children: ReactNode;
  className?: string;
  intensity?: number;   // max tilt in degrees
}

export function Tilt({ children, className, intensity = 6 }: TiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;   // 0..1
    const y = (e.clientY - rect.top) / rect.height;   // 0..1
    setRotate({
      x: (0.5 - y) * intensity * 2,
      y: (x - 0.5) * intensity * 2,
    });
  };

  const onLeave = () => setRotate({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      animate={{ rotateX: rotate.x, rotateY: rotate.y }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      style={{ transformStyle: "preserve-3d", perspective: 800 }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}