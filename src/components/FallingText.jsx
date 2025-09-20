import React from "react";
import { motion } from "framer-motion";

const FallingText = () => {
  const text = "Full-Stack Developer !!";

  return (
    <div className="flex">
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: index * 0.1, // fast rakha
            duration: 0.5,       // fixed duration
            ease: "easeOut",     // smooth easing
          }}
          className="navtext text-xl md:text-5xl font-extrabold text-green-400 mx-[1px]"
        >
          {char}
        </motion.span>
      ))}
    </div>
  );
};

export default FallingText;
