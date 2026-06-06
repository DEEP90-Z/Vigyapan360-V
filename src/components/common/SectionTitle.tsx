import React from "react";
import { RevealText } from "./RevealText";
import { FadeIn } from "../animations/FadeIn";

export interface SectionTitleProps {
  label: string;
  title: string;
  align?: "left" | "center";
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  label,
  title,
  align = "left"
}) => {
  return (
    <div className={`flex flex-col mb-12 md:mb-16 ${align === "center" ? "items-center text-center" : "items-start"}`}>
      <FadeIn direction="up" delay={0.1}>
        <span className="text-xs md:text-sm font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-3 inline-block">
          // {label}
        </span>
      </FadeIn>
      <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-black leading-tight">
        <RevealText text={title} />
      </h2>
    </div>
  );
};

export default SectionTitle;
