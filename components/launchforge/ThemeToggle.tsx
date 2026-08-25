"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <button
      onClick={() => setDark((value) => !value)}
      className="
        group flex h-10 items-center gap-2 rounded-full
        border border-violet-200
        bg-violet-50
        px-3
        text-violet-700
        shadow-sm
        backdrop-blur-xl
        transition
        hover:scale-105
        dark:border-violet-400/20
        dark:bg-violet-500/10
        dark:text-violet-200
      "
      aria-label="Toggle theme"
    >
      {dark ? <Moon size={16} /> : <Sun size={16} />}

      <span className="text-xs font-medium">{dark ? "Dark" : "Light"}</span>
    </button>
  );
}
