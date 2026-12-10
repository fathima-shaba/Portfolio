"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/app/constants";
import SectionHeading from "@/app/components/SectionHeading";

export default function AboutMeSection() {
  return (
    <section className="bg-transparent py-16 sm:py-20 md:py-24 border-t border-zinc-200 dark:border-zinc-800/80" id="about">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering Reliable, User-Centered Web Applications"
        />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Portrait Container */}
          <div className="md:col-span-5 flex justify-center md:justify-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="relative w-full max-w-sm aspect-[3/4] rounded-3xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-lg"
            >
              <Image
                src={SITE_CONFIG.profileImage}
                alt="Portrait of Fathima Saba K, Full Stack Developer"
                fill
                quality={100}
                unoptimized
                sizes="(max-width: 768px) 384px, 400px"
                className="object-cover object-top"
              />
            </motion.div>
          </div>

          {/* Professional Bio */}
          <div className="md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="space-y-6"
            >
              <p className="text-base sm:text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed">
                I am a{" "}
                <span className="font-semibold text-zinc-900 dark:text-white">
                  Full Stack Developer
                </span>{" "}
                currently pursuing a B.Sc. in Computer Science at the University of Calicut.
              </p>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                I have practical professional experience in frontend development, WordPress
                development and full stack web applications. I currently work as a part-time{" "}
                <span className="font-medium text-zinc-900 dark:text-white">
                  Software Engineer at Federation Technologies
                </span>{" "}
                and a part-time{" "}
                <span className="font-medium text-zinc-900 dark:text-white">
                  Full Stack Developer at PRODEV Info Solutions
                </span>
                .
              </p>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                My primary interests include{" "}
                <span className="font-medium text-zinc-900 dark:text-white">
                  React.js, WordPress, responsive web development
                </span>{" "}
                and building functional, user-friendly digital experiences.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <a
                  href="#experience"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-cyan-500 text-zinc-950 font-bold uppercase tracking-wider text-xs rounded-xl hover:bg-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  View Experience
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white font-bold uppercase tracking-wider text-xs rounded-xl hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  Get In Touch
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
