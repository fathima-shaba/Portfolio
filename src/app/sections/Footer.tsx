"use client";

import { SITE_CONFIG } from "@/app/constants";

export default function FooterSection() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-transparent py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {SITE_CONFIG.name} — {SITE_CONFIG.title}
        </p>
        <p className="text-xs uppercase tracking-wider text-zinc-500">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
