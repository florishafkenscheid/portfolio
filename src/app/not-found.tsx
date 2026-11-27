import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[1400px] flex-col items-start gap-8 px-6 py-32 md:px-10">
      <p className="text-mono text-[11px] uppercase tracking-[0.18em] text-[color:var(--ink-subtle)]">
        404 · Not found
      </p>
      <h1 className="text-display text-[clamp(4rem,14vw,10rem)] leading-[0.85] text-[color:var(--ink)]">
        Nothing
        <br />
        here.
      </h1>
      <p className="max-w-prose text-xl text-[color:var(--ink)]">
        This page doesn&apos;t exist, or it has moved.
      </p>
      <Link
        href="/"
        className="press inline-flex items-center gap-3 rounded-full bg-[color:var(--ink)] px-6 py-3.5 text-base font-medium text-[color:var(--bg)]"
      >
        Back to the home page
      </Link>
    </section>
  );
}
