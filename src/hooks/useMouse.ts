import { useEffect, useState, useRef } from "react";

export interface MousePosition {
  x: number;
  y: number;
  clientX: number;
  clientY: number;
}

export function useMouse() {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0, clientX: 0, clientY: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const requestRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, clientX: 0, clientY: 0 });
  const smoothedRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Check if device is mobile/touch
    const checkMobile = () => {
      const match = window.matchMedia("(pointer: coarse)").matches || 
                    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      setIsMobile(match);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
        clientX: e.clientX,
        clientY: e.clientY,
      };
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Smooth loop using requestAnimationFrame
    const updatePosition = () => {
      // Linear interpolation: smooth = smooth + (target - smooth) * ease
      const ease = 0.15;
      smoothedRef.current.x += (mouseRef.current.x - smoothedRef.current.x) * ease;
      smoothedRef.current.y += (mouseRef.current.y - smoothedRef.current.y) * ease;

      setPosition({
        x: smoothedRef.current.x,
        y: smoothedRef.current.y,
        clientX: mouseRef.current.clientX,
        clientY: mouseRef.current.clientY,
      });

      requestRef.current = requestAnimationFrame(updatePosition);
    };

    requestRef.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", handleMouseMove);
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);

  return { ...position, isMobile };
}
