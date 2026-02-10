import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import Cyl from "./components/Cyl";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import ProjectsPage from "./pages/ProjectsPage";
import projects from "./data/projects";
import LocomotiveScroll from "locomotive-scroll";
import "./styles/Project.css";
import "./styles/About.css";
import Hero from "./components/Hero";

const App = () => {
  const [currentProject, setCurrentProject] = useState(0);

  useEffect(() => {
    const scroll = new LocomotiveScroll();
    return () => scroll.destroy();
  }, []);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  return (
    <>
      <Navbar />
      <Hero />

      <section id="projects" className="project-section">
        <div className="project-left">
          <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>

            {/* 🌍 GLOBAL SOFT LIGHT */}
            <ambientLight intensity={1.2} />

            {/* 💡 MAIN FRONT LIGHT */}
            <directionalLight
              position={[0, 0, 5]}
              intensity={2}
              castShadow
            />

            {/* 💡 SIDE FILL LIGHT */}
            <directionalLight
              position={[-5, 2, 5]}
              intensity={1.5}
            />

            {/* 💡 RIM LIGHT FOR DEPTH */}
            <pointLight position={[0, 2, -3]} intensity={1.2} />

            {/* 🌆 HDR ENVIRONMENT (REFLECTION MAGIC) */}
            <Environment preset="city" />

            <OrbitControls enableZoom={false} />
            <Cyl image={projects[currentProject].image} />

          </Canvas>
        </div>

        <ProjectsPage
          current={currentProject}
          nextProject={nextProject}
        />
      </section>

      <AboutPage />
      <ContactPage />
    </>
  );
};

export default App;
