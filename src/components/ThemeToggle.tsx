"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";

declare global {
  interface Window {
    __weToggleTheme?: () => void;
  }
}

export function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (buttonRef.current) {
      buttonRef.current.dataset.hydrated = "1";
    }
  }, []);

  function toggleTheme() {
    if (typeof window.__weToggleTheme === "function") {
      window.__weToggleTheme();
      return;
    }
    const root = document.documentElement;
    const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    root.style.colorScheme = next;
    try {
      window.localStorage.setItem("we-theme", next);
    } catch {
      // Ignore storage failures in restricted browsing contexts
    }
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      data-theme-toggle="1"
      onClick={toggleTheme}
      title="Switch color theme (Dark / Light)"
      aria-label="Switch color theme between dark indigo and light mode"
      className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-text transition-colors hover:border-brand/70 hover:bg-surface-2 cursor-pointer"
    >
      <span className="theme-when-dark items-center gap-1.5">
        <Moon className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
        <span>Dark</span>
      </span>
      <span className="theme-when-light items-center gap-1.5">
        <Sun className="h-3.5 w-3.5 text-live" aria-hidden="true" />
        <span>Light</span>
      </span>
    </button>
  );
}
