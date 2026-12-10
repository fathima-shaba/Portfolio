"use client";

import { useState, useRef, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CONTACT_INFO, SITE_CONFIG } from "@/app/constants";

type FormStatus =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; text: string }
  | { type: "error"; text: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });
  const mountedAtRef = useRef<number>(Date.now());

  const isLoading = status.type === "loading";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      setStatus({
        type: "error",
        text: "Please enter your name (between 2 and 100 characters).",
      });
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 254) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (trimmedMessage.length < 10 || trimmedMessage.length > 3000) {
      setStatus({
        type: "error",
        text: "Please enter a message between 10 and 3000 characters.",
      });
      return;
    }

    setStatus({ type: "loading" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          website,
          submittedAfterMs: Date.now() - mountedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            `Unable to send message right now. Please email ${SITE_CONFIG.email} directly.`,
        });
        return;
      }

      setStatus({
        type: "success",
        text: data.message || "Thank you! Your message has been sent successfully.",
      });
      setName("");
      setEmail("");
      setMessage("");
      mountedAtRef.current = Date.now();
    } catch {
      setStatus({
        type: "error",
        text: `Network error. Please try again or email ${SITE_CONFIG.email} directly.`,
      });
    }
  };

  return (
    <section
      className="bg-transparent py-16 sm:py-20 md:py-28 border-t border-zinc-200 dark:border-zinc-800/80"
      id="contact"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-14 justify-between">
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-bold text-cyan-600 dark:text-cyan-400 uppercase tracking-widest mb-3">
                Get In Touch
              </p>
              <h2 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-tight mb-6">
                Let&apos;s Build Something Together
              </h2>
              <div className="w-12 h-1 bg-cyan-500 mb-8" />
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-lg leading-relaxed mb-10">
                I&apos;m open to suitable opportunities in full stack development and frontend
                development. Feel free to connect with me regarding job opportunities,
                collaborations or web development projects.
              </p>

              <div className="flex flex-col gap-5">
                {CONTACT_INFO.map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.external ? "_blank" : undefined}
                    rel={contact.external ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 group w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 rounded-xl pr-3"
                  >
                    <div className="w-11 h-11 rounded-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-900 dark:text-white group-hover:bg-cyan-500 group-hover:text-zinc-950 group-hover:border-cyan-500 transition-colors">
                      <contact.icon className="text-lg" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest">
                        {contact.label}
                      </p>
                      <p className="text-sm font-semibold text-zinc-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {contact.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.form
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="bg-zinc-50 dark:bg-zinc-900/90 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-lg p-6 sm:p-8 md:p-10"
              onSubmit={handleSubmit}
              noValidate
            >
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white tracking-tight mb-6">
                Send a Message
              </h3>

              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    disabled={isLoading}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 transition-all disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    disabled={isLoading}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 transition-all disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    maxLength={3000}
                    disabled={isLoading}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can I help you?"
                    className="w-full bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 text-zinc-900 dark:text-white placeholder-zinc-400 dark:placeholder-zinc-600 transition-all resize-none disabled:opacity-60"
                  />
                </div>

                {status.type === "error" && (
                  <p
                    role="alert"
                    className="text-xs sm:text-sm font-medium text-red-600 dark:text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3"
                  >
                    {status.text}
                  </p>
                )}

                {status.type === "success" && (
                  <p
                    role="status"
                    className="text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3"
                  >
                    {status.text}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full inline-flex items-center justify-center gap-2 bg-cyan-500 text-zinc-950 font-bold uppercase tracking-widest text-xs py-4 rounded-xl hover:bg-cyan-400 active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 shadow-md shadow-cyan-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
                >
                  {isLoading && (
                    <span
                      className="w-4 h-4 border-2 border-zinc-950 border-t-transparent rounded-full animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  <span>{isLoading ? "Sending Message..." : "Send Message"}</span>
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}
