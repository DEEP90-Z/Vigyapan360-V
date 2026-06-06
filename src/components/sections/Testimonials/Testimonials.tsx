import React, { useState } from "react";
import { TESTIMONIALS } from "../../../utils/constants";
import { SectionTitle } from "../../common/SectionTitle";
import { FadeIn } from "../../animations/FadeIn";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  // Slide sliding animation coordinates
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 200, damping: 22 },
        opacity: { duration: 0.3 }
      }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 50 : -50,
      opacity: 0,
      transition: {
        opacity: { duration: 0.2 }
      }
    })
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[index];

  return (
    <section 
      id="testimonials" 
      className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto bg-transparent border-t border-black/5"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        <SectionTitle label="Feedback" title="Client Opinions." align="center" />

        <div className="relative max-w-4xl mx-auto mt-12 flex flex-col items-center">
          {/* Quote Icon */}
          <FadeIn direction="none" delay={0.1} className="mb-6 text-[#D4AF37]/20">
            <Quote size={56} fill="currentColor" />
          </FadeIn>

          {/* Testimonial slider window */}
          <div className="w-full min-h-[200px] md:min-h-[160px] relative overflow-hidden flex items-center justify-center px-4">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={index}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-center flex flex-col items-center"
              >
                <blockquote className="text-lg md:text-2xl font-light italic leading-relaxed text-black/80 max-w-3xl mb-6">
                  "{current.quote}"
                </blockquote>
                
                <cite className="not-italic flex flex-col items-center select-none">
                  <span className="text-sm font-bold uppercase tracking-widest text-[#0F4C81]">
                    {current.author}
                  </span>
                  <span className="text-xs text-black/40 font-light mt-1">
                    {current.role}
                  </span>
                </cite>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Controls */}
          <div className="flex gap-4 mt-10 select-none">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full border border-black/10 hover:border-black hover:bg-black hover:text-[#FAF8F5] transition-all duration-300 active:scale-95"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full border border-black/10 hover:border-black hover:bg-black hover:text-[#FAF8F5] transition-all duration-300 active:scale-95"
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
