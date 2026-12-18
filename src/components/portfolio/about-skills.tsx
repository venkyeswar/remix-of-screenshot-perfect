import { Compass, Heart, MapPin, Rocket, Sparkles } from "lucide-react";
import type { CSSProperties } from "react";

import { profile, skillGroups, stats, type SkillGroup } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

import { Counter, Reveal, SectionHeading, Tilt, useInView } from "./effects";

const values = [
  { icon: Heart, title: "Passion", text: profile.passion },
  { icon: Rocket, title: "Mission", text: profile.mission },
  { icon: Compass, title: "Vision", text: profile.vision },
] as const;

export function About() {
  return (
    <section id="about" className="relative px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About me" title="Engineer with a" accent="designer's eye" />
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <Reveal>
            <Tilt>
              <article className="glass glow-card rounded-3xl p-8 text-center">
                <div className="relative mx-auto mb-6 h-36 w-36">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background:
                        "conic-gradient(from var(--angle), var(--neon-cyan), var(--neon-purple), var(--neon-blue), var(--neon-cyan))",
                      animation: "spin-angle 6s linear infinite",
                    }}
                  />
                  <div className="absolute inset-[3px] flex items-center justify-center rounded-full bg-surface text-4xl font-extrabold">
                    <span className="text-gradient">PC</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold">{profile.name}</h3>
                <p className="mt-1 font-medium text-neon-cyan">Frontend Engineer · Web Developer</p>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> {profile.location}
                </p>
                <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-border pt-6">
                  {stats.map((s) => (
                    <div key={s.label}>
                      <dd className="text-3xl font-bold text-gradient">
                        <Counter to={s.value} suffix={s.suffix} />
                      </dd>
                      <dt className="mt-1 text-xs leading-tight text-muted-foreground">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              </article>
            </Tilt>
          </Reveal>

          <div className="grid gap-6">
            <Reveal delay={100}>
              <div className="glass rounded-3xl p-8">
                <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-neon-purple">
                  <Sparkles className="h-4 w-4" aria-hidden="true" /> Professional summary
                </p>
                <p className="text-base leading-8 text-muted-foreground md:text-lg">{profile.summary}</p>
              </div>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-3">
              {values.map(({ icon: Icon, title, text }, i) => (
                <Reveal key={title} delay={150 + i * 100}>
                  <div className="group glass glow-card h-full rounded-2xl p-6">
                    <Icon
                      className="mb-4 h-7 w-7 text-neon-cyan transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <h3 className="mb-2 text-lg font-semibold">{title}</h3>
                    <p className="text-sm leading-6 text-muted-foreground">{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const toneVar: Record<SkillGroup["tone"], string> = {
  cyan: "var(--neon-cyan)",
  purple: "var(--neon-purple)",
  blue: "var(--neon-blue)",
  magenta: "var(--neon-magenta)",
};

function SkillCard({ group, wide }: { group: SkillGroup; wide?: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2);
  const tone = toneVar[group.tone];
  return (
    <div
      ref={ref}
      className={cn("glass glow-card h-full rounded-3xl p-6 md:p-7", wide && "md:col-span-2")}
      style={{ "--tone": tone } as CSSProperties}
    >
      <div className="mb-6 flex items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">{group.category}</h3>
        <span
          className="chip"
          style={{ borderColor: "color-mix(in oklab, var(--tone) 50%, transparent)", color: "var(--tone)" }}
        >
          {group.skills.length} skills
        </span>
      </div>
      <ul className={cn("grid gap-x-8 gap-y-4", wide && "sm:grid-cols-2 lg:grid-cols-3")}>
        {group.skills.map((skill, i) => (
          <li key={skill.name} className="group/skill">
            <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
              <span className="flex min-w-0 items-center gap-2.5 font-medium">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[0.62rem] font-bold uppercase transition-transform duration-500 group-hover/skill:rotate-[360deg]"
                  style={{
                    background: "color-mix(in oklab, var(--tone) 16%, transparent)",
                    color: "var(--tone)",
                    boxShadow: "0 0 14px -6px var(--tone)",
                  }}
                >
                  {skill.name.replace(/[^A-Za-z]/g, "").slice(0, 2)}
                </span>
                <span className="truncate">{skill.name}</span>
              </span>
              <span className="tabular-nums text-xs text-muted-foreground">{skill.level}%</span>
            </div>
            <div
              className="h-1.5 overflow-hidden rounded-full bg-secondary"
              role="progressbar"
              aria-label={`${skill.name} proficiency`}
              aria-valuenow={skill.level}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full transition-[width] duration-1000 ease-out"
                style={{
                  width: inView ? `${skill.level}%` : "0%",
                  transitionDelay: `${i * 70}ms`,
                  background: "linear-gradient(90deg, var(--tone), var(--neon-purple))",
                  boxShadow: "0 0 12px -2px var(--tone)",
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative bg-surface/50 px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="The stack I"
          accent="build with"
          subtitle="From pixel-perfect interfaces to the APIs and tooling behind them."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((g, i) => {
            const wide = g.category === "Tools";
            return (
              <Reveal key={g.category} delay={i * 80} className={cn(wide && "md:col-span-2")}>
                <SkillCard group={g} wide={wide} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
