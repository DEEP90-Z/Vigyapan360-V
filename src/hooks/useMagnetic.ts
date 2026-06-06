import { useRef, useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export function useMagnetic(strength = 0.35, range = 80) {
  const ref = useRef<HTMLButtonElement | HTMLDivElement | any>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distanceX = e.clientX - centerX;
      const distanceY = e.clientY - centerY;

      const distance = Math.hypot(distanceX, distanceY);

      if (distance < range) {
        // Attract element based on proximity
        x.set(distanceX * strength);
        y.set(distanceY * strength);
      } else {
        // Spring back if out of range
        x.set(0);
        y.set(0);
      }
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    window.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [strength, range]);

  return { ref, x: springX, y: springY };
}
