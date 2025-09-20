import React from "react";
import Navbar from "./components/Navbar"; //yes 
import { Canvas } from "@react-three/fiber";
import Computer from "../public/Computer";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import FallingText from "./components/FallingText"; //yes 

import Cyl from "./components/Cyl"; //yes   
import "./styles/Project.css";
import "./styles/About.css";

import AboutPage from "./pages/AboutPage"; //yes 
import ContactPage from "./pages/ContactPage"; //yes
import ProjectsPage from "./pages/ProjectsPage"; //yes   
import LocomotiveScroll from 'locomotive-scroll';






const App = () => {

const locomotiveScroll = new LocomotiveScroll();

  return (
    <>

      <div className="w-full h-screen bg-black">
        <Navbar />

        {/* Hero Section */}
        <div className="w-full h-[calc(100vh-100px)] flex items-center justify-center px-8">
          <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-7xl">

            {/* Left Side - 3D Computer */}
            <div className="w-full md:w-1/2 h-[700px] pt-30">
              <Canvas>
                <Computer />
                <ambientLight intensity={4.5} />
                <OrbitControls enableZoom={false} />
                <Environment preset="sunset" background={false} />
                <ContactShadows opacity={0.6} scale={25} blur={0.4} />
              </Canvas>
            </div>

            {/* Right Side - Falling Text */}
            <div className="navtext w-full md:w-1/2 mt-8 md:mt-0 flex justify-center md:justify-start">
              <FallingText />
            </div>
          </div>
        </div>
      </div>
      {/* <About /> */}

      {/* Project Section */}
      <div className="project-section">
        {/* Left Side - Cylinder */}
        <div className="project-left">
          
          <Canvas camera={{ fov: 60 }}  >
            <ambientLight intensity={1} />
            <OrbitControls />
            <Cyl />
          </Canvas>

        </div>

        {/* Right Side - Project Info */}
        <div className="project-right">
          <ProjectsPage />
        </div>
      </div>




      {/* <Cyl/> */}
      <AboutPage />
      <ContactPage />
      {/* <ProjectsPage/> */}

      {/* <AboutProgress/> */}
      {/* <Projects/> */}
      {/* <ProjectSection/> */}
      {/* <Projects/> */}

      {/* <Project/> */}

      {/* <Contact/> */}
    </>

  );
};

export default App;
