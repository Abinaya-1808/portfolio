import { BookOpen, GraduationCap, Languages, Sparkles, UserCheck } from "lucide-react";
import { education, personalInfo } from "../data/portfolioData";

export default function AboutEducation() {
  return (
    <section
      id="about"
      className="mx-auto flex min-h-[calc(100vh-4.25rem)] max-w-6xl scroll-mt-16 flex-col justify-center px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-10">
        <span className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
          01 / Background
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          About &amp; Education
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Personal Profile Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-[#0d1526]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
              <UserCheck className="h-3.5 w-3.5" />
              <span>Student Profile</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Building Practical AI &amp; Full-Stack Software
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-slate-800 dark:font-normal dark:text-slate-300">
              {personalInfo.intro}
            </p>
          </div>

          <div className="mt-6 space-y-4 border-t border-slate-200/80 pt-5 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-700 uppercase dark:font-semibold dark:text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-500" />
                <span>Core Strengths</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {["Problem Solving", "Team Collaboration", "Communication"].map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/70 dark:font-medium dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-700 uppercase dark:font-semibold dark:text-slate-400">
                <Languages className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-500" />
                <span>Languages</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {["English", "Tamil"].map((lang) => (
                  <span
                    key={lang}
                    className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/70 dark:font-medium dark:text-slate-300"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Education Timeline */}
        <div className="space-y-4 lg:col-span-7">
          {education.map((edu, idx) => (
            <div
              key={edu.degree}
              className="relative rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:border-sky-400/60 dark:border-slate-800 dark:bg-[#0d1526] dark:hover:border-sky-500/40"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      idx === 0
                        ? "bg-gradient-to-br from-sky-500 to-indigo-600 text-white"
                        : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-slate-950 sm:text-xl dark:font-bold dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-base font-semibold text-slate-800 dark:font-medium dark:text-slate-300">
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:font-normal dark:text-slate-400">
                      {edu.period}
                      {edu.status ? ` • ${edu.status}` : ""}
                      {edu.location ? ` • ${edu.location}` : ""}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-sky-500/25 bg-sky-500/10 px-3 py-1.5 text-right">
                  <span className="block text-[10px] font-semibold tracking-wider text-sky-700 uppercase dark:text-sky-300">
                    {edu.scoreLabel}
                  </span>
                  <span className="font-display text-sm font-bold text-sky-700 dark:text-sky-300">
                    {edu.scoreValue}
                  </span>
                </div>
              </div>

              {edu.coursework && (
                <div className="mt-4 border-t border-slate-200/80 pt-3.5 dark:border-slate-800">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:font-semibold dark:text-slate-400">
                    <BookOpen className="h-3.5 w-3.5 text-sky-600 dark:text-sky-500" />
                    <span>Relevant Coursework</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="rounded-md border border-slate-300/80 bg-slate-100 px-3 py-1 font-mono text-xs font-semibold text-slate-900 sm:text-sm dark:border-transparent dark:bg-slate-900 dark:font-normal dark:text-slate-300"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

