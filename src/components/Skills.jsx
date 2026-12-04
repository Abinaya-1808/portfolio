import {
  Brain,
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { skillCategories } from "../data/portfolioData";

const iconMap = {
  "Programming Languages": Code2,
  "Frontend Development": Layout,
  "Backend Development": Server,
  "AI & Machine Learning": Brain,
  "Database Technologies": Database,
  "Cloud & Core CS": Cloud,
  "Tools & Platforms": Wrench,
  "Soft Skills & Languages": Sparkles,
};

const accentMap = {
  sky: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
  indigo: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20",
  emerald: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  violet: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
  amber: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  cyan: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  rose: "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20",
  teal: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20",
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="flex min-h-[calc(100vh-4.25rem)] scroll-mt-16 flex-col justify-center border-y border-slate-200/70 bg-slate-50/70 py-16 sm:py-20 dark:border-slate-800/70 dark:bg-[#080f1e]/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
              02 / Technical Arsenal
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
              Skills &amp; Technologies
            </h2>
          </div>
          <p className="max-w-md text-base font-medium text-slate-700 dark:font-normal dark:text-slate-400">
            Full-stack engineering paired with AI/ML foundations, cloud platforms, and Data Structures &amp; Algorithms.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((group) => {
            const Icon = iconMap[group.title] || Code2;
            const iconStyle = accentMap[group.accent] || accentMap.sky;
            return (
              <div
                key={group.title}
                className="flex flex-col rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-400/60 hover:shadow-md dark:border-slate-800 dark:bg-[#0d1526] dark:hover:border-sky-500/40"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${iconStyle}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-extrabold text-slate-950 dark:font-bold dark:text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-900/90 dark:font-medium dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

