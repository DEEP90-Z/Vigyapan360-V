import React from "react";
import { PROCESS_STEPS } from "../../../utils/constants";
import { SectionTitle } from "../../common/SectionTitle";
import { FadeIn } from "../../animations/FadeIn";

export const Process: React.FC = () => {
  return (
    <section 
      id="process" 
      className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto bg-transparent border-t border-black/5"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        <SectionTitle label="Creative Journey" title="Our Process." />

        {/* Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {PROCESS_STEPS.map((step, idx) => (
            <FadeIn 
              key={idx} 
              direction="up" 
              delay={0.15 * idx}
              className="relative flex flex-col items-start p-8 rounded-[24px] bg-white border border-black/5 shadow-lux group transition-colors duration-300 hover:border-[#D4AF37]/30"
            >
              {/* Step indicator */}
              <div className="font-mono text-xs md:text-sm font-bold text-[#D4AF37] mb-6 select-none">
                // Phase {step.step}
              </div>

              {/* Title */}
              <h3 className="text-xl font-black text-black mb-4 select-none group-hover:text-[#0F4C81] transition-colors duration-300">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-xs md:text-sm text-black/60 font-light leading-relaxed select-none">
                {step.description}
              </p>

              {/* Decorative side bar */}
              <div className="absolute left-0 top-8 bottom-8 w-[2px] bg-transparent group-hover:bg-[#D4AF37] transition-colors duration-300" />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
