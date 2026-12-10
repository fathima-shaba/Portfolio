"use client";

import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import SectionHeading from "@/app/components/SectionHeading";

export default function EducationSection() {
  return (
    <section
      className="bg-transparent py-16 sm:py-20 md:py-24 border-t border-zinc-200 dark:border-zinc-800/80"
      id="education"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Academic Background" title="Education" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="max-w-3xl bg-zinc-50 dark:bg-zinc-900/80 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5">
              <FaGraduationCap className="w-5 h-5" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-1">
                2024 – 2028
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white leading-snug mb-1">
                Bachelor of Science in Computer Science
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-medium">
                University of Calicut
              </p>
            </div>
          </div>

          <span className="self-start sm:self-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20 whitespace-nowrap flex-shrink-0">
            Currently Pursuing
          </span>
        </motion.div>
      </div>
    </section>
  );
}
