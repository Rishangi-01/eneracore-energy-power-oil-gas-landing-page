"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import type { IconType } from "react-icons";

import "swiper/css";
import { teamContentData } from "@/data";

const socialIconMap: Record<string, IconType> = {
  facebook: FaFacebookF,
  twitter: FaXTwitter,
  instagram: FaInstagram,
  linkedin: FaLinkedinIn,
};

export default function TeamSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section
      id="teams"
      className="relative w-full overflow-hidden bg-[#f8f8f8] py-8 sm:py-12 lg:py-16"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: `
            linear-gradient(to right, #e9e9e9 1px, transparent 1px),
            linear-gradient(to bottom, #eeeeee 1px, transparent 1px)
          `,
          backgroundSize: "120px 120px",
        }}
      />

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
            {teamContentData.badge}
          </span>

          <span className="h-[4px] w-10 bg-[#f47708] sm:w-[60px]" />
        </div>

        <h2 className="mx-auto text-[30px] font-extrabold leading-tight tracking-tight text-[#102e50] sm:text-[40px] lg:text-[44px]">
          {teamContentData.heading}{" "}
          <span className="text-[#f47708]">
            {teamContentData.highlight}
          </span>
        </h2>
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-12">
        <Swiper
          modules={[Autoplay]}
          slidesPerView={1.15}
          spaceBetween={18}
          speed={800}
          loop={true}
          loopAdditionalSlides={1}
          grabCursor={true}
          allowTouchMove={true}
          watchOverflow={false}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            480: {
              slidesPerView: 1.6,
              spaceBetween: 20,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            900: {
              slidesPerView: 2.5,
              spaceBetween: 26,
            },
            1100: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}
          className="team-swiper w-full"
        >
          {teamContentData.members.map((member, index) => {
            const isActive = activeCard === member.id;

            return (
              <SwiperSlide key={index}>
                <motion.article
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") {
                      setActiveCard(member.id);
                    }
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === "mouse") {
                      setActiveCard(null);
                    }
                  }}
                  onClick={() => setActiveCard(member.id)}
                  onFocus={() => setActiveCard(member.id)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                      setActiveCard(null);
                    }
                  }}
                  tabIndex={0}
                  aria-label={teamContentData.memberAriaLabelTemplate
                    .replace("{name}", member.name)
                    .replace("{role}", member.role)}
                  aria-expanded={isActive}
                  className="group relative aspect-[0.77] w-full cursor-pointer overflow-hidden bg-[#d1ced0] outline-none"
                >
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    priority={index === 0}
                    sizes="(max-width: 480px) 85vw, (max-width: 900px) 45vw, 30vw"
                    className={`object-cover object-center transition-transform duration-700 ease-out ${
                      isActive ? "scale-[1.045]" : "scale-100"
                    }`}
                  />

                  <div
                    className={`absolute inset-0 bg-black/10 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div
                    className={`absolute bottom-0 left-0 top-0 z-10 flex w-[78px] items-center justify-center bg-[#f47708] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? "translate-x-0 opacity-100"
                        : "-translate-x-full opacity-0"
                    }`}
                  >
                    <div className="flex h-[85%] items-center gap-2.5">
                      <span className="rotate-180 whitespace-nowrap text-[17px] font-bold text-white [writing-mode:vertical-rl]">
                        {member.name}
                      </span>

                      <span className="rotate-180 whitespace-nowrap text-[15px] font-normal text-white [writing-mode:vertical-rl]">
                        {member.role}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`absolute right-4 top-4 z-20 flex flex-col gap-4 transition-all duration-500 ${
                      isActive
                        ? "translate-x-0 opacity-100"
                        : "translate-x-5 opacity-0"
                    }`}
                  >
                    {teamContentData.socialLinks.map(({ key, name }) => {
                      const Icon = socialIconMap[key];
                      return (
                        <a
                          key={key}
                          href={
                            member.social[key as keyof typeof member.social]
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={teamContentData.socialLabelTemplate
                            .replace("{name}", member.name)
                            .replace("{social}", name)}
                          onClick={(e) => e.stopPropagation()}
                          className="flex h-6 w-6 items-center justify-center text-white transition-all duration-300 hover:scale-125 hover:text-[#f47708]"
                        >
                          {Icon && <Icon size={16} />}
                        </a>
                      );
                    })}
                  </div>

                  <div
                    className={`absolute bottom-0 right-0 z-10 h-[3px] bg-[#f47708] transition-all duration-500 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </motion.article>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      <div className="pointer-events-none absolute right-[7%] top-[23%] hidden h-8 w-[1px] bg-[#f47708] md:block" />
    </section>
  );
}
