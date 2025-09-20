import React from "react";
import { motion } from "framer-motion"; // scroll animation
// import "./About.css"; // Custom CSS

const skills = [
  { name: "HTML", icon: "🌐", percent: 100 },
  { name: "CSS", icon: "🎨", percent: 100 },
  { name: "JavaScript", icon: "🟨", percent: 100 },
  { name: "Bootstrap", icon: "🅱️", percent: 100 },
  { name: "PHP", icon: "🐘", percent: 100 },
  { name: "Laravel", icon: "🖤", percent: 100 },
  { name: "ReactJS", icon: "⚛️", percent: 100 },
  { name: "Python", icon: "🐍", percent: 50 }, // basic
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        {/* Left Side */}
        <motion.div
          className="about-left"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2>About Me</h2>

          {/* Education Timeline */}
       <div className="education">
  <div className="edu-card" style={{ "--fill": "100%" }}>
    <h3>BCA</h3>
    <p>Graduated with First Class </p>
  </div>
  <div className="edu-card" style={{ "--fill": "60%" }}>
    <h3>MCA</h3>
    <p>Currently pursuing</p>
  </div>
</div>


          {/* Skills Icons */}
          <div className="skills">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="skill-card"
                style={{ "--fill": `${skill.percent}%` }}
              >
                <span className="skill-icon">{skill.icon}</span>
                <span>{skill.name}</span>
              </div>
            ))}
          </div>

          {/* Resume Button */}
          <a href="/parth_Resume.pdf" className="resume-btn" download>
            Download Resume
          </a>
        </motion.div>

        {/* Right Side */}
        <motion.div
      
          className="about-right"
        
          // initial={{ opacity: 0, x: 50 }}
          // whileInView={{ opacity: 1, x: 0 }}
          // transition={{ duration: 0.8 }}
        >
          <motion.div
          //  initial={{width:0}}
          //  animate={{width:"100%"}}
          className="profile-pic">
            <img src="/profile.jpg" alt="Ray Raval" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
