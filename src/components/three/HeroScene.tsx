"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges, Html, RoundedBox, Sparkles, Stars } from "@react-three/drei";
import * as THREE from "three";
import "./quiet-three";

/** The four layers of the MERN stack, drawn as a floating 3D stack. */
const STACK = [
  { name: "React", role: "Interface", color: "#5ce1e6" },
  { name: "Express", role: "API layer", color: "#c8f751" },
  { name: "Node.js", role: "Runtime", color: "#6ee7b7" },
  { name: "MongoDB", role: "Database", color: "#a78bfa" },
];

const LAYER_GAP = 0.86;
const TOP_Y = ((STACK.length - 1) * LAYER_GAP) / 2;

const BEAMS: [number, number][] = [
  [-1.32, -0.72],
  [1.32, -0.72],
  [-1.32, 0.72],
  [1.32, 0.72],
];

const SATELLITES = [
  { angle: 0.4, radius: 2.45, y: 0.7, color: "#5ce1e6", size: 0.09 },
  { angle: 1.7, radius: 2.7, y: -0.5, color: "#c8f751", size: 0.075 },
  { angle: 3.2, radius: 2.4, y: 0.25, color: "#a78bfa", size: 0.08 },
  { angle: 4.5, radius: 2.75, y: -0.75, color: "#6ee7b7", size: 0.06 },
  { angle: 5.4, radius: 2.5, y: 0.9, color: "#5ce1e6", size: 0.065 },
].map((item) => ({
  ...item,
  position: [
    Math.cos(item.angle) * item.radius,
    item.y,
    Math.sin(item.angle) * item.radius,
  ] as [number, number, number],
}));

function LayerIcon({ index, color }: { index: number; color: string }) {
  // React — atom
  if (index === 0) {
    return (
      <group>
        {[0, 1, 2].map((ring) => (
          <mesh key={ring} rotation={[0, (ring * Math.PI) / 3, 0]}>
            <torusGeometry args={[0.17, 0.014, 8, 40]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={1.1}
              metalness={0.4}
              roughness={0.3}
            />
          </mesh>
        ))}
        <mesh>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2}
          />
        </mesh>
      </group>
    );
  }

  // Express — hexagon tile
  if (index === 1) {
    return (
      <group>
        <mesh rotation={[0, Math.PI / 6, 0]}>
          <cylinderGeometry args={[0.17, 0.17, 0.06, 6]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.02, 6]} />
          <meshStandardMaterial color="#06110a" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>
    );
  }

  // Node.js — faceted crystal
  if (index === 2) {
    return (
      <group>
        <mesh>
          <icosahedronGeometry args={[0.14, 0]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
            flatShading
            metalness={0.55}
            roughness={0.25}
          />
        </mesh>
        <mesh scale={1.4}>
          <icosahedronGeometry args={[0.14, 0]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.45} />
        </mesh>
      </group>
    );
  }

  // MongoDB — database cylinders
  return (
    <group>
      {[0, 1, 2].map((disc) => (
        <mesh key={disc} position={[0, (disc - 1) * 0.07, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.05, 28]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.7}
            metalness={0.55}
            roughness={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}

function StackLayer({
  index,
  reducedMotion,
  showLabels,
}: {
  index: number;
  reducedMotion: boolean;
  showLabels: boolean;
}) {
  const layer = STACK[index];
  const group = useRef<THREE.Group>(null);
  const baseY = TOP_Y - index * LAYER_GAP;

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.y =
      baseY + (reducedMotion ? 0 : Math.sin(t * 0.85 + index * 0.9) * 0.05);
  });

  return (
    <group ref={group} position={[0, baseY, 0]}>
      <RoundedBox args={[3, 0.13, 1.7]} radius={0.065} smoothness={5}>
        <meshPhysicalMaterial
          color="#0a0e15"
          metalness={0.9}
          roughness={0.24}
          clearcoat={1}
          clearcoatRoughness={0.16}
          emissive={layer.color}
          emissiveIntensity={0.16}
        />
        <Edges threshold={20} color={layer.color} />
      </RoundedBox>

      <group position={[-1.05, 0.12, 0.36]}>
        <LayerIcon index={index} color={layer.color} />
      </group>

      <mesh position={[-0.35, 0.075, -0.42]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.05, 0.035]} />
        <meshBasicMaterial color={layer.color} transparent opacity={0.4} />
      </mesh>

      {showLabels ? (
        <Html
          position={[1.35, 0.06, 0.1]}
          center
          zIndexRange={[10, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div className="pointer-events-none flex select-none items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-[#080b11]/85 px-3 py-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-md">
            <span
              className="size-1.5 rounded-full"
              style={{
                backgroundColor: layer.color,
                boxShadow: `0 0 10px ${layer.color}`,
              }}
            />
            <span className="font-display text-[0.78rem] font-medium tracking-tight text-white">
              {layer.name}
            </span>
            <span className="font-mono text-[0.52rem] uppercase tracking-[0.16em] text-slate-400">
              {layer.role}
            </span>
          </div>
        </Html>
      ) : null}
    </group>
  );
}

function SceneContent({ reducedMotion }: { reducedMotion: boolean }) {
  const root = useRef<THREE.Group>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const satellites = useRef<THREE.Group>(null);
  const { viewport, size } = useThree();
  const showLabels = size.width >= 440;
  const scale = THREE.MathUtils.clamp(viewport.width / 6.2, 0.55, 1);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);

    if (root.current) {
      const targetY = -0.32 + (reducedMotion ? 0 : state.pointer.x * 0.34);
      const targetX = 0.2 + (reducedMotion ? 0 : -state.pointer.y * 0.12);
      root.current.rotation.y = THREE.MathUtils.damp(
        root.current.rotation.y,
        targetY,
        2.2,
        d,
      );
      root.current.rotation.x = THREE.MathUtils.damp(
        root.current.rotation.x,
        targetX,
        2.2,
        d,
      );
    }

    if (!reducedMotion) {
      if (ringA.current) ringA.current.rotation.z += d * 0.06;
      if (ringB.current) ringB.current.rotation.z -= d * 0.05;
      if (satellites.current) satellites.current.rotation.y += d * 0.14;
    }
  });

  return (
    <group ref={root} rotation={[0.2, -0.32, 0]} scale={scale}>
      {STACK.map((_, index) => (
        <StackLayer
          key={index}
          index={index}
          reducedMotion={reducedMotion}
          showLabels={showLabels}
        />
      ))}

      {BEAMS.map(([x, z], index) => (
        <mesh key={index} position={[x, 0, z]}>
          <cylinderGeometry args={[0.008, 0.008, TOP_Y * 2 + 0.2, 6]} />
          <meshBasicMaterial color="#c8f751" transparent opacity={0.22} />
        </mesh>
      ))}

      <mesh ref={ringA} rotation={[Math.PI / 2 + 0.12, 0.18, 0]}>
        <torusGeometry args={[2.5, 0.006, 10, 220]} />
        <meshBasicMaterial color="#c8f751" transparent opacity={0.32} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 2 - 0.32, -0.4, 0.16]}>
        <torusGeometry args={[2.9, 0.005, 10, 220]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.22} />
      </mesh>

      <group ref={satellites}>
        {SATELLITES.map((satellite, index) => (
          <mesh key={index} position={satellite.position}>
            <octahedronGeometry args={[satellite.size, 0]} />
            <meshStandardMaterial
              color={satellite.color}
              emissive={satellite.color}
              emissiveIntensity={1.5}
              metalness={0.4}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>

      <Sparkles
        count={50}
        scale={[5.6, 5, 4]}
        size={2}
        speed={reducedMotion ? 0 : 0.3}
        opacity={0.5}
        color="#c8f751"
      />
    </group>
  );
}

export default function HeroScene() {
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.9, 8.8], fov: 36 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 6, 7]} intensity={2.2} color="#f3fff0" />
      <pointLight
        position={[-5, -2, 4]}
        intensity={30}
        distance={16}
        color="#5ce1e6"
      />
      <pointLight
        position={[5, 3, -3]}
        intensity={26}
        distance={16}
        color="#c8f751"
      />
      <pointLight
        position={[0, -4, 3]}
        intensity={18}
        distance={14}
        color="#a78bfa"
      />
      <SceneContent reducedMotion={reducedMotion} />
      <Stars
        radius={55}
        depth={36}
        count={900}
        factor={3}
        saturation={0}
        fade
        speed={reducedMotion ? 0 : 0.4}
      />
    </Canvas>
  );
}
