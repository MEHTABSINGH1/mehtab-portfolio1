"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

// A "neural network" of nodes on a sphere, linked to near neighbours, wrapped around a glowing core.
function Network({ count = 140, radius = 2.4 }) {
  const group = useRef<THREE.Group>(null);

  const { points, lines } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const jitter = 1 + (Math.sin(i * 12.9898) * 0.5) * 0.18;
      pts.push(new THREE.Vector3(Math.cos(theta) * r, y, Math.sin(theta) * r).multiplyScalar(radius * jitter));
    }
    const seg: number[] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < radius * 0.42) seg.push(...pts[i].toArray(), ...pts[j].toArray());
      }
    }
    return {
      points: new Float32Array(pts.flatMap((p) => p.toArray())),
      lines: new Float32Array(seg),
    };
  }, [count, radius]);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    // Ease toward the pointer for a parallax tilt.
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.35, 0.05);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.25, 0.05);
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#9fb4ff" size={0.06} sizeAttenuation transparent opacity={0.95} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#7c9cff" transparent opacity={0.22} />
      </lineSegments>
    </group>
  );
}

function Core() {
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh scale={0.85}>
        <icosahedronGeometry args={[1, 32]} />
        <MeshDistortMaterial color="#0b1230" emissive="#3b2fff" emissiveIntensity={0.1} roughness={0.12} metalness={0.95} distort={0.38} speed={2} />
      </mesh>
      <mesh scale={1.25}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#4ee6c1" wireframe transparent opacity={0.18} />
      </mesh>
    </Float>
  );
}

export default function NeuralScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 4, 4]} intensity={45} color="#7c9cff" />
      <pointLight position={[-4, -3, 3]} intensity={35} color="#4ee6c1" />
      <pointLight position={[0, 0, -4]} intensity={30} color="#c084fc" />
      <Core />
      <Network />
      <Sparkles count={80} scale={9} size={2} speed={0.4} color="#9fb4ff" opacity={0.6} />
    </Canvas>
  );
}
