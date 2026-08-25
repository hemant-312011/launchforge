"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { FormEvent, useState } from "react";

type Props = {
  onLaunch: (idea: string) => void;
  loading: boolean;
};

export default function ProductInput({ onLaunch, loading }: Props) {
  const [idea, setIdea] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!idea.trim() || loading) return;

    onLaunch(idea.trim());
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="relative overflow-hidden rounded-[2rem] border border-violet-200/70 bg-white/80 p-2 shadow-2xl shadow-violet-500/10 backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.05]">
        <div className="rounded-[1.5rem] bg-slate-50/80 p-5 dark:bg-slate-950/40">
          <div className="mb-3 flex items-center gap-2 text-violet-500">
            <Sparkles size={16} />

            <span className="text-xs font-bold uppercase tracking-[0.18em]">
              Product Idea
            </span>
          </div>

          <textarea
            value={idea}
            onChange={(event) => setIdea(event.target.value)}
            placeholder="Describe what you're building..."
            rows={5}
            className="w-full resize-none bg-transparent text-lg font-medium leading-8 text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-600"
          />

          <div className="mt-4 flex items-center justify-between">
            <p className="hidden text-xs text-slate-400 sm:block">
              One idea. Five AI specialists.
            </p>

            <button
              type="submit"
              disabled={!idea.trim() || loading}
              className="group ml-auto flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition hover:-translate-y-0.5 hover:shadow-violet-500/40 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {loading ? "Agents working..." : "Launch Studio"}

              <ArrowUpRight
                size={17}
                className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
