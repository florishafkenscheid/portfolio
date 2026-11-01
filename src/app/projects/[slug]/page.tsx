import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/github";
import { pageMetadata } from "@/lib/metadata";
import { projectMeta } from "@/lib/utils";
import { Arrive } from "@/components/motion/arrive";
import { getProjectBySlug, listProjects } from "@/server/repositories/projects";
import { ensureSeeded } from "@/server/seed";

type Params = { slug: string };

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  ensureSeeded();
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} · Floris Hafkenscheid`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    type: "article",
  });
}

const NARRATIVE_BLOCKS = [
  { key: "what", title: "What it is" },
  { key: "why", title: "Why it exists" },
  { key: "how", title: "How it works" },
] as const;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  ensureSeeded();
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const allSorted = listProjects();
  const idx = allSorted.findIndex((p) => p.slug === project.slug);
  const prev = idx > 0 ? allSorted[idx - 1] : null;
  const next = idx < allSorted.length - 1 ? allSorted[idx + 1] : null;

  return (
    <article className="relative mx-auto max-w-[1400px] px-6 md:px-10">
      <header className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h1
            className="text-display text-[clamp(3rem,9vw,8rem)] leading-[0.92] tracking-[-0.04em] text-[color:var(--ink)]"
            style={{ fontVariationSettings: '"opsz" 144' }}
          >
            {project.title}
          </h1>
          <Arrive step={1}>
            <p className="mt-8 max-w-[48ch] text-lg leading-snug text-[color:var(--ink)] sm:text-xl lg:text-2xl">
              {project.summary}
            </p>
            <p className="mt-4 text-base text-[color:var(--ink-muted)]">
              {projectMeta(project)}
            </p>
          </Arrive>
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <Arrive step={2} className="flex flex-wrap gap-3 lg:flex-col lg:items-end">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="press inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] px-5 py-3 text-base font-medium text-[color:var(--bg)]"
              >
                Open the live site
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className={
                  project.liveUrl
                    ? "press inline-flex items-center gap-2 rounded-full bg-[color:var(--surface)] px-5 py-3 text-base text-[color:var(--ink)] hover:bg-[color:var(--accent-soft)]"
                    : "press inline-flex items-center gap-2 rounded-full bg-[color:var(--ink)] px-5 py-3 text-base font-medium text-[color:var(--bg)]"
                }
              >
                <GithubIcon className="h-4 w-4" />
                View the source
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </Arrive>
        )}
      </header>

      {project.image && (
        <Arrive step={3} className="mt-16 md:mt-20">
        <figure className="overflow-hidden rounded-2xl bg-[color:var(--bg-elevated)]">
          <Image
            src={project.image}
            alt={`Code excerpt from ${project.title}`}
            width={0}
            height={0}
            sizes="(min-width: 1400px) 1320px, 100vw"
            preload
            className="h-auto w-full"
          />
        </figure>
        </Arrive>
      )}

      <div className="mt-24 grid gap-20 md:mt-36 md:gap-28">
        {NARRATIVE_BLOCKS.map((block, i) => (
          <section
            key={block.key}
            className="grid gap-6 md:grid-cols-12 md:gap-x-10"
          >
            <Arrive className="md:col-span-4">
              <h2 className="text-display text-4xl leading-[1.05] md:text-5xl">
                {block.title}
              </h2>
            </Arrive>
            <Arrive step={1} className="md:col-span-8">
              <NarrativeBody
                text={project.narrative[block.key]}
                dropCap={i === 0}
              />
            </Arrive>
          </section>
        ))}
      </div>

      <nav
        aria-label="More projects"
        className="mt-32 grid gap-2 md:mt-44 md:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/projects/${prev.slug}`}
            className="press group flex items-center gap-5 rounded-2xl bg-[color:var(--bg-elevated)] px-6 py-6 hover:bg-[color:var(--surface)] press-soft"
          >
            <ArrowLeft className="h-5 w-5 shrink-0 text-[color:var(--ink-muted)] transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span className="flex flex-col">
              <span className="text-sm text-[color:var(--ink-muted)]">Previous</span>
              <span className="text-display text-2xl tracking-[-0.015em]">{prev.title}</span>
            </span>
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="press group flex items-center justify-between gap-5 rounded-2xl bg-[color:var(--bg-elevated)] px-6 py-6 hover:bg-[color:var(--surface)] md:text-right press-soft"
          >
            <span className="flex flex-1 flex-col md:items-end">
              <span className="text-sm text-[color:var(--ink-muted)]">Next</span>
              <span className="text-display text-2xl tracking-[-0.015em]">{next.title}</span>
            </span>
            <ArrowRight className="h-5 w-5 shrink-0 text-[color:var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[color:var(--accent)]" />
          </Link>
        ) : (
          <div className="hidden md:block" />
        )}
      </nav>
    </article>
  );
}

type NarrativeSegment =
  | { kind: "text"; text: string }
  | { kind: "list"; items: string[] };

/** Splits a narrative into paragraphs and `> `-prefixed list runs. */
function parseNarrative(text: string): NarrativeSegment[] {
  const segments: NarrativeSegment[] = [];
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const last = segments.at(-1);
    if (trimmed.startsWith(">")) {
      const item = trimmed.replace(/^>\s*/, "");
      if (last?.kind === "list") last.items.push(item);
      else segments.push({ kind: "list", items: [item] });
    } else {
      segments.push({ kind: "text", text: trimmed });
    }
  }
  return segments;
}

function NarrativeBody({ text, dropCap }: { text: string; dropCap: boolean }) {
  const segments = parseNarrative(text);
  return (
    <div className="flex max-w-[62ch] flex-col gap-6">
      {segments.map((segment, i) =>
        segment.kind === "text" ? (
          <p
            key={i}
            className="text-lg leading-relaxed text-[color:var(--ink)] md:text-xl"
          >
            {dropCap && i === 0 ? (
              <>
                <span
                  className="float-left mr-3 text-display text-[5rem] leading-[0.85] text-[color:var(--accent)]"
                  style={{ fontVariationSettings: '"opsz" 144' }}
                >
                  {segment.text.charAt(0)}
                </span>
                {segment.text.slice(1)}
              </>
            ) : (
              segment.text
            )}
          </p>
        ) : (
          <ul key={i} className="grid gap-2">
            {segment.items.map((item) => (
              <li
                key={item}
                className="rounded-xl bg-[color:var(--bg-elevated)] px-5 py-4 text-base leading-relaxed text-[color:var(--ink)] md:text-lg"
              >
                {item}
              </li>
            ))}
          </ul>
        ),
      )}
    </div>
  );
}
