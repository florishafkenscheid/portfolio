"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/api";
import { projectMeta } from "@/lib/utils";

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const featured = projects.slice(0, 2);

  return (
    <section className="relative mx-auto mt-40 max-w-[1400px] px-6 md:mt-56 md:px-10">
      <div className="flex items-end justify-between gap-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", bounce: 0, duration: 0.7 }}
          className="text-display text-5xl md:text-7xl"
        >
          Recent work
        </motion.h2>
        <Link
          href="/projects"
          className="press group hidden shrink-0 items-center gap-2 text-base text-[color:var(--ink-muted)] hover:text-[color:var(--ink)] md:inline-flex"
        >
          All projects
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>

      <ul className="mt-10 grid gap-4 md:mt-14 md:gap-3">
        {featured.map((project, i) => (
          <motion.li
            key={project.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ type: "spring", bounce: 0, duration: 0.7, delay: 0.08 * (i + 1) }}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="press group grid gap-x-10 gap-y-3 rounded-2xl bg-[color:var(--bg-elevated)] px-6 py-8 hover:bg-[color:var(--surface)] md:grid-cols-[1fr_auto] md:px-10 md:py-12 press-soft"
            >
              <span className="text-display text-4xl leading-[1.02] text-[color:var(--ink)] md:text-6xl">
                {project.title}
              </span>
              <ArrowUpRight className="hidden h-7 w-7 self-start text-[color:var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[color:var(--accent)] md:block" />
              <span className="max-w-[56ch] text-base leading-relaxed text-[color:var(--ink)] md:text-lg">
                {project.summary}
              </span>
              <span className="text-sm text-[color:var(--ink-muted)] md:col-span-2">
                {projectMeta(project)}
              </span>
            </Link>
          </motion.li>
        ))}
      </ul>

      <Link
        href="/projects"
        className="press mt-6 inline-flex items-center gap-2 text-base text-[color:var(--ink-muted)] hover:text-[color:var(--ink)] md:hidden"
      >
        All projects
        <ArrowUpRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
