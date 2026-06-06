import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { cn } from "../../utils/helpers";

export interface RevealTextProps {
  text: string;
  delay?: number;
  className?: string;
}

export const RevealText: React.FC<RevealTextProps> = ({ text, delay = 0, className }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  const words = text.split(" ");

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: {
      y: "110%",
    },
    visible: {
      y: "0%",
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1] as const, // Custom cubic-bezier for luxury feel
      },
    },
  };

  return (
    <motion.span
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={cn("inline-flex flex-wrap", className)}
    >
      {words.map((word, idx) => (
        <span
          key={idx}
          className="inline-block overflow-hidden mr-[0.25em] py-[0.05em]"
        >
          <motion.span
            variants={wordVariants}
            className="inline-block origin-bottom"
          >
            {word === "" ? "\u00A0" : word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

export default RevealText;
