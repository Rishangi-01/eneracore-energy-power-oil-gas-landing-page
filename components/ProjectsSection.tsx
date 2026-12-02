
"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { projectsSectionContentData } from "@/data";

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState(
    projectsSectionContentData.categories[0],
  );

  const filteredProjects =
    activeCategory === projectsSectionContentData.categories[0]
      ? projectsSectionContentData.items
      : projectsSectionContentData.items.filter((project) =>
          project.categories.includes(activeCategory)
        );

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden bg-white py-8 sm:py-12 lg:py-16"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-10 xl:px-12">
        

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-10 text-center sm:mb-12 lg:mb-14"
        >
          <div className="mb-2 flex items-center justify-center gap-4">
            <span className="h-[4px] w-10 bg-[#f47708] sm:w-[60px]" />

            <span className="text-[30px] font-extrabold leading-tight tracking-tight text-[#102e50] sm:text-[40px] lg:text-[44px]">
              {projectsSectionContentData.heading}
            </span>

            <span className="h-[4px] w-10 bg-[#f47708] sm:w-[60px]" />
          </div>
        </motion.div>

      
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:mb-11 sm:gap-x-9"
          role="group"
          aria-label={projectsSectionContentData.filterAriaLabel}
        >
          {projectsSectionContentData.categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`group relative pb-2 text-[13px] font-medium transition-colors duration-300 sm:text-sm ${
                  isActive
                    ? "text-[#f47708]"
                    : "text-[#555555] hover:text-[#f47708]"
                }`}
              >
                {category}

              
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-[#f47708] transition-all duration-300 ${
                    isActive
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            );
          })}
        </motion.div>

       
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-6"
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{
                  opacity: 0,
                  y: 25,
                  scale: 0.96,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: 15,
                  scale: 0.96,
                }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.04,
                  layout: {
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
                className="group relative aspect-[1.69] w-full cursor-pointer overflow-hidden bg-[#e8edf1] outline-none"
                tabIndex={0}
                aria-label={`${project.title}: ${project.description}`}
              >
             
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110 group-focus-visible:scale-110"
                />

              
                <div className="absolute inset-0 bg-gradient-to-t from-[#07111f]/95 via-[#07111f]/50 to-[#07111f]/10 opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-within:opacity-100" />

               
                <div className="absolute inset-x-0 bottom-0 z-10 flex translate-y-5 items-end justify-between gap-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:p-5">
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-white sm:text-xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-[11px] font-medium leading-relaxed text-white/85 sm:text-xs">
                      {project.description}
                    </p>

                    <span className="mt-3 block h-[3px] w-10 bg-[#f47708] transition-all duration-500 group-hover:w-16" />
                  </div>
                </div>

             
                <div className="absolute bottom-0 left-0 z-20 h-[3px] w-0 bg-[#f47708] transition-all duration-500 group-hover:w-full group-focus-within:w-full" />
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

       
        {filteredProjects.length === 0 && (
          <div className="py-16 text-center text-[#64748b]">
            {projectsSectionContentData.emptyLabel}
          </div>
        )}
      </div>
    </section>
  );
}
