"use client";

import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import { EXPERIENCE_ITEMS } from "@/app/constants";
import SectionHeading from "@/app/components/SectionHeading";

export default function ProfessionalExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-transparent py-16 sm:py-20 md:py-24 border-t border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Professional Experience"
          className="mb-14"
        />

        <div className="relative pl-6 sm:pl-10 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-10">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="relative bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-sm hover:border-cyan-500/40 transition-colors"
            >
              {/* Timeline Node */}
              <span
                className="absolute -left-[35px] sm:-left-[51px] top-7 w-5 h-5 rounded-full bg-cyan-500 border-4 border-white dark:border-zinc-950 flex items-center justify-center"
                aria-hidden="true"
              />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white">
                    {item.role}
                  </h3>
                  <p className="text-sm sm:text-base font-semibold text-cyan-600 dark:text-cyan-400 flex items-center gap-2 mt-1">
                    <FaBriefcase className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.company}</span>
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-zinc-200/70 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                    {item.period}
                  </span>
                  {item.type && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/20">
                      {item.type}
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 list-disc list-inside">
                {item.highlights.map((point) => (
                  <li key={point} className="leading-relaxed">
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
