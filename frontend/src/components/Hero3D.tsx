"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial, Environment } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";

/**
 * Hero3DScene — Three.js scene for sustainability-themed landing page.
 *
 * Scene composition:
 * - 5 floating 3D objects: leaf, globe/sphere, wind turbine, recycling torus, water droplet
 * - Dark environment with emerald green emissive glow
 * - Bloom post-processing for neon glow effect
 * - Objects float with gentle bob animation
 * - Green light accents from above
 *
 * Camera: FOV 45, position [0, 0, 12], looking at origin
 * Lighting: Warm green point light + cool ambient
 */

/* ---- Leaf Shape (using a scaled sphere squished into leaf form) ---- */
function Leaf({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
    }
  });

  return (
    <group ref={meshRef} position={position} scale={0.8}>
      {/* Leaf body — a squished sphere */}
      <mesh scale={[0.7, 1, 0.15]} rotation={[0, 0, Math.PI / 6]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={0.3}
          metalness={0.4}
          roughness={0.6}
        />
      </mesh>
      {/* Leaf stem */}
      <mesh position={[0.3, -0.7, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
        <meshStandardMaterial
          color="#065F46"
          metalness={0.5}
          roughness={0.5}
        />
      </mesh>
      {/* Leaf vein — center line */}
      <mesh position={[0, 0, 0.08]} rotation={[0, 0, Math.PI / 6]}>
        <cylinderGeometry args={[0.02, 0.01, 1.2, 6]} />
        <meshStandardMaterial
          color="#059669"
          emissive="#34D399"
          emissiveIntensity={0.5}
          metalness={0.3}
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}

/* ---- Globe / Earth Sphere ---- */
function Globe({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.004;
      meshRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.6 + 1) * 0.12;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={1.0}>
      {/* Wireframe globe effect */}
      <icosahedronGeometry args={[0.9, 2]} />
      <meshStandardMaterial
        color="#0D9488"
        emissive="#10B981"
        emissiveIntensity={0.4}
        metalness={0.7}
        roughness={0.2}
        wireframe
      />
    </mesh>
  );
}

/* ---- Glowing Vertical Energy Bar ---- */
function EnergyBar({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.7 + 2) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[0.08, 2.4, 0.08]} />
      <meshStandardMaterial
        color="#10B981"
        emissive="#10B981"
        emissiveIntensity={2}
        toneMapped={false}
      />
    </mesh>
  );
}

/* ---- Wind Turbine (simplified) ---- */
function WindTurbine({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  const bladesRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.9 + 3) * 0.1;
      groupRef.current.rotation.y += 0.002;
    }
    // Spin the blades
    if (bladesRef.current) {
      bladesRef.current.rotation.z += 0.03;
    }
  });

  return (
    <group ref={groupRef} position={position} scale={0.6}>
      {/* Tower */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.06, 0.1, 1.8, 8]} />
        <meshStandardMaterial color="#52525B" metalness={0.9} roughness={0.15} />
      </mesh>
      {/* Hub */}
      <mesh position={[0, 0.45, 0.05]}>
        <sphereGeometry args={[0.1, 8, 8]} />
        <meshStandardMaterial color="#A1A1AA" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Blades */}
      <group ref={bladesRef} position={[0, 0.45, 0.1]}>
        {[0, (2 * Math.PI) / 3, (4 * Math.PI) / 3].map((angle, i) => (
          <mesh key={i} position={[Math.sin(angle) * 0.5, Math.cos(angle) * 0.5, 0]} rotation={[0, 0, angle + Math.PI / 2]}>
            <boxGeometry args={[0.9, 0.08, 0.02]} />
            <meshStandardMaterial
              color="#FAFAFA"
              emissive="#34D399"
              emissiveIntensity={0.2}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---- Recycling Ring (torus knot symbolizing circularity) ---- */
function RecycleRing({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.006;
      meshRef.current.rotation.z += 0.002;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.75 + 4) * 0.12;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={0.55}>
      <torusKnotGeometry args={[0.6, 0.15, 64, 8, 3, 2]} />
      <meshStandardMaterial
        color="#34D399"
        emissive="#10B981"
        emissiveIntensity={0.3}
        metalness={0.7}
        roughness={0.25}
      />
    </mesh>
  );
}

/* ---- Earth Globe with Glow (for Eco Initiatives section) ---- */
export function EarthGlobe({ position = [0, 0, 0] as [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.2;
    }
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Outer glow shell */}
      <mesh scale={1.8}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial
          color="#064E3B"
          metalness={0.5}
          roughness={0.3}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
      {/* Solid inner globe */}
      <mesh scale={1.2}>
        <icosahedronGeometry args={[0.65, 2]} />
        <meshStandardMaterial
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={1.5}
          metalness={0.6}
          roughness={0.2}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/* ---- Growing Sprout (for impact section) ---- */
export function GrowingSprout({ position = [0, 0, 0] as [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.004;
      meshRef.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
    }
  });

  return (
    <group ref={meshRef} position={position}>
      {/* Stem */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.05, 0.06, 1.4, 8]} />
        <meshStandardMaterial
          color="#059669"
          emissive="#10B981"
          emissiveIntensity={0.5}
          metalness={0.4}
          roughness={0.5}
        />
      </mesh>
      {/* Left leaf */}
      <mesh position={[-0.3, 0.4, 0]} rotation={[0, 0, Math.PI / 4]} scale={[0.4, 0.6, 0.1]}>
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshStandardMaterial
          color="#10B981"
          emissive="#34D399"
          emissiveIntensity={0.8}
          metalness={0.3}
          roughness={0.5}
          toneMapped={false}
        />
      </mesh>
      {/* Right leaf */}
      <mesh position={[0.3, 0.6, 0]} rotation={[0, 0, -Math.PI / 4]} scale={[0.4, 0.6, 0.1]}>
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshStandardMaterial
          color="#10B981"
          emissive="#34D399"
          emissiveIntensity={0.8}
          metalness={0.3}
          roughness={0.5}
          toneMapped={false}
        />
      </mesh>
      {/* Soil/base */}
      <mesh position={[0, -0.8, 0]} scale={[1, 0.3, 1]}>
        <sphereGeometry args={[0.5, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color="#3F3F46"
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

/* ---- Main Hero 3D Canvas ---- */
export default function Hero3DScene() {
  return (
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 45 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        {/* Ambient light — soft cool fill */}
        <ambientLight intensity={0.15} color="#a1a1aa" />

        {/* Key light — emerald green from top-center */}
        <pointLight
          position={[0, 8, 5]}
          intensity={40}
          color="#10B981"
          distance={25}
          decay={2}
        />

        {/* Fill light — teal from left */}
        <pointLight
          position={[-8, 2, 4]}
          intensity={8}
          color="#34D399"
          distance={20}
          decay={2}
        />

        {/* Rim light — cyan from behind/right */}
        <pointLight
          position={[8, -2, -4]}
          intensity={5}
          color="#06B6D4"
          distance={20}
          decay={2}
        />

        {/* 3D objects positioned across the hero width */}
        {/* Left edge: recycling ring */}
        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.5}>
          <RecycleRing position={[-6.5, -0.5, -2]} />
        </Float>

        {/* Left-center: Leaf */}
        <Float speed={1.0} rotationIntensity={0.2} floatIntensity={0.4}>
          <Leaf position={[-3.5, 0.5, -1]} />
        </Float>

        {/* Center-left: Energy bar */}
        <EnergyBar position={[-0.8, 0, 0]} />

        {/* Center: Globe */}
        <Float speed={0.8} rotationIntensity={0.15} floatIntensity={0.3}>
          <Globe position={[1, 0, 0]} />
        </Float>

        {/* Right-center: Another energy element */}
        <EnergyBar position={[3.2, 0.3, -0.5]} />

        {/* Right: Wind Turbine */}
        <Float speed={1.1} rotationIntensity={0.25} floatIntensity={0.4}>
          <WindTurbine position={[5.5, -0.3, -1.5]} />
        </Float>

        {/* Post-processing: Bloom for neon glow effect */}
        <EffectComposer>
          <Bloom
            luminanceThreshold={0.8}
            luminanceSmoothing={0.3}
            intensity={1.2}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

/* ---- Reusable mini canvas for section 3D elements ---- */
export function Mini3DCanvas({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`${className}`} aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.2} color="#a1a1aa" />
        <pointLight position={[3, 5, 4]} intensity={30} color="#10B981" distance={15} decay={2} />
        <pointLight position={[-3, -2, 2]} intensity={10} color="#34D399" distance={12} decay={2} />
        {children}
        <EffectComposer>
          <Bloom luminanceThreshold={0.8} luminanceSmoothing={0.3} intensity={1.0} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
