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
    // Locomotive Scroll setup
    const scroll = new LocomotiveScroll({
        el: document.querySelector("[data-scroll-container]"),
        smooth: true,
        multiplier: 1, // Scroll speed
    });

    return () => scroll.destroy();
  }, []);

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  return (
    <div data-scroll-container>
      <Navbar />
      
      {/* 🏠 HOME SECTION */}
      <div id="home">
        <Hero />
      </div>

      {/* 🚀 PROJECTS SECTION */}
      <section id="projects" className="project-section">
        <div className="project-left">
          <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[0, 0, 5]} intensity={2} castShadow />
            <directionalLight position={[-5, 2, 5]} intensity={1.5} />
            <pointLight position={[0, 2, -3]} intensity={1.2} />
            <Environment preset="city" />
            <OrbitControls enableZoom={false} />
            <Cyl image={projects[currentProject].image} />
          </Canvas>
        </div>
        <ProjectsPage current={currentProject} nextProject={nextProject} />
      </section>

      {/* 👤 ABOUT SECTION */}
      <div id="about">
        <AboutPage />
      </div>

      {/* 📞 CONTACT SECTION */}
      <div id="contact">
        <ContactPage />
      </div>
    </div>
  );
};

export default App;