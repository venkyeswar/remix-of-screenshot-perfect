import { Moon, Sun, Zap } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

export const THEME_KEY = "pc-theme";
const themes = [
  { id: "dark", label: "Dark mode", icon: Moon },
  { id: "cyberpunk", label: "Cyberpunk mode", icon: Zap },
  { id: "light", label: "Light mode", icon: Sun },
] as const;
type ThemeId = (typeof themes)[number]["id"];

function applyTheme(id: ThemeId) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.dataset["theme"] = id;
  root.classList.toggle("dark", id !== "light");
  window.setTimeout(() => root.classList.remove("theme-switching"), 600);
}

export function ThemeSwitcher() {
  const [theme, setTheme] = useState<ThemeId>("cyberpunk");

  useEffect(() => {
    const current = document.documentElement.dataset["theme"];
    const match = themes.find((t) => t.id === current);
    if (match) setTheme(match.id);
  }, []);

  const choose = (id: ThemeId) => {
    setTheme(id);
    applyTheme(id);
    try {
      localStorage.setItem(THEME_KEY, id);
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <div role="group" aria-label="Colour theme" className="glass flex items-center gap-1 rounded-full p-1">
      {themes.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          aria-label={label}
          aria-pressed={theme === id}
          title={label}
          onClick={() => choose(id)}
          className={cn(
            "flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-all duration-300 hover:text-foreground",
            theme === id && "bg-primary text-primary-foreground shadow-[0_0_18px_-4px_var(--neon-cyan)] hover:text-primary-foreground",
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
