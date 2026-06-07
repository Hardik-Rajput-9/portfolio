"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  // CRITICAL FIX: Hide the footer completely if we are in the Sanity Studio
  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <footer className="relative z-10 w-full border-t border-border-subtle bg-background/50 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
        {/* BRANDING & TAGLINE */}
        <div className="flex flex-col gap-4 max-w-sm">
          <Link
            href="/"
            className="text-2xl font-black tracking-tighter uppercase text-foreground flex items-center gap-1 group w-fit"
          >
            HARDIK RAJPUT
            <span className="text-accent group-hover:scale-125 transition-transform duration-300">
              .
            </span>
          </Link>
          <p className="text-foreground/60 text-sm font-medium leading-relaxed">
            Full-Stack Engineer with 3+ years of experience building scalable
            web applications, SaaS products, and Web3 protocols.
          </p>
        </div>

        {/* NAVIGATION LINKS */}
        <div className="flex flex-col sm:flex-row gap-12 sm:gap-24">
          <div className="flex flex-col gap-4 font-mono text-[11px] uppercase tracking-widest font-bold">
            <span className="text-foreground/40 mb-2 border-b border-border-subtle pb-2">
              Directory
            </span>
            <Link
              href="/#works"
              className="text-foreground hover:text-accent transition-colors"
            >
              Works
            </Link>
            <Link
              href="/#skills"
              className="text-foreground hover:text-accent transition-colors"
            >
              Stack
            </Link>
            <Link
              href="/resume"
              className="text-foreground hover:text-accent transition-colors"
            >
              Resume
            </Link>
          </div>

          {/* SOCIAL LINKS */}
          <div className="flex flex-col gap-4 font-mono text-[11px] uppercase tracking-widest font-bold">
            <span className="text-foreground/40 mb-2 border-b border-border-subtle pb-2">
              Network
            </span>
            <a
              href="https://github.com/Hardik-Rajput-9"
              target="_blank"
              rel="noreferrer"
              className="text-foreground hover:text-accent transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/hardikrajput"
              target="_blank"
              rel="noreferrer"
              className="text-foreground hover:text-accent transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:hardikrajput9@gmail.com"
              className="text-foreground hover:text-accent transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM COPYRIGHT & STATUS */}
      <div className="border-t border-border-subtle bg-black/10 dark:bg-black/40">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-foreground/50">
            © {new Date().getFullYear()} Hardik Rajput. All rights reserved.
          </p>

          {/* SYSTEM STATUS INDICATOR */}
          <div className="flex items-center gap-3 bg-background/50 px-4 py-2 rounded-full border border-border-subtle">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-foreground/70 font-bold">
              All Systems Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
