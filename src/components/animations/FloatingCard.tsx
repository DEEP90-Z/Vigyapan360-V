import React from "react";
import { GlassCard } from "../common/GlassCard";
import { cn } from "../../utils/helpers";

export interface FloatingCardProps {
  type: "analytics" | "mockup" | "palette" | "brand";
  speed?: "slow" | "medium" | "fast";
  className?: string;
}

export const FloatingCard: React.FC<FloatingCardProps> = ({
  type,
  speed = "medium",
  className,
}) => {
  const speedClass = {
    slow: "animate-float-slow",
    medium: "animate-float-medium",
    fast: "animate-float-fast",
  }[speed];

  const renderContent = () => {
    switch (type) {
      case "analytics":
        return (
          <div className="flex flex-col gap-2 w-44">
            <div className="flex justify-between items-center text-[9px] uppercase tracking-widest text-black/40 font-bold">
              <span>Conversion</span>
              <span className="text-[#0F4C81]">+24.8%</span>
            </div>
            <div className="text-xl md:text-2xl font-black text-black tracking-tight">84.2%</div>
            {/* Sparkline visualization */}
            <div className="flex items-end gap-1 h-8 mt-1">
              {[20, 35, 25, 45, 30, 55, 60, 40, 65, 80].map((h, i) => (
                <div 
                  key={i} 
                  className="flex-1 bg-black/10 rounded-t-sm transition-all duration-300" 
                  style={{ 
                    height: `${h}%`,
                    backgroundColor: i === 9 ? "#0F4C81" : undefined 
                  }}
                />
              ))}
            </div>
          </div>
        );
      case "mockup":
        return (
          <div className="flex flex-col gap-2 w-48">
            {/* Browser Header */}
            <div className="flex items-center gap-1.5 border-b border-black/5 pb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              <div className="flex-1 h-2 rounded bg-black/5 mx-2" />
            </div>
            {/* Browser Content */}
            <div className="flex flex-col gap-1.5 mt-1">
              <div className="h-3 rounded bg-[#D4AF37]/20 w-3/4 animate-pulse" />
              <div className="h-1.5 rounded bg-black/10 w-full" />
              <div className="h-1.5 rounded bg-black/10 w-5/6" />
              <div className="flex gap-2 mt-1">
                <div className="h-8 flex-1 rounded bg-[#0F4C81]/15" />
                <div className="h-8 flex-1 rounded bg-black/5" />
              </div>
            </div>
          </div>
        );
      case "palette":
        return (
          <div className="flex flex-col gap-2 w-44">
            <div className="text-[9px] uppercase tracking-widest text-black/40 font-bold">Palette</div>
            <div className="flex gap-1.5 mt-1 justify-between">
              {[
                { hex: "#FAF8F5", border: true },
                { hex: "#FFFFFF", border: true },
                { hex: "#000000" },
                { hex: "#D4AF37" },
                { hex: "#0F4C81" },
              ].map((c, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "w-6 h-6 rounded-full shadow-inner",
                    c.border ? "border border-black/10" : ""
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>
        );
      case "brand":
        return (
          <div className="flex flex-col gap-2 w-40">
            <div className="text-[9px] uppercase tracking-widest text-black/40 font-bold">Brand Identity</div>
            <div className="font-serif italic text-2xl text-black border-b border-black/5 pb-2 tracking-wide">V360 Agency</div>
            <div className="flex justify-between items-center text-[9px] tracking-widest text-black/60 font-mono">
              <span>Outfit / Inter</span>
              <span className="font-bold">Aa - Zz</span>
            </div>
          </div>
        );
    }
  };

  return (
    <GlassCard 
      className={cn(speedClass, "w-fit p-4 md:p-5 select-none pointer-events-auto border-white/60", className)}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
    >
      {renderContent()}
    </GlassCard>
  );
};

export default FloatingCard;
