import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const Cyl = ({ image }) => {
  const meshRef = useRef();

  const texture = useTexture(image || "/project1.jpg");

  // 🔥 TEXTURE FIX (IMPORTANT)
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <group rotation={[0, 1.4, 0.5]}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <cylinderGeometry args={[1.2, 1.2, 1.5, 64, 1, true]} />
        <meshStandardMaterial
          map={texture}
          metalness={0.1}
          roughness={0.2}
          envMapIntensity={1.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

export default Cyl;
