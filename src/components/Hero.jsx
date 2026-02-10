import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">

      {/* --- 1. Background Moving Glow (Animated Particles feel) --- */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute w-[500px] h-[500px] bg-green-500 opacity-10 blur-[150px] rounded-full top-[-100px] left-[-100px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, -50, 0],
          y: [0, -40, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        className="absolute w-[400px] h-[400px] bg-cyan-500 opacity-10 blur-[150px] rounded-full bottom-[-100px] right-[-100px]"
      />

      <div className="z-10 text-center px-6 mt-10">

        {/* --- 2. Green Availability Badge --- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-8"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </span>
          Available for Internship / Jobs
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-7xl font-extrabold leading-tight"
        >
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-green-400 to-cyan-400 text-transparent bg-clip-text">
            Parth Parmar
          </span>
        </motion.h1>

        {/* --- 3. Typing Animation --- */}
        <div className="mt-4 text-xl md:text-3xl font-semibold text-gray-300">
          I am a{" "}
          <span className="text-cyan-400">
            <Typewriter
              words={["Full Stack Developer", "MERN Stack"]}
              loop={0} // Infinite loop
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </div>

        {/* --- 4. Attractive Tagline --- */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto italic font-light"
        >
          "Turning complex problems into elegant, scalable, and high-performance digital experiences."
        </motion.p>

        {/* --- 5. Social Icons --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8 flex justify-center gap-6 text-2xl"
        >
          <a href="https://github.com/26parth" target="_blank" className="hover:text-green-400 transition-all hover:scale-120"><FaGithub /></a>
          <a href="https://www.linkedin.com/in/26parth?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" className="hover:text-cyan-400 transition-all hover:scale-120"><FaLinkedin /></a>
          <a href="https://twitter.com/parthu0226" target="_blank" className="hover:text-green-400 transition-all hover:scale-120"><FaTwitter /></a>
        </motion.div>

        {/* Buttons */}
        <div className="mt-10 flex justify-center gap-6 flex-wrap">
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-green-400 to-cyan-400 text-black font-bold rounded-full shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:scale-105 transition-all active:scale-95"
          >
            View Projects
          </a>

          <a
            href="/parth_resume.pdf"
            download="Parth_Resume.pdf"
            className="px-8 py-3 border border-white/30 rounded-full hover:bg-white hover:text-black transition-all hover:border-white active:scale-95"
          >
            Download Resume
          </a>

        </div>
      </div>
    </section>
  );
}