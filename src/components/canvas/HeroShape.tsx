"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { InstancedMesh, Object3D, MathUtils } from "three";
import { Environment } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const GRID_SIZE = 20; // 20x20 = 400 individual blocks
const COUNT = GRID_SIZE * GRID_SIZE;
const SPACING = 1.2; // Space between blocks

export default function HeroShape() {
  const meshRef = useRef<InstancedMesh>(null);
  const masterGroup = useRef<any>(null);

  // A dummy object used to calculate the math for each block before pushing it to the GPU
  const dummy = useMemo(() => new Object3D(), []);

  useGSAP(() => {
    if (!masterGroup.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#main-scroll-track",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    // On scroll, the flat ocean tilts up into a massive, intimidating wall of data
    tl.to(
      masterGroup.current.rotation,
      {
        x: -Math.PI / 8, // Tilts aggressively toward the camera
        z: Math.PI / 12, // Slight Dutch angle for cinematic effect
        ease: "power2.inOut",
      },
      0,
    );

    // The camera dives slightly closer to the ocean
    tl.to(
      masterGroup.current.position,
      {
        y: 2,
        z: 4,
        ease: "power2.inOut",
      },
      0,
    );
  }, []);

  // The Mathematical Wave Engine
  useFrame((state) => {
    if (!meshRef.current) return;

    let i = 0;
    const time = state.clock.getElapsedTime();

    for (let x = 0; x < GRID_SIZE; x++) {
      for (let z = 0; z < GRID_SIZE; z++) {
        // Center the grid around [0,0,0]
        const xPos = (x - GRID_SIZE / 2) * SPACING;
        const zPos = (z - GRID_SIZE / 2) * SPACING;

        // Calculate the distance from the center to create a circular ripple effect
        const distance = Math.sqrt(xPos * xPos + zPos * zPos);

        // The Wave Function: combines sine waves and time for organic movement
        const yPos = Math.sin(distance * 0.5 - time * 2) * 0.8;

        // Dynamic scale: blocks get taller as they peak in the wave
        const scaleY = MathUtils.mapLinear(yPos, -0.8, 0.8, 0.2, 2.5);

        dummy.position.set(xPos, yPos, zPos);
        dummy.scale.set(0.9, scaleY, 0.9);
        dummy.updateMatrix();

        // Apply the math to the specific block instance
        meshRef.current.setMatrixAt(i++, dummy.matrix);
      }
    }
    // Tell the GPU to update the positions this frame
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    // Initial State: Tilted back like a vast landscape stretching to the horizon
    <group
      ref={masterGroup}
      rotation={[Math.PI / 2.5, 0, Math.PI / 4]}
      position={[0, -4, -10]}
    >
      <ambientLight intensity={0.2} />
      <directionalLight position={[10, 20, 10]} intensity={2} color="#ffffff" />
      {/* Deep Web3 Blue under-glow highlighting the waves */}
      <directionalLight
        position={[-10, -20, -10]}
        intensity={5}
        color="#3b82f6"
      />
      <Environment preset="night" />

      <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshPhysicalMaterial
          color="#0f172a"
          metalness={0.9}
          roughness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </instancedMesh>
    </group>
  );
}
