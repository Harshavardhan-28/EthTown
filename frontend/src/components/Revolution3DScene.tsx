'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Revolution 3D Scene - Pyramid/Arrow shape
 * 
 * Based on reference screenshot 2
 * 
 * Geometry: Double pyramid (octahedron-like) with orange glow
 * Animation: Slow rotation on Y axis, subtle bob on Y
 */

function Pyramid() {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (meshRef.current) {
      // Slow Y rotation: 0.1 rad/s
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      // Subtle bob: ±0.05 units over 3s
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  return (
    <Float
      speed={0.8}
      rotationIntensity={0.1}
      floatIntensity={0.3}
    >
      <group ref={meshRef}>
        {/* Main pyramid structure - upper cone */}
        <mesh position={[0, 0.4, 0]} castShadow>
          <coneGeometry args={[0.8, 1.2, 4]} />
          <meshStandardMaterial
            color="#1A1A1A"
            metalness={0.9}
            roughness={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Lower inverted cone */}
        <mesh position={[0, -0.4, 0]} rotation={[Math.PI, 0, 0]} castShadow>
          <coneGeometry args={[0.8, 0.8, 4]} />
          <meshStandardMaterial
            color="#1A1A1A"
            metalness={0.9}
            roughness={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Orange glowing edges */}
        <mesh position={[0, 0.4, 0]}>
          <coneGeometry args={[0.82, 1.22, 4]} />
          <meshBasicMaterial
            color="#F97316"
            wireframe
            transparent
            opacity={0.6}
          />
        </mesh>
        
        {/* Center glow ring */}
        <mesh rotation={[Math.PI / 2, 0, Math.PI / 4]}>
          <torusGeometry args={[0.8, 0.02, 8, 4]} />
          <meshStandardMaterial
            color="#F97316"
            emissive="#F97316"
            emissiveIntensity={2}
          />
        </mesh>
      </group>
    </Float>
  );
}

function Lighting() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight
        position={[3, 5, 5]}
        intensity={0.8}
        color="#FFE4CC"
      />
      <pointLight
        position={[0, -2, 2]}
        intensity={1.5}
        color="#F97316"
        distance={8}
      />
      <pointLight
        position={[0, 2, -2]}
        intensity={0.5}
        color="#F97316"
        distance={6}
      />
    </>
  );
}

export default function Revolution3DScene() {
  return (
    <div className="w-full h-[300px]">
      <Canvas
        camera={{
          fov: 45,
          position: [0, 0, 4],
        }}
        gl={{ antialias: true, alpha: true, failIfMajorPerformanceCaveat: false }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Lighting />
        <Environment preset="city" />
        <Pyramid />
      </Canvas>
    </div>
  );
}
