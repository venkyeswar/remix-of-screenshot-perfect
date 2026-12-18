import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navLinks } from "@/lib/portfolio-data";
import { cn } from "@/lib/utils";

import { ThemeSwitcher } from "./theme-switcher";

export function Logo() {
  return (
    <span className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-neon-cyan/40 bg-surface text-sm font-bold tracking-wider shadow-[0_0_20px_-6px_var(--neon-cyan)]">
      <span className="text-gradient">PC</span>
    </span>
  );
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5 transition-all duration-500",
          scrolled || open ? "glass" : "border border-transparent",
        )}
      >
        <a href="#top" aria-label="Popuri Charan, back to top" className="flex items-center gap-3">
          <Logo />
          <span className="hidden text-sm font-semibold tracking-wide sm:inline">Popuri Charan</span>
        </a>
        <ul className="hidden items-center gap-6 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="link-underline pb-1 text-sm font-medium text-muted-foreground">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <button
            type="button"
            className="icon-btn glass lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {open ? (
        <ul id="mobile-menu" className="glass mx-auto mt-2 grid max-w-6xl gap-1 rounded-2xl p-3 lg:hidden">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-secondary"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}
