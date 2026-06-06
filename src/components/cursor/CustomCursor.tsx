import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMouse } from "../../hooks/useMouse";

export const CustomCursor: React.FC = () => {
  const { clientX, clientY, isMobile } = useMouse();
  const [hoverType, setHoverType] = useState<"default" | "hover" | "view">("default");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth interpolation spring config
  const springConfig = { damping: 25, stiffness: 250, mass: 0.4 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  useEffect(() => {
    if (isMobile) return;

    cursorX.set(clientX);
    cursorY.set(clientY);
  }, [clientX, clientY, isMobile, cursorX, cursorY]);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const cursorTrigger = target.closest("[data-cursor]");
      const cursorAttr = cursorTrigger?.getAttribute("data-cursor");

      if (cursorAttr === "view") {
        setHoverType("view");
        return;
      }

      // Check if target or any parent is interactive (buttons, links, form fields)
      const isInteractive = target.closest("button") || 
                            target.closest("a") || 
                            target.closest("input") || 
                            target.closest("textarea") || 
                            target.closest('[role="button"]') ||
                            target.classList.contains("cursor-pointer");

      if (isInteractive) {
        setHoverType("hover");
      } else {
        setHoverType("default");
      }
    };

    window.addEventListener("mouseover", handleMouseOver);
    return () => {
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [isMobile]);

  if (isMobile) return null;

  const variants = {
    default: {
      width: 8,
      height: 8,
      backgroundColor: "#000000",
      border: "0px solid transparent",
    },
    hover: {
      width: 48,
      height: 48,
      backgroundColor: "rgba(0, 0, 0, 0.05)",
      border: "1px solid rgba(0, 0, 0, 0.4)",
    },
    view: {
      width: 80,
      height: 80,
      backgroundColor: "#0F4C81", // Royal Blue accent
      border: "1px solid #0F4C81",
    }
  };

  return (
    <motion.div
      style={{
        left: springX,
        top: springY,
        x: "-50%",
        y: "-50%",
      }}
      variants={variants}
      animate={hoverType}
      className="fixed pointer-events-none z-[9999] rounded-full flex items-center justify-center text-[10px] font-bold uppercase tracking-widest text-[#FAF8F5] overflow-hidden"
    >
      {hoverType === "view" && (
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="text-white"
        >
          VIEW
        </motion.span>
      )}
    </motion.div>
  );
};

export default CustomCursor;
