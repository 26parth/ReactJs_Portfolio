import React from "react";
import projects from "../data/projects";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const ProjectsPage = ({ current, nextProject }) => {
  const project = projects[current];

  return (
    <div className="flex flex-col justify-center px-6 md:px-12 py-10 w-full md:w-1/2 min-h-[500px]">
      {/* Project Counter */}
      <span className="text-green-400 font-mono text-lg mb-2">
        0{current + 1} / 0{projects.length}
      </span>

      {/* Title with Gradient */}
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-400 to-cyan-400 text-transparent bg-clip-text">
        {project.title}
      </h2>

      {/* Description */}
      <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-6">
        {project.desc}
      </p>

      {/* Tech Stack Badges */}
      <div className="flex flex-wrap gap-2 mb-8">
        {project.tech && project.tech.map((skill, index) => (
          <span key={index} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-cyan-300">
            {skill}
          </span>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mb-10">
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-green-400 to-cyan-400 text-black font-bold rounded-lg hover:scale-105 transition-all"
        >
          Live Demo <FaExternalLinkAlt size={14} />
        </a>
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-6 py-2 border border-white/20 rounded-lg hover:bg-white/10 transition-all text-white"
        >
          GitHub <FaGithub size={16} />
        </a>
      </div>

      {/* Next Project Control */}
      <button 
        onClick={nextProject}
        className="group flex items-center gap-2 text-white font-medium hover:text-green-400 transition-all"
      >
        Next Project 
        <span className="group-hover:translate-x-2 transition-transform">→</span>
      </button>
    </div>
  );
};

export default ProjectsPage;