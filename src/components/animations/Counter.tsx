import React, { useEffect, useRef } from "react";
import { animate } from "framer-motion";
import { useInView } from "react-intersection-observer";

export interface CounterProps {
  value: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

export const Counter: React.FC<CounterProps> = ({
  value,
  duration = 2,
  suffix = "",
  className,
}) => {
  const nodeRef = useRef<HTMLSpanElement | null>(null);
  const { ref: inViewRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  useEffect(() => {
    if (!inView) return;

    const node = nodeRef.current;
    if (!node) return;

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1], // Luxury ease out
      onUpdate(v) {
        node.textContent = Math.round(v).toString() + suffix;
      },
    });

    return () => controls.stop();
  }, [value, inView, duration, suffix]);

  return (
    <span ref={inViewRef} className={className}>
      <span ref={nodeRef}>0{suffix}</span>
    </span>
  );
};

export default Counter;
