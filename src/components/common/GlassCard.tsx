import React from "react";
import { cn } from "../../utils/helpers";
import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";

export interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <motion.div
      className={cn(
        "backdrop-blur-xl bg-white/70 border border-white/50 shadow-lux rounded-[24px] p-6 md:p-8 transition-shadow duration-300",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;
