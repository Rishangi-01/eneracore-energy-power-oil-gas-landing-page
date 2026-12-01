
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import type { IconType } from "react-icons";
import { finSecureBrandData, footerContentData } from "@/data";

const socialIcons: Record<string, IconType> = {
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  instagram: FaInstagram,
  youtube: FaYoutube,
};

const contactIcons: Record<string, LucideIcon> = {
  location: MapPin,
  email: Mail,
  phone: Phone,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut" as const,
    },
  },
};

export default function Footer() {
  return (
    <footer className="relative isolate w-full overflow-hidden bg-[#052541] text-white">

      
      <div className="absolute inset-0 -z-20">
        <Image
          src={footerContentData.backgroundImage}
          alt={footerContentData.backgroundImageAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#03233e]/95 via-[#052a49]/95 to-[#031d35]/95" />

     
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#031e37]/90 via-[#052b4b]/75 to-[#031e37]/70" />

     
      <div className="pointer-events-none absolute -top-12 right-[-5%] h-[65px] w-[45%] rounded-b-[50%] border-b-[5px] border-[#f47708] sm:-top-14 sm:h-[75px]" />

     
      <div className="mx-auto w-full max-w-[1600px] pb-0 pt-14 sm:pt-16 lg:pt-[68px] px-5 sm:px-8 lg:px-10 xl:px-12">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1.05fr_1fr] lg:gap-0"
        >

         
          <motion.div
            variants={itemVariants}
            className="flex flex-col lg:pr-9 col-span-2 lg:col-span-1"
          >
         
            <Link
              href={footerContentData.homeHref}
              aria-label={footerContentData.homeAriaLabel}
              className="group mb-5 inline-flex w-fit items-center"
            >
              <Image
                src={finSecureBrandData.footerLogo}
                alt={finSecureBrandData.footerLogoAlt}
                width={320}
                height={125}
                priority
                className="h-auto w-[245px] object-contain transition-transform duration-500 group-hover:scale-[1.03] sm:w-[275px]"
              />
            </Link>

          
            <p className="max-w-[350px] text-[15px] leading-[1.7] text-white/90 sm:text-[17px]">
              {footerContentData.description}
            </p>

          
            <div className="mt-6 flex items-center gap-3">
              {footerContentData.socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];

                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    whileHover={{
                      y: -5,
                      scale: 1.1,
                    }}
                    whileTap={{ scale: 0.92 }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-white/90 text-white transition-all duration-300 hover:border-[#f47708] hover:bg-[#f47708] hover:text-white"
                  >
                    {Icon && <Icon size={19} />}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

      
          <motion.div
            variants={itemVariants}
            className="border-t border-white/20 pt-7 sm:border-t-0 sm:pt-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pr-5"
          >
            <h3 className="text-[23px] font-bold tracking-tight sm:text-[25px]">
              {footerContentData.quickLinksHeading}
            </h3>

            <span className="mt-2 block h-[4px] w-[58px] bg-[#f47708]" />

            <ul className="mt-5 space-y-[9px]">
              {footerContentData.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex w-fit items-center gap-3 text-[15px] text-white/90 transition-all duration-300 hover:translate-x-1 hover:text-[#f47708] sm:text-[17px]"
                  >
                    <ChevronRight
                      size={19}
                      strokeWidth={3}
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#f47708]"
                    />

                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

       
          <motion.div
            variants={itemVariants}
            className="border-t border-white/20 pt-7 sm:border-t-0 sm:pt-0 lg:border-l lg:border-t-0 lg:pl-8 lg:pr-5"
          >
            <h3 className="text-[23px] font-bold tracking-tight sm:text-[25px]">
              {footerContentData.teamLinksHeading}
            </h3>

            <span className="mt-2 block h-[4px] w-[58px] bg-[#f47708]" />

            <ul className="mt-5 space-y-[9px]">
              {footerContentData.teamLinks.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="group flex w-fit items-center gap-3 text-[15px] text-white/90 transition-all duration-300 hover:translate-x-1 hover:text-[#f47708] sm:text-[17px]"
                  >
                    <ChevronRight
                      size={19}
                      strokeWidth={3}
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#f47708]"
                    />

                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

        
          <motion.div
            variants={itemVariants}
            className="border-t border-white/20 pt-7 sm:border-t-0 sm:pt-0 col-span-2 lg:col-span-1 lg:border-l lg:border-t-0 lg:pl-8 lg:pr-1"
          >
            <h3 className="text-[23px] font-bold tracking-tight sm:text-[25px]">
              {footerContentData.contactHeading}
            </h3>

            <span className="mt-2 block h-[4px] w-[58px] bg-[#f47708]" />

            <div className="mt-7 flex flex-col gap-6">
              {footerContentData.contactDetails.map((item, index) => {
                const Icon = contactIcons[item.icon];

                return (
                  <motion.a
                    key={index}
                    href={item.href}
                    target={index === 0 ? "_blank" : undefined}
                    rel={index === 0 ? "noopener noreferrer" : undefined}
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.25 }}
                    className="group flex items-center gap-4 text-white/95"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center text-[#f47708] transition-all duration-300 group-hover:scale-110 group-hover:text-white">
                      {Icon && (
                        <Icon
                          size={29}
                          strokeWidth={2.7}
                          fill={index === 0 || index === 1 ? "#f47708" : "none"}
                          className="transition-colors duration-300"
                        />
                      )}
                    </div>

                    <div>
                      <p className="text-[15px] font-medium leading-[1.6] transition-colors duration-300 group-hover:text-[#f47708] sm:text-[17px]">
                        {item.text}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

        </motion.div>

    
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative mt-12 border-t border-white/50 py-5 text-center sm:mt-14 sm:py-6"
        >
          <p className="text-[14px] font-medium text-white/95 sm:text-[18px]">
            {footerContentData.copyright} <a href="https://lestow.com" target="_blank" rel="noopener noreferrer" className="text-[#f47708] hover:text-white transition-colors duration-300">
              {footerContentData.designedBy}
            </a>
          </p>
        </motion.div>

      </div>
    </footer>
  );
}
