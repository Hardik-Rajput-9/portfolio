"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useTheme } from "next-themes";
import * as THREE from "three";

function GeodesicNetwork() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const accentColor = isLight ? "#FF3E00" : "#CCFF00";
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.05;
      groupRef.current.rotation.x += delta * 0.02;
    }
  });

  const blendMode = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
  const lineOpacity = isLight ? 0.4 : 0.2;
  const nodeOpacity = 0.9;
  const nodeSize = isLight ? 0.07 : 0.06;

  return (
    <group ref={groupRef} rotation={[0.2, 0, 0]}>
      <mesh>
        <icosahedronGeometry args={[4.5, 3]} />
        <meshBasicMaterial
          color={accentColor}
          wireframe
          transparent
          opacity={lineOpacity}
          blending={blendMode}
        />
      </mesh>
      <points>
        <icosahedronGeometry args={[4.5, 3]} />
        <pointsMaterial
          size={nodeSize}
          color={accentColor}
          transparent
          opacity={nodeOpacity}
          sizeAttenuation
          blending={blendMode}
        />
      </points>
    </group>
  );
}

export default function HeroWrapper() {
  const { theme } = useTheme();
  const fogColor = theme === "light" ? "#F2F0E9" : "#050505";

  return (
    <Canvas camera={{ position: [0, 0, 6.5], fov: 60 }}>
      <fog attach="fog" args={[fogColor, 4, 18]} />
      <GeodesicNetwork />

      {/* Listens to the whole screen. Becomes active when UI is hidden. */}
      <OrbitControls
        enableZoom={true}
        enablePan={true}
        autoRotate={false}
        minDistance={3}
        maxDistance={12}
      />
    </Canvas>
  );
}
