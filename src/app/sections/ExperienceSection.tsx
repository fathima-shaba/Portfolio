"use client";

import { motion } from "framer-motion";
import ProjectCarousel from "@/app/components/ProjectCarousel";
import SectionHeading from "@/app/components/SectionHeading";
import { FEATURED_PROJECTS } from "@/app/constants";

export default function ExperienceSection() {
  return (
    <section
      className="bg-transparent py-16 sm:py-20 md:py-24 border-t border-zinc-200 dark:border-zinc-800/80 relative overflow-hidden"
      id="projects"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading
          eyebrow="Portfolio Highlights"
          title="Featured Completed Projects"
        />

        <div className="w-full mt-8 mb-4">
          <ProjectCarousel projects={FEATURED_PROJECTS} />
        </div>
      </motion.div>
    </section>
  );
}
