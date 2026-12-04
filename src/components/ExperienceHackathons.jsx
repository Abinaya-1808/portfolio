import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Github,
  MapPin,
  Trophy,
} from "lucide-react";
import { hackathons, internships } from "../data/portfolioData";
import ImageLightbox from "./ImageLightbox";

export default function ExperienceHackathons({ onNavigate }) {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section
      id="experience"
      className="min-h-[calc(100vh-4.25rem)] scroll-mt-16 border-y border-slate-200/70 bg-slate-50/70 py-16 sm:py-20 dark:border-slate-800/70 dark:bg-[#080f1e]/60"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
            04 / Experience &amp; Hackathons
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Internships &amp; Hackathons
          </h2>
        </div>

        {/* Internships */}
        <div
          className={
            internships.length === 1
              ? "grid gap-6"
              : "grid gap-6 lg:grid-cols-2"
          }
        >
          {internships.map((intern) => (
            <div
              key={`${intern.company}-${intern.role}`}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all hover:border-sky-400/60 dark:border-slate-800 dark:bg-[#0d1526]"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-slate-950 dark:font-bold dark:text-white">
                        {intern.role}
                      </h3>
                      <p className="text-base font-bold text-sky-700 dark:font-semibold dark:text-sky-400">
                        {intern.company}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-600/40 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:font-semibold dark:text-emerald-300">
                    {intern.mode}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-slate-700 dark:font-normal dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-sky-600 dark:text-sky-500" />
                    {intern.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-500" />
                    {intern.location}
                  </span>
                </div>

                <div className="mt-4 rounded-xl border border-slate-300/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <p className="text-sm font-bold text-slate-900 dark:font-semibold dark:text-slate-200">
                    Key Deliverable: {intern.projectHighlight}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {intern.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-300/80 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-slate-900 shadow-2xs dark:border-transparent dark:bg-slate-950 dark:font-normal dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-base font-medium text-slate-800 dark:font-normal dark:text-slate-300">
                  {intern.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                {intern.certificateImage && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: `${intern.role} — ${intern.company}`,
                        issuer: intern.certificateLabel,
                        date: intern.duration,
                        image: intern.certificateImage,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-slate-800 dark:hover:bg-sky-600"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>
                )}

                {intern.linkedProjectId && (
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate("projects")}
                    className="inline-flex items-center gap-1 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-700 hover:bg-sky-500 hover:text-white dark:text-sky-300"
                  >
                    <span>See FocusFlow in Projects</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Hackathons */}
        <h3 className="mt-12 mb-5 font-display text-xl font-bold text-slate-900 dark:text-white">
          Hackathons
        </h3>
        <div className="grid gap-6 md:grid-cols-2">
          {hackathons.map((hack) => (
            <div
              key={hack.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-[#0d1526]"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-extrabold text-slate-950 dark:font-bold dark:text-white">
                      {hack.title}
                    </h4>
                    <p className="mt-0.5 text-base font-semibold text-slate-800 dark:font-normal dark:text-slate-300">
                      {hack.organizer}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:font-normal dark:text-slate-400">
                      {hack.date}
                    </p>
                  </div>
                </div>

                {hack.rounds && (
                  <div className="mt-4 space-y-2">
                    {hack.rounds.map((r) => (
                      <div
                        key={r.label}
                        className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-900/70"
                      >
                        <div>
                          <span className="font-mono text-[11px] font-semibold text-sky-600 uppercase dark:text-sky-400">
                            {r.label}
                          </span>
                          <p className="text-sm font-semibold text-slate-900 dark:text-white">
                            {r.project}
                          </p>
                        </div>
                        <a
                          href={r.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Repo</span>
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {hack.certificateImage && (
                <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: hack.title,
                        issuer: hack.organizer,
                        date: hack.date,
                        image: hack.certificateImage,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-slate-800 dark:hover:bg-sky-600"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
}

