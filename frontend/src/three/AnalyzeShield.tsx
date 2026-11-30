import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  Group,
  Mesh,
  Shape,
  ExtrudeGeometry,
  Color,
} from "three";
import {
  SHIELD_MATERIAL,
  SCENE_COLORS,
  getShieldColor,
  type ShieldState,
} from "./materials";

function makeShieldGeometry() {
  const shape = new Shape();
  shape.moveTo(0, 1.0);
  shape.bezierCurveTo(-0.55, 1.0, -0.75, 0.75, -0.75, 0.5);
  shape.lineTo(-0.75, 0.0);
  shape.bezierCurveTo(-0.75, -0.6, -0.45, -1.0, 0, -1.15);
  shape.bezierCurveTo(0.45, -1.0, 0.75, -0.6, 0.75, 0.0);
  shape.lineTo(0.75, 0.5);
  shape.bezierCurveTo(0.75, 0.75, 0.55, 1.0, 0, 1.0);

  const geometry = new ExtrudeGeometry(shape, {
    depth: 0.35,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 3,
    curveSegments: 32,
  });
  geometry.center();
  return geometry;
}

interface AnalyzeShieldProps {
  state: ShieldState;
  intensity?: number; // 0..1 — pulses during scanning
}

export function AnalyzeShield({ state, intensity = 0 }: AnalyzeShieldProps) {
  const groupRef = useRef<Group>(null);
  const meshRef = useRef<Mesh>(null);
  const materialRef = useRef<any>(null);
  const geometry = useMemo(makeShieldGeometry, []);

  const targetColor = useMemo(
    () => new Color(getShieldColor(state)),
    [state]
  );

  useFrame((_, delta) => {
    // Rotation — faster during scanning
    if (groupRef.current) {
      const speed = state === "scanning" ? 0.55 : 0.1;
      groupRef.current.rotation.y += delta * speed;
    }
    // Smooth color transition
    if (materialRef.current?.color) {
      materialRef.current.color.lerp(targetColor, 0.05);
    }
    // Pulse during scanning
    if (meshRef.current && state === "scanning") {
      const pulse = 1 + Math.sin(Date.now() * 0.006) * 0.02 * intensity;
      meshRef.current.scale.setScalar(pulse);
    } else if (meshRef.current) {
      meshRef.current.scale.lerp({ x: 1, y: 1, z: 1 } as any, 0.1);
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={meshRef} geometry={geometry} castShadow>
        <meshPhysicalMaterial
          ref={materialRef}
          {...SHIELD_MATERIAL}
          color={targetColor}
          emissive={state === "scanning" ? SCENE_COLORS.scanning : "#000000"}
          emissiveIntensity={state === "scanning" ? 0.15 + intensity * 0.25 : 0}
        />
      </mesh>

      {/* Seam */}
      <mesh position={[0, 0, 0.21]}>
        <boxGeometry args={[0.006, 1.9, 0.02]} />
        <meshStandardMaterial color="#000000" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}