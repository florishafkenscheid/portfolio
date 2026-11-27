import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Arrive } from "@/components/motion/arrive";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Info · Floris Hafkenscheid",
  description: "Background, tools, and what I’m working on right now.",
  path: "/info",
});

const FACTS: Array<{ label: string; value: string }> = [
  { label: "Based in", value: "Netherlands" },
  { label: "Graduated", value: "2026, cum laude" },
  { label: "Working with", value: "Rust · Python · SQL" },
  { label: "Curious about", value: "Compilers · Game engines" },
  { label: "Off-screen", value: "Volleyball · Golf · Motorsports" },
  { label: "Speaks", value: "Dutch · German · English" },
  { label: "Open to", value: "Junior backend roles · Coffee" },
];

const TIMELINE = [
  {
    year: "2026",
    title: "Graduated, and stayed on at Impierce",
    detail:
      "Started at Impierce as an intern in April, working on their open-source Rust SSI agent: the authorization layer, credential reissuance, key management with AWS KMS and STACKIT, and event-store checks at startup. Graduated cum laude in October and stayed on part-time.",
  },
  {
    year: "2025",
    title: "BELT and a first internship",
    detail:
      "Released BELT, which has since passed 7,000 downloads. Interned at Stichting Examenkamer, building a Python scraper that checks data at a scale nobody could do by hand, and stayed on part-time.",
  },
  {
    year: "2024",
    title: "Software Development, and a real backend",
    detail:
      "Started the Software Development programme at Windesheim. Took over the backend of Sequoia, a Wynncraft guild of about 1,000 members: PostgreSQL, a REST API, a Discord bot and live WebSockets.",
  },
  {
    year: "2023",
    title: "Started writing tools instead of just using them",
    detail:
      "Started publishing plugins and small utilities on GitHub, Sharpfish among them, and other people started using them.",
  },
];

export default function InfoPage() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 md:px-10">
      <header className="border-b border-[color:var(--hairline)] pb-10">
        <p className="text-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--ink-subtle)]">
          §03 · About
        </p>
        <h1 className="mt-3 text-display text-5xl md:text-7xl">Hi, I&apos;m Floris.</h1>
      </header>

      {/* Bio — editorial 12-col with dropcap */}
      <div className="mt-16 grid gap-12 md:grid-cols-12">
        <Arrive as="section" step={1} aria-label="Facts" className="md:col-span-4">
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--hairline)]">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="grid grid-cols-[7rem_1fr] items-baseline gap-3 bg-[color:var(--bg-elevated)] px-5 py-4"
              >
                <dt className="text-mono text-[10px] uppercase tracking-[0.16em] text-[color:var(--ink-subtle)]">
                  {fact.label}
                </dt>
                <dd className="text-base text-[color:var(--ink)]">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Arrive>

        <Arrive className="md:col-span-8">
          <p className="max-w-[60ch] text-lg leading-relaxed text-[color:var(--ink)] md:text-xl">
            <span
              className="float-left mr-3 text-display text-[5rem] leading-[0.85] text-[color:var(--accent)]"
              style={{ fontVariationSettings: '"opsz" 144' }}
            >
              I
            </span>
            like knowing how things work all the way down. Most of what&apos;s
            on this site started because a tool I was using didn&apos;t quite
            fit, or because I wanted to see how something worked from the
            inside.
          </p>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-[color:var(--ink)] md:text-xl">
            I graduated cum laude in 2026 and I&apos;m looking for a
            full-time backend role, building reliable services in Rust or
            Python with people who care about getting the details right.
          </p>

          <Link
            href="/contact"
            className="press group mt-10 inline-flex items-center gap-3 rounded-full bg-[color:var(--ink)] px-6 py-3.5 text-base font-medium text-[color:var(--bg)]"
          >
            Get in touch
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Arrive>
      </div>

      {/* Timeline */}
      <section className="mt-32">
        <div className="border-b border-[color:var(--hairline)] pb-6">
          <p className="text-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--ink-subtle)]">
            Timeline
          </p>
          <h2 className="mt-2 text-display text-4xl md:text-5xl">A short history.</h2>
        </div>

        <ol className="mt-2 divide-y divide-[color:var(--hairline)]">
          {TIMELINE.map((entry) => (
            <Arrive
              as="li"
              key={entry.year}
              className="grid grid-cols-1 gap-3 py-10 md:grid-cols-[8rem_1fr] md:gap-12"
            >
              <span className="text-mono text-sm uppercase tracking-[0.16em] text-[color:var(--ink-subtle)]">
                {entry.year}
              </span>
              <div className="max-w-[60ch]">
                <h3 className="text-display text-3xl text-[color:var(--ink)]">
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
