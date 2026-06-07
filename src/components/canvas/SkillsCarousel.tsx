"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Group } from "three";
import {
  Environment,
  Float,
  RoundedBox,
  Text,
  OrbitControls,
} from "@react-three/drei";

const SKILL_DECKS = [
  {
    id: 1,
    title: "CLIENT // FRONTEND",
    skills: "NEXT.JS • REACT • REDUX • TAILWIND • WEBGL",
    color: "#ffffff",
  },
  {
    id: 2,
    title: "SERVER // BACKEND",
    skills: "NODE.JS • NESTJS • FASTIFY • POSTGRESQL • PRISMA",
    color: "#10b981",
  },
  {
    id: 3,
    title: "ON-CHAIN // WEB3",
    skills: "SOLIDITY • ETHERS.JS • HARDHAT • GAS OPTIMIZATION",
    color: "#3b82f6",
  },
  {
    id: 4,
    title: "SYSTEMS // DEVOPS",
    skills: "AWS • CLOUD HOSTING • DOCKER • CI/CD • LINUX",
    color: "#f59e0b",
  },
];

function CarouselScene() {
  const carouselRef = useRef<Group>(null);
  const { size } = useThree();

  const isMobile = size.width < 768;

  // REDUCED BY 20%: Desktop scale down from 1.3 to 1.05
  const carouselScale = isMobile ? 0.65 : 1.05;

  useFrame((state) => {
    if (carouselRef.current) {
      carouselRef.current.position.y =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group
      ref={carouselRef}
      position={[0, 0, 0]}
      scale={[carouselScale, carouselScale, carouselScale]}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
      <directionalLight
        position={[-10, -10, -10]}
        intensity={2}
        color="#3b82f6"
      />
      <Environment preset="city" />

      {SKILL_DECKS.map((deck, index) => {
        const angle = (index / SKILL_DECKS.length) * Math.PI * 2;
        const radius = 3.5;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;

        return (
          <group key={deck.id} position={[x, 0, z]} rotation={[0, angle, 0]}>
            <GlassCard
              title={deck.title}
              skills={deck.skills}
              color={deck.color}
            />
          </group>
        );
      })}
    </group>
  );
}

function GlassCard({
  title,
  skills,
  color,
}: {
  title: string;
  skills: string;
  color: string;
}) {
  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.1}>
      <group>
        <RoundedBox args={[4.8, 1.8, 0.1]} radius={0.05} smoothness={4}>
          {/* Changed to Standard Material to eliminate GPU shader warnings, using basic opacity for glass effect */}
          <meshStandardMaterial
            color="#1a1a1a"
            transparent
            opacity={0.8}
            metalness={0.5}
            roughness={0.2}
          />
        </RoundedBox>
        <Text
          position={[-2.1, 0.3, 0.06]}
          fontSize={0.25}
          color={color}
          anchorX="left"
          anchorY="middle"
          letterSpacing={0.05}
        >
          {title}
        </Text>
        <Text
          position={[-2.1, -0.3, 0.06]}
          fontSize={0.12}
          color="#aaaaaa"
          anchorX="left"
          anchorY="middle"
          letterSpacing={0.1}
          maxWidth={4.2}
          lineHeight={1.5}
        >
          {skills}
        </Text>
        <mesh position={[-2.3, 0, 0.06]}>
          <boxGeometry args={[0.02, 1.2, 0.01]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>
    </Float>
  );
}

export default function SkillsCarousel() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
      <CarouselScene />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={2.5}
      />
    </Canvas>
  );
}
