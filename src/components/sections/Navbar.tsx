import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLenis } from "lenis/react";
import { Button } from "../common/Button";
import { NAV_LINKS, LOGO_PATH } from "../../utils/constants";
import { cn } from "../../utils/helpers";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lenis = useLenis();

  // Control scrolling lock during mobile navigation menu open
  useEffect(() => {
    if (!lenis) return;
    if (isMobileMenuOpen) {
      lenis.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis.start();
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen, lenis]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky navbar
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
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 h-20 transition-all duration-500 flex items-center justify-between px-6 md:px-12 max-w-[1600px] mx-auto",
          isScrolled 
            ? "bg-white/70 backdrop-blur-md border-b border-white/30 shadow-[0_4px_30px_rgba(0,0,0,0.03)]" 
            : "bg-transparent border-b border-transparent"
        )}
      >
        {/* Logo */}
        <div 
          className="flex items-center cursor-pointer select-none"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <img 
            src={LOGO_PATH} 
            alt="Vigyapan360" 
            className="h-9 md:h-12 w-auto object-contain transition-transform duration-300 hover:scale-105"
            onError={(e) => {
              // Fallback if image doesn't render immediately
              const target = e.target as HTMLElement;
              target.style.display = "none";
              const parent = target.parentElement;
              if (parent) {
                const label = document.createElement("span");
                label.className = "text-xl font-black tracking-tight text-black";
                label.innerText = "Vigyapan360";
                parent.appendChild(label);
              }
            }}
          />
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="text-xs md:text-sm font-semibold uppercase tracking-widest text-black/60 hover:text-black transition-colors duration-200 nav-link-hover"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <Button 
            variant="outline" 
            strength={0.2} 
            range={40}
            onClick={() => handleLinkClick("cta")}
            className="px-6 py-2.5 text-xs"
          >
            Get in touch
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-black hover:opacity-75 transition-opacity"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-20 bg-white border-b border-black/5 z-40 md:hidden flex flex-col p-6 shadow-xl"
          >
            <nav className="flex flex-col gap-6 mb-8">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="text-left text-sm font-bold uppercase tracking-widest text-black/70 hover:text-black py-2 border-b border-black/5"
                >
                  {link.label}
                </button>
              ))}
            </nav>
            <Button 
              variant="primary" 
              magnetic={false}
              onClick={() => handleLinkClick("cta")}
              className="w-full py-4 text-center justify-center text-xs"
            >
              Get in touch
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
