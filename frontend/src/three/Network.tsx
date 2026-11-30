import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group, Vector3 } from "three";
import { NODE_MATERIAL, SCENE_COLORS } from "./materials";

/**
 * Generates a set of node positions in a roughly spherical shell around origin.
 * Deterministic seed-like pattern (no randomness) so the layout is stable.
 */
function useNodePositions(count: number, radius: number) {
  return useMemo(() => {
    const positions: Vector3[] = [];
    // Fibonacci sphere distribution — evenly spaced points on a sphere
    const phi = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      // Slight radial variation for organic feel
      const rOffset = radius * (1 + 0.08 * Math.sin(i * 2.3));
      positions.push(new Vector3(x * rOffset, y * rOffset * 0.95, z * rOffset));
    }
    return positions;
  }, [count, radius]);
}

/** Connection lines between nearby nodes. */
function useEdges(positions: Vector3[], maxDistance: number) {
  return useMemo(() => {
    const pairs: [Vector3, Vector3][] = [];
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        if (positions[i].distanceTo(positions[j]) < maxDistance) {
          pairs.push([positions[i], positions[j]]);
        }
      }
    }
    return pairs;
  }, [positions, maxDistance]);
}

interface NetworkProps {
  /** Current activity level 0..1 — used during analysis animation */
  activity?: number;
}

export function Network({ activity = 0 }: NetworkProps) {
  const groupRef = useRef<Group>(null);
  const positions = useNodePositions(38, 1.85);
  const edges = useEdges(positions, 1.35);

  // Slow rotation of the whole network
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.x = Math.sin(Date.now() * 0.0002) * 0.05;
    }
  });

  // Line positions — build a flat Float32Array once
  const linePositions = useMemo(() => {
    const arr: number[] = [];
    for (const [a, b] of edges) {
      arr.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
    return new Float32Array(arr);
  }, [edges]);

  return (
    <group ref={groupRef}>
      {/* Connection lines */}
      <lineSegments>
        <bufferGeometry>
         {/* @ts-expect-error — R3F bufferAttribute typing mismatch across versions */}
<bufferAttribute
  attach="attributes-position"
  count={linePositions.length / 3}
  array={linePositions}
  itemSize={3}
/>
        </bufferGeometry>
        <lineBasicMaterial
          color={SCENE_COLORS.line}
          transparent
          opacity={0.35 + activity * 0.35}
        />
      </lineSegments>

      {/* Node spheres */}
      {positions.map((pos, i) => {
        // Slight per-node size variation
        const size = 0.05 + 0.02 * Math.abs(Math.sin(i * 1.7));
        return (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[size, 16, 16]} />
            <meshPhysicalMaterial
              {...NODE_MATERIAL}
              emissive={SCENE_COLORS.ring}
              emissiveIntensity={activity * 0.6}
            />
          </mesh>
        );
      })}
    </group>
  );
}