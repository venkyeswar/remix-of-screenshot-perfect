import { ArrowUp, ArrowUpRight, Award, Clock, Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

import { articles, certifications, experience, mediumUrl, navLinks, profile, skillGroups } from "@/lib/portfolio-data";

import { GlowButton, Reveal, SampleChip, SectionHeading, Tilt } from "./effects";
import { Logo } from "./nav";

export function Certifications() {
  return (
    <section id="certifications" className="relative bg-surface/50 px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Certifications" title="Always" accent="learning" />
        <div className="mb-8 flex justify-center">
          <SampleChip />
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <li key={c.title}>
              <Reveal delay={i * 80} className="h-full">
                <Tilt className="h-full">
                  <article className="group glass glow-card flex h-full flex-col rounded-3xl p-5">
                    <div
                      aria-hidden="true"
                      className="relative mb-5 flex h-32 items-center justify-center overflow-hidden rounded-2xl border border-border bg-linear-to-br from-neon-purple/25 via-transparent to-neon-cyan/25"
                    >
                      <div className="grid-overlay absolute inset-0" />
                      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-neon-cyan bg-background text-lg font-bold shadow-[0_0_26px_-6px_var(--neon-cyan)] transition-transform duration-700 group-hover:rotate-[360deg]">
                        {c.code}
                      </span>
                      <Award className="absolute right-3 top-3 h-5 w-5 text-neon-magenta" />
                    </div>
                    <h3 className="text-base font-semibold leading-snug">{c.title}</h3>
                    <p className="mt-auto pt-3 text-sm text-muted-foreground">
                      {c.issuer} · {c.year}
                    </p>
                  </article>
                </Tilt>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Blog() {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a !== featured);
  return (
    <section id="blog" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Medium blog" title="Notes from the" accent="build" />
        <div className="mb-8 flex justify-center">
          <SampleChip label="Sample articles" />
        </div>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          {featured ? (
            <Reveal className="h-full">
              <a
                href={mediumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass glow-card flex h-full flex-col justify-between rounded-3xl p-7 md:p-9"
              >
                <div>
                  <span className="chip mb-5 border-neon-cyan/50 text-neon-cyan">Featured article</span>
                  <h3 className="text-2xl font-bold leading-tight md:text-3xl">{featured.title}</h3>
                  <p className="mt-4 leading-7 text-muted-foreground">{featured.excerpt}</p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {featured.tags.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" aria-hidden="true" /> {featured.readTime}
                    <ArrowUpRight
                      className="ml-2 h-5 w-5 text-neon-cyan transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </Reveal>
          ) : null}
          <ul className="grid gap-4">
            {rest.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={i * 90}>
                  <a
                    href={mediumUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group glass glow-card block rounded-2xl p-5"
                  >
                    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                      <h3 className="min-w-0 font-semibold leading-snug">{a.title}</h3>
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-neon-cyan transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{a.excerpt}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      {a.tags.map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                      <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" /> {a.readTime}
                      </span>
                    </div>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Resume() {
  return (
    <section id="resume" className="relative bg-surface/50 px-4 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-neon-cyan">Resume</p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            The full story, <span className="text-gradient">on one page</span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-muted-foreground">
            Experience, projects and skills in a recruiter-friendly format, ready to share with your team.
          </p>
          <div className="mt-8">
            <GlowButton
              href={profile.resumeUrl}
              download={profile.resumeFile}
              variant="primary"
              className="px-8 py-5 text-lg"
            >
              <Download className="h-5 w-5" aria-hidden="true" /> Download Resume
            </GlowButton>
          </div>
        </Reveal>

        <Reveal delay={120} className="min-w-0">
          <Tilt max={4}>
            <article
              aria-label="Resume preview"
              className="glass glow-card mx-auto max-w-md rounded-3xl p-7 text-sm md:p-9"
            >
              <header className="border-b border-border pb-4">
                <h3 className="text-2xl font-bold tracking-wide">{profile.firstName} {profile.lastName}</h3>
                <p className="font-medium text-neon-cyan">Frontend Engineer · Web Developer</p>
                <p className="mt-2 break-words text-xs text-muted-foreground">
                  {profile.email} · {profile.phone}
                </p>
              </header>
              <div className="mt-4">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-neon-purple">Summary</h4>
                <p className="mt-1.5 line-clamp-4 leading-6 text-muted-foreground">{profile.summary}</p>
              </div>
              <div className="mt-4">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-neon-purple">Experience</h4>
                <p className="mt-1.5 font-semibold">
                  {experience.role} · {experience.company}
                </p>
                <p className="text-xs text-muted-foreground">
                  {experience.period} · Client: {experience.client}
                </p>
                <ul className="mt-2 list-inside list-disc space-y-1 text-muted-foreground marker:text-neon-cyan">
                  {experience.projects[0].achievements.slice(0, 3).map((a) => (
                    <li key={a} className="truncate">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4">
                <h4 className="text-xs font-semibold uppercase tracking-widest text-neon-purple">Skills</h4>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {skillGroups
                    .flatMap((g) => g.skills)
                    .slice(0, 12)
                    .map((s) => (
                      <li key={s.name} className="chip">
                        {s.name}
                      </li>
                    ))}
                </ul>
              </div>
            </article>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}

export const contactItems = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: Github, label: "GitHub", value: profile.githubLabel, href: profile.github },
  { icon: Linkedin, label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
  { icon: MapPin, label: "Location", value: profile.location, href: undefined },
] as const;

export function Footer() {
  return (
    <footer className="relative px-4 pb-10 pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="divider-animated mb-12" aria-hidden="true" />
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Logo />
              <span className="text-lg font-semibold">Popuri Charan</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
              Frontend Engineer building scalable, user-friendly web experiences.
            </p>
          </div>
          <nav aria-label="Quick links">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest">Quick links</h2>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline pb-0.5 text-muted-foreground">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest">Connect</h2>
            <ul className="flex gap-3">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="icon-btn glass">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="icon-btn glass">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} aria-label="Email" className="icon-btn glass">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">© 2026 Popuri Charan. All rights reserved.</p>
          <a href="#top" className="btn btn-outline px-4 py-2.5 text-sm">
            <ArrowUp className="h-4 w-4" aria-hidden="true" /> Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
