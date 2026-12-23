"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

const THEME_STORAGE_KEY = "theme";

export function ThemeToggle({ className }: { className?: string }) {
  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = !root.classList.contains("dark");

    root.classList.toggle("dark", isDark);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
      // Armazenamento indisponível: o tema ainda é aplicado nesta sessão.
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "relative inline-flex h-s-32 w-s-32 items-center justify-center rounded-md border border-border bg-background/60 text-foreground",
        "transition-colors duration-(--duration-state-change) ease-state-change",
        "hover:border-primary hover:text-primary",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <span className="sr-only dark:hidden">Ativar modo escuro</span>
      <span className="sr-only hidden dark:inline">Ativar modo claro</span>

      <Moon
        aria-hidden="true"
        className="absolute size-4 rotate-0 scale-100 opacity-100 transition-all duration-(--duration-surface-enter) ease-surface-enter dark:rotate-90 dark:scale-0 dark:opacity-0"
      />
      <Sun
        aria-hidden="true"
        className="absolute size-4 -rotate-90 scale-0 opacity-0 transition-all duration-(--duration-surface-enter) ease-surface-enter dark:rotate-0 dark:scale-100 dark:opacity-100"
      />
    </button>
  );
}
