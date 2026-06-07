"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen w-full">{children}</div>;
}

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  // Prevent hydration mismatch by only rendering the toggle after component mounts
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-10 h-10" />; // Placeholder to prevent layout shift

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative flex items-center justify-center w-10 h-10 rounded-full bg-theme-glass border border-theme-border hover:border-theme-accent transition-all duration-300 overflow-hidden group"
      aria-label="Toggle Theme"
    >
      {/* Sun Icon (Shows in Dark Mode, to switch to Light) */}
      <svg
        className={`w-5 h-5 text-theme-accent absolute transition-all duration-500 ${theme === "dark" ? "translate-y-0 opacity-100 rotate-0" : "translate-y-10 opacity-0 rotate-90"}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>

      {/* Moon Icon (Shows in Light Mode, to switch to Dark) */}
      <svg
        className={`w-5 h-5 text-theme-accent absolute transition-all duration-500 ${theme === "light" ? "translate-y-0 opacity-100 rotate-0" : "-translate-y-10 opacity-0 -rotate-90"}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        />
      </svg>
    </button>
  );
}
