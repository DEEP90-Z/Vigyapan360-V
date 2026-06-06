import React from "react";
import { STATS } from "../../../utils/constants";
import { Counter } from "../../animations/Counter";
import { SectionTitle } from "../../common/SectionTitle";
import { FadeIn } from "../../animations/FadeIn";

export const Stats: React.FC = () => {
  return (
    <section 
      id="stats" 
      className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto bg-transparent border-t border-black/5"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        <SectionTitle label="Our Metrics" title="Measured Success." />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mt-12">
          {STATS.map((stat, idx) => (
            <FadeIn 
              key={idx} 
              direction="up" 
              delay={0.15 * idx}
              className="flex flex-col items-start p-6 rounded-[24px] bg-white border border-black/5 shadow-lux"
            >
              {/* Animated Stat Value */}
              <div className="text-4xl md:text-6xl font-black text-black tracking-tight mb-2 select-none flex items-baseline">
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              
              {/* Stat Description Label */}
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-black/50 select-none">
                {stat.label}
              </span>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
