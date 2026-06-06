import React from "react";
import { SectionTitle } from "../../common/SectionTitle";
import { FadeIn } from "../../animations/FadeIn";
import { GlassCard } from "../../common/GlassCard";

export const About: React.FC = () => {
  return (
    <section 
      id="about" 
      className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto bg-transparent border-t border-black/5"
    >
      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Title and Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <SectionTitle label="Who We Are" title="We shape digital aesthetics." />
          
          <FadeIn direction="up" delay={0.2} className="max-w-xl">
            <p className="text-lg md:text-xl text-black/80 font-light leading-relaxed mb-6">
              Vigyapan360 stands at the intersection of creative design and advanced frontend engineering. We craft fluid web platforms that deliver seamless visual storytelling.
            </p>
            <p className="text-sm md:text-base text-black/50 font-light leading-relaxed mb-8">
              This layout framework is designed with performance in mind. Every transition is GPU-accelerated, utilizing hardware transforms to run smoothly at a solid 60fps across desktops, laptops, tablets, and mobile systems.
            </p>
          </FadeIn>
        </div>

        {/* Right Info Card */}
        <div className="lg:col-span-5 w-full flex justify-center lg:justify-end">
          <FadeIn direction="up" delay={0.4} className="w-full max-w-md">
            <GlassCard className="p-8 border-black/5 flex flex-col gap-6 shadow-lux">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#0F4C81]">
                // Design Principles
              </div>
              <div className="flex flex-col gap-4 divide-y divide-black/5 text-sm font-light text-black/70">
                <div className="pb-3 pt-1">
                  <h4 className="font-bold text-black mb-1 text-xs uppercase tracking-wider">Aesthetic Rhythm</h4>
                  <p className="text-xs">Dynamic grid alignment and custom animation ease-functions.</p>
                </div>
                <div className="py-3">
                  <h4 className="font-bold text-black mb-1 text-xs uppercase tracking-wider">Fluid Mechanics</h4>
                  <p className="text-xs">Lenis-driven smooth scrolling coupled with custom scroll triggers.</p>
                </div>
                <div className="pt-3">
                  <h4 className="font-bold text-black mb-1 text-xs uppercase tracking-wider">Modular Architecture</h4>
                  <p className="text-xs">Centralized copies, reusable hook logic, and atomic component code.</p>
                </div>
              </div>
            </GlassCard>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default About;
