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
  sky: "border-[#5B1020]/30 bg-[#F8F3F4] text-[#5B1020] dark:border-[#8E263D]/45 dark:bg-[#350B16]/70 dark:text-[#FFFFFF]",
  indigo: "border-[#E8DADD] bg-[#FFFFFF] text-[#160609] dark:border-[#350B16] dark:bg-[#080808] dark:text-[#F5F0F1]",
  emerald: "border-[#5B1020]/30 bg-[#F8F3F4] text-[#5B1020] dark:border-[#8E263D]/45 dark:bg-[#350B16]/70 dark:text-[#FFFFFF]",
  violet: "border-[#E8DADD] bg-[#FFFFFF] text-[#160609] dark:border-[#350B16] dark:bg-[#080808] dark:text-[#F5F0F1]",
  amber: "border-[#5B1020]/30 bg-[#F8F3F4] text-[#5B1020] dark:border-[#8E263D]/45 dark:bg-[#350B16]/70 dark:text-[#FFFFFF]",
  cyan: "border-[#E8DADD] bg-[#FFFFFF] text-[#160609] dark:border-[#350B16] dark:bg-[#080808] dark:text-[#F5F0F1]",
  rose: "border-[#5B1020]/30 bg-[#F8F3F4] text-[#5B1020] dark:border-[#8E263D]/45 dark:bg-[#350B16]/70 dark:text-[#FFFFFF]",
  teal: "border-[#E8DADD] bg-[#FFFFFF] text-[#160609] dark:border-[#350B16] dark:bg-[#080808] dark:text-[#F5F0F1]",
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-section-alt flex min-h-[calc(100vh-4.25rem)] scroll-mt-16 flex-col justify-center border-y py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-md border border-[#E8DADD] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#5B1020] uppercase dark:border-[#5B1020]/60 dark:bg-[#080808] dark:text-[#F5F0F1]">
              02 / Technical Arsenal
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#160609] sm:text-4xl dark:text-[#FFFFFF]">
              Skills &amp; Technologies
            </h2>
          </div>
          <p className="max-w-md text-base font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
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
                className="surface-card flex flex-col rounded-2xl border p-5 shadow-sm hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${iconStyle}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-base font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
                    {group.title}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="surface-inner rounded-lg border px-3 py-1.5 text-sm font-semibold text-[#160609] dark:font-medium dark:text-[#F5F0F1]"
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
