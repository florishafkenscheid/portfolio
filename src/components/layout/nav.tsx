"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/info", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function Nav() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname.startsWith(href);

  // Scrolls away with the page: a plain bar, nothing floating over the content.
  return (
    <header className="absolute inset-x-0 top-0 z-40 px-6 pt-6 md:px-10 md:pt-8">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <Link
          href="/"
          className="press text-display text-xl text-[color:var(--ink)] md:text-2xl"
        >
          Floris Hafkenscheid
        </Link>

        <div className="flex items-center gap-6 md:gap-10">
          <nav aria-label="Main" className="flex items-center gap-5 md:gap-8">
            {LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "press relative py-2 text-[15px] md:text-base",
                    active
                      ? "text-[color:var(--ink)]"
                      : "text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
                  )}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[color:var(--accent)]"
                      transition={{ type: "spring", bounce: 0, duration: 0.35 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
