
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { heroContentData, finSecureBrandData } from "@/data";

const slideDuration = 6500;

const contentVariants = {
  initial: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.13,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: "blur(5px)",
    transition: {
      duration: 0.35,
      ease: "easeInOut" as const,
    },
  },
};

const itemVariants = {
  initial: { opacity: 0, y: 25 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slides = heroContentData.slides;

  const shouldReduceMotion = useReducedMotion();

  const currentSlide = slides[activeSlide];

  // Automatic slider
  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;

    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, slideDuration);

    return () => clearInterval(interval);
  }, [isPaused, shouldReduceMotion]);

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide(
      (prev) => (prev - 1 + slides.length) % slides.length
    );
  };

  const goToSlide = (index: number) => {
    setActiveSlide(index);
  };

  return (
    <section
      id="home"
      aria-label={`${finSecureBrandData.name} industrial introduction`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsPaused(false);
        }
      }}
      className="group relative isolate flex min-h-[650px] w-full items-center justify-center overflow-hidden bg-[#1a0909] pt-24 sm:min-h-[700px] lg:min-h-[760px] lg:pt-20"
    >
    
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.div
            initial={{
              opacity: 0,
              scale: 1.08,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              scale: 1.02,
            }}
            transition={{
              opacity: { duration: 1.4, ease: "easeInOut" },
              scale: { duration: 7, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={currentSlide.image}
              alt={currentSlide.imageAlt}
              fill
              priority={activeSlide === 0}
              sizes="100vw"
              className="object-cover object-center"
              quality={90}
            />
          </motion.div>
        </AnimatePresence>
      </div>

     
      <div className="absolute inset-0 -z-20 bg-[#00000094]" />

      {/* <div className="absolute inset-0 -z-20 bg-[linear-gradient(110deg,rgba(70,17,10,0.75)_0%,rgba(185,51,14,0.55)_48%,rgba(23,7,10,0.85)_100%)]" /> */}

      {/* <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_48%_75%,rgba(255,91,20,0.65)_0%,transparent_55%)]" /> */}

      
     
      {/* <motion.div
        animate={
          shouldReduceMotion
            ? {}
            : { scale: [1, 1.08, 1], opacity: [0.1, 0.2, 0.1] }
        }
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-1/2 top-[45%] -z-10 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/[0.025] blur-[1px] sm:h-[650px] sm:w-[650px]"
      /> */}

      
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {Array.from({ length: 32 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-[2px] w-[2px] rounded-full bg-white/80"
            style={{
              left: `${(i * 37 + 8) % 100}%`,
              top: `${(i * 53 + 4) % 90}%`,
            }}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, -35, 0],
                    opacity: [0.15, 0.9, 0.15],
                    scale: [0.8, 1.4, 0.8],
                  }
            }
            transition={{
              duration: 3 + (i % 5),
              repeat: Infinity,
              delay: (i % 7) * 0.4,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

     
      <div className="relative z-10 mx-auto flex w-full max-w-[1150px] flex-col items-center px-5 pb-36 pt-12 text-center sm:px-8 sm:pb-40 sm:pt-16 lg:px-10 lg:pb-44">
        <AnimatePresence mode="wait">
          <motion.div
            variants={contentVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex w-full flex-col items-center"
          >
           
            <motion.div
              variants={itemVariants}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.09] px-4 py-2 shadow-[0_5px_25px_rgba(0,0,0,0.12)] backdrop-blur-md sm:mb-6 sm:px-5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#ff641f] shadow-[0_0_10px_#ff641f]" />
              <span className="text-[9px] font-bold tracking-[0.8px] text-white sm:text-[11px] sm:tracking-[1px]">
                {currentSlide.badge}
              </span>
            </motion.div>

          
            <motion.h1
              variants={itemVariants}
              className="max-w-[950px] text-[36px] font-bold leading-[1.12] tracking-[-1.8px] text-white sm:text-[48px] sm:leading-[1.12] sm:tracking-[-2px] md:text-[58px] lg:text-[64px] xl:text-[68px]"
            >
              {currentSlide.title}
            </motion.h1>

           
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-[640px] text-[13px] font-medium leading-[1.75] text-white/90 sm:mt-6 sm:text-[14px] md:text-[15px]"
            >
              {currentSlide.description}
            </motion.p>

           
            <motion.div
              variants={itemVariants}
              className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:gap-4"
            >
              <motion.a
                href={currentSlide.primaryLink}
                whileHover={{
                  y: -4,
                  boxShadow: "0 12px 35px rgba(255, 88, 25, 0.35)",
                }}
                whileTap={{ scale: 0.96 }}
                className="group/btn inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#ff591e] px-7 py-3 text-[12px] font-bold text-white shadow-[0_5px_20px_rgba(255,75,20,0.18)] transition-colors duration-300 hover:bg-[#ed4610] sm:w-auto sm:px-8"
              >
                {currentSlide.primaryText}
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
                />
              </motion.a>

              <motion.a
                href={currentSlide.secondaryLink}
                whileHover={{
                  y: -4,
                  backgroundColor: "#f1f1f1",
                }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-[12px] font-semibold text-[#242424] transition-colors duration-300 sm:w-auto sm:px-8"
              >
                {currentSlide.secondaryText}
                <ArrowUpRight size={16} />
              </motion.a>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

     
      <div className="pointer-events-none absolute -bottom-5 left-0 z-0 w-full select-none overflow-hidden sm:-bottom-9 lg:-bottom-16">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="whitespace-nowrap text-center"
        >
          <span className="inline-block text-[100px] font-black leading-[0.85] tracking-[-7px] text-white/[0.13] sm:text-[190px] sm:tracking-[-12px] md:text-[250px] lg:text-[310px] lg:tracking-[-20px]">
            {finSecureBrandData.name.toUpperCase()}
          </span>
        </motion.div>
      </div>

     
      <div className="absolute bottom-7 left-1/2 z-20 flex w-full max-w-[1150px] -translate-x-1/2 items-center justify-between px-5 sm:bottom-9 sm:px-8 lg:px-10">

        <div className="flex items-center gap-3 text-white">
          <span className="text-sm font-bold tabular-nums">
            0{activeSlide + 1}
          </span>
          <span className="h-px w-8 bg-white/40" />
          <span className="text-xs font-medium text-white/55">
            0{slides.length}
          </span>
        </div>

       
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            {slides.map((slide, index) => (
              <button
                key={index}
                type="button"
                aria-label={heroContentData.slideLabelTemplate.replace("{number}", String(index + 1))}
                aria-current={activeSlide === index ? "true" : undefined}
                onClick={() => goToSlide(index)}
                className="group/dot flex h-5 items-center justify-center"
              >
                <span
                  className={`h-[3px] rounded-full transition-all duration-500 ${
                    activeSlide === index
                      ? "w-8 bg-[#ff641f] sm:w-10"
                      : "w-3 bg-white/45 group-hover/dot:bg-white"
                  }`}
                />
              </button>
            ))}
          </div>

         
          <div className="ml-1 flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label={heroContentData.previousLabel}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 hover:border-[#ff641f] hover:bg-[#ff641f] sm:h-10 sm:w-10"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label={heroContentData.nextLabel}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-300 hover:border-[#ff641f] hover:bg-[#ff641f] sm:h-10 sm:w-10"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

     
      {!isPaused && !shouldReduceMotion && (
        <div className="absolute bottom-0 left-0 z-30 h-[3px] w-full bg-white/10">
          <motion.div
            key={activeSlide}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{
              duration: slideDuration / 1000,
              ease: "linear",
            }}
            className="h-full bg-[#ff641f] shadow-[0_0_12px_#ff641f]"
          />
        </div>
      )}
    </section>
  );
}
