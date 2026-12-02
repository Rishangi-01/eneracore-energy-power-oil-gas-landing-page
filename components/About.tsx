"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Factory, Leaf, ShieldCheck, type LucideIcon } from "lucide-react";
import { aboutContentData } from "@/data";

const featureIcons: Record<string, LucideIcon> = {
  Factory,
  Leaf,
  ShieldCheck,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  const imageAnimation = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, scale: 0.92, y: 30 },
        whileInView: { opacity: 1, scale: 1, y: 0 },
        viewport: { once: true, amount: 0.2 },
        transition: {
          duration: 1,
          ease: [0.22, 1, 0.36, 1] as const,
        },
      };

  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#f8fafc] py-8 sm:py-12 lg:py-16 w-full"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-32 -top-36 h-[450px] w-[450px] rotate-45 bg-gradient-to-br from-[#e8edf5]/60 to-transparent blur-[1px]" />

        <div className="absolute -bottom-48 -left-36 h-[400px] w-[400px] rounded-full bg-[#edf2f8]/70 blur-[80px]" />

        <div className="absolute right-0 top-1/2 h-[350px] w-[150px] -translate-y-1/2 rotate-45 bg-white/50 blur-2xl" />
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:px-10 xl:px-12 lg:grid-cols-2 lg:gap-12 xl:gap-16">
        <div className="relative mx-auto w-full max-w-[600px]">
          <div className="relative h-[430px] w-full sm:h-[510px] lg:h-[540px]">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="absolute right-[12%] top-0 z-0 h-[185px] w-[145px] -skew-x-[18deg] rounded-[20px] bg-[#f47708] sm:right-[13%] sm:h-[195px] sm:w-[160px]"
            />

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="absolute bottom-[7%] left-[17%] z-0 h-[95px] w-[135px] -skew-x-[22deg] rounded-[13px] bg-[#f47708] sm:h-[105px] sm:w-[150px]"
            />

            <motion.div
              {...imageAnimation}
              className="absolute left-0 top-[7%] z-10 h-[78%] w-[83%] overflow-hidden rounded-[30px] border-[5px] border-white shadow-[0_15px_45px_rgba(15,35,60,0.12)] sm:rounded-[34px] sm:border-[6px]"
            >
              <Image
                src={aboutContentData.images.main.src}
                alt={aboutContentData.images.main.alt}
                fill
                priority
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 600px"
                className="object-cover object-center transition-transform duration-[1500ms] hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#10233b]/15 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, x: 45, y: 35, scale: 0.9 }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
              }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute bottom-0 right-0 z-20 h-[52%] w-[65%] overflow-hidden rounded-[27px] border-[5px] border-white shadow-[0_15px_45px_rgba(15,35,60,0.18)] sm:rounded-[32px] sm:border-[6px]"
            >
              <Image
                src={aboutContentData.images.team.src}
                alt={aboutContentData.images.team.alt}
                fill
                sizes="(max-width: 768px) 65vw, 400px"
                className="object-cover object-center transition-transform duration-[1500ms] hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#10233b]/10 to-transparent" />
            </motion.div>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="relative z-10 flex flex-col"
        >
          <motion.div
            variants={fadeUp}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-[5px] w-[40px] rounded-full bg-[#f47708]" />

            <span className="text-[19px] font-bold tracking-[-0.4px] text-[#f47708] sm:text-[21px]">
              {aboutContentData.badge}
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="max-w-[650px] text-[34px] font-extrabold leading-[1.13] tracking-[-1.4px] text-[#102746] sm:text-[42px] sm:tracking-[-1.8px] md:text-[46px] lg:text-[43px] xl:text-[46px]"
          >
            {aboutContentData.heading}{" "}
            <span className="text-[#f47708]">{aboutContentData.highlight}</span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-[650px] text-[15px] font-normal leading-[1.75] text-[#263c59] sm:text-[17px] sm:leading-[1.65] md:text-[18px]"
          >
            {aboutContentData.description}
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 grid grid-cols-3 items-stretch sm:mt-11"
          >
            {aboutContentData.features.map((feature, index) => {
              const Icon = featureIcons[feature.icon];

              return (
                <motion.div
                  key={feature.title}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: 0.5 + index * 0.15,
                  }}
                  whileHover={shouldReduceMotion ? {} : { y: -7 }}
                  className={`group flex flex-col items-center justify-center px-2 text-center ${
                    index !== 0 ? "border-l border-[#cbd3dd]" : ""
                  }`}
                >
                  <div className="mb-3 flex h-12 items-center justify-center sm:h-14">
                    {Icon && (
                      <Icon
                        strokeWidth={2.2}
                        className="h-10 w-10 text-[#f47708] transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_5px_8px_rgba(244,119,8,0.25)] sm:h-12 sm:w-12"
                        fill={feature.title === "Sustainable" ? "currentColor" : "none"}
                      />
                    )}
                  </div>

                  <h3 className="text-[14px] font-extrabold leading-[1.25] tracking-[-0.4px] text-[#102746] sm:text-[18px] md:text-[19px]">
                    {feature.title}
                    <span className="block">{feature.subtitle}</span>
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
