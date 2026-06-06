import React from "react";
import { Hero } from "../components/sections/Hero/Hero";
import { MarqueeSection } from "../components/sections/Marquee/MarqueeSection";
import { Portfolio } from "../components/sections/Portfolio/Portfolio";
import { About } from "../components/sections/About/About";
import { Services } from "../components/sections/Services/Services";
import { Stats } from "../components/sections/Stats/Stats";
import { Process } from "../components/sections/Process/Process";
import { Testimonials } from "../components/sections/Testimonials/Testimonials";
import { FAQ } from "../components/sections/FAQ/FAQ";
import { CTA } from "../components/sections/CTA/CTA";

export const Home: React.FC = () => {
  return (
    <>
      {/* Hero display block */}
      <Hero />

      {/* Ticker banner */}
      <MarqueeSection />

      {/* About philosophy */}
      <About />

      {/* Accordion interactive list */}
      <Services />

      {/* Horizontal horizontal-scroll mockup showcase */}
      <Portfolio />

      {/* Animated counter statistics grid */}
      <Stats />

      {/* Milestone process cards */}
      <Process />

      {/* Client quote carousel */}
      <Testimonials />

      {/* Toggle faq section */}
      <FAQ />

      {/* Large Royal Blue Call-to-action layout */}
      <CTA />
    </>
  );
};

export default Home;
