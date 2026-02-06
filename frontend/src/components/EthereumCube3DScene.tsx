'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Ethereum Cube 3D Scene
 * 
 * Based on reference screenshot 3
 * 
 * Geometry: Rounded cube with Ethereum logo, orange metallic finish
 * Animation: Slow rotation on Y axis, subtle perspective tilt
 */

// Ethereum logo diamond shape
function EthereumLogo({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} scale={0.5}>
      {/* Top diamond */}
      <mesh position={[0, 0.3, 0.01]}>
        <coneGeometry args={[0.4, 0.6, 4]} />
        <meshStandardMaterial
          color="#F97316"
          emissive="#F97316"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      {/* Bottom inverted diamond */}
      <mesh position={[0, -0.2, 0.01]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.4, 0.4, 4]} />
        <meshStandardMaterial
          color="#F97316"
          emissive="#F97316"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function EthereumCube() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Slow Y rotation: ~0.08 rad/s
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
      // Subtle X tilt
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.05;
    }
  });

  return (
    <Float
      speed={1}
      rotationIntensity={0.1}
      floatIntensity={0.2}
    >
      <group ref={groupRef}>
        {/* Main cube */}
        <RoundedBox args={[1.8, 1.8, 1.8]} radius={0.15} smoothness={4}>
          <meshStandardMaterial
            color="#1A1A1A"
            metalness={0.95}
            roughness={0.1}
          />
        </RoundedBox>
        
        {/* Orange edge glow */}
        <RoundedBox args={[1.82, 1.82, 1.82]} radius={0.15} smoothness={4}>
          <meshBasicMaterial
            color="#F97316"
            wireframe
            transparent
            opacity={0.4}
          />
        </RoundedBox>
        
        {/* Ethereum logo on front face */}
        <EthereumLogo position={[0, 0, 0.92]} />
        
        {/* Orange glow planes on edges */}
        {/* Top edge */}
        <mesh position={[0, 0.92, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.8, 1.8]} />
          <meshBasicMaterial
            color="#F97316"
            transparent
            opacity={0.05}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* Left edge glow line */}
        <mesh position={[-0.91, 0, 0.91]}>
          <boxGeometry args={[0.02, 1.8, 0.02]} />
          <meshStandardMaterial
            color="#F97316"
            emissive="#F97316"
            emissiveIntensity={2}
          />
        </mesh>
        
        {/* Right edge glow line */}
        <mesh position={[0.91, 0, 0.91]}>
          <boxGeometry args={[0.02, 1.8, 0.02]} />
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
      <ambientLight intensity={0.2} />
      <directionalLight
        position={[5, 5, 5]}
        intensity={0.8}
        color="#FFE4CC"
      />
      <pointLight
        position={[0, 0, 3]}
        intensity={1}
        color="#F97316"
        distance={8}
      />
      <pointLight
        position={[-2, -1, 2]}
        intensity={0.5}
        color="#F97316"
        distance={6}
      />
    </>
  );
}

export default function EthereumCube3DScene() {
  return (
    <div className="w-full h-[350px]">
      <Canvas
        camera={{
          fov: 40,
          position: [0, 0, 5],
        }}
        gl={{ antialias: true, alpha: true, failIfMajorPerformanceCaveat: false }}
        dpr={[1, 1.5]}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
        }}
      >
        <Lighting />
        <Environment preset="city" />
        <EthereumCube />
      </Canvas>
    </div>
  );
}
