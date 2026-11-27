"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const SOCIALS = [
  {
    href: "https://github.com/florishafkenscheid",
    label: "GitHub",
    handle: "florishafkenscheid",
  },
  {
    href: "https://www.linkedin.com/in/florishafkenscheid/",
    label: "LinkedIn",
    handle: "/in/florishafkenscheid",
  },
  {
    href: "mailto:floris@hafkenscheid.com",
    label: "Email",
    handle: "floris@hafkenscheid.com",
  },
] as const;

// Critically damped: things arrive and settle, nothing overshoots.
function arrive(i: number) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { type: "spring", bounce: 0, duration: 0.7, delay: 0.08 * i },
  } as const;
}

export function Hero() {
  return (
    <section className="relative mx-auto flex max-w-[1400px] flex-col px-6 md:px-10">
      {/* The name is painted on the first frame; only what follows it arrives. */}
      <h1
        className="text-display text-[clamp(3.5rem,12vw,11rem)] leading-[0.88] tracking-[-0.045em] text-[color:var(--ink)]"
        style={{ fontVariationSettings: '"opsz" 144, "SOFT" 0' }}
      >
        Floris
        <span className="block">Hafkenscheid</span>
      </h1>

      <motion.p
        {...arrive(1)}
        className="mt-8 sm:max-w-[34ch] text-lg leading-snug text-[color:var(--ink)] sm:text-xl md:mt-10 md:text-2xl"
      >
        Lately I&apos;ve been working on authorization and key management
        in Rust, and on tools that make Factorio benchmarks
        repeatable.
      </motion.p>

      <motion.p
        {...arrive(2)}
        className="mt-4 max-w-[46ch] text-base leading-relaxed text-[color:var(--ink-muted)] md:text-lg"
      >
        Software Development graduate, cum laude, 2026. Available for a full-time junior backend role in Rust or Python.
      </motion.p>

      <motion.div
        {...arrive(3)}
        className="mt-10 flex flex-wrap items-center gap-3 md:mt-12"
      >
        <Link
          href="/projects"
          className="press group inline-flex items-center gap-3 rounded-full bg-[color:var(--ink)] px-6 py-3.5 text-base font-medium text-[color:var(--bg)]"
        >
          See the work
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
        <Link
          href="/info"
          className="press inline-flex items-center rounded-full bg-[color:var(--surface)] px-6 py-3.5 text-base text-[color:var(--ink)] hover:bg-[color:var(--accent-soft)]"
        >
          About me
        </Link>
      </motion.div>

      <motion.ul
        {...arrive(4)}
        aria-label="Elsewhere"
        className="mt-24 grid gap-2 md:mt-32 md:grid-cols-3"
      >
        {SOCIALS.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel={s.href.startsWith("http") ? "noreferrer" : undefined}
              className="press group flex items-center justify-between gap-4 rounded-2xl bg-[color:var(--bg-elevated)] px-6 py-5 hover:bg-[color:var(--surface)]"
            >
              <span className="flex min-w-0 flex-col">
                <span className="text-sm text-[color:var(--ink-muted)]">{s.label}</span>
                <span className="mt-0.5 truncate text-lg text-[color:var(--ink)]">{s.handle}</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[color:var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--accent)]" />
            </a>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
