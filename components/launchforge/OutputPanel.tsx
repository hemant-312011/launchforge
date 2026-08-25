import { ArrowUpRight, CheckCircle2, Target, Users, Zap } from "lucide-react";

import { LaunchResult } from "@/types";

type Props = {
  result: LaunchResult;
};

export default function OutputPanel({ result }: Props) {
  return (
    <section className="mt-8 space-y-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex items-center gap-2 text-violet-500">
            <Target size={17} />

            <span className="text-xs font-bold uppercase tracking-[0.18em]">
              Positioning
            </span>
          </div>

          <p className="mt-4 text-xl font-semibold leading-8 text-slate-900 dark:text-white">
            {result.positioning}
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.04]">
          <div className="flex items-center gap-2 text-cyan-500">
            <Users size={17} />

            <span className="text-xs font-bold uppercase tracking-[0.18em]">
              Target Audience
            </span>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {result.audience.map((item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-1.5 text-xs font-semibold text-cyan-700 dark:border-cyan-400/20 dark:bg-cyan-400/10 dark:text-cyan-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-violet-200/70 bg-gradient-to-br from-violet-50 via-white to-cyan-50 p-7 dark:border-white/10 dark:from-violet-950/30 dark:via-slate-950/30 dark:to-cyan-950/20">
        <div className="flex items-center gap-2 text-violet-500">
          <Zap size={17} />

          <span className="text-xs font-bold uppercase tracking-[0.18em]">
            Launch Message
          </span>
        </div>

        <h3 className="mt-4 max-w-3xl text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {result.headline}
        </h3>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {result.usp.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-white/70 p-4 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <CheckCircle2
                size={18}
                className="mt-0.5 shrink-0 text-emerald-500"
              />

              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 dark:border-white/10 dark:bg-white/[0.04]">
          <h3 className="font-bold text-slate-900 dark:text-white">
            Launch Strategy
          </h3>

          <div className="mt-5 space-y-3">
            {result.strategy.map((item, index) => (
              <div key={item} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-400/10 dark:text-violet-300">
                  {index + 1}
                </span>

                <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-orange-200/70 bg-orange-50/60 p-6 dark:border-orange-400/10 dark:bg-orange-400/[0.04]">
          <h3 className="font-bold text-orange-700 dark:text-orange-300">
            Risks to Watch
          </h3>

          <div className="mt-5 space-y-3">
            {result.risks.map((item) => (
              <div key={item} className="flex items-start gap-3">
                <ArrowUpRight
                  size={17}
                  className="mt-0.5 shrink-0 text-orange-500"
                />

                <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
