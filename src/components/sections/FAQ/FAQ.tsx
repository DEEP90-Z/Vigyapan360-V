import React, { useState } from "react";
import { FAQS } from "../../../utils/constants";
import { SectionTitle } from "../../common/SectionTitle";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export const FAQ: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section 
      id="faq" 
      className="py-24 px-6 md:px-12 max-w-[1600px] mx-auto bg-transparent border-t border-black/5"
    >
      <div className="w-full max-w-[1000px] mx-auto">
        <SectionTitle label="Information" title="Frequently Asked Questions." align="center" />

        <div className="flex flex-col border-t border-black/10 mt-10">
          {FAQS.map((faq, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div 
                key={index} 
                className="border-b border-black/10 py-5 transition-colors duration-200"
              >
                {/* FAQ Header Button */}
                <button
                  onClick={() => toggleExpand(index)}
                  className="w-full flex items-center justify-between text-left group py-1.5"
                >
                  <h3 className="text-sm md:text-base font-bold text-black group-hover:text-logoBlue group-hover:translate-x-1.5 transition-all duration-300 ease-out">
                    {faq.question}
                  </h3>
                  
                  {/* Chevron rotate indicator */}
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="p-1 rounded bg-black/5 text-black/60 group-hover:bg-black/10"
                  >
                    <ChevronDown size={16} />
                  </motion.div>
                </button>

                {/* FAQ Content Box */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs md:text-sm text-black/50 font-light leading-relaxed pt-3 pb-2 max-w-3xl pr-4">
                        {faq.answer}
                      </p>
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

export default FAQ;
