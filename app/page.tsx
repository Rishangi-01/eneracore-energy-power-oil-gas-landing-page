import { Suspense } from "react";
import About from "@/components/About";
import ContactSection from "@/components/ContactSection";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import Services from "@/components/Services";
import TeamSection from "@/components/TeamSection";
import Testimonials from "@/components/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <Hero />
      <About />
      <Suspense fallback={null}>
        <Services />    
      </Suspense>
      <ProjectsSection />
      <Suspense fallback={null}>
        <TeamSection />
      </Suspense>
      <Suspense fallback={null}>
        <Testimonials />
      </Suspense>
      <ContactSection />
    </div>
  );
}
