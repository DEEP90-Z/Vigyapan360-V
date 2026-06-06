import { useState, useEffect } from "react";

export interface ScrollInfo {
  y: number;
  direction: "up" | "down" | null;
  progress: number;
}

export function useScroll() {
  const [scrollInfo, setScrollInfo] = useState<ScrollInfo>({
    y: 0,
    direction: null,
    progress: 0,
  });

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const direction = currentScrollY > lastScrollY ? "down" : currentScrollY < lastScrollY ? "up" : null;
      
      // Calculate progress
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? currentScrollY / docHeight : 0;

      setScrollInfo({
        y: currentScrollY,
        direction,
        progress,
      });

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Trigger initial calculation
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return scrollInfo;
}
