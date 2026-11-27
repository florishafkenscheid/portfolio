"use client";

import { useTheme } from "next-themes";
import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const FADE_MS = 450;

const noop = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  // The server can't know the theme, so nothing derived from it renders until
  // hydration: the theme class places the thumb, then an inline margin takes
  // over so the layout spring can run.
  const hydrated = useSyncExternalStore(noop, () => true, () => false);

  const toggle = () => {
    // Colours ease across for one beat instead of jumping (see globals.css).
    const root = document.documentElement;
    root.classList.add("theme-fade");
    window.setTimeout(() => root.classList.remove("theme-fade"), FADE_MS);
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <button
      type="button"
      aria-label={hydrated ? `Switch to ${isDark ? "light" : "dark"} theme` : "Switch theme"}
      onClick={toggle}
      className="press relative inline-flex h-9 w-16 items-center rounded-full border border-[color:var(--hairline)] bg-[color:var(--bg-elevated)]/70 px-1 backdrop-blur-sm"
    >
      <motion.span
        layout
        transition={{ type: "spring", bounce: 0.15, duration: 0.4 }}
        className="ml-auto grid h-7 w-7 place-items-center rounded-full bg-[color:var(--accent)] text-[color:var(--accent-ink)] shadow-[0_8px_20px_-6px_var(--ring)] dark:ml-0"
        style={hydrated ? { marginLeft: isDark ? 0 : "auto" } : undefined}
      >
        {/* Picked by the theme class, so server and client render the same markup. */}
        <Moon aria-hidden className="hidden h-3.5 w-3.5 dark:block" />
        <Sun aria-hidden className="h-3.5 w-3.5 dark:hidden" />
      </motion.span>
    </button>
  );
}
