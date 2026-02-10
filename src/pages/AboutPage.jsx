import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaDownload, FaCode, FaGraduationCap, FaUser, FaMicrochip, FaBootstrap, FaPhp } from "react-icons/fa";
import { SiMongodb, SiNodedotjs, SiReact, SiLaravel, SiPython, SiJavascript, SiExpress, SiMysql } from "react-icons/si";
import { FaHtml5, FaCss3Alt } from "react-icons/fa";

const skills = [
  { name: "HTML5", icon: <FaHtml5 />, color: "#E34F26" },
  { name: "CSS3", icon: <FaCss3Alt />, color: "#1572B6" },
  { name: "JavaScript", icon: <SiJavascript />, color: "#F7DF1E" },
  { name: "React", icon: <SiReact />, color: "#61DAFB" },
  { name: "Node.js", icon: <SiNodedotjs />, color: "#339933" },

  // 🔥 NEW ADDED
  { name: "Express.js", icon: <SiExpress />, color: "#68A063" }, // Node-green tone
  { name: "MongoDB", icon: <SiMongodb />, color: "#47A248" },
  { name: "MySQL (SQL)", icon: <SiMysql />, color: "#4479A1" },
  { name: "Bootstrap", icon: <FaBootstrap />, color: "#7952B3" },
  { name: "PHP", icon: <FaPhp />, color: "#777BB4" },

  { name: "Laravel", icon: <SiLaravel />, color: "#FF2D20" },
  { name: "Python", icon: <SiPython />, color: "#3776AB" },
];


export default function AboutPage() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section className="h-screen w-full bg-[#030303] text-white flex items-center justify-center relative overflow-hidden font-sans">

      {/* 🌌 Futuristic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[size:30px_30px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
        <motion.div
          animate={{ x: [0, 30, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-cyan-500/20 blur-[150px] rounded-full"
        />
        <motion.div
          animate={{ x: [0, -30, 0], opacity: [0.05, 0.15, 0.05] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-green-500/20 blur-[150px] rounded-full"
        />
      </div>

      <div className="max-w-7xl w-full grid md:grid-cols-12 gap-8 px-6 z-10 items-center">

        {/* 👤 LEFT: PROFILE CARD WITH TILT & SCANNER */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="md:col-span-4 group"
        >
          <div className="relative p-[1px] rounded-[2.5rem] bg-gradient-to-b from-white/20 to-transparent overflow-hidden">
            <div className="bg-[#0a0a0a]/90 backdrop-blur-3xl rounded-[2.5rem] p-5 border border-white/5 shadow-2xl">
              <div className="relative rounded-2xl overflow-hidden mb-6 aspect-square bg-black">
                {/* Scanner Line Effect */}
                <motion.div
                  animate={{ top: ["-10%", "110%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute w-full h-[2px] bg-cyan-400/50 shadow-[0_0_15px_cyan] z-10"
                />
                <img src="/parth.jpeg" alt="Parth" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100 opacity-80 group-hover:opacity-100" />
              </div>

              <h3 className="text-2xl font-black text-white flex items-center gap-2 mb-2 tracking-tight">
                <span className="w-2 h-8 bg-cyan-500 rounded-full inline-block"></span> Parth Parmar
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Full Stack Developer crafting <span className="text-cyan-400">scalable</span> digital experiences. Obsessed with clean code and high-end animations.
              </p>

              <div className="mt-6 flex gap-2">
                <span className="text-[10px] px-3 py-1 bg-white/5 border border-white/10 rounded-full text-gray-400 uppercase tracking-widest font-bold">Fresher</span>
                <span className="text-[10px] px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 uppercase tracking-widest font-bold">Open to Work</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ⚛️ CENTER: THE NEURAL ORBIT (Anti-Rotation Icons) */}
        <div className="md:col-span-4 flex items-center justify-center relative py-20">
          <div className="relative w-80 h-80 flex items-center justify-center">

            {/* Spinning Dashed Ring */}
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
                return (
                  <div
                    key={index}
                    className="absolute top-1/2 left-1/2"
                    style={{ transform: `rotate(${angle}deg) translate(130px)` }}
                  >
                    {/* Anti-Rotation Icon: Parent rotates 360, this rotates -360 to stay upright */}
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                      whileHover={{ scale: 1.3, backgroundColor: "rgba(255,255,255,0.15)" }}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className="w-12 h-12 rounded-xl bg-[#0a0a0a] border border-white/10 flex items-center justify-center text-2xl cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.5)] transition-colors"
                      style={{ color: skill.color }}
                    >
                      {skill.icon}
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            {/* Center Core HUD */}
            <div className="relative z-10 text-center bg-black/40 p-6 rounded-full border border-white/5 backdrop-blur-md w-36 h-36 flex flex-col justify-center items-center shadow-inner">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredSkill ? hoveredSkill.name : "default"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <p className="text-gray-500 text-[10px] font-mono tracking-tighter uppercase mb-1">--</p>
                  <p className="font-black text-xl tracking-tighter" style={{ color: hoveredSkill?.color || "#22d3ee" }}>
                    {hoveredSkill ? hoveredSkill.name : "Skill"}
                  </p>
                </motion.div>
              </AnimatePresence>
              <FaMicrochip className="mt-2 text-gray-700 animate-pulse" />
            </div>
          </div>
        </div>

        {/* 📚 RIGHT: DATA LOGS & RESUME */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="md:col-span-4 flex flex-col gap-6"
        >
          {/* Education Box */}
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-7 group hover:border-green-500/30 transition-colors">
            <h3 className="text-green-400 font-bold text-xs uppercase tracking-[0.3em] flex gap-2 items-center mb-6">
              <FaGraduationCap size={16} /> Education_History
            </h3>

            <div className="space-y-6">
              {/* <div className="relative pl-6 border-l-2 border-white/5 hover:border-cyan-500 transition-colors">
                <div className="absolute -left-[7px] top-0 w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_10px_cyan]"></div>
                <h4 className="text-white font-bold text-base">MCA (Pursuing)</h4>
                <p className="text-gray-500 text-xs mt-1 italic">Master of Computer Applications</p>
              </div> */}
              <div className="relative pl-6 border-l-2 border-white/5">
                <div className="absolute -left-[7px] top-0 w-3 h-3 rounded-full bg-gray-700"></div>
                <h4 className="text-white font-bold text-base">BCA Graduate</h4>
                <p className="text-gray-500 text-xs mt-1 italic">Gujarat University | 2022-25</p>
              </div>

              <div className="relative pl-6 border-l-2 border-white/5">
                <div className="absolute -left-[7px] top-0 w-3 h-3 rounded-full bg-gray-700"></div>
                <h4 className="text-white font-bold text-base">12 th</h4>
                <p className="text-gray-500 text-xs mt-1 italic">GSHEB | 2022</p>
              </div>

              <div className="relative pl-6 border-l-2 border-white/5">
                <div className="absolute -left-[7px] top-0 w-3 h-3 rounded-full bg-gray-700"></div>
                <h4 className="text-white font-bold text-base">10 th</h4>
                <p className="text-gray-500 text-xs mt-1 italic">GSHEB | 20</p>
              </div>

            </div>
          </div>

          {/* Shimmering Resume Button */}
          <motion.a
            href="/parth_resume.pdf"
            download
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="relative overflow-hidden group py-5 rounded-[1.5rem] bg-gradient-to-r from-cyan-600 to-green-600 text-black font-black text-sm tracking-widest uppercase flex items-center justify-center gap-3 shadow-[0_15px_35px_-10px_rgba(34,211,238,0.4)]"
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