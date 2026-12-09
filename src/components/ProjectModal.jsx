import { useEffect, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
  X,
} from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSlideIndex(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (project.screenshots.length > 1) {
        if (e.key === "ArrowRight") {
          setSlideIndex((prev) => (prev + 1) % project.screenshots.length);
        } else if (e.key === "ArrowLeft") {
          setSlideIndex(
            (prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length
          );
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const hasScreenshots = project.screenshots && project.screenshots.length > 0;
  const activeShot = hasScreenshots ? project.screenshots[slideIndex] : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#E8DADD] bg-[#FFFFFF] shadow-2xl dark:border-[#350B16] dark:bg-[#160609]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8DADD] bg-[#FFFFFF]/95 px-6 py-4 backdrop-blur-md dark:border-[#350B16] dark:bg-[#160609]/95">
          <div>
            <span className="font-mono text-xs font-bold text-[#5B1020] uppercase dark:text-[#A9A1A3]">
              {project.badge}
            </span>
            <h3 className="font-display text-xl font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="surface-inner flex h-9 w-9 items-center justify-center rounded-xl border text-[#160609] hover:border-[#8E263D] dark:text-[#F5F0F1]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {hasScreenshots ? (
            <div className="space-y-3">
              <div className="relative overflow-hidden rounded-2xl border border-[#E8DADD] bg-[#080808] dark:border-[#350B16]">
                <img
                  src={activeShot.src}
                  alt={activeShot.caption}
                  className="max-h-[420px] w-full object-contain"
                />
                {project.screenshots.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex(
                          (prev) =>
                            (prev - 1 + project.screenshots.length) % project.screenshots.length
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-[#5B1020]/60 bg-[#080808]/85 p-2 text-[#FFFFFF] backdrop-blur transition-colors hover:bg-[#5B1020]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((prev) => (prev + 1) % project.screenshots.length)
                      }
                      aria-label="Next screenshot"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-[#5B1020]/60 bg-[#080808]/85 p-2 text-[#FFFFFF] backdrop-blur transition-colors hover:bg-[#5B1020]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <div className="flex items-center justify-between bg-[#080808] px-4 py-2 text-xs text-[#F5F0F1]">
                  <span>{activeShot.caption}</span>
                  <span className="font-mono font-semibold text-[#FFFFFF]">
                    {slideIndex + 1} / {project.screenshots.length}
                  </span>
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {project.screenshots.map((shot, idx) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setSlideIndex(idx)}
                    className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      idx === slideIndex
                        ? "border-[#8E263D] ring-2 ring-[#5B1020]/40"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={shot.src} alt={shot.caption} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="surface-inner rounded-2xl border p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#5B1020] dark:text-[#F5F0F1]">
                <Layers className="h-4 w-4 text-[#8E263D]" />
                <span>System Architecture &amp; Core Modules</span>
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {[
                  "Monaco Code Editor + Diff View",
                  "Gemini AI & OpenAI Error Explainer",
                  "Progressive Hints & Recharts Analytics",
                ].map((mod) => (
                  <div
                    key={mod}
                    className="surface-card rounded-xl border p-3 text-xs font-semibold text-[#160609] dark:text-[#F5F0F1]"
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-display text-sm font-extrabold tracking-wider text-[#160609] uppercase dark:font-bold dark:text-[#FFFFFF]">
                Overview &amp; Problem Solved
              </h4>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#51464A] dark:font-normal dark:text-[#F5F0F1]">
                {project.summary}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#51464A] dark:text-[#A9A1A3]">
                {project.problemSolved}
              </p>

              <h4 className="mt-5 font-display text-sm font-extrabold tracking-wider text-[#160609] uppercase dark:font-bold dark:text-[#FFFFFF]">
                My Role
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm font-medium text-[#51464A] dark:font-normal dark:text-[#F5F0F1]">
                {project.role.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-[#5B1020] dark:text-[#8E263D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-extrabold tracking-wider text-[#160609] uppercase dark:font-bold dark:text-[#FFFFFF]">
                Key Features
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm font-medium text-[#51464A] dark:font-normal dark:text-[#F5F0F1]">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5B1020] dark:text-[#8E263D]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-5 font-display text-sm font-extrabold tracking-wider text-[#160609] uppercase dark:font-bold dark:text-[#FFFFFF]">
                Tech Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="surface-inner rounded-md border px-2.5 py-1 font-mono text-xs font-semibold text-[#160609] dark:font-normal dark:text-[#F5F0F1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-[#E8DADD] pt-4 dark:border-[#350B16]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-burgundy inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Live Demo</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-burgundy inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold"
            >
              <Github className="h-4 w-4" />
              <span>View GitHub Repo</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
