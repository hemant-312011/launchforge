import { ArrowDown, Sparkles } from "lucide-react";

export default function HeroWorkspace() {
  return (
    <section className="mx-auto max-w-4xl text-center">
      <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-4 py-2 text-xs font-bold text-violet-700 dark:border-violet-400/20 dark:bg-violet-400/10 dark:text-violet-300">
        <Sparkles size={14} />
        MULTI-AGENT PRODUCT STUDIO
      </div>

      <h1 className="mt-7 text-5xl font-black tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-7xl dark:text-white">
        One idea.
        <br />
        <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-400 bg-clip-text text-transparent">
          An entire launch team.
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg dark:text-slate-400">
        LaunchForge turns a raw product idea into research, positioning,
        messaging and a launch strategy using a team of specialized AI agents.
      </p>

      <div className="mt-8 flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
        <ArrowDown size={14} />
        Describe your product below
      </div>
    </section>
  );
}
