"use client";

import { useState } from "react";

import { agents as initialAgents } from "@/lib/agents";
import { Agent, LaunchResult } from "@/types";

import AgentRail from "./AgentRail";
import OutputPanel from "./OutputPanel";
import ProductInput from "./ProductInput";

export default function LaunchWorkspace() {
  const [agents, setAgents] = useState<Agent[]>(initialAgents);

  const [result, setResult] = useState<LaunchResult | null>(null);

  const [loading, setLoading] = useState(false);

  async function launchStudio(idea: string) {
    setLoading(true);
    setResult(null);

    try {
      for (let index = 0; index < agents.length; index++) {
        setAgents((current) =>
          current.map((agent, agentIndex) => ({
            ...agent,
            status:
              agentIndex === index
                ? "working"
                : agentIndex < index
                  ? "complete"
                  : "idle",
          })),
        );

        await new Promise((resolve) => setTimeout(resolve, 700));

        setAgents((current) =>
          current.map((agent, agentIndex) => ({
            ...agent,
            status: agentIndex <= index ? "complete" : "idle",
          })),
        );
      }

      const response = await fetch("/api/launch", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error ?? "Failed to generate launch strategy.");
      }

      setResult(data.result);
    } catch (error) {
      console.error(error);
      window.alert(
        error instanceof Error
          ? error.message
          : "Launch generation failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-12 flex flex-col gap-8 lg:flex-row">
      <AgentRail agents={agents} />

      <main className="min-w-0 flex-1">
        <ProductInput onLaunch={launchStudio} loading={loading} />

        {!result && !loading && (
          <div className="mt-8 rounded-3xl border border-dashed border-slate-300/80 p-10 text-center dark:border-white/10">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
              Your launch blueprint will appear here.
            </p>
          </div>
        )}

        {loading && (
          <div className="mt-8 rounded-3xl border border-violet-200/70 bg-violet-50/50 p-10 text-center dark:border-violet-400/10 dark:bg-violet-400/[0.03]">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600 dark:border-violet-950 dark:border-t-violet-400" />

            <p className="mt-5 font-semibold text-slate-900 dark:text-white">
              Your AI team is working...
            </p>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Researching → Strategizing → Writing → Reviewing
            </p>
          </div>
        )}

        {result && <OutputPanel result={result} />}
      </main>
    </div>
  );
}
