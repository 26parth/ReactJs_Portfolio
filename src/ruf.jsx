import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

const Scene = () => {
  const meshRef = useRef();
  
  // 1. Apni image ka path yaha daalo (Public folder mein honi chahiye)
  // Tip: Image transparent PNG ho toh best dikhta hai
const texture = useTexture("/project4.jpg"); 

  // 2. Animation Logic: Cylinder ko rotate karne ke liye
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5; // Speed adjust kar sakte ho
    }
  });

  return (
    <group rotation={[0, 1.4, 0.5]}>
      <mesh ref={meshRef}>
        {/* Cylinder Geometry: [RadiusTop, RadiusBottom, Height, Segments, HeightSegments, openEnded] */}
        <cylinderGeometry args={[2, 2, 2, 64, 1, true]} />
        
        {/* Material: Texture apply karna aur dono side dikhana */}
        <meshStandardMaterial 
          map={texture} 
          transparent 
          side={THREE.DoubleSide} 
        />
      </mesh>
    </group>
  );
};

export default Scene;






// app.jsx ka code 


import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom, ToneMapping } from "@react-three/postprocessing";
import Scene from "./components/Cyl";

function App() {
  return (
    <div className="h-screen w-full bg-black">
      <Canvas camera={{ fov: 35, position: [0, 0, 8] }}>
        <ambientLight intensity={2} />
        
        <Scene />

        {/* --- Glow Effect (Post Processing) --- */}
        <EffectComposer>
          <Bloom
            mipmapBlur
            intensity={1.5} // Kitna glow chahiye
            luminanceThreshold={0}
            luminanceSmoothing={0.9}
          />
          <ToneMapping adaptive />
        </EffectComposer>
      </Canvas>
    </div>
  );
}

export default App;