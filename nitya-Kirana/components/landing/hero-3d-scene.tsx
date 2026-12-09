"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

function Apple3D({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={2.2} rotationIntensity={0.6} floatIntensity={0.8} position={position}>
      <group scale={0.42}>
        <mesh castShadow>
          <sphereGeometry args={[1, 28, 28]} />
          <meshStandardMaterial color="#D93829" roughness={0.28} metalness={0.05} />
        </mesh>
        <mesh position={[0, 1.05, 0]} rotation={[0, 0, 0.2]} castShadow>
          <cylinderGeometry args={[0.07, 0.09, 0.45, 10]} />
          <meshStandardMaterial color="#5C3A21" roughness={0.8} />
        </mesh>
        <mesh position={[0.28, 1.12, 0]} rotation={[0, 0, -0.5]} scale={[1.4, 0.5, 0.7]}>
          <sphereGeometry args={[0.25, 14, 14]} />
          <meshStandardMaterial color="#4CAF50" roughness={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

function Orange3D({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.9} rotationIntensity={0.5} floatIntensity={0.75} position={position}>
      <group scale={0.4}>
        <mesh castShadow>
          <sphereGeometry args={[1, 28, 28]} />
          <meshStandardMaterial color="#FF8C24" roughness={0.42} />
        </mesh>
        <mesh position={[0, 0.98, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.08, 8]} />
          <meshStandardMaterial color="#2E7D32" roughness={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

function Banana3D({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={2.4} rotationIntensity={0.8} floatIntensity={0.85} position={position}>
      <group rotation={[0.4, 0.5, -0.4]} scale={0.48}>
        <mesh castShadow>
          <torusGeometry args={[1.1, 0.24, 16, 28, Math.PI * 0.72]} />
          <meshStandardMaterial color="#F6C945" roughness={0.35} />
        </mesh>
        <mesh position={[1.1, 0, 0]}>
          <sphereGeometry args={[0.14, 10, 10]} />
          <meshStandardMaterial color="#5C4033" roughness={0.9} />
        </mesh>
      </group>
    </Float>
  );
}

function Tomato3D({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={2.1} rotationIntensity={0.4} floatIntensity={0.7} position={position}>
      <group scale={[0.38, 0.33, 0.38]}>
        <mesh castShadow>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#E63946" roughness={0.22} metalness={0.04} />
        </mesh>
        <mesh position={[0, 0.95, 0]} rotation={[0, 0.4, 0]}>
          <coneGeometry args={[0.38, 0.25, 5]} />
          <meshStandardMaterial color="#2E7D32" roughness={0.5} />
        </mesh>
      </group>
    </Float>
  );
}

function Broccoli3D({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.7} rotationIntensity={0.5} floatIntensity={0.65} position={position}>
      <group scale={0.38} rotation={[0.2, 0.3, -0.2]}>
        <mesh position={[0, -0.45, 0]} castShadow>
          <cylinderGeometry args={[0.35, 0.25, 1.0, 14]} />
          <meshStandardMaterial color="#84A98C" roughness={0.65} />
        </mesh>
        {[
          [0, 0.45, 0, 0.62],
          [-0.45, 0.25, 0.25, 0.48],
          [0.45, 0.25, -0.2, 0.48],
          [0.15, 0.3, 0.45, 0.45],
          [-0.2, 0.3, -0.42, 0.45],
        ].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} castShadow>
            <sphereGeometry args={[r, 16, 16]} />
            <meshStandardMaterial color={i % 2 === 0 ? "#2E7D32" : "#40916C"} roughness={0.75} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function MilkCarton3D({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.6} position={position}>
      <group rotation={[0.15, -0.4, 0.1]} scale={0.48}>
        <RoundedBox args={[0.9, 1.45, 0.9]} radius={0.06} castShadow>
          <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
        </RoundedBox>
        <RoundedBox args={[0.92, 0.45, 0.92]} position={[0, -0.1, 0]} radius={0.02}>
          <meshStandardMaterial color="#2E7D32" roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0.92, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[0.64, 0.45, 4]} />
          <meshStandardMaterial color="#F8F8F2" roughness={0.35} />
        </mesh>
        <mesh position={[0.18, 0.98, 0.22]}>
          <cylinderGeometry args={[0.12, 0.12, 0.12, 16]} />
          <meshStandardMaterial color="#A5D66A" roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

function BreadLoaf3D({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={1.8} rotationIntensity={0.4} floatIntensity={0.6} position={position}>
      <group rotation={[0.2, 0.4, -0.15]} scale={0.46}>
        <RoundedBox args={[1.35, 0.72, 0.85]} radius={0.28} castShadow>
          <meshStandardMaterial color="#D48C46" roughness={0.68} />
        </RoundedBox>
        <RoundedBox args={[1.15, 0.25, 0.68]} position={[0, 0.28, 0]} radius={0.12}>
          <meshStandardMaterial color="#F3C68F" roughness={0.75} />
        </RoundedBox>
      </group>
    </Float>
  );
}

function GroceryBox3D({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={2.0} rotationIntensity={0.45} floatIntensity={0.7} position={position}>
      <group rotation={[-0.2, 0.5, 0.12]} scale={0.45}>
        <RoundedBox args={[1.05, 1.1, 0.75]} radius={0.08} castShadow>
          <meshStandardMaterial color="#C89B62" roughness={0.7} />
        </RoundedBox>
        <RoundedBox args={[1.07, 0.35, 0.77]} position={[0, 0.1, 0]} radius={0.02}>
          <meshStandardMaterial color="#FF9F43" roughness={0.45} />
        </RoundedBox>
      </group>
    </Float>
  );
}

function CenterGroceryBasket() {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const targetX = state.pointer.y * 0.18;
    const targetY = state.pointer.x * 0.32 + state.clock.elapsedTime * 0.18;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      delta * 3
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetY,
      delta * 3
    );
    const targetScale = hovered ? 1.05 : 1;
    groupRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      delta * 5
    );
  });

  return (
    <group
      ref={groupRef}
      position={[0, -0.35, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Woven Basket Body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.55, 1.15, 1.35, 32, 1, false]} />
        <meshStandardMaterial color="#C89B62" roughness={0.72} />
      </mesh>

      {/* Basket Horizontal Weave Ribs */}
      {[-0.38, 0, 0.38].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[1.28 + idx * 0.12, 0.055, 12, 36]} />
          <meshStandardMaterial color="#A97942" roughness={0.68} />
        </mesh>
      ))}

      {/* Fresh Green Top Rim */}
      <mesh position={[0, 0.68, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <torusGeometry args={[1.56, 0.09, 16, 40]} />
        <meshStandardMaterial color="#609E31" roughness={0.35} />
      </mesh>

      {/* Curved Twin Handles */}
      <mesh position={[0, 0.72, 0.72]} rotation={[0.35, 0, 0]} castShadow>
        <torusGeometry args={[0.92, 0.065, 14, 32, Math.PI]} />
        <meshStandardMaterial color="#20251F" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0.72, -0.72]} rotation={[-0.35, 0, 0]} castShadow>
        <torusGeometry args={[0.92, 0.065, 14, 32, Math.PI]} />
        <meshStandardMaterial color="#20251F" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Groceries Nestled Inside the Basket */}
      <group position={[-0.45, 0.72, 0.15]} rotation={[0.1, 0.4, 0.15]} scale={0.72}>
        <RoundedBox args={[0.8, 1.2, 0.8]} radius={0.06} castShadow>
          <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
        </RoundedBox>
        <RoundedBox args={[0.82, 0.38, 0.82]} position={[0, -0.05, 0]} radius={0.02}>
          <meshStandardMaterial color="#A5D66A" roughness={0.4} />
        </RoundedBox>
      </group>

      <group position={[0.45, 0.75, -0.15]} rotation={[0.15, -0.3, -0.12]} scale={0.68}>
        <RoundedBox args={[1.25, 0.68, 0.8]} radius={0.26} castShadow>
          <meshStandardMaterial color="#D48C46" roughness={0.68} />
        </RoundedBox>
      </group>

      <mesh position={[0.15, 0.82, 0.55]} castShadow>
        <sphereGeometry args={[0.34, 20, 20]} />
        <meshStandardMaterial color="#D93829" roughness={0.3} />
      </mesh>
      <mesh position={[-0.25, 0.8, -0.52]} castShadow>
        <sphereGeometry args={[0.32, 20, 20]} />
        <meshStandardMaterial color="#FF8C24" roughness={0.42} />
      </mesh>
      <mesh position={[0.68, 0.84, 0.38]} castShadow>
        <sphereGeometry args={[0.28, 18, 18]} />
        <meshStandardMaterial color="#2E7D32" roughness={0.7} />
      </mesh>
    </group>
  );
}

export function Hero3DScene() {
  return (
    <div className="h-[380px] sm:h-[460px] lg:h-[520px] w-full cursor-grab active:cursor-grabbing">
      <Canvas
        shadows={{ type: THREE.PCFShadowMap }}
        dpr={[1, 2]}
        camera={{ position: [0, 1.4, 6.2], fov: 42 }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.5}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 3, -3]} intensity={0.7} color="#FFF3D1" />
        <pointLight position={[3, -2, 4]} intensity={0.4} color="#A5D66A" />

        <CenterGroceryBasket />

        {/* Floating Produce & Groceries */}
        <Apple3D position={[-2.35, 0.95, 0.6]} />
        <Banana3D position={[2.25, 1.15, 0.35]} />
        <Orange3D position={[-2.05, -0.55, 1.1]} />
        <Tomato3D position={[2.15, -0.45, 1.05]} />
        <Broccoli3D position={[-1.45, 1.65, -0.65]} />
        <MilkCarton3D position={[1.45, 1.55, -0.75]} />
        <BreadLoaf3D position={[0.1, 1.85, -0.95]} />
        <GroceryBox3D position={[2.55, 0.25, -0.55]} />

        <ContactShadows
          position={[0, -1.35, 0]}
          opacity={0.32}
          scale={8}
          blur={2.2}
          far={4}
          color="#123D2B"
        />
      </Canvas>
    </div>
  );
}
