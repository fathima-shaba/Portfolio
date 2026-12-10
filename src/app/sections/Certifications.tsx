"use client";

import { motion } from "framer-motion";
import { FaAward, FaExternalLinkAlt } from "react-icons/fa";
import { CERTIFICATIONS } from "@/app/constants";
import SectionHeading from "@/app/components/SectionHeading";

export default function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="bg-transparent py-16 sm:py-20 md:py-24 border-t border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Training"
          title="Certifications & Training"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:border-cyan-500/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                    <FaAward className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-zinc-200/70 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200">
                    {cert.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1.5">
                  {cert.title}
                </h3>

                {cert.issuer && (
                  <p className="text-xs font-semibold text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-3">
                    {cert.issuer}
                  </p>
                )}

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {cert.details}
                </p>
              </div>

              {cert.certificateUrl && (
                <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400 hover:underline"
                  >
                    <span>View Certificate</span>
                    <FaExternalLinkAlt className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
