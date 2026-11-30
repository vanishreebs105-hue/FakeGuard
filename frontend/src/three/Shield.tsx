import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshPhysicalMaterial, Shape, ExtrudeGeometry, Group } from "three";
import { SHIELD_MATERIAL, SHIELD_HIGHLIGHT_MATERIAL } from "./materials";

/**
 * Build a shield silhouette as a 2D shape and extrude it into 3D.
 * Shape coordinates chosen to match the reference image proportions.
 */
function makeShieldGeometry() {
  const shape = new Shape();

  // Start at top center
  shape.moveTo(0, 1.0);

  // Top-left going down
  shape.bezierCurveTo(-0.55, 1.0, -0.75, 0.75, -0.75, 0.5);
  shape.lineTo(-0.75, 0.0);

  // Bottom-left curve (pointed bottom)
  shape.bezierCurveTo(-0.75, -0.6, -0.45, -1.0, 0, -1.15);

  // Bottom-right curve (mirror)
  shape.bezierCurveTo(0.45, -1.0, 0.75, -0.6, 0.75, 0.0);

  // Right side up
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

/**
 * The shield — two halves with a slight seam down the middle.
 * Left half uses base color, right half uses a slightly lighter highlight.
 */
export function Shield() {
  const groupRef = useRef<Group>(null);
  const geometry = useMemo(makeShieldGeometry, []);

  // Slow, subtle rotation
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Base shield — full silhouette, base color */}
      <mesh geometry={geometry} castShadow>
        <meshPhysicalMaterial {...SHIELD_MATERIAL} />
      </mesh>

      {/* Right-half highlight overlay — thin slab, only right side */}
      <mesh position={[0.34, 0, 0.16]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.65, 1.75]} />
        <meshPhysicalMaterial
          {...SHIELD_HIGHLIGHT_MATERIAL}
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Center seam — thin dark line */}
      <mesh position={[0, 0, 0.21]}>
        <boxGeometry args={[0.006, 1.9, 0.02]} />
        <meshStandardMaterial color="#000000" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}