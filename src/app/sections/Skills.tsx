"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/app/constants";
import SectionHeading from "@/app/components/SectionHeading";

export default function SkillsSection() {
  return (
    <section
      className="bg-transparent py-16 sm:py-20 md:py-24 border-t border-zinc-200 dark:border-zinc-800/80"
      id="skills"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <SectionHeading
            eyebrow="Capabilities"
            title="Technical Skills"
            className="mb-5"
          />
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Technologies and tools I use in production projects, coursework, and full stack
            application development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {SKILL_CATEGORIES.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: groupIdx * 0.06 }}
              className="bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 sm:p-8"
            >
              <h3 className="text-sm font-bold uppercase tracking-widest text-cyan-600 dark:text-cyan-400 mb-5">
                {group.category}
              </h3>

              <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-3">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 p-3 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/80 dark:border-zinc-800 hover:border-cyan-500/40 transition-colors"
                  >
                    <skill.icon className={`text-xl flex-shrink-0 ${skill.color}`} aria-hidden="true" />
                    <span className="text-xs sm:text-sm font-semibold text-zinc-800 dark:text-zinc-200 leading-tight">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
