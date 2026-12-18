import { ArrowRight, Download, Github, Linkedin, Mail, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { profile } from "@/lib/portfolio-data";

import { GlowButton, Particles } from "./effects";

export function Hero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Start rotating only for visitors who have not asked for reduced motion.
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2800);
    return () => window.clearInterval(id);
  }, [playing]);

  // Mouse parallax for the background lights.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty("--mx", ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3));
        el.style.setProperty("--my", ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3));
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const role = profile.roles[index] ?? profile.roles[0];
  const tagline = profile.taglines[index] ?? profile.taglines[0];

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-svh items-center overflow-hidden px-4 pb-24 pt-28"
      aria-label="Introduction"
    >
      {/* Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--surface),var(--background)_70%)]" />
        <div
          className="blob left-[-10%] top-[5%] h-[34rem] w-[34rem] bg-neon-purple"
          style={{ transform: "translate(calc(var(--mx,0) * 40px), calc(var(--my,0) * 30px))" }}
        />
        <div
          className="blob right-[-8%] top-[25%] h-[30rem] w-[30rem] bg-neon-cyan"
          style={{ transform: "translate(calc(var(--mx,0) * -50px), calc(var(--my,0) * -35px))" }}
        />
        <div
          className="blob bottom-[-15%] left-[30%] h-[26rem] w-[26rem] bg-neon-blue"
          style={{ transform: "translate(calc(var(--mx,0) * 25px), calc(var(--my,0) * -25px))" }}
        />
        <div className="grid-overlay absolute inset-0" />
        <div className="beam left-[18%]" />
        <div className="beam left-[62%]" style={{ animationDelay: "-2.5s" }} />
        <div className="beam left-[86%]" style={{ animationDelay: "-4.5s" }} />
        <Particles className="absolute inset-0" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div className="min-w-0">
          <p className="chip char-in mb-6" style={{ animationDelay: "1.1s" }}>
            <span className="h-2 w-2 rounded-full bg-neon-cyan shadow-[0_0_10px_var(--neon-cyan)]" />
            Frontend Engineer at FissionLabs
          </p>
          <h1 className="text-[clamp(3rem,11vw,8rem)] font-extrabold leading-[0.92] tracking-tight">
            <span className="char-in block" style={{ animationDelay: "1.2s" }}>
              {profile.firstName}
            </span>
            <span className="char-in block" style={{ animationDelay: "1.35s" }}>
              <span className="text-gradient">{profile.lastName}</span>
            </span>
          </h1>

          <div className="char-in mt-8 block" style={{ animationDelay: "1.55s" }}>
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-2xl font-semibold md:text-3xl" aria-live="off">
                <span key={role} className="word-swap inline-block text-neon-cyan">
                  {role}
                </span>
              </p>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause rotating text" : "Play rotating text"}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
              >
                {playing ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
            <p key={tagline} className="word-swap mt-3 max-w-xl text-lg font-light text-muted-foreground md:text-xl">
              {tagline}
            </p>
          </div>

          <div className="char-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: "1.7s" }}>
            <GlowButton href="#projects" variant="primary">
              View Projects <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </GlowButton>
            <GlowButton href={profile.resumeUrl} download={profile.resumeFile}>
              <Download className="h-4 w-4" aria-hidden="true" /> Download Resume
            </GlowButton>
            <GlowButton href="#contact">
              <Mail className="h-4 w-4" aria-hidden="true" /> Contact Me
            </GlowButton>
          </div>

          <ul className="char-in mt-10 flex gap-3" style={{ animationDelay: "1.85s" }}>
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

        {/* Floating code card */}
        <div className="char-in relative hidden lg:block" style={{ animationDelay: "1.6s" }} aria-hidden="true">
          <div className="glass float rounded-3xl p-5">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-neon-magenta" />
              <span className="h-3 w-3 rounded-full bg-neon-purple" />
              <span className="h-3 w-3 rounded-full bg-neon-cyan" />
              <span className="ml-auto text-xs text-muted-foreground">charan.ts</span>
            </div>
            <pre className="overflow-hidden font-mono text-[0.82rem] leading-7">
              <code>
                <span className="text-neon-purple">const</span> engineer = {"{"}
                {"\n"}  name: <span className="text-neon-cyan">"Popuri Charan"</span>,
                {"\n"}  role: <span className="text-neon-cyan">"Frontend Engineer"</span>,
                {"\n"}  stack: [<span className="text-neon-cyan">"React"</span>, <span className="text-neon-cyan">"Redux"</span>,
                {"\n"}          <span className="text-neon-cyan">"TypeScript"</span>, <span className="text-neon-cyan">"Node"</span>],
                {"\n"}  client: <span className="text-neon-cyan">"Johnson & Johnson"</span>,
                {"\n"}  ships: <span className="text-neon-magenta">true</span>,
                {"\n"}{"}"};
              </code>
            </pre>
          </div>
          <div className="glass float absolute -bottom-10 -left-10 rounded-2xl px-5 py-4" style={{ animationDelay: "-3s" }}>
            <p className="text-3xl font-bold text-gradient">2 yrs</p>
            <p className="text-xs text-muted-foreground">building for the web</p>
          </div>
          <div className="glass float absolute -right-4 -top-8 rounded-2xl px-4 py-3" style={{ animationDelay: "-5s" }}>
            <p className="text-sm font-semibold">React · Redux · Jest</p>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-muted-foreground/50 pt-2">
          <span className="h-2 w-1 rounded-full bg-neon-cyan" style={{ animation: "scroll-dot 1.8s ease-in-out infinite" }} />
        </span>
        Scroll
      </a>
    </section>
  );
}
