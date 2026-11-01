"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/github";
import type { Project } from "@/types/api";
import { projectMeta } from "@/lib/utils";
import { Arrive } from "@/components/motion/arrive";

export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section className="relative mx-auto max-w-[1400px] px-6 md:px-10">
      <header>
        <h1 className="text-display text-6xl leading-[0.95] tracking-[-0.04em] md:text-8xl">
          Projects
        </h1>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-[color:var(--ink)] md:text-xl">
          Things I&apos;ve built and worked on, each with what it does, why it
          exists and how it works.
        </p>
      </header>

      <ul className="mt-16 grid gap-6 md:mt-24 md:gap-2">
        {projects.map((project, i) => {
          const isDimmed = hovered !== null && hovered !== project.slug;
          return (
            <Arrive key={project.slug} step={i} as="li">
              <Link
                href={`/projects/${project.slug}`}
                onPointerEnter={() => setHovered(project.slug)}
                onPointerLeave={() => setHovered(null)}
                onFocus={() => setHovered(project.slug)}
                onBlur={() => setHovered(null)}
                className={`press group grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 rounded-2xl px-6 py-7 hover:bg-[color:var(--bg-elevated)] md:-mx-6 md:py-9 press-soft ${
                  isDimmed ? "opacity-45" : "opacity-100"
                }`}
              >
                <span
                  className="text-display text-3xl leading-[1.05] text-[color:var(--ink)] md:text-5xl"
                  style={{ fontVariationSettings: '"opsz" 144' }}
                >
                  {project.title}
                </span>
                <ArrowUpRight className="mt-1 h-5 w-5 text-[color:var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[color:var(--accent)] md:h-6 md:w-6" />
                <span className="col-span-2 max-w-[64ch] text-base leading-relaxed text-[color:var(--ink)]">
                  {project.summary}
                </span>
                <span className="col-span-2 text-sm text-[color:var(--ink-muted)]">
                  {projectMeta(project)}
                </span>
              </Link>
            </Arrive>
          );
        })}
      </ul>

      <a
        href="https://github.com/florishafkenscheid"
        target="_blank"
        rel="noreferrer"
        className="press mt-16 inline-flex items-center gap-2 text-base text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
      >
        <GithubIcon className="h-4 w-4" />
        More on GitHub
      </a>
    </section>
  );
}
