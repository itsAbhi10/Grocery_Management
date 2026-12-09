"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function OverflowingBag() {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.22;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.35}>
      <group ref={ref} position={[0, -0.35, 0]}>
        {/* Kraft/Green Grocery Bag */}
        <RoundedBox args={[1.7, 2.0, 1.15]} radius={0.12} castShadow>
          <meshStandardMaterial color="#D8A76E" roughness={0.78} />
        </RoundedBox>
        <RoundedBox args={[1.72, 0.55, 1.17]} position={[0, -0.1, 0]} radius={0.02}>
          <meshStandardMaterial color="#609E31" roughness={0.45} />
        </RoundedBox>

        {/* Overflowing Produce */}
        <mesh position={[-0.45, 1.15, 0.2]} castShadow>
          <sphereGeometry args={[0.38, 20, 20]} />
          <meshStandardMaterial color="#D93829" roughness={0.28} />
        </mesh>
        <mesh position={[0.35, 1.18, 0.25]} castShadow>
          <sphereGeometry args={[0.36, 20, 20]} />
          <meshStandardMaterial color="#FF9F43" roughness={0.4} />
        </mesh>
        <mesh position={[0.05, 1.32, -0.15]} castShadow>
          <sphereGeometry args={[0.35, 18, 18]} />
          <meshStandardMaterial color="#A5D66A" roughness={0.55} />
        </mesh>
        <group position={[-0.25, 1.35, -0.25]} rotation={[0.3, 0.4, -0.3]} scale={0.45}>
          <mesh castShadow>
            <torusGeometry args={[1.0, 0.22, 14, 24, Math.PI * 0.7]} />
            <meshStandardMaterial color="#F6C945" roughness={0.35} />
          </mesh>
        </group>
        <RoundedBox
          args={[0.9, 0.7, 0.5]}
          position={[0.48, 1.12, -0.22]}
          rotation={[0.1, 0.3, -0.2]}
          radius={0.18}
          castShadow
        >
          <meshStandardMaterial color="#D48C46" roughness={0.65} />
        </RoundedBox>
      </group>
    </Float>
  );
}

export function Promo3DBag() {
  return (
    <div className="h-[260px] sm:h-[320px] w-full">
      <Canvas
        shadows={{ type: THREE.PCFShadowMap }}
        dpr={[1, 2]}
        camera={{ position: [0, 0.7, 4.5], fov: 40 }}
      >
        <ambientLight intensity={0.9} />
        <directionalLight position={[4, 6, 4]} intensity={1.4} castShadow />
        <pointLight position={[-4, 2, 2]} intensity={0.6} color="#FFF3D1" />
        <OverflowingBag />
        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.35}
          scale={6}
          blur={2.2}
          far={4}
          color="#123D2B"
        />
      </Canvas>
    </div>
  );
}
