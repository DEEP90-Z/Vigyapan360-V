import React from "react";
import { Button } from "../../common/Button";
import { FadeIn } from "../../animations/FadeIn";
import { RevealText } from "../../common/RevealText";

export const CTA: React.FC = () => {
  const handleEmailClick = () => {
    window.location.href = "mailto:hello@vigyapan360.com?subject=Project Inquiry";
  };

  return (
    <section 
      id="cta" 
      className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto bg-transparent border-t border-black/5"
    >
      <div className="w-full max-w-[1400px] mx-auto rounded-[32px] overflow-hidden bg-[#0F4C81] text-[#FAF8F5] relative py-20 px-6 md:px-12 flex flex-col items-center text-center shadow-2xl">
        {/* Glowing backdrop circle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#D4AF37]/20 to-transparent blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-2xl flex flex-col items-center">
          <FadeIn direction="up" delay={0.1}>
            <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-6 inline-block">
              // Start a Conversation
            </span>
          </FadeIn>

          <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none text-white mb-8">
            <RevealText text="Let's build something iconic." delay={0.2} className="text-white" />
          </h2>

          <FadeIn direction="up" delay={0.4} className="mb-10">
            <p className="text-sm md:text-base text-white/70 font-light leading-relaxed">
              Have a concept in mind? Let's collaborate to bring it to life. This is a design framework foundation ready to serve your real marketing campaigns.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.6}>
            <Button 
              variant="gold" 
              strength={0.2} 
              range={65}
              onClick={handleEmailClick}
            >
              Start a project
            </Button>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default CTA;
