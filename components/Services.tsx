"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Fuel, ShieldCheck, Leaf, Factory, Gauge, HardHat } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";

import "swiper/css";
import type { LucideIcon } from "lucide-react";
import {
  financialServicesContentData,
  servicesSectionContentData,
} from "@/data";

const serviceIcons: Record<string, LucideIcon> = {
  Fuel,
  ShieldCheck,
  Leaf,
  Factory,
  Gauge,
  HardHat,
};

const carouselServices = [
  ...financialServicesContentData.items,
  ...financialServicesContentData.items,
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#191919] text-white py-8 sm:py-12 lg:py-16 w-full"
    >
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#f47708]/[0.06] blur-[130px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-[#f47708]/[0.04] blur-[120px]" />

      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-10 text-center sm:mb-12 lg:mb-14"
        >
          <div className="mb-2 flex items-center justify-center gap-4">
            <span className="h-[4px] w-10 bg-[#f47708] sm:w-[60px]" />

            <span className="text-lg font-bold text-[#f47708] sm:text-[25px]">
              {servicesSectionContentData.eyebrow}
            </span>

            <span className="h-[4px] w-10 bg-[#f47708] sm:w-[60px]" />
          </div>

          <h2 className="mx-auto text-[30px] font-extrabold leading-tight tracking-tight text-white/85 sm:text-[40px] lg:text-[44px]">
            {servicesSectionContentData.titleHighlight}{" "}
            <span className="text-[#f47708]">
              {servicesSectionContentData.titleSuffix}
            </span>
          </h2>

          <p className="mt-3 text-sm font-medium text-white/85 sm:text-lg lg:text-[20px]">
            {servicesSectionContentData.description}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="services-swiper relative"
          style={{
            width: "100%",
            maxWidth: "100%",
            overflow: "hidden",
            padding: "12px 0",
          }}
        >
          <Swiper
            modules={[Autoplay, A11y]}
            loop={true}
            speed={850}
            grabCursor={true}
            watchOverflow={true}
            slidesPerView={1}
            spaceBetween={18}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.2,
                spaceBetween: 18,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 22,
              },
              1280: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="!overflow-visible"
          >
            {carouselServices.map((service, index) => {
              const Icon = serviceIcons[service.icon];

              return (
                <SwiperSlide key={index} className="!h-auto">
                  <motion.article
                    whileHover={{ y: -7 }}
                    transition={{
                      duration: 0.35,
                      ease: "easeOut",
                    }}
                    className="group relative h-[350px] w-full overflow-hidden rounded-[14px] bg-[#262626] sm:h-[365px] lg:h-[350px] xl:h-[370px]"
                  >
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />

                    <div
                      className={`absolute inset-0 transition-opacity duration-500 
                          bg-[linear-gradient(to_top,rgba(244,119,8,0.98)_0%,rgba(244,119,8,0.55)_45%,rgba(0,0,0,0.05)_100%)]`}
                    />

                    <div className="absolute inset-0 bg-[#f47708]/0 transition-colors duration-500 group-hover:bg-[#f47708]/10" />

                    <div className="absolute left-6 top-6 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#f47708] text-[#151515] shadow-[0_5px_20px_rgba(244,119,8,0.2)] transition-all duration-500 group-hover:rotate-[12deg] group-hover:scale-110 group-hover:shadow-[0_8px_25px_rgba(244,119,8,0.4)]">
                      {Icon && <Icon size={27} strokeWidth={1.9} />}
                    </div>

                    <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 p-5 sm:p-6">
                      <div className="min-w-0 flex-1">
                        <h3
                          className={`mb-2 text-[15px] font-extrabold leading-snug transition-transform duration-300 group-hover:-translate-y-1 sm:text-[16px] text-white`}
                        >
                          {service.title}
                        </h3>

                        <p
                          className={`line-clamp-2 max-w-[290px] text-[12px] font-medium leading-[1.65] sm:text-[13px] text-white/90`}
                        >
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="pointer-events-none absolute inset-0 rounded-[14px] border border-white/0 transition-all duration-500 group-hover:border-[#f47708]/70" />
                  </motion.article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
