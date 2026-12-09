import { BookOpen, GraduationCap, Languages, Sparkles, UserCheck } from "lucide-react";
import { education, personalInfo } from "../data/portfolioData";

export default function AboutEducation() {
  return (
    <section
      id="about"
      className="mx-auto flex min-h-[calc(100vh-4.25rem)] max-w-6xl scroll-mt-16 flex-col justify-center px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-10">
        <span className="inline-block rounded-md border border-[#E8DADD] bg-[#F8F3F4] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#5B1020] uppercase dark:border-[#5B1020]/60 dark:bg-[#160609] dark:text-[#F5F0F1]">
          01 / Background
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#160609] sm:text-4xl dark:text-[#FFFFFF]">
          About &amp; Education
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Personal Profile Card */}
        <div className="surface-card flex flex-col justify-between rounded-2xl border p-6 shadow-sm lg:col-span-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#E8DADD] bg-[#F8F3F4] px-3 py-1 text-xs font-bold text-[#5B1020] dark:border-[#5B1020]/60 dark:bg-[#080808] dark:text-[#F5F0F1]">
              <UserCheck className="h-3.5 w-3.5 text-[#5B1020] dark:text-[#8E263D]" />
              <span>Student Profile</span>
            </div>
            <h3 className="mt-4 font-display text-2xl font-bold text-[#160609] dark:text-[#FFFFFF]">
              Building Practical AI &amp; Full-Stack Software
            </h3>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#51464A] dark:font-normal dark:text-[#F5F0F1]">
              {personalInfo.intro}
            </p>
          </div>

          <div className="mt-6 space-y-4 border-t border-[#E8DADD] pt-5 dark:border-[#350B16]">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#51464A] uppercase dark:text-[#A9A1A3]">
                <Sparkles className="h-3.5 w-3.5 text-[#5B1020] dark:text-[#8E263D]" />
                <span>Core Strengths</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {["Problem Solving", "Team Collaboration", "Communication"].map((item) => (
                  <span
                    key={item}
                    className="surface-inner rounded-lg border px-3 py-1.5 text-sm font-semibold text-[#160609] dark:font-medium dark:text-[#F5F0F1]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#51464A] uppercase dark:text-[#A9A1A3]">
                <Languages className="h-3.5 w-3.5 text-[#5B1020] dark:text-[#8E263D]" />
                <span>Languages</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {["English", "Tamil"].map((lang) => (
                  <span
                    key={lang}
                    className="surface-inner rounded-lg border px-3 py-1.5 text-sm font-semibold text-[#160609] dark:font-medium dark:text-[#F5F0F1]"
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
              className="surface-card relative rounded-2xl border p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      idx === 0
                        ? "bg-gradient-to-br from-[#350B16] via-[#5B1020] to-[#8E263D] text-[#FFFFFF]"
                        : "border border-[#E8DADD] bg-[#F8F3F4] text-[#5B1020] dark:border-[#350B16] dark:bg-[#080808] dark:text-[#F5F0F1]"
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-[#160609] sm:text-xl dark:font-bold dark:text-[#FFFFFF]">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 text-base font-semibold text-[#51464A] dark:font-medium dark:text-[#F5F0F1]">
                      {edu.institution}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
                      {edu.period}
                      {edu.status ? ` • ${edu.status}` : ""}
                      {edu.location ? ` • ${edu.location}` : ""}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#5B1020]/30 bg-[#F8F3F4] px-3 py-1.5 text-right dark:border-[#8E263D]/50 dark:bg-[#350B16]/70">
                  <span className="block text-[10px] font-bold tracking-wider text-[#5B1020] uppercase dark:text-[#F5F0F1]">
                    {edu.scoreLabel}
                  </span>
                  <span className="font-display text-sm font-bold text-[#160609] dark:text-[#FFFFFF]">
                    {edu.scoreValue}
                  </span>
                </div>
              </div>

              {edu.coursework && (
                <div className="mt-4 border-t border-[#E8DADD] pt-3.5 dark:border-[#350B16]">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#51464A] dark:font-semibold dark:text-[#A9A1A3]">
                    <BookOpen className="h-3.5 w-3.5 text-[#5B1020] dark:text-[#8E263D]" />
                    <span>Relevant Coursework</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="surface-inner rounded-md border px-3 py-1 font-mono text-xs font-semibold text-[#160609] sm:text-sm dark:font-normal dark:text-[#F5F0F1]"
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
