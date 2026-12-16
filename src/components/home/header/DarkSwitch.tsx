"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function DarkSwitch() {
  const { theme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Switch between light and night mode"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative flex cursor-pointer rounded-full border"
    >
      <span className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-primary transition-transform duration-300 motion-reduce:transition-none dark:translate-x-full" />
        <span className="relative px-3 py-1.5 text-primary-foreground transition-colors duration-300 dark:text-muted-foreground">
            <Sun size={15} />
        </span>
        <span className="relative px-3 py-1.5 text-muted-foreground transition-colors duration-300 dark:text-primary-foreground">
            <Moon size={15} />
        </span>
    </button>
  );
}