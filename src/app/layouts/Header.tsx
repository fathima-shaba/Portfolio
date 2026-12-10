"use client";

import { useState, useCallback, useMemo } from "react";
import { NAVIGATION_ITEMS, SITE_CONFIG } from "@/app/constants";
import { useActiveSection } from "@/app/hooks/useActiveSection";
import { useLockBodyScroll } from "@/app/hooks/useLockBodyScroll";
import { motion, AnimatePresence } from "framer-motion";
import { FaDownload } from "react-icons/fa";
import ThemeToggle from "@/app/components/ThemeToggle";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const sectionHrefs = useMemo(
    () => NAVIGATION_ITEMS.map((item) => item.href),
    []
  );
  const [activeSection, setActiveSection] = useActiveSection(sectionHrefs, "#home");

  useLockBodyScroll(isMobileMenuOpen);

  const scrollToHref = useCallback(
    (href: string) => {
      setActiveSection(href);
      setIsMobileMenuOpen(false);

      if (href === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      const id = href.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        const headerOffset = 84;
        const elementPosition = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({
          top: Math.max(0, elementPosition - headerOffset),
          behavior: "smooth",
        });
      }
    },
    [setActiveSection]
  );

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
      <div className="mx-auto max-w-7xl flex justify-between items-center h-20 px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToHref("#home");
          }}
          className="font-black tracking-tight text-zinc-900 dark:text-white text-base sm:text-lg md:text-xl uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-md px-1 transition-colors duration-200 hover:text-cyan-600 dark:hover:text-cyan-400 whitespace-nowrap"
        >
          {SITE_CONFIG.name}
          <span className="text-cyan-500">.</span>
        </a>

        {/* Center: Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-6">
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToHref(item.href);
                }}
                className={`relative text-xs font-semibold uppercase tracking-wider transition-colors duration-200 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded ${
                  isActive
                    ? "text-cyan-600 dark:text-cyan-400"
                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-cyan-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle, Download Resume & Mobile Menu */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />
          <a
            href={SITE_CONFIG.resumePath}
            download="Fathima_Saba_K_Resume.pdf"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-zinc-950 bg-cyan-500 rounded-lg hover:bg-cyan-400 active:scale-95 transition-all duration-200 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950"
          >
            <FaDownload className="w-3 h-3" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            className="xl:hidden flex flex-col justify-center items-center gap-1.5 min-w-[44px] min-h-[44px] z-50 relative rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMobileMenuOpen}
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-6 h-0.5 bg-zinc-900 dark:bg-white block"
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.15 }}
              className="w-6 h-0.5 bg-zinc-900 dark:bg-white block"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
              className="w-6 h-0.5 bg-zinc-900 dark:bg-white block"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="xl:hidden absolute top-20 left-0 w-full max-h-[calc(100vh-5rem)] overflow-y-auto bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col p-5 sm:p-6 gap-1.5">
              {NAVIGATION_ITEMS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToHref(item.href);
                    }}
                    className={`min-h-[44px] flex items-center text-sm font-bold tracking-wider uppercase px-3 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400"
                        : "text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href={SITE_CONFIG.resumePath}
                download="Fathima_Saba_K_Resume.pdf"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-3 flex md:hidden items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-xs font-bold text-zinc-950 bg-cyan-500 rounded-lg uppercase tracking-wider hover:bg-cyan-400 active:scale-95 transition-all duration-200"
              >
                <FaDownload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
