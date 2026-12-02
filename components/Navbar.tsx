
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import { finSecureBrandData, navbarContentData } from "@/data";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState(
    navbarContentData.navLinks[0].href.replace("#", ""),
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);

 
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

 
  useEffect(() => {
     let animationFrame = 0;

     const updateActiveSection = () => {
       const marker = Math.min(window.innerHeight * 0.32, 260);
       let currentSection =
         navbarContentData.navLinks[0].href.replace("#", "");

       navbarContentData.navLinks.forEach((link) => {
         const id = link.href.replace("#", "");
         const section = document.getElementById(id);

         if (section && section.getBoundingClientRect().top <= marker) {
           currentSection = id;
         }
       });

       setActiveSection(currentSection);
     };

     const scheduleUpdate = () => {
       window.cancelAnimationFrame(animationFrame);
       animationFrame = window.requestAnimationFrame(updateActiveSection);
     };

     scheduleUpdate();
     window.addEventListener("scroll", scheduleUpdate, { passive: true });
     window.addEventListener("resize", scheduleUpdate);
     window.addEventListener("hashchange", scheduleUpdate);

     const observer = new MutationObserver(scheduleUpdate);
     observer.observe(document.body, { childList: true, subtree: true });

     return () => {
       window.cancelAnimationFrame(animationFrame);
       window.removeEventListener("scroll", scheduleUpdate);
       window.removeEventListener("resize", scheduleUpdate);
       window.removeEventListener("hashchange", scheduleUpdate);
       observer.disconnect();
     };
  }, []);

  
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setIsMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? "bg-[#11100e]/95 shadow-[0_8px_30px_rgba(0,0,0,0.2)] backdrop-blur-xl border-b border-white/[0.08]"
          : "bg-black/25 backdrop-blur-[3px] border-b border-white/[0.04]"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-12 transition-all duration-500 ${
          isScrolled ? "h-[72px]" : "h-[84px]"
        }`}
      >
       
        <motion.a
          href={navbarContentData.navLinks[0].href}
          onClick={() =>
            handleNavClick(navbarContentData.navLinks[0].href.replace("#", ""))
          }
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="relative z-50 flex shrink-0 items-center"
          aria-label={navbarContentData.homeAriaLabel}
        >
          <Image
            src={finSecureBrandData.logo}
            alt={finSecureBrandData.logoAlt}
            width={205}
            height={55}
            priority
            className="h-auto w-[155px] sm:w-[175px] lg:w-[195px] object-contain"
          />
        </motion.a>

      
        <nav
          aria-label={navbarContentData.mainAriaLabel}
          className="hidden lg:flex items-center gap-7 xl:gap-8"
        >
          {navbarContentData.navLinks.map((link, index) => {
            const id = link.href.replace("#", "");
            const isActive = activeSection === id;

            return (
              <motion.a
                key={index}
                href={link.href}
                onClick={() => handleNavClick(id)}
                aria-current={isActive ? "page" : undefined}
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.15 + index * 0.08,
                  duration: 0.5,
                }}
                className={`group relative py-2 text-[15px] font-semibold tracking-[-0.2px] transition-colors duration-300 ${
                  isActive
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.name}

             
                <motion.span
                  className="absolute -bottom-[2px] left-0 h-[2px] rounded-full bg-[#ff5a1f]"
                  initial={false}
                  animate={{
                    width: isActive ? "100%" : "0%",
                  }}
                  transition={{
                    duration: 0.35,
                    ease: "easeOut",
                  }}
                />

              
                {!isActive && (
                  <span className="absolute -bottom-[2px] left-0 h-[2px] w-0 rounded-full bg-[#ff5a1f] transition-all duration-300 group-hover:w-full" />
                )}
              </motion.a>
            );
          })}
        </nav>

      
        <motion.a
          href={navbarContentData.contactHref}
          whileHover={{
            scale: 1.04,
            boxShadow: "0px 8px 25px rgba(255, 90, 31, 0.3)",
          }}
          whileTap={{ scale: 0.96 }}
          onClick={() => handleNavClick("contact")}
          className="hidden lg:inline-flex items-center justify-center gap-3 rounded-[9px] bg-[#ff571d] px-7 py-[17px] text-[14px] font-bold text-white transition-colors duration-300 hover:bg-[#e94b15]"
        >
          <ArrowRight size={17} strokeWidth={2.5} />
          <span>{navbarContentData.contactLabel}</span>
        </motion.a>

       
        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? navbarContentData.closeMenuLabel : navbarContentData.openMenuLabel}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          className="relative z-50 flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/10"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isMenuOpen ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={23} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={24} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

     
      <AnimatePresence>
        {isMenuOpen && (
          <>
           
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 top-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />

           
            <motion.nav
              id="mobile-navigation"
              aria-label={navbarContentData.mobileAriaLabel}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute left-0 right-0 top-full z-40 overflow-hidden border-t border-white/10 bg-[#15120f] px-6 pb-7 pt-5 shadow-2xl lg:hidden"
            >
              <div className="mx-auto flex max-w-xl flex-col">
                {navbarContentData.navLinks.map((link, index) => {
                  const id = link.href.replace("#", "");
                  const isActive = activeSection === id;

                  return (
                    <motion.a
                      key={index}
                      href={link.href}
                      onClick={() => handleNavClick(id)}
                      aria-current={isActive ? "page" : undefined}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.06,
                        duration: 0.3,
                      }}
                      className={`flex items-center justify-between border-b border-white/[0.08] py-4 text-[16px] font-semibold transition-colors ${
                        isActive
                          ? "text-[#ff642e]"
                          : "text-white/80 hover:text-white"
                      }`}
                    >
                      <span>{link.name}</span>

                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#ff642e]" />
                      )}
                    </motion.a>
                  );
                })}

              
                <motion.a
                  href={navbarContentData.contactHref}
                  onClick={() => handleNavClick(navbarContentData.contactHref.replace("#", ""))}
                  whileTap={{ scale: 0.97 }}
                  className="mt-6 flex w-full items-center justify-center gap-3 rounded-lg bg-[#ff571d] px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-[#e94b15]"
                >
                  <ArrowRight size={18} />
                  {navbarContentData.contactLabel}
                </motion.a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
