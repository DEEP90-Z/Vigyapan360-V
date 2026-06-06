import React from "react";
import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import { useMagnetic } from "../../hooks/useMagnetic";
import { cn } from "../../utils/helpers";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref" | "children"> {
  variant?: "primary" | "secondary" | "gold" | "outline" | "glass";
  magnetic?: boolean;
  strength?: number;
  range?: number;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  magnetic = true,
  strength = 0.3,
  range = 60,
  className,
  children,
  ...props
}) => {
  const { ref, x, y } = useMagnetic(strength, range);

  const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 text-sm font-semibold tracking-widest uppercase rounded-full transition-colors duration-300 overflow-hidden cursor-pointer select-none active:scale-95";

  const variants = {
    primary: "bg-black text-white hover:bg-neutral-900 border border-black",
    secondary: "bg-[#0F4C81] text-white hover:bg-[#0c3f6b] border border-[#0F4C81]", // Royal Blue
    gold: "bg-[#D4AF37] text-black hover:bg-[#c39e2e] border border-[#D4AF37]", // Champagne Gold
    outline: "border border-black text-black bg-transparent hover:bg-black hover:text-white",
    glass: "backdrop-blur-md bg-white/10 border border-white/20 text-white hover:bg-white/25"
  };

  const buttonContent = (
    <span className="relative z-10 flex items-center gap-2">
      {children}
    </span>
  );

  if (magnetic) {
    return (
      <motion.button
        ref={ref}
        style={{ x, y }}
        className={cn(baseStyles, variants[variant], className)}
        {...props}
      >
        {buttonContent}
      </motion.button>
    );
  }

  return (
    <motion.button
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {buttonContent}
    </motion.button>
  );
};

export default Button;
