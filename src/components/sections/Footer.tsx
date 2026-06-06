import React from "react";
import { NAV_LINKS, LOGO_PATH } from "../../utils/constants";

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleLinkClick = (id: string) => {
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
    <footer className="bg-black text-[#FAF8F5] pt-20 pb-10 px-6 md:px-12 max-w-[1600px] mx-auto rounded-t-[32px] overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-t from-white/[0.02] to-transparent pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 border-b border-white/10 pb-16">
        {/* Branding Column */}
        <div className="flex flex-col gap-6 md:col-span-2">
          <img 
            src={LOGO_PATH} 
            alt="Vigyapan360" 
            className="h-12 w-auto object-contain cursor-pointer self-start brightness-0 invert transition-transform duration-300 hover:scale-105"
            onClick={handleScrollToTop}
            onError={(e) => {
              const target = e.target as HTMLElement;
              target.style.display = "none";
              const label = document.getElementById("footer-fallback-logo");
              if (label) label.style.display = "block";
            }}
          />
          <span id="footer-fallback-logo" className="hidden text-3xl font-black tracking-tight text-white select-none">
            Vigyapan360
          </span>
          <p className="text-sm text-white/50 max-w-sm font-light leading-relaxed">
            Building next-generation digital experiences, interactive web assets, and bespoke creative concepts that captivate audiences.
          </p>
        </div>

        {/* Navigation Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Navigation</h4>
          <ul className="flex flex-col gap-2.5">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleLinkClick(link.id)}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-200 uppercase tracking-widest text-xs"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact/Social Column */}
        <div className="flex flex-col gap-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-bold">Connect</h4>
          <ul className="flex flex-col gap-2.5 text-sm text-white/60 font-light">
            <li className="hover:text-white transition-colors duration-200 cursor-pointer">Awwwards Profile</li>
            <li className="hover:text-white transition-colors duration-200 cursor-pointer">Instagram</li>
            <li className="hover:text-white transition-colors duration-200 cursor-pointer">LinkedIn</li>
            <li className="hover:text-white transition-colors duration-200 cursor-pointer">Dribbble</li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="relative z-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40 font-light uppercase tracking-wider">
        <span>© {new Date().getFullYear()} Vigyapan360. All rights reserved.</span>
        <div className="flex gap-6">
          <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
