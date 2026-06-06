import React, { useState } from "react";
import { SERVICES } from "../../../utils/constants";
import { SectionTitle } from "../../common/SectionTitle";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export const Services: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section 
      id="services" 
      className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto bg-transparent border-t border-black/5"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        <SectionTitle label="Expertise" title="Core Capabilities." />

        {/* Accordion system */}
        <div className="flex flex-col border-t border-black/10 mt-8">
          {SERVICES.map((service, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div 
                key={service.id} 
                className="border-b border-black/10 py-6 transition-colors duration-300"
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleExpand(index)}
                  className="w-full flex items-center justify-between text-left group py-2"
                >
                  <div className="flex items-center gap-6 md:gap-12">
                    <span 
                      className={`font-mono text-sm md:text-base font-bold transition-colors duration-300 ${
                        isExpanded ? "text-logoBlue" : "text-black/30"
                      }`}
                    >
                      {service.id}
                    </span>
                    <h3 className="text-xl md:text-3xl font-black text-black group-hover:text-black/75 group-hover:translate-x-2 transition-all duration-300 ease-out">
                      {service.title}
                    </h3>
                  </div>
                  
                  {/* Plus/Minus Indicator */}
                  <div 
                    className={`p-2 rounded-full border transition-all duration-300 ${
                      isExpanded 
                        ? "bg-black border-black text-[#FAF8F5] scale-110" 
                        : "border-black/10 text-black/60 group-hover:border-black/30 group-hover:scale-110"
                    }`}
                  >
                    {isExpanded ? <Minus size={16} /> : <Plus size={16} />}
                  </div>
                </button>

                {/* Animated Body Container */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-12 md:pl-20 pr-4 pt-4 pb-2 flex flex-col md:flex-row gap-6 md:gap-12">
                        {/* Summary description */}
                        <p className="text-sm md:text-base text-black/60 max-w-xl font-light leading-relaxed">
                          {service.description}
                        </p>
                        
                        {/* Capabilities detail badges */}
                        <div className="flex flex-wrap gap-2 max-w-md h-fit">
                          {service.details.map((detail, idx) => {
                            const badgeColors = [
                              "bg-logoGreen/5 border-logoGreen/20 text-logoGreen",
                              "bg-logoRed/5 border-logoRed/20 text-logoRed",
                              "bg-logoPurple/5 border-logoPurple/20 text-logoPurple",
                              "bg-logoBlue/5 border-logoBlue/20 text-logoBlue",
                              "bg-logoYellow/5 border-logoYellow/20 text-logoYellow"
                            ];
                            // Cycle badge colors based on service and details index
                            const badgeClass = badgeColors[(index + idx) % badgeColors.length];
                            return (
                              <span 
                                key={idx} 
                                className={`text-[9px] font-bold uppercase tracking-widest border px-3 py-1.5 rounded-[12px] shadow-sm transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 cursor-default ${badgeClass}`}
                              >
                                {detail}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
