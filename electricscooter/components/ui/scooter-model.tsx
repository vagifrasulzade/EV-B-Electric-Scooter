"use client";

import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

function ScooterMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/model/e-scooter/scene.gltf");

  useFrame((state) => {
    if (groupRef.current) {
      // gentle floating animation
      groupRef.current.position.y = -0.2 + Math.sin(state.clock.elapsedTime * 0.8) * 0.04;
      // slow auto-rotate
      groupRef.current.rotation.y += 0.003;
    }
  });

  return (
    <group ref={groupRef} dispose={null}>
      <primitive
        object={scene}
        scale={1.2}
        position={[0, -0.2, 0]}
        rotation={[0, Math.PI * 0.6, 0]}
      />
    </group>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 0.5, 2]} />
      <meshStandardMaterial color="#4ecdc4" wireframe />
    </mesh>
  );
}

export default function ScooterModel() {
  return (
    <Canvas
      camera={{ position: [0, 0.8, 7], fov: 38 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 8, 5]} intensity={2} castShadow />
      <directionalLight position={[-5, 3, -5]} intensity={0.8} color="#80cfcc" />
      <pointLight position={[0, 5, 0]} intensity={1} color="#ffffff" />

      <Suspense fallback={<LoadingFallback />}>
        <ScooterMesh />
        <ContactShadows
          position={[0, -1.1, 0]}
          opacity={0.3}
          scale={8}
          blur={2.5}
          far={4}
        />
        <Environment preset="studio" />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate={false}
      />
    </Canvas>
  );
}

useGLTF.preload("/model/e-scooter/scene.gltf");
