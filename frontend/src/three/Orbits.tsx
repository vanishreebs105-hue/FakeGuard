import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group } from "three";
import { SCENE_COLORS } from "./materials";

interface OrbitRingProps {
  radiusX: number;
  radiusZ: number;
  speed: number;
  tilt: [number, number, number];
  opacity: number;
}

function OrbitRing({ radiusX, radiusZ, speed, tilt, opacity }: OrbitRingProps) {
  const ref = useRef<Group>(null);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * speed;
    }
  });

  return (
    <group ref={ref} rotation={tilt}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[(radiusX + radiusZ) / 2, 0.008, 8, 96]} />
        <meshBasicMaterial
          color={SCENE_COLORS.ring}
          transparent
          opacity={opacity}
        />
      </mesh>
      {/* Slight scale on Z to make it elliptical */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        scale={[radiusX / ((radiusX + radiusZ) / 2), 1, radiusZ / ((radiusX + radiusZ) / 2)]}
      >
        <torusGeometry args={[(radiusX + radiusZ) / 2, 0.006, 8, 96]} />
        <meshBasicMaterial
          color={SCENE_COLORS.ring}
          transparent
          opacity={opacity * 0.6}
        />
      </mesh>
    </group>
  );
}

export function Orbits() {
  return (
    <group>
      <OrbitRing
        radiusX={2.6}
        radiusZ={2.1}
        speed={0.15}
        tilt={[0.35, 0, 0.15]}
        opacity={0.55}
      />
      <OrbitRing
        radiusX={2.8}
        radiusZ={2.4}
        speed={-0.1}
        tilt={[-0.4, 0.3, -0.2]}
        opacity={0.35}
      />
      <OrbitRing
        radiusX={2.4}
        radiusZ={2.7}
        speed={0.08}
        tilt={[0.2, -0.35, 0.4]}
        opacity={0.3}
      />
    </group>
  );
}