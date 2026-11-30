
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Factory, Quote } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import { testimonialsContentData } from "@/data";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative isolate w-full overflow-hidden bg-[#f5f8fc] py-8 sm:py-12 lg:py-16"
    >
     
      <div className="absolute inset-0 -z-20">
        <Image
          src={testimonialsContentData.decorativeImages.background.src}
          alt={testimonialsContentData.decorativeImages.background.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>


      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-12">

       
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
              {testimonialsContentData.eyebrow}
            </span>

            <span className="h-[4px] w-10 bg-[#f47708] sm:w-[60px]" />
          </div>

          <h2 className="mx-auto text-[30px] font-extrabold leading-tight tracking-tight text-[#102e50] sm:text-[40px] lg:text-[44px]">
            {testimonialsContentData.heading}{" "}
            <span className="text-[#f47708]">{testimonialsContentData.highlight}</span>
          </h2>

          <p className="mt-3 text-sm font-medium text-[#193957] sm:text-lg lg:text-[20px]">
            {testimonialsContentData.description}
          </p>
        </motion.div>

      
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="testimonial-wrapper relative"
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={22}
            speed={850}
            loop={true}
            grabCursor={true}
            watchOverflow={false}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              el: ".testimonial-pagination",
              bulletClass: "testimonial-bullet",
              bulletActiveClass: "testimonial-bullet-active",
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 22,
              },
              1100: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            className="overflow-visible overscroll-x-hidden"
          >
            {testimonialsContentData.items.map((item, index) => (
              <SwiperSlide key={item.id} className="h-auto">
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.08,
                  }}
                  className="group relative flex h-full min-h-[290px] flex-col overflow-hidden rounded-[25px] border border-[#dce8f7] bg-white/95 p-6 shadow-[0_8px_30px_rgba(23,65,110,0.10)] backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#f47708]/60 hover:shadow-[0_18px_45px_rgba(23,65,110,0.17)] sm:min-h-[272px] sm:p-7"
                >
                
                  <div className="pointer-events-none absolute -bottom-5 -right-5 text-[#dce8f2]/60 transition-all duration-700 group-hover:scale-110 group-hover:text-[#f47708]/10">
                    <Factory size={145} strokeWidth={0.8} />
                  </div>

                
                  <div className="relative z-10 mb-1">
                    <Quote
                      size={37}
                      strokeWidth={3}
                      className="fill-[#f47708] text-[#f47708] transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-110"
                    />
                  </div>

                  
                  <p className="relative z-10 mb-6 flex-1 text-[15px] font-medium leading-[1.55] text-[#193553] sm:text-[16px]">
                    {item.review}
                  </p>

                 
                  <div className="relative z-10 mt-auto flex items-center gap-4">
                  
                    <div className="relative h-[78px] w-[78px] shrink-0 overflow-hidden rounded-full border-[2px] border-[#f47708] p-[2px] transition-transform duration-500 group-hover:scale-105">
                      <div className="relative h-full w-full overflow-hidden rounded-full">
                        <Image
                          src={item.image}
                          alt={testimonialsContentData.imageAltTemplate.replace("{name}", item.name)}
                          fill
                          sizes="78px"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                      </div>
                    </div>


                    <div className="min-w-0">
                      <h3 className="text-[16px] font-extrabold leading-tight text-[#102e50] sm:text-[17px]">
                        {item.name}
                      </h3>

                      <p className="mt-1 text-[12px] font-medium leading-snug text-[#193553] sm:text-[13px]">
                        {item.role}
                      </p>

                      <span className="mt-3 block h-[3px] w-[43px] bg-[#f47708] transition-all duration-500 group-hover:w-[65px]" />
                    </div>
                  </div>

                 
                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#f47708] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

         
          <div className="testimonial-pagination mt-7 flex items-center justify-center gap-3 sm:mt-8" />
        </motion.div>
      </div>
    </section>
  );
}
