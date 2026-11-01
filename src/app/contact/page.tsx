import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { ContactForm } from "@/components/contact/contact-form";
import { Arrive } from "@/components/motion/arrive";

export const metadata: Metadata = pageMetadata({
  title: "Contact · Floris Hafkenscheid",
  description: "Send me a message about work, a collaboration, or anything else.",
  path: "/contact",
});

const LINK = "press text-lg text-[color:var(--ink)] hover:text-[color:var(--accent)]";

export default function ContactPage() {
  return (
    <section className="relative mx-auto max-w-[1400px] px-6 md:px-10">
      <header>
        <h1 className="text-display text-6xl leading-[0.95] tracking-[-0.04em] md:text-8xl">
          Say hello.
        </h1>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-[color:var(--ink)] md:text-xl">
          Whether it&apos;s about an internship, a collaboration or a question,
          I read every message.
        </p>
      </header>

      <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-12 lg:gap-x-10">
        <Arrive step={1} className="lg:col-span-7">
          <ContactForm />
        </Arrive>

        <Arrive as="section" step={2} className="lg:col-span-4 lg:col-start-9" aria-label="Other ways to reach me">
          <dl className="grid gap-8 rounded-2xl bg-[color:var(--bg-elevated)] p-6 md:p-8">
            <div>
              <dt className="text-sm text-[color:var(--ink-muted)]">Email</dt>
              <dd className="mt-1">
                <a href="mailto:floris@hafkenscheid.com" className={LINK}>
                  floris@hafkenscheid.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[color:var(--ink-muted)]">Elsewhere</dt>
              <dd className="mt-1 flex flex-col items-start gap-1">
                <a
                  href="https://github.com/florishafkenscheid"
                  target="_blank"
                  rel="noreferrer"
                  className={LINK}
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/florishafkenscheid/"
                  target="_blank"
                  rel="noreferrer"
                  className={LINK}
                >
                  LinkedIn
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-[color:var(--ink-muted)]">Response time</dt>
              <dd className="mt-1 text-lg text-[color:var(--ink)]">
                Usually within two working days.
              </dd>
            </div>
          </dl>
        </Arrive>
      </div>
    </section>
  );
}
