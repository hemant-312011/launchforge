import { Sparkles } from "lucide-react";

import GlowOrb from "@/components/ui/GlowOrb";

import HeroWorkspace from "@/components/launchforge/HeroWorkspace";
import LaunchWorkspace from "@/components/launchforge/LaunchWorkspace";
import ThemeToggle from "@/components/launchforge/ThemeToggle";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#faf9ff] text-slate-900 transition-colors dark:bg-[#080816] dark:text-white">
      <GlowOrb />

      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-6 sm:px-8">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-cyan-400 text-white shadow-lg shadow-violet-500/20">
              <Sparkles size={18} />
            </div>

            <div>
              <p className="text-sm font-black tracking-tight">LaunchForge</p>

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                AI Product Studio
              </p>
            </div>
          </div>

          <ThemeToggle />
        </header>

        <div className="mt-16 sm:mt-24">
          <HeroWorkspace />

          <LaunchWorkspace />
        </div>
      </div>
    </main>
  );
}
