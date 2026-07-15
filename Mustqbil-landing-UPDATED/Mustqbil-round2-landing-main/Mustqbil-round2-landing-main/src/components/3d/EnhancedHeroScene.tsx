import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Box } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * The signature 3D moment for the hero: a loose scatter of flat "task
 * cards" that drift gently and settle toward an orderly grid — the same
 * idea as the page's own headline, "without the noise." One motif, not a
 * stack of generic sci-fi effects (no orbs, rings, starfields, particles).
 */

type CardSpec = {
  scattered: [number, number, number];
  settled: [number, number, number];
  rotation: [number, number, number];
  color: string;
};

// Deterministic layout: a loose scatter on the left resolving into a neat
// 3x2 grid on the right, echoing the brand line "noise" -> "signal."
const CARDS: CardSpec[] = [
  { scattered: [-6.5, 2.2, -1.5], settled: [1.9, 1.4, 0], rotation: [0.4, 0.6, 0.3], color: "#ff00ff" },
  { scattered: [-5.6, -2.4, 0.5], settled: [3.6, 1.4, 0], rotation: [-0.3, 0.2, -0.5], color: "#ff00ff" },
  { scattered: [-7.0, -0.6, 1.2], settled: [5.3, 1.4, 0], rotation: [0.6, -0.4, 0.2], color: "#ff00ff" },
  { scattered: [-4.8, 2.8, -0.8], settled: [1.9, -0.1, 0], rotation: [-0.5, 0.3, 0.4], color: "#ff00ff" },
  { scattered: [-6.2, 0.8, 1.8], settled: [3.6, -0.1, 0], rotation: [0.2, -0.6, -0.3], color: "#ff00ff" },
  { scattered: [-4.0, -1.6, -1.2], settled: [5.3, -0.1, 0], rotation: [-0.4, 0.5, 0.5], color: "#ff00ff" },
];

function TaskCard({ spec, index }: { spec: CardSpec; index: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const start = useMemo(() => new THREE.Vector3(...spec.scattered), [spec]);
  const end = useMemo(() => new THREE.Vector3(...spec.settled), [spec]);

  useFrame((state) => {
    if (!ref.current) return;
    // Settle once, in the first ~2.2s, then hold position with a light float.
    const t = Math.min(state.clock.elapsedTime / 2.2, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    ref.current.position.lerpVectors(start, end, eased);
    ref.current.rotation.x = spec.rotation[0] * (1 - eased);
    ref.current.rotation.y = spec.rotation[1] * (1 - eased);
    ref.current.rotation.z = spec.rotation[2] * (1 - eased) * 0.6;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.35}>
      <Box ref={ref} args={[1.5, 1, 0.12]}>
        <meshStandardMaterial color={spec.color} metalness={0.1} roughness={0.55} />
      </Box>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 8, 6]} intensity={1.1} color="#ffffff" />
      <directionalLight position={[-6, -4, 3]} intensity={0.35} color="#3b5bfd" />
      {CARDS.map((spec, i) => (
        <TaskCard key={i} spec={spec} index={i} />
      ))}
    </>
  );
}

export function EnhancedHeroScene() {
  return (
    <div className="absolute inset-0 -z-10 min-h-screen w-full overflow-hidden" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 9], fov: 50 }}
        style={{ width: "100%", height: "100%" }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      {/* Fade only at the very bottom, into whatever comes next — don't
          wash out the cards themselves. */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/0 to-background pointer-events-none" />
    </div>
  );
}
