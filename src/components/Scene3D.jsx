import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function DiagnosticScanner({ scrollProgress }) {
  const groupRef = useRef();
  const gantry1 = useRef();
  const gantry2 = useRef();
  const coreRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mx = state.pointer.x * 0.4;
    const my = state.pointer.y * 0.4;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mx + scrollProgress.current * Math.PI * 1.2,
        0.06
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -my * 0.6,
        0.06
      );
    }

    if (gantry1.current) gantry1.current.rotation.z = t * 0.3;
    if (gantry2.current) gantry2.current.rotation.z = -t * 0.22;
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.5;
      coreRef.current.rotation.x = t * 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.6} rotationIntensity={0.25} floatIntensity={0.5}>
        {/* Outer CT Gantry Ring */}
        <mesh ref={gantry1}>
          <torusGeometry args={[1.95, 0.08, 24, 96]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Inner Signal Amber Scanner Ring */}
        <mesh ref={gantry2} rotation={[0.45, 0.3, 0]}>
          <torusGeometry args={[1.45, 0.035, 24, 96]} />
          <meshStandardMaterial
            color="#F59E0B"
            emissive="#F59E0B"
            emissiveIntensity={0.9}
            metalness={0.85}
            roughness={0.15}
          />
        </mesh>

        {/* Wireframe Diagnostic Core */}
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.92, 1]} />
          <meshStandardMaterial
            color="#F59E0B"
            wireframe
            emissive="#F59E0B"
            emissiveIntensity={0.5}
          />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.45, 32, 32]} />
          <meshPhysicalMaterial
            color="#F1F5F9"
            roughness={0.1}
            metalness={0.2}
            transmission={0.7}
            thickness={0.8}
          />
        </mesh>
      </Float>

      <Sparkles count={50} scale={6} size={2} speed={0.35} color="#F59E0B" opacity={0.5} />
    </group>
  );
}

export default function Scene3D({ scrollProgress }) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5.8], fov: 42 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 6, 5]} intensity={1.6} color="#F8FAFC" />
      <pointLight position={[-4, -3, 4]} intensity={1.8} color="#F59E0B" />
      <Environment preset="city" />
      <DiagnosticScanner scrollProgress={scrollProgress} />
    </Canvas>
  );
}
