"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { contactContentData } from "@/data";

const contactIcons: Record<string, LucideIcon> = {
  phone: Phone,
  email: Mail,
  location: MapPin,
  clock: Clock,
};

const inputStyle =
  "w-full h-[54px] rounded-[13px] border border-transparent bg-[#f5f5f1] px-4 text-[13px] font-medium text-[#263442] placeholder:text-[#53606d] outline-none transition-all duration-300 hover:border-[#f47708]/30 focus:border-[#f47708] focus:bg-white focus:ring-4 focus:ring-[#f47708]/10";

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsLoading(true);

   
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1000);
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-11 xl:gap-12 px-5 sm:px-8 lg:px-10 xl:px-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-h-[500px] overflow-hidden rounded-[15px] sm:min-h-[550px] lg:min-h-[580px]"
        >
          <Image
            src={contactContentData.image}
            alt={contactContentData.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 42vw"
            className="object-cover object-center transition-transform duration-[2000ms] hover:scale-[1.04]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

          <div className="absolute inset-0 bg-black/10" />

          <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-7 lg:p-6 xl:p-8">
            <div className="grid grid-cols-1 gap-x-5 gap-y-7 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-8">
              {contactContentData.contactInfo.map((item, index) => {
                const Icon = contactIcons[item.icon];

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.6,
                      delay: 0.2 + index * 0.12,
                    }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f47708] text-[#17212b] shadow-lg transition-transform duration-300 hover:scale-110 sm:h-10 sm:w-10">
                      {Icon && <Icon size={19} strokeWidth={2.5} />}
                    </div>

                    <div className="pt-0.5">
                      <h3 className="mb-1 text-[13px] font-bold text-white sm:text-sm">
                        {item.title}
                      </h3>

                      {item.lines.map((line, i) => (
                        <a
                          href={item.href}
                          target="_blank"
                          key={i}
                          className="text-[12px] font-semibold leading-[1.7] text-white/90 sm:text-[13px]"
                        >
                          {line}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-center"
        >
          <div className="mb-7">
            <h2 className="text-[32px] font-bold leading-[1.2] tracking-tight text-[#102e50] sm:text-[38px] lg:text-[36px] xl:text-[39px]">
              {contactContentData.heading}{" "}
              <span className="inline-block rounded-[4px] bg-[#f47708] px-2 py-1 text-white">
                {contactContentData.highlight}
              </span>
            </h2>

            <p className="mt-4 text-[13px] leading-6 text-[#52606d] sm:text-sm">
              {contactContentData.description}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {isSubmitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl bg-[#f5f5f1] p-8 text-center"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f47708]/15 text-[#f47708]">
                  <CheckCircle2 size={35} />
                </div>

                <h3 className="text-2xl font-bold text-[#172938]">
                  {contactContentData.successTitle}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-6 text-[#64707c]">
                  {contactContentData.successText}
                </p>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-6 font-semibold text-[#f47708] transition-colors hover:text-[#d65e00]"
                >
                  {contactContentData.resetLabel}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col gap-4"
              >
               
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    name="firstName"
                    placeholder={contactContentData.fields.firstName.placeholder}
                    aria-label={contactContentData.fields.firstName.ariaLabel}
                    autoComplete="given-name"
                    required
                    className={inputStyle}
                  />

                  <input
                    type="text"
                    name="lastName"
                    placeholder={contactContentData.fields.lastName.placeholder}
                    aria-label={contactContentData.fields.lastName.ariaLabel}
                    autoComplete="family-name"
                    required
                    className={inputStyle}
                  />
                </div>

                <input
                  type="email"
                  name="email"
                  placeholder={contactContentData.fields.email.placeholder}
                  aria-label={contactContentData.fields.email.ariaLabel}
                  autoComplete="email"
                  required
                  className={inputStyle}
                />

                <select
                  name="service"
                  aria-label={contactContentData.fields.subject.ariaLabel}
                  defaultValue=""
                  required
                  className={`${inputStyle} cursor-pointer appearance-none`}
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%2353606d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 18px center",
                  }}
                >
                  <option value="" disabled>
                    {contactContentData.fields.subject.placeholder}
                  </option>

                  {contactContentData.subjects.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>

                <textarea
                  name="requirements"
                  placeholder={contactContentData.fields.message.placeholder}
                  aria-label={contactContentData.fields.message.ariaLabel}
                  required
                  rows={5}
                  className="min-h-[155px] w-full resize-y rounded-[13px] border border-transparent bg-[#f5f5f1] px-4 py-4 text-[13px] font-medium text-[#263442] outline-none transition-all duration-300 placeholder:text-[#53606d] hover:border-[#f47708]/30 focus:border-[#f47708] focus:bg-white focus:ring-4 focus:ring-[#f47708]/10 sm:min-h-[155px]"
                />

       
                <div className="mt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="group inline-flex min-h-[45px] items-center justify-center gap-2 rounded-[11px] bg-[#f47708] px-5 py-3 text-[13px] font-bold text-white shadow-[0_5px_15px_rgba(244,119,8,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#df6500] hover:shadow-[0_10px_25px_rgba(244,119,8,0.25)] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isLoading
                      ? contactContentData.loadingLabel
                      : contactContentData.submitLabel}

                    {!isLoading && (
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
