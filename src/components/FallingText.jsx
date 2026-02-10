import { motion } from "framer-motion";
import { memo } from "react";

const text = "Fullstack Developer";

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04, // smoother than delay
    },
  },
};

const child = {
  hidden: { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 12,
    },
  },
};

const FallingText = () => {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="flex flex-wrap justify-center text-center px-4"
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          variants={child}
          className="text-2xl md:text-5xl font-extrabold text-green-400 mx-[2px] transform-gpu will-change-transform"
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
};

export default memo(FallingText);
