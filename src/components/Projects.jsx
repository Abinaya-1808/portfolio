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
          <span className="inline-block rounded-md border border-[#E8DADD] bg-[#F8F3F4] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#5B1020] uppercase dark:border-[#5B1020]/60 dark:bg-[#160609] dark:text-[#F5F0F1]">
            03 / Featured Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#160609] sm:text-4xl dark:text-[#FFFFFF]">
            Projects Showcase
          </h2>
        </div>
        <p className="max-w-md text-base font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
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
              className="surface-card group flex flex-col overflow-hidden rounded-2xl border shadow-sm hover:-translate-y-1"
            >
              {/* Preview Visual */}
              <div className="relative aspect-[16/10] overflow-hidden border-b border-[#E8DADD] bg-[#080808] dark:border-[#350B16]">
                {hasShots ? (
                  <>
                    <img
                      src={project.coverImage || project.screenshots[0].src}
                      alt={project.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent" />
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-[#5B1020]/60 bg-[#080808]/90 px-2.5 py-1.5 text-xs font-semibold text-[#FFFFFF] backdrop-blur transition-colors hover:bg-[#5B1020]"
                    >
                      <Images className="h-3.5 w-3.5" />
                      <span>{project.screenshots.length} Screenshots</span>
                    </button>
                  </>
                ) : (
                  <div className="flex h-full flex-col justify-between bg-gradient-to-br from-[#080808] via-[#160609] to-[#350B16] p-5 text-[#F5F0F1]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8E263D]/60 bg-[#5B1020]/40 px-2.5 py-1 font-mono text-[11px] text-[#FFFFFF]">
                        <Bot className="h-3.5 w-3.5" />
                        Gemini AI + OpenAI
                      </span>
                      <Code2 className="h-5 w-5 text-[#F5F0F1]" />
                    </div>
                    <div className="space-y-1.5 font-mono text-[11px]">
                      <div className="rounded-lg border border-[#350B16] bg-[#080808]/85 px-3 py-1.5 text-[#FFFFFF]">
                        Syntax &amp; Runtime Error Detection
                      </div>
                      <div className="rounded-lg border border-[#350B16] bg-[#080808]/85 px-3 py-1.5 text-[#F5F0F1]">
                        Progressive Hints + Before/After Diff
                      </div>
                      <div className="rounded-lg border border-[#350B16] bg-[#080808]/85 px-3 py-1.5 text-[#A9A1A3]">
                        Monaco Editor + Recharts Analytics
                      </div>
                    </div>
                  </div>
                )}

                {project.liveUrl && (
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#5B1020] to-[#8E263D] px-2.5 py-1 text-[11px] font-semibold text-[#FFFFFF] shadow">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF]" />
                    Live
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#5B1020] uppercase dark:text-[#F5F0F1]">
                    <Sparkles className="h-3 w-3 text-[#8E263D]" />
                    {project.badge}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
                  {project.title}
                </h3>

                <p className="mt-2.5 line-clamp-3 text-base font-medium leading-relaxed text-[#51464A] dark:font-normal dark:text-[#F5F0F1]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="surface-inner rounded-md border px-2.5 py-1 font-mono text-xs font-semibold text-[#160609] dark:font-normal dark:text-[#F5F0F1]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 6 && (
                    <span className="surface-inner rounded-md border px-2.5 py-1 font-mono text-xs text-[#51464A] dark:text-[#A9A1A3]">
                      +{project.techStack.length - 6} more
                    </span>
                  )}
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-[#E8DADD] pt-5 dark:border-[#350B16]">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="btn-primary-burgundy inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold"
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
                      className="btn-secondary-burgundy inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-sm font-semibold"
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
                    className="surface-inner inline-flex items-center justify-center rounded-xl border p-2 text-[#160609] transition-colors hover:border-[#8E263D] hover:text-[#5B1020] dark:text-[#F5F0F1] dark:hover:text-[#FFFFFF]"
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
