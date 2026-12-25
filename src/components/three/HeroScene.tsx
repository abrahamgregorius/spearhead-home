"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import * as THREE from "three";

/** Deterministic pseudo-random height per module index. */
function moduleHeight(i: number): number {
  return 0.25 + Math.abs(Math.sin(i * 12.9898) * 43758.5453 % 1) * 1.6;
}

const ACCENT = new THREE.Color("#c8f169");
const DARK = new THREE.Color("#171717");
const MUTED = new THREE.Color("#d9d9d4");

const COLS = 7;
const ROWS = 7;
const SPACING = 0.85;
const ACCENT_INDEXES = new Set([24, 38]);

function Modules({ count }: { count: number }) {
  const ref = useRef<THREE.Group | null>(null);

  const modules = useMemo(() => {
    const items: { x: number; z: number; h: number; accent: boolean }[] = [];
    for (let i = 0; i < count; i++) {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      items.push({
        x: (col - (COLS - 1) / 2) * SPACING,
        z: (row - (ROWS - 1) / 2) * SPACING,
        h: moduleHeight(i),
        accent: ACCENT_INDEXES.has(i),
      });
    }
    return items;
  }, [count]);

  useFrame((state, delta) => {
    const group = ref.current;
    if (!group) return;
    // Subtle pointer parallax + slow drift.
    const targetY = state.pointer.x * 0.18 + Math.sin(state.clock.elapsedTime * 0.12) * 0.05;
    const targetX = state.pointer.y * 0.1;
    group.rotation.y += (targetY - group.rotation.y) * Math.min(delta * 2.5, 1);
    group.rotation.x += (targetX - group.rotation.x) * Math.min(delta * 2.5, 1);
  });

  return (
    <group ref={ref}>
      {modules.map((m, i) => (
        <mesh key={i} position={[m.x, m.h / 2, m.z]}>
          <boxGeometry args={[0.5, m.h, 0.5]} />
          <meshStandardMaterial
            color={m.accent ? ACCENT : i % 4 === 0 ? MUTED : DARK}
            roughness={0.85}
            metalness={0}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [4.2, 3.4, 4.6], fov: 42 }}
      gl={{ antialias: true, powerPreference: "low-power" }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.9} />
      <directionalLight position={[4, 6, 3]} intensity={1.1} />
      <Modules count={COLS * ROWS} />
      <Grid
        position={[0, 0, 0]}
        args={[12, 12]}
        cellSize={0.5}
        cellThickness={0.6}
        cellColor="#e8e8e5"
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor="#c9c9c2"
        fadeDistance={14}
        fadeStrength={1.5}
        infiniteGrid
      />
    </Canvas>
  );
}
