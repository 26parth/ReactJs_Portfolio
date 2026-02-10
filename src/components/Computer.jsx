import React from 'react'
import { useGLTF } from '@react-three/drei'

export default function Computer(props) {   // ✅ Capital Name
  const { nodes, materials } = useGLTF('/computer.gltf')

  return (
    <group {...props} dispose={null}>
      <group rotation={[-Math.PI / 2, 0, 0]} scale={0.04}>   {/* ✅ scale fix */}
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[0, -5.373, -41.867]} rotation={[-Math.PI / 2, 0, 0]} scale={120.572}>
            <mesh geometry={nodes.Plane_ShadowMaterial_0.geometry} material={materials.ShadowMaterial} />
            <mesh geometry={nodes.Plane_BackgroundMaterial_0.geometry} material={materials.BackgroundMaterial} />
          </group>
          <mesh geometry={nodes.Comp_Screen000_TerminalMaterial_0.geometry} material={materials.TerminalMaterial} position={[18.161, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={212.25} />
          <mesh geometry={nodes.Comp_Screen002_TerminalMaterial_0.geometry} material={materials.TerminalMaterial} position={[18.161, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={212.25} />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/computer.gltf')
