import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PORTFOLIO_ITEMS } from "../../../utils/constants";
import { SectionTitle } from "../../common/SectionTitle";

export const Portfolio: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  // Maps vertical scroll depth into horizontal translation. 
  // With 4 items, translating to -55% offsets them perfectly across the screen width.
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-55%"]);

  return (
    <section ref={containerRef} id="portfolio" className="relative h-[240vh] bg-[#FAF8F5] py-20">
      {/* Sticky Scroll Container */}
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden px-6 md:px-12 max-w-[1600px] mx-auto w-full">
        {/* Title container */}
        <div className="w-full max-w-[1400px] mx-auto mb-10 shrink-0">
          <SectionTitle label="Work Showcase" title="Featured Work." />
        </div>

        {/* Horizontal Sliding Window */}
        <div className="relative flex items-center overflow-hidden w-full">
          <motion.div style={{ x }} className="flex gap-8 w-max pr-[20vw]">
            {PORTFOLIO_ITEMS.map((item) => (
              <div
                key={item.id}
                className="relative w-[85vw] sm:w-[480px] aspect-[4/3] rounded-[24px] overflow-hidden group cursor-pointer shadow-lux"
                style={{ backgroundColor: item.color }}
                data-cursor="view" // triggers VIEW display on the Custom Cursor!
              >
                {/* Parallax Hover Image container */}
                <div className="absolute inset-0 overflow-hidden w-full h-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out scale-100 group-hover:scale-110 pointer-events-none"
                    loading="lazy"
                  />
                  {/* Glass tint on hover */}
                  <div className="absolute inset-0 bg-[#0F4C81]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                {/* Text Metadata Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-6 bg-gradient-to-t from-black/80 via-black/30 to-transparent text-[#FAF8F5] pointer-events-none flex flex-col justify-end">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] mb-1.5">
                    {item.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-black tracking-tight leading-none text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
