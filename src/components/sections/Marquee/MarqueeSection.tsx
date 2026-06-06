import React from "react";
import { Marquee } from "../../animations/Marquee";
import { MARQUEE_TEXTS } from "../../../utils/constants";

export const MarqueeSection: React.FC = () => {
  return (
    <section id="marquee" className="py-10 bg-white w-full overflow-hidden">
      <Marquee items={MARQUEE_TEXTS} speed={28} direction="left" />
    </section>
  );
};

export default MarqueeSection;
