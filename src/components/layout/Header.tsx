"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  // Smart Header States
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => setMounted(true), []);

  // Scroll Event Listener Logic
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // If scrolling down past 50px, hide header. If scrolling up, show it.
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setIsVisible(false);
        setIsOpen(false); // Automatically close mobile menu if they scroll down
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Hide the header completely if we are in the Sanity Studio
  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 border-b border-border-subtle bg-background/85 backdrop-blur-xl shadow-sm transition-all duration-500 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-black tracking-tighter uppercase text-foreground z-50 flex items-center gap-1 group"
        >
          HARDIK
          <span className="text-accent group-hover:scale-125 transition-transform duration-300">
            .
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-widest uppercase text-muted">
          <Link href="/#works" className="hover:text-accent transition-colors">
            Works
          </Link>
          <Link href="/#skills" className="hover:text-accent transition-colors">
            Skills
          </Link>
          <Link
            href="/resume"
            className="hover:text-foreground transition-colors border-b border-transparent hover:border-foreground pb-1"
          >
            Resume
          </Link>

          {/* Theme Toggle Button */}
          <div className="pl-6 border-l border-border-subtle flex items-center">
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="relative flex items-center justify-center w-10 h-10 rounded-full bg-foreground/5 hover:bg-foreground/10 transition-all duration-300 overflow-hidden group"
                aria-label="Toggle Theme"
              >
                <svg
                  className={`w-5 h-5 text-accent absolute transition-all duration-500 ${theme === "dark" ? "translate-y-0 opacity-100 rotate-0 scale-100" : "translate-y-10 opacity-0 rotate-90 scale-50"}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
                <svg
                  className={`w-5 h-5 text-accent absolute transition-all duration-500 ${theme === "light" ? "translate-y-0 opacity-100 rotate-0 scale-100" : "-translate-y-10 opacity-0 -rotate-90 scale-50"}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
              </button>
            )}
          </div>
        </nav>

        <a
          href="/resume.pdf"
          download="Hardik_Rajput_Resume.pdf"
          className="hidden md:flex items-center gap-2 px-6 py-2.5 text-xs font-mono tracking-widest uppercase border border-border-subtle text-foreground hover:bg-accent hover:text-background hover:border-accent transition-all duration-300 rounded-full"
        >
          Download Resume
        </a>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-4 z-50">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="relative flex items-center justify-center w-8 h-8 rounded-full bg-foreground/5 overflow-hidden"
            >
              <svg
                className={`w-4 h-4 text-accent absolute transition-all duration-500 ${theme === "dark" ? "translate-y-0 opacity-100 rotate-0" : "translate-y-10 opacity-0 rotate-90"}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
              <svg
                className={`w-4 h-4 text-accent absolute transition-all duration-500 ${theme === "light" ? "translate-y-0 opacity-100 rotate-0" : "-translate-y-10 opacity-0 -rotate-90"}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            </button>
          )}
          <button
            className="text-foreground p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`md:hidden absolute top-20 left-0 w-full bg-background/95 backdrop-blur-2xl border-b border-border-subtle overflow-hidden transition-all duration-500 ${isOpen ? "max-h-80 py-8 opacity-100" : "max-h-0 py-0 opacity-0"}`}
      >
        <nav className="flex flex-col items-center gap-6 text-sm font-mono tracking-widest uppercase text-muted">
          <Link
            href="/#works"
            onClick={() => setIsOpen(false)}
            className="hover:text-accent transition-colors"
          >
            Works
          </Link>
          <Link
            href="/#skills"
            onClick={() => setIsOpen(false)}
            className="hover:text-accent transition-colors"
          >
            Skills
          </Link>
          <Link
            href="/resume"
            onClick={() => setIsOpen(false)}
            className="hover:text-foreground transition-colors"
          >
            Resume
          </Link>
          <a
            href="/resume.pdf"
            download="Hardik_Rajput_Resume.pdf"
            className="text-background bg-accent mt-4 px-8 py-3 rounded-full font-bold shadow-[0_0_20px_var(--color-accent)]"
          >
            Download Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
