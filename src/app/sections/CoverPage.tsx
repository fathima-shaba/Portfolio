"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaDownload, FaGithub, FaLinkedin } from "react-icons/fa";
import { SITE_CONFIG } from "@/app/constants";

export default function CoverPageSection() {
  return (
    <section id="home" className="relative w-full bg-transparent pt-8 pb-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        {/* HUGE "DEVELOPER" Heading */}
        <div className="w-full text-center relative z-0 flex justify-center">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-[13.5vw] sm:text-[15vw] md:text-[14vw] xl:text-[11.25rem] font-black tracking-tighter text-zinc-900 dark:text-white uppercase leading-none select-none"
          >
            DEVELOPER
          </motion.h1>
        </div>

        {/* Main Content Layout overlapping the text */}
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start justify-between mt-4 md:-mt-[10vw] xl:-mt-28 gap-8 md:gap-0">
          {/* Left Card */}
          <div className="w-full md:w-1/3 flex flex-col items-center md:items-start pt-0 md:pt-[12vw] xl:pt-36 px-2 sm:px-4 md:px-0 z-20 order-2 md:order-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-50 dark:bg-zinc-900/80 backdrop-blur-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-5 sm:p-6 max-w-xs w-full cursor-pointer"
            >
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">
                Hello! I&apos;m Fathima Saba K.
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                A Full Stack Developer focused on building responsive, user-friendly web
                applications using modern web technologies.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[10px] uppercase font-bold rounded border border-zinc-300 dark:border-zinc-700">
                  React.js
                </span>
                <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[10px] uppercase font-bold rounded border border-zinc-300 dark:border-zinc-700">
                  JavaScript
                </span>
                <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[10px] uppercase font-bold rounded border border-zinc-300 dark:border-zinc-700">
                  WordPress
                </span>
              </div>
            </motion.div>
          </div>

          {/* Center Portrait */}
          <div className="w-full md:w-1/3 flex justify-center z-10 order-1 md:order-2 mt-6 md:mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative w-52 h-[16.5rem] sm:w-64 sm:h-[22rem] md:w-80 md:h-[28rem] lg:w-[26rem] lg:h-[34rem] flex items-center justify-center"
            >
              {/* Soft Background Glow Behind Image */}
              <div className="absolute inset-4 bg-cyan-400/20 dark:bg-cyan-500/20 blur-3xl rounded-[10rem]" />

              {/* Outer Orbital Ring 1 */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-2 md:-inset-4 rounded-[10rem] border-2 border-transparent border-t-cyan-400/60 border-r-cyan-400/30 opacity-80"
              />

              {/* Outer Orbital Ring 2 */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 md:-inset-6 rounded-[10rem] border border-transparent border-b-cyan-300/40 border-l-cyan-300/20 opacity-60"
              />

              {/* Orbiting Particles/Spheres */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-2 md:-inset-4 rounded-[10rem] pointer-events-none"
              >
                {/* Top Right Particle */}
                <div className="absolute top-12 right-2 w-3 h-3 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.9)]" />
                {/* Bottom Left Particle */}
                <div className="absolute bottom-12 left-2 w-2 h-2 bg-cyan-300 rounded-full shadow-[0_0_10px_rgba(103,232,249,0.8)]" />
              </motion.div>

              <Image
                src={SITE_CONFIG.profileImage}
                alt="Fathima Saba K — Full Stack Developer"
                fill
                priority
                quality={100}
                unoptimized
                sizes="(max-width: 640px) 224px, (max-width: 768px) 256px, (max-width: 1024px) 320px, 416px"
                className="object-cover object-top rounded-[10rem] border-4 border-white dark:border-zinc-950 shadow-[0_0_40px_rgba(6,182,212,0.2)] relative z-10 bg-white"
              />
            </motion.div>
          </div>

          {/* Right Cards */}
          <div className="w-full md:w-1/3 grid grid-cols-2 md:flex md:flex-col gap-3 sm:gap-4 items-center md:items-end pt-0 md:pt-[14vw] xl:pt-44 px-2 sm:px-4 md:px-0 z-20 order-3 md:order-3 max-w-md md:max-w-none mx-auto md:mx-0">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-zinc-50 dark:bg-zinc-900/80 backdrop-blur-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 sm:p-5 w-full md:max-w-[16rem] flex items-center gap-3 sm:gap-4 cursor-pointer"
            >
              <h4 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white leading-none">
                4
              </h4>
              <p className="text-[9px] sm:text-[10px] text-zinc-600 dark:text-zinc-400 font-bold uppercase leading-tight">
                Completed
                <br />
                Projects
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.05 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="bg-zinc-50 dark:bg-zinc-900/80 backdrop-blur-sm rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-4 sm:p-5 w-full md:max-w-[16rem] flex items-center gap-3 sm:gap-4 cursor-pointer"
            >
              <h4 className="text-3xl sm:text-4xl font-black text-zinc-900 dark:text-white leading-none">
                2
              </h4>
              <p className="text-[9px] sm:text-[10px] text-zinc-600 dark:text-zinc-400 font-bold uppercase leading-tight">
                Current Professional
                <br />
                Roles
              </p>
            </motion.div>
          </div>
        </div>

        {/* Center Message Beneath Portrait */}
        <div className="relative z-30 w-full flex justify-center mt-10 md:mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-zinc-50 dark:bg-zinc-900/80 backdrop-blur-md rounded-[2rem] border border-zinc-200 dark:border-zinc-800 px-5 py-8 sm:px-8 sm:py-10 md:py-12 text-center max-w-3xl w-full sm:mx-4 shadow-2xl shadow-cyan-500/10"
          >
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-zinc-900 dark:text-white uppercase tracking-tight leading-tight mb-8">
              Design, branding and <br className="hidden sm:block" /> web development made better.
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-6">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-4 bg-cyan-500 text-zinc-950 text-xs font-black uppercase tracking-widest rounded-full hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20"
              >
                View My Projects
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href={SITE_CONFIG.resumePath}
                download="Fathima_Saba_K_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 text-xs font-black uppercase tracking-widest rounded-full hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                <FaDownload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="inline-flex items-center justify-center px-7 py-4 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white text-xs font-black uppercase tracking-widest rounded-full hover:border-cyan-500 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
              >
                Contact Me
              </motion.a>
            </div>

            <div className="flex items-center justify-center gap-5 pt-2">
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fathima Saba K on LinkedIn"
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-cyan-500 transition-colors"
              >
                <FaLinkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fathima Saba K on GitHub"
                className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-cyan-500 transition-colors"
              >
                <FaGithub className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
