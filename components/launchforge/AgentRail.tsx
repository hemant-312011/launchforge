"use client";

import { Check, Circle, LoaderCircle } from "lucide-react";

import { Agent } from "@/types";

type Props = {
  agents: Agent[];
};

export default function AgentRail({ agents }: Props) {
  return (
    <aside className="w-full shrink-0 lg:w-72">
      <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-5 shadow-xl shadow-violet-500/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-500">
            Agent Team
          </p>

          <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
            Your launch crew
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Specialized agents working together.
          </p>
        </div>

        <div className="space-y-3">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="group rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 transition hover:-translate-y-0.5 hover:border-violet-300 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-violet-400/40"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-xs font-black text-white shadow-lg shadow-violet-500/20">
                  {agent.name[0]}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                    {agent.name}
                  </p>

                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {agent.role}
                  </p>
                </div>

                {agent.status === "working" && (
                  <LoaderCircle
                    size={16}
                    className="animate-spin text-cyan-500"
                  />
                )}

                {agent.status === "complete" && (
                  <Check size={16} className="text-emerald-500" />
                )}

                {agent.status === "idle" && (
                  <Circle
                    size={14}
                    className="text-slate-300 dark:text-slate-600"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
