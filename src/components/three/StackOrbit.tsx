"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import "./quiet-three";

const ORBITS = [
  {
    radius: 1.62,
    speed: 0.45,
    tilt: [1.15, 0.2, 0.3] as [number, number, number],
    color: "#5ce1e6",
    size: 0.1,
  },
  {
    radius: 1.95,
    speed: -0.32,
    tilt: [0.45, 1.0, 0.35] as [number, number, number],
    color: "#c8f751",
    size: 0.085,
  },
  {
    radius: 2.2,
    speed: 0.24,
    tilt: [1.4, -0.5, 0.2] as [number, number, number],
    color: "#a78bfa",
    size: 0.07,
  },
];

function Orbit({
  config,
  index,
  reducedMotion,
}: {
  config: (typeof ORBITS)[number];
  index: number;
  reducedMotion: boolean;
}) {
  const node = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!node.current || reducedMotion) return;
    node.current.rotation.z += Math.min(delta, 0.05) * config.speed;
  });

  return (
    <group rotation={config.tilt}>
      <mesh>
        <torusGeometry args={[config.radius, 0.005, 8, 160]} />
        <meshBasicMaterial color={config.color} transparent opacity={0.32} />
      </mesh>
      <group ref={node} rotation={[0, 0, index * 1.7]}>
        <mesh position={[config.radius, 0, 0]}>
          <octahedronGeometry args={[config.size, 0]} />
          <meshStandardMaterial
            color={config.color}
            emissive={config.color}
            emissiveIntensity={1.8}
            metalness={0.4}
            roughness={0.25}
          />
        </mesh>
      </group>
    </group>
  );
}

function SceneContent({ reducedMotion }: { reducedMotion: boolean }) {
  const root = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!root.current) return;
    const d = Math.min(delta, 0.05);
    root.current.rotation.y = THREE.MathUtils.damp(
      root.current.rotation.y,
      state.pointer.x * 0.45,
      2.2,
      d,
    );
    root.current.rotation.x = THREE.MathUtils.damp(
      root.current.rotation.x,
      -state.pointer.y * 0.28,
      2.2,
      d,
    );
  });

  return (
    <group ref={root}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={reducedMotion ? 0 : 0.3}
        floatIntensity={reducedMotion ? 0 : 0.8}
      >
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <MeshDistortMaterial
            color="#0a1620"
            emissive="#0e4b46"
            emissiveIntensity={0.28}
            metalness={0.92}
            roughness={0.2}
            distort={0.3}
            speed={reducedMotion ? 0 : 1.4}
            envMapIntensity={0.6}
          />
        </mesh>
        <mesh scale={1.06}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial
            color="#c8f751"
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>
      </Float>

      {ORBITS.map((config, index) => (
        <Orbit
          key={index}
          config={config}
          index={index}
          reducedMotion={reducedMotion}
        />
      ))}

      <Sparkles
        count={35}
        scale={[4.5, 4.5, 3]}
        size={2}
        speed={reducedMotion ? 0 : 0.3}
        opacity={0.45}
        color="#c8f751"
      />
    </group>
  );
}

export default function StackOrbit() {
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <Canvas
      dpr={[1, 1.6]}
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 6]} intensity={2.2} color="#f3fff0" />
      <pointLight
        position={[-4, -2, 4]}
        intensity={26}
        distance={14}
        color="#5ce1e6"
      />
      <pointLight
        position={[4, 2, -3]}
        intensity={22}
        distance={14}
        color="#c8f751"
      />
      <SceneContent reducedMotion={reducedMotion} />
    </Canvas>
  );
}
