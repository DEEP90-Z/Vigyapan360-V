import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMouse } from "../../hooks/useMouse";

export const InteractiveBackground: React.FC = () => {
  const { clientX, clientY, isMobile } = useMouse();

  const gridX = useMotionValue(0);
  const gridY = useMotionValue(0);
  const blob1X = useMotionValue(0);
  const blob1Y = useMotionValue(0);
  const blob2X = useMotionValue(0);
  const blob2Y = useMotionValue(0);

  const springConfig = { damping: 45, stiffness: 80, mass: 1.2 };

  const smoothGridX = useSpring(gridX, springConfig);
  const smoothGridY = useSpring(gridY, springConfig);
  const smoothBlob1X = useSpring(blob1X, springConfig);
  const smoothBlob1Y = useSpring(blob1Y, springConfig);
  const smoothBlob2X = useSpring(blob2X, springConfig);
  const smoothBlob2Y = useSpring(blob2Y, springConfig);

  useEffect(() => {
    if (isMobile) return;

    const { innerWidth, innerHeight } = window;
    // Normalize to range -0.5 to 0.5
    const normX = (clientX / innerWidth) - 0.5;
    const normY = (clientY / innerHeight) - 0.5;

    // Subtle grid shift
    gridX.set(normX * 15);
    gridY.set(normY * 15);

    // Outer elements slide opposite to add perspective depth
    blob1X.set(normX * -35);
    blob1Y.set(normY * -35);

    blob2X.set(normX * 45);
    blob2Y.set(normY * 45);
  }, [clientX, clientY, isMobile, gridX, gridY, blob1X, blob1Y, blob2X, blob2Y]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Micro-movement Grid Pattern */}
      <motion.div
        style={{
          x: smoothGridX,
          y: smoothGridY,
        }}
        className="absolute -inset-10 opacity-[0.035] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:4rem_4rem]"
      />

      {/* Floating Blobs reacting to cursor */}
      <motion.div
        style={{
          x: smoothBlob1X,
          y: smoothBlob1Y,
        }}
        className="absolute top-[20%] left-[5%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-logoPurple/8 to-transparent blur-[90px] animate-blob"
      />

      <motion.div
        style={{
          x: smoothBlob2X,
          y: smoothBlob2Y,
        }}
        className="absolute bottom-[15%] right-[5%] w-[45vw] h-[45vw] rounded-full bg-gradient-to-br from-logoBlue/10 to-transparent blur-[100px] animate-blob"
      />
    </div>
  );
};

export default InteractiveBackground;
