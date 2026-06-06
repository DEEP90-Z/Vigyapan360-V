import React from "react";
import { cn } from "../../utils/helpers";

export interface MarqueeProps {
  items: string[];
  speed?: number; // duration of animation in seconds
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  items,
  speed = 30,
  direction = "left",
  pauseOnHover = true,
  className,
}) => {
  // Triple the items just to ensure we fill all screen resolutions
  const repeatedItems = [...items, ...items, ...items];

  const dotColors = [
    "text-logoGreen",
    "text-logoRed",
    "text-logoPurple",
    "text-logoBlue",
    "text-logoYellow"
  ];

  return (
    <div 
      className={cn(
        "overflow-hidden w-full flex select-none py-6 border-y border-black/10 bg-white group", 
        className
      )}
    >
      <div 
        className={cn(
          "flex whitespace-nowrap min-w-full shrink-0 gap-16 items-center justify-around",
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {repeatedItems.map((item, idx) => (
          <React.Fragment key={idx}>
            <span 
              className="text-4xl md:text-7xl lg:text-8xl font-black uppercase tracking-widest text-transparent select-none"
              style={{
                WebkitTextStroke: "1.5px rgba(0,0,0,0.85)",
              }}
            >
              {item}
            </span>
            <span className={cn("text-xl md:text-3xl lg:text-4xl select-none mx-4 font-black transition-transform duration-300 group-hover:scale-110", dotColors[idx % dotColors.length])}>
              ✦
            </span>
          </React.Fragment>
        ))}
      </div>
      {/* Duplicate for seamless loop */}
      <div 
        aria-hidden="true"
        className={cn(
          "flex whitespace-nowrap min-w-full shrink-0 gap-16 items-center justify-around",
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right",
          pauseOnHover && "group-hover:[animation-play-state:paused]"
        )}
        style={{
          animationDuration: `${speed}s`,
        }}
      >
        {repeatedItems.map((item, idx) => (
          <React.Fragment key={idx}>
            <span 
              className="text-4xl md:text-7xl lg:text-8xl font-black uppercase tracking-widest text-transparent select-none"
              style={{
                WebkitTextStroke: "1.5px rgba(0,0,0,0.85)",
              }}
            >
              {item}
            </span>
            <span className={cn("text-xl md:text-3xl lg:text-4xl select-none mx-4 font-black transition-transform duration-300 group-hover:scale-110", dotColors[idx % dotColors.length])}>
              ✦
            </span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
