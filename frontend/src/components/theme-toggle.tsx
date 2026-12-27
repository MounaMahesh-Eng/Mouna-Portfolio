"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect } from "react";

export function ThemeToggle() {
  useEffect(() => {
    const initial = window.localStorage.getItem("mouna-theme") === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = initial;
  }, []);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("mouna-theme", next);
  }

  return <button className="theme-toggle" type="button" onClick={toggleTheme}
    aria-label="Toggle color theme" title="Toggle color theme">
    <span className="sun-icon"><Sun size={16} aria-hidden="true" /></span>
    <span className="moon-icon"><Moon size={16} aria-hidden="true" /></span>
  </button>;
}
