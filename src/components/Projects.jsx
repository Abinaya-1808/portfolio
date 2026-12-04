import { useState } from "react";
import {
  Bot,
  Code2,
  ExternalLink,
  Eye,
  Github,
  Images,
  Sparkles,
} from "lucide-react";
import { projects } from "../data/portfolioData";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="mx-auto min-h-[calc(100vh-4.25rem)] max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
            03 / Featured Work
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Projects Showcase
          </h2>
        </div>
        <p className="max-w-md text-base font-medium text-slate-700 dark:font-normal dark:text-slate-400">
          Production-deployed web platforms and AI applications. Click any project to inspect full details and screenshot walkthroughs.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {projects.map((project) => {
          const hasShots = project.screenshots && project.screenshots.length > 0;
          return (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-sky-400/70 hover:shadow-xl dark:border-slate-800 dark:bg-[#0d1526] dark:hover:border-sky-500/50"
            >
              {/* Preview Visual */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200/80 bg-slate-950 dark:border-slate-800">
                {hasShots ? (
                  <>
                    <img
                      src={project.coverImage || project.screenshots[0].src}
                      alt={project.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/85 px-2.5 py-1.5 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-sky-500"
                    >
                      <Images className="h-3.5 w-3.5" />
                      <span>{project.screenshots.length} Screenshots</span>
                    </button>
                  </>
                ) : (
                  <div className="flex h-full flex-col justify-between bg-gradient-to-br from-slate-900 via-[#0f1a33] to-indigo-950 p-5 text-slate-200">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 font-mono text-[11px] text-indigo-300">
                        <Bot className="h-3.5 w-3.5" />
                        Gemini AI + OpenAI
                      </span>
                      <Code2 className="h-5 w-5 text-sky-400" />
                    </div>
                    <div className="space-y-1.5 font-mono text-[11px]">
                      <div className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 text-rose-300">
                        Syntax &amp; Runtime Error Detection
                      </div>
                      <div className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 text-sky-300">
                        Progressive Hints + Before/After Diff
                      </div>
                      <div className="rounded-lg border border-slate-700/80 bg-slate-950/70 px-3 py-1.5 text-emerald-300">
                        Monaco Editor + Recharts Analytics
                      </div>
                    </div>
                  </div>
                )}

                {project.liveUrl && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 text-[11px] font-semibold text-white shadow">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Live
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-sky-600 uppercase dark:text-sky-400">
                    <Sparkles className="h-3 w-3" />
                    {project.badge}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {project.title}
                </h3>

                <p className="mt-2.5 line-clamp-3 text-base font-medium leading-relaxed text-slate-800 dark:font-normal dark:text-slate-300">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 font-mono text-xs font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:font-normal dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 6 && (
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      +{project.techStack.length - 6} more
                    </span>
                  )}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-600 dark:bg-slate-800 dark:hover:bg-sky-600"
                  >
                    <Eye className="h-4 w-4" />
                    <span>{hasShots ? "Gallery & Details" : "Details"}</span>
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live demo of ${project.title}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-500/40 bg-sky-500/10 px-3.5 py-2.5 text-sm font-semibold text-sky-700 transition-colors hover:bg-sky-500 hover:text-white dark:text-sky-300"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live</span>
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 transition-colors hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

