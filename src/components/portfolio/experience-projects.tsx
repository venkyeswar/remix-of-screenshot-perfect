import { Briefcase, CheckCircle2, ExternalLink, Github, GraduationCap, Lock } from "lucide-react";

import { education, experience, projectFilters, projects, type Project, type ProjectFilter } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

import { GlowButton, Reveal, SectionHeading, Tilt } from "./effects";

export function Experience() {
  return (
    <section id="experience" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Experience" title="Where I've" accent="shipped" />
        <div className="relative pl-10 md:pl-14">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-2 w-px bg-linear-to-b from-neon-cyan via-neon-purple to-transparent md:left-5"
          />
          <Reveal>
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-10 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-neon-cyan bg-background shadow-[0_0_18px_-2px_var(--neon-cyan)] md:-left-14 md:h-11 md:w-11"
              >
                <Briefcase className="h-3.5 w-3.5 text-neon-cyan md:h-5 md:w-5" />
              </span>
              <article className="glass glow-card rounded-3xl p-6 md:p-8">
                <p className="text-sm font-medium text-neon-cyan">{experience.period}</p>
                <h3 className="mt-1 text-2xl font-bold md:text-3xl">{experience.role}</h3>
                <p className="mt-1 text-lg text-muted-foreground">{experience.company}</p>
                <p className="mt-4">
                  <span className="chip">Client: {experience.client}</span>
                </p>
              </article>
            </div>
          </Reveal>

          {experience.projects.map((p, pi) => (
            <div key={p.name} className="relative mt-10">
              <Reveal>
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.05rem] top-2 h-3 w-3 rounded-full bg-neon-purple shadow-[0_0_14px_var(--neon-purple)] md:-left-[2.55rem]"
                />
                <h4 className="text-xl font-semibold">
                  Project: <span className="text-gradient">{p.name}</span>
                </h4>
              </Reveal>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {p.achievements.map((a, i) => (
                  <li key={a}>
                    <Reveal delay={i * 60 + pi * 40} className="h-full">
                      <div className="group glass glow-card flex h-full gap-3 rounded-2xl p-4">
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-neon-cyan transition-transform duration-500 group-hover:rotate-[360deg]"
                          aria-hidden="true"
                        />
                        <p className="text-sm leading-6 text-muted-foreground">{a}</p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const coverGradients = ["var(--gradient-cp)", "var(--gradient-pb)", "var(--gradient-bc)"] as const;

function ProjectCover({ title, index }: { title: string; index: number }) {
  const initials = title
    .split(/\s+/)
    .map((w) => w[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      aria-hidden="true"
      className="relative h-44 overflow-hidden rounded-2xl"
      style={{ background: coverGradients[index % coverGradients.length] }}
    >
      <div className="absolute inset-0 bg-background/55" />
      <div className="grid-overlay absolute inset-0 opacity-80" />
      <div className="absolute inset-x-5 bottom-0 top-6 rounded-t-xl border border-b-0 border-border bg-background/70 p-3 transition-transform duration-500 group-hover:-translate-y-2">
        <div className="mb-3 flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-neon-magenta" />
          <span className="h-2 w-2 rounded-full bg-neon-purple" />
          <span className="h-2 w-2 rounded-full bg-neon-cyan" />
        </div>
        <div className="grid grid-cols-[1fr_2fr] gap-3">
          <div className="space-y-2">
            <div className="h-2 rounded-full bg-neon-cyan/50" />
            <div className="h-2 w-2/3 rounded-full bg-muted-foreground/30" />
            <div className="h-2 w-4/5 rounded-full bg-muted-foreground/30" />
          </div>
          <div className="h-20 rounded-lg border border-border bg-linear-to-br from-neon-purple/30 to-neon-cyan/20" />
        </div>
      </div>
      <span className="absolute right-4 top-3 text-4xl font-extrabold text-foreground/90">{initials}</span>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Tilt max={5} className="h-full">
      <article className="group glass glow-card flex h-full flex-col rounded-3xl p-5">
        <ProjectCover title={project.title} index={index} />
        <div className="flex flex-1 flex-col px-1 pt-5">
          <h3 className="text-xl font-bold">{project.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-3 text-sm">
            <div>
              <dt className="font-semibold text-neon-magenta">Challenge</dt>
              <dd className="leading-6 text-muted-foreground">{project.challenge}</dd>
            </div>
            <div>
              <dt className="font-semibold text-neon-cyan">Solution</dt>
              <dd className="leading-6 text-muted-foreground">{project.solution}</dd>
            </div>
            <div>
              <dt className="font-semibold text-neon-purple">Features</dt>
              <dd>
                <ul className="mt-1 list-inside list-disc leading-6 text-muted-foreground marker:text-neon-purple">
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            {project.github ? (
              <GlowButton href={project.github} external className="px-4 py-2.5 text-sm">
                <Github className="h-4 w-4" aria-hidden="true" /> GitHub
              </GlowButton>
            ) : null}
            {project.live ? (
              <GlowButton href={project.live} external variant="primary" className="px-4 py-2.5 text-sm">
                <ExternalLink className="h-4 w-4" aria-hidden="true" /> Live Demo
              </GlowButton>
            ) : null}
            {project.note ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" /> {project.note}
              </span>
            ) : null}
          </div>
        </div>
      </article>
    </Tilt>
  );
}

export function Projects({ filter, onFilter }: { filter: ProjectFilter; onFilter: (f: ProjectFilter) => void }) {
  const shown = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));
  return (
    <section id="projects" className="relative bg-surface/50 px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected"
          accent="work"
          subtitle="Enterprise products and personal builds, with the problems they solved."
        />
        <Reveal>
          <div role="group" aria-label="Filter projects" className="mb-10 flex flex-wrap justify-center gap-2">
            {projectFilters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => onFilter(f)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5",
                  filter === f
                    ? "border-transparent bg-primary text-primary-foreground shadow-[0_0_22px_-6px_var(--neon-cyan)]"
                    : "border-border text-muted-foreground hover:border-neon-cyan hover:text-foreground",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>
        {shown.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2">
            {shown.map((p, i) => (
              <li key={p.title} className="animate-in fade-in zoom-in-95 duration-500">
                <ProjectCard project={p} index={i} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="glass mx-auto max-w-md rounded-2xl p-8 text-center text-muted-foreground">
            No {filter} projects to show yet.
          </p>
        )}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Education" title="Where it" accent="started" />
        <div className="relative pl-10 md:pl-14">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-3 top-2 w-px bg-linear-to-b from-neon-purple via-neon-blue to-transparent md:left-5"
          />
          {education.map((e) => (
            <Reveal key={e.degree}>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="float absolute -left-10 top-1 flex h-7 w-7 items-center justify-center rounded-full border border-neon-purple bg-background shadow-[0_0_18px_-2px_var(--neon-purple)] md:-left-14 md:h-11 md:w-11"
                >
                  <GraduationCap className="h-3.5 w-3.5 text-neon-purple md:h-5 md:w-5" />
                </span>
                <article className="glass glow-card rounded-3xl p-6 md:p-8">
                  <h3 className="text-2xl font-bold">{e.degree}</h3>
                  <p className="mt-1 text-lg text-muted-foreground">{e.university}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {e.achievements.map((a) => (
                      <li key={a} className="chip">
                        {a}
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
