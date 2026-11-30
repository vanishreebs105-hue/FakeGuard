import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Group } from "three";
import { Shield } from "./Shield";
import { Network } from "./Network";
import { Orbits } from "./Orbits";
import { useMouseParallax } from "./useMouseParallax";
import { SCENE_COLORS } from "./materials";

interface SceneProps {
  /** 0..1 — analysis activity level. Idle = 0, scanning = 1 */
  activity?: number;
}

/**
 * The world group — applies gentle mouse parallax to the whole scene.
 */
function World({ activity = 0 }: SceneProps) {
  const ref = useRef<Group>(null);
  const mouse = useMouseParallax();

  useFrame(() => {
    if (!ref.current) return;
    // Lerp toward mouse target
    const tx = mouse.current.x * 0.15;
    const ty = -mouse.current.y * 0.1;
    ref.current.rotation.y += (tx - ref.current.rotation.y) * 0.05;
    ref.current.rotation.x += (ty - ref.current.rotation.x) * 0.05;
  });

  return (
    <group ref={ref}>
      <Shield />
      <Network activity={activity} />
      <Orbits />
    </group>
  );
}

export function ShieldScene({ activity = 0 }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      camera={{ position: [0, 0.4, 5.5], fov: 42 }}
      style={{ background: "transparent" }}
    >
      {/* Soft studio lighting */}
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.6}
        color="#ffffff"
      />
      <directionalLight
        position={[-5, -3, -4]}
        intensity={0.5}
        color={SCENE_COLORS.ring}
      />
      <pointLight position={[0, -3, 2]} intensity={0.4} color="#ffffff" />

      {/* Environment map for realistic reflections on the metallic shield */}
     {/* Soft studio lighting — replaces the CDN-based HDR environment */}
<hemisphereLight args={["#e0e8f0", "#f0d4b8", 0.6]} />
<directionalLight position={[6, 8, 6]} intensity={1.8} color="#ffffff" />
<directionalLight position={[-6, -4, -6]} intensity={0.6} color="#a5c4d4" />
<pointLight position={[0, 5, 3]} intensity={0.5} color="#f5c99b" />

      <World activity={activity} />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(Math.PI * 2) / 3}
        rotateSpeed={0.4}
      />
    </Canvas>
  );
}