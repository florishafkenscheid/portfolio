import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Arrive } from "@/components/motion/arrive";

export const metadata: Metadata = pageMetadata({
  title: "Info · Floris Hafkenscheid",
  description: "Background, tools, and what I’m working on right now.",
  path: "/info",
});

const FACTS: Array<{ label: string; value: string }> = [
  { label: "Based in", value: "Netherlands" },
  { label: "Graduated", value: "2026" },
  { label: "Working with", value: "Rust · Java · C#" },
  { label: "Curious about", value: "Compilers · ML systems · Game engines" },
  { label: "Off-screen", value: "Volleyball · Golf · Motorsports" },
  { label: "Open to", value: "Internships · Collaborations · Coffee" },
];

const TIMELINE = [
  {
    year: "2026",
    title: "Graduated",
    detail:
      "Finished my degree and started looking for work in systems and AI.",
  },
  {
    year: "2025",
    title: "First internship",
    detail:
      "Built backend services in a small team, and learned how much of the job is reading other people's code.",
  },
  {
    year: "2024",
    title: "First serious projects",
    detail:
      "BELT and Sharpfish became the main projects.",
  },
  {
    year: "2023",
    title: "Started writing tools instead of just using them",
    detail:
      "Started publishing plugins and small utilities on GitHub, and other people started using them.",
  },
];

export default function InfoPage() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 md:px-10">
      <h1 className="text-display text-6xl leading-[0.95] tracking-[-0.04em] md:text-8xl">
        Hi, I&apos;m Floris.
      </h1>

      <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-x-10">
        <Arrive step={1} className="lg:col-span-7">
          <p className="max-w-[56ch] text-xl leading-relaxed text-[color:var(--ink)] md:text-2xl md:leading-snug">
            I like knowing how things work all the way down. Most of what&apos;s
            on this site started because a tool I was using didn&apos;t quite
            fit, or because I wanted to see how something worked from the
            inside.
          </p>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-[color:var(--ink)] md:text-xl">
            I graduated in 2026 and I&apos;m looking for a place to do this
            work professionally, with people who care about getting the
            details right. Next, I want to work on AI and data systems.
          </p>

          <Link
            href="/contact"
            className="press group mt-10 inline-flex items-center gap-3 rounded-full bg-[color:var(--ink)] px-6 py-3.5 text-base font-medium text-[color:var(--bg)]"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Arrive>

        <Arrive as="section" step={2} className="lg:col-span-5" aria-label="Facts">
          <dl className="grid gap-5 rounded-2xl bg-[color:var(--bg-elevated)] p-6 md:p-8">
            {FACTS.map((fact) => (
              <div key={fact.label} className="grid gap-x-6 gap-y-0.5 sm:grid-cols-[8rem_1fr] sm:items-baseline">
                <dt className="text-sm text-[color:var(--ink-muted)]">{fact.label}</dt>
                <dd className="text-base text-[color:var(--ink)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Arrive>
      </div>

      <section className="mt-40 md:mt-56">
        <h2 className="text-display text-5xl md:text-7xl">A short history</h2>

        <ol className="mt-12 grid gap-12 md:mt-16 md:gap-16">
          {TIMELINE.map((entry) => (
            <Arrive
              as="li"
              key={entry.year}
              className="grid gap-2 md:grid-cols-12 md:gap-x-10"
            >
              <span
                className="text-display text-3xl tabular-nums text-[color:var(--ink-muted)] md:col-span-4 md:text-4xl"
                style={{ fontVariationSettings: '"opsz" 144' }}
              >
                {entry.year}
              </span>
              <div className="max-w-[56ch] md:col-span-8">
                <h3 className="text-display text-3xl tracking-[-0.015em] text-[color:var(--ink)]">
                  {entry.title}
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-[color:var(--ink)]">
                  {entry.detail}
                </p>
              </div>
            </Arrive>
          ))}
        </ol>
      </section>
    </section>
  );
}
