import React from "react";
import { ReactLenis } from "lenis/react";
import { CustomCursor } from "../components/cursor/CustomCursor";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";

export interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <ReactLenis 
      root 
      options={{ 
        lerp: 0.08, 
        duration: 1.2, 
        smoothWheel: true,
        wheelMultiplier: 1.0,
      }}
    >
      <div className="relative min-h-screen bg-[#FAF8F5] text-black antialiased font-sans selection:bg-[#0F4C81] selection:text-[#FAF8F5] overflow-x-hidden">
        {/* Custom cursor element */}
        <CustomCursor />
        
        {/* Header navigation bar */}
        <Navbar />

        {/* Core content wrapper */}
        <main className="relative z-10 w-full pt-20">
          {children}
        </main>

        {/* Footer wrapper */}
        <Footer />
      </div>
    </ReactLenis>
  );
};

export default MainLayout;
