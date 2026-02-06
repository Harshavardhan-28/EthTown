'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Hero3DScene Component
 * 
 * Contains the 3D objects visible in the hero section:
 * - Dollar sign (metallic dark gray)
 * - Glowing hexagon (orange emissive edge glow)
 * - Geometric cube/diamond shapes (orange metallic)
 * 
 * Animation specs (extracted from reference):
 * - Objects rotate slowly on Y axis: ~0.1 rad/s
 * - Subtle floating motion: ±6px over 3s, ease-in-out
 * - Orange glow pulses: opacity 0.6 → 1.0 over 2s
 * 
 * Camera: FOV 50, position [0, 0, 10]
 * Lighting: Key light warm orange, fill light cooler
 */

// Dollar Sign 3D Component
function DollarSign({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Rotation animation: Y axis rotation, 0.08 rad/s
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  // Create dollar sign shape using extrude geometry
  const dollarShape = useMemo(() => {
    const shape = new THREE.Shape();
    
    // Simplified S curve for dollar sign
    shape.moveTo(0.3, 0.8);
    shape.bezierCurveTo(0.3, 1.0, -0.3, 1.0, -0.3, 0.7);
    shape.bezierCurveTo(-0.3, 0.4, 0.3, 0.4, 0.3, 0.1);
    shape.bezierCurveTo(0.3, -0.2, -0.3, -0.2, -0.3, 0.1);
    
    return shape;
  }, []);

  const extrudeSettings = {
    steps: 1,
    depth: 0.15,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
  };

  return (
    <Float
      speed={1.5}
      rotationIntensity={0.3}
      floatIntensity={0.5}
      floatingRange={[-0.1, 0.1]}
    >
      <group position={position} scale={1.2}>
        {/* S curve */}
        <mesh ref={meshRef} castShadow>
          <torusGeometry args={[0.4, 0.08, 16, 32, Math.PI * 1.2]} />
          <meshStandardMaterial
            color="#2A2A2A"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        {/* Vertical bar */}
        <mesh position={[0, 0, 0.05]} castShadow>
          <boxGeometry args={[0.08, 1.4, 0.12]} />
          <meshStandardMaterial
            color="#2A2A2A"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Hexagon with orange glow
function GlowingHexagon({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  // Animation: Slow rotation + slight scale pulse
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
    if (glowRef.current) {
      // Pulse glow intensity
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.2 + 0.8;
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = pulse * 0.6;
    }
  });

  return (
    <Float
      speed={1.2}
      rotationIntensity={0.2}
      floatIntensity={0.6}
      floatingRange={[-0.15, 0.15]}
    >
      <group position={position}>
        {/* Hexagon outline */}
        <mesh ref={meshRef}>
          <torusGeometry args={[0.8, 0.04, 6, 6]} />
          <meshStandardMaterial
            color="#F97316"
            emissive="#F97316"
            emissiveIntensity={2}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
        {/* Inner glow effect */}
        <mesh ref={glowRef} scale={1.1}>
          <circleGeometry args={[0.75, 6]} />
          <meshBasicMaterial
            color="#F97316"
            transparent
            opacity={0.1}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Vertical line through center */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.03, 1.6, 0.03]} />
          <meshStandardMaterial
            color="#F97316"
            emissive="#F97316"
            emissiveIntensity={1.5}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Geometric cube/diamond shape (orange metallic)
function GeometricShape({ position, rotation = [0, 0, 0] }: { 
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = rotation[0] + Math.sin(state.clock.elapsedTime * 0.4) * 0.1;
      meshRef.current.rotation.y = rotation[1] + state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.z = rotation[2] + Math.cos(state.clock.elapsedTime * 0.3) * 0.05;
    }
  });

  return (
    <Float
      speed={1.8}
      rotationIntensity={0.4}
      floatIntensity={0.4}
      floatingRange={[-0.1, 0.1]}
    >
      <mesh ref={meshRef} position={position} castShadow>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial
          color="#B45309"
          metalness={0.95}
          roughness={0.15}
          envMapIntensity={1.5}
        />
      </mesh>
    </Float>
  );
}

// Ground glow effect
function GroundGlow() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[20, 10]} />
      <meshBasicMaterial
        color="#F97316"
        transparent
        opacity={0.15}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

// Scene lighting setup
function Lighting() {
  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={0.2} />
      
      {/* Key light - warm orange tint from above-right */}
      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        color="#FFE4CC"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      
      {/* Fill light - cooler from left */}
      <directionalLight
        position={[-5, 3, 2]}
        intensity={0.3}
        color="#CCDDFF"
      />
      
      {/* Rim light - orange accent from below */}
      <pointLight
        position={[0, -3, 2]}
        intensity={2}
        color="#F97316"
        distance={10}
      />
      
      {/* Spot light for hero focus */}
      <spotLight
        position={[0, 5, 5]}
        angle={0.5}
        penumbra={0.5}
        intensity={0.5}
        color="#FFFFFF"
      />
    </>
  );
}

// Main 3D Scene Component
export default function Hero3DScene() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas
        camera={{
          fov: 50,
          position: [0, 0, 8],
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          failIfMajorPerformanceCaveat: false,
        }}
        dpr={[1, 1.5]} // Reduce max DPR for stability
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        {/* Lighting */}
        <Lighting />
        
        {/* Environment for reflections */}
        <Environment preset="city" />
        
        {/* 3D Objects */}
        {/* Dollar sign - left side */}
        <DollarSign position={[-4, -0.5, 0]} />
        
        {/* Glowing hexagon - center */}
        <GlowingHexagon position={[0, -0.3, 0]} />
        
        {/* Geometric shapes - right side */}
        <GeometricShape position={[4, -0.3, 0]} rotation={[0.3, 0.5, 0.2]} />
        <GeometricShape position={[5, 0.5, -1]} rotation={[-0.2, 0.8, 0.1]} />
        
        {/* Additional smaller shapes for depth */}
        <GeometricShape position={[-5.5, 0.3, -1]} rotation={[0.5, 0.3, 0.4]} />
        
        {/* Ground glow effect */}
        <GroundGlow />
        

      </Canvas>
    </div>
  );
}
