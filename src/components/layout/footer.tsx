const LINKS = [
  { href: "https://github.com/florishafkenscheid", label: "GitHub" },
  { href: "https://www.linkedin.com/in/florishafkenscheid/", label: "LinkedIn" },
  { href: "mailto:floris@hafkenscheid.com", label: "Email" },
] as const;

export function Footer() {
  return (
    <footer className="relative z-10 mt-40 px-6 pb-10 md:mt-56 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <p className="text-display text-3xl text-[color:var(--ink)] md:text-4xl">
          Floris Hafkenscheid
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[color:var(--ink-muted)]">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              className="press hover:text-[color:var(--ink)]"
            >
              {link.label}
            </a>
          ))}
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}
