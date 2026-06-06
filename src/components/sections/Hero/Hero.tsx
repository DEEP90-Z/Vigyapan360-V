import React from "react";
import { Button } from "../../common/Button";
import { RevealText } from "../../common/RevealText";
import { FadeIn } from "../../animations/FadeIn";
import { FloatingCard } from "../../animations/FloatingCard";
import { InteractiveBackground } from "../../animations/InteractiveBackground";

export const Hero: React.FC = () => {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center py-20 px-6 md:px-12 max-w-[1600px] mx-auto overflow-hidden bg-transparent"
    >
      {/* Background blobs & grids */}
      <InteractiveBackground />

      <div className="relative z-10 w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Hero Left Content */}
        <div className="flex flex-col items-start lg:col-span-7 select-none">
          <FadeIn direction="up" delay={0.1}>
            <span className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-[#D4AF37] mb-6 inline-block">
              // Creative & Motion Agency
            </span>
          </FadeIn>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-black leading-none tracking-tight mb-8">
            <RevealText text="Next-Gen Digital Artistry." delay={0.2} />
          </h1>

          <FadeIn direction="up" delay={0.5} className="max-w-xl">
            <p className="text-base md:text-lg text-black/60 font-light leading-relaxed mb-10">
              We design and build bespoke interactive websites, digital campaigns, and design systems for forward-thinking brands. This is a creative framework foundation.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.7} className="flex flex-wrap gap-4 items-center">
            <Button
              variant="primary"
              strength={0.25}
              range={50}
              onClick={() => handleScrollToSection("portfolio")}
            >
              Explore work
            </Button>
            <Button
              variant="outline"
              strength={0.25}
              range={50}
              onClick={() => handleScrollToSection("cta")}
            >
              Let's talk
            </Button>
          </FadeIn>
        </div>

        {/* Hero Right Floating Cards */}
        <div className="lg:col-span-5 h-[350px] md:h-[450px] relative w-full flex items-center justify-center lg:justify-end">
          {/* Card 1: Brand Board */}
          <div className="absolute top-[5%] left-[5%] lg:left-0 z-10">
            <FloatingCard type="brand" speed="slow" />
          </div>

          {/* Card 2: Analytics Chart */}
          <div className="absolute top-[40%] right-[10%] lg:right-4 z-20">
            <FloatingCard type="analytics" speed="medium" />
          </div>

          {/* Card 3: Color Palette */}
          <div className="absolute bottom-[0%] left-[20%] lg:left-12 z-35">
            <FloatingCard type="palette" speed="fast" />
          </div>

          {/* Card 4: Web Mockup */}
          <div className="absolute top-[20%] right-[45%] lg:right-[40%] z-5">
            <FloatingCard type="mockup" speed="slow" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
