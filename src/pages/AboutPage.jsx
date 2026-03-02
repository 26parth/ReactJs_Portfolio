import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaDownload, FaCode, FaGraduationCap, FaUser, FaMicrochip, FaBootstrap, FaPhp, FaCircle } from "react-icons/fa";
import { SiMongodb, SiNodedotjs, SiReact, SiLaravel, SiPython, SiJavascript, SiExpress, SiMysql } from "react-icons/si";
import { FaHtml5, FaCss3Alt } from "react-icons/fa";

const skills = [
  { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
  { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
  { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
  { name: "React", icon: <SiReact />, color: "#61DAFB" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },
  { name: "Express.js", icon: <SiExpress />, color: "#68A063" },
  { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
  { name: "MySQL", icon: <SiMysql />, color: "#4479A1" },
  { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952B3" },
  { name: "PHP", icon: <FaPhp />, color: "#777BB4" },
  { name: "Laravel", icon: <SiLaravel />, color: "#FF2D20" },
  { name: "Python", icon: <SiPython />, color: "#3776AB" },
];

export default function AboutPage() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section className="min-h-screen md:h-screen w-full bg-[#030303] text-white flex items-center justify-center relative overflow-x-hidden overflow-y-auto font-sans py-10 md:py-0">

      {/* 🌌 Futuristic Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <motion.div
          animate={{ x: [0, 30, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 right-[-10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-cyan-500/20 blur-[100px] md:blur-[150px] rounded-full"
        />
        <motion.div
          animate={{ x: [0, -30, 0], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-0 left-[-10%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-green-500/20 blur-[100px] md:blur-[150px] rounded-full"
        />
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 px-6 z-10 items-center">

        {/* 👤 LEFT: PROFILE CARD */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-4 group order-2 md:order-1"
        >
          <div className="relative p-[1px] rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-b from-white/20 to-transparent">
            <div className="bg-[#0a0a0a]/90 backdrop-blur-3xl rounded-[2rem] md:rounded-[2.5rem] p-5 border border-white/5 shadow-2xl">
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-square bg-black">
                <motion.div
                  animate={{ top: ["-10%", "110%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute w-full h-[2px] bg-cyan-400/50 shadow-[0_0_15px_cyan] z-10"
                />
                <img src="/parth.jpeg" alt="Parth" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-80 group-hover:opacity-100" />
              </div>

              <h3 className="text-xl md:text-2xl font-black text-white flex items-center gap-2 mb-2 tracking-tight">
                <span className="w-1.5 h-6 md:h-8 bg-cyan-500 rounded-full inline-block"></span> Parth Parmar
              </h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-light">
                Full Stack Developer crafting <span className="text-cyan-400 font-medium">scalable</span> digital experiences. Obsessed with clean code and high-end animations.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                <span className="text-[9px] md:text-[10px] px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400 uppercase tracking-widest font-bold">Fresher</span>
                <span className="text-[9px] md:text-[10px] px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 uppercase tracking-widest font-bold">Open to Work</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ⚛️ CENTER: THE NEURAL ORBIT */}
        <div className="md:col-span-4 flex items-center justify-center relative py-10 md:py-20 order-1 md:order-2">
          <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">

            {/* Spinning Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-white/10"
            />

            {/* Orbiting Icons */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              {skills.map((skill, index) => {
                const angle = (index / skills.length) * 360;
                // Responsive radius: 100px for mobile, 130px for desktop
                const radius = window.innerWidth < 768 ? 100 : 130;
                return (
                  <div
                    key={index}
                    className="absolute top-1/2 left-1/2"
                    style={{ transform: `rotate(${angle}deg) translate(${radius}px)` }}
                  >
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      whileHover={{ scale: 1.3, backgroundColor: "rgba(255,255,255,0.15)" }}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-xl md:text-2xl cursor-pointer shadow-lg transition-colors"
                      style={{ color: skill.color }}
                    >
                      {skill.icon}
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            {/* Center Core HUD */}
            <div className="relative z-10 text-center bg-black/40 p-4 md:p-6 rounded-full border border-white/5 backdrop-blur-md w-28 h-28 md:w-36 md:h-36 flex flex-col justify-center items-center shadow-inner">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredSkill ? hoveredSkill.name : "default"}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <p className="text-gray-500 text-[8px] md:text-[10px] font-mono uppercase mb-1">Stack_Core</p>
                  <p className="font-black text-sm md:text-lg tracking-tighter" style={{ color: hoveredSkill?.color || "#22d3ee" }}>
                    {hoveredSkill ? hoveredSkill.name : "SKILLS"}
                  </p>
                </motion.div>
              </AnimatePresence>
              <FaMicrochip className="mt-2 text-gray-700 animate-pulse hidden md:block" />
            </div>
          </div>
        </div>

        {/* 📚 RIGHT: EDUCATION & RESUME */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-4 flex flex-col gap-6 order-3"
        >
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-6 md:p-7 group hover:border-green-500/30 transition-colors">
            <h3 className="text-green-400 font-bold text-[10px] md:text-xs uppercase tracking-[0.3em] flex gap-2 items-center mb-6">
              <FaGraduationCap size={16} /> Education_History
            </h3>

            <div className="space-y-6">
              {[
                { title: "BCA Graduate", sub: "Kadi Sarva Vishwavidyalaya", date: "2022-25" },
                { title: "12th Standard", sub: "GSHEB", date: "2022" },
                { title: "10th Standard", sub: "GSHEB", date: "2020" }
              ].map((edu, idx) => (
                <div key={idx} className="relative pl-6 border-l-2 border-white/5 hover:border-cyan-500 transition-colors">
                  <div className="absolute -left-[7px] top-0 w-3 h-3 rounded-full bg-gray-700 shadow-sm transition-all group-hover:bg-cyan-500"></div>
                  <h4 className="text-white font-bold text-sm md:text-base">{edu.title}</h4>
                  <p className="text-gray-500 text-[10px] md:text-xs mt-1 italic">{edu.sub} | {edu.date}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.a
            href="/parth_resume.pdf"
            download
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden group py-4 md:py-5 rounded-[1.2rem] md:rounded-[1.5rem] bg-gradient-to-r from-cyan-600 to-green-600 text-black font-black text-xs md:text-sm tracking-widest uppercase flex items-center justify-center gap-3 shadow-lg"
          >
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-0 w-20 h-full bg-white/20 skew-x-[30deg]"
            />
            <FaDownload /> Download_Resume
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
}
