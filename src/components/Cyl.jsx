import React, { useRef } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from "three"
import { useFrame } from '@react-three/fiber';
import ProjectsPage from '../pages/ProjectsPage';

//cylander ka code hai bro 

const Cyl = () => {
   let tex = useTexture("/project1.jpg");
   let cyl = useRef(null);
   useFrame((state,delta) =>{
    cyl.current.rotation.y += delta;
   })
  return (
        <mesh ref={cyl} rotation={[0,0,0.2]}>
         <cylinderGeometry args={[2,2,2,30,30,true]}></cylinderGeometry>
          <meshStandardMaterial   map={tex} transparent side={THREE.DoubleSide}></meshStandardMaterial>
            {/* <ProjectsPage/> */}
        </mesh>
   
  )
}

export default Cyl