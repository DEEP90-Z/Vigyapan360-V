import React, { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";

export interface ParallaxProps {
  children: React.ReactNode;
  offset?: number;
  type?: "scroll" | "mouse";
  className?: string;
}

export const Parallax: React.FC<ParallaxProps> = ({
  children,
  offset = 40,
  type = "scroll",
  className,
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  // Scroll Parallax setup
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const scrollY = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  // Mouse Parallax setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 25, stiffness: 150 });
  const springY = useSpring(mouseY, { damping: 25, stiffness: 150 });

  useEffect(() => {
    if (type !== "mouse") return;

    const handleMouseMove = (e: MouseEvent) => {
      // Don't run mouse parallax if user has touch device / coarse pointer
      if (window.matchMedia("(pointer: coarse)").matches) return;

      const { innerWidth, innerHeight } = window;
      // Normalized coordinates from -0.5 to 0.5
      const normX = (e.clientX / innerWidth) - 0.5;
      const normY = (e.clientY / innerHeight) - 0.5;

      mouseX.set(normX * offset);
      mouseY.set(normY * offset);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [type, offset, mouseX, mouseY]);

  const style = type === "scroll" ? { y: scrollY } : { x: springX, y: springY };

  return (
    <motion.div ref={ref} style={style} className={className}>
      {children}
    </motion.div>
  );
};

export default Parallax;
