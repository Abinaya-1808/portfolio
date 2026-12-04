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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0b1221]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200/80 bg-white/95 px-6 py-4 backdrop-blur-md dark:border-slate-800 dark:bg-[#0b1221]/95">
          <div>
            <span className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
              {project.badge}
            </span>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {hasScreenshots ? (
            <div className="space-y-3">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 dark:border-slate-800">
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
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-slate-900/80 p-2 text-white backdrop-blur hover:bg-sky-500"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIndex((prev) => (prev + 1) % project.screenshots.length)
                      }
                      aria-label="Next screenshot"
                      className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-slate-900/80 p-2 text-white backdrop-blur hover:bg-sky-500"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <div className="flex items-center justify-between bg-slate-900/90 px-4 py-2 text-xs text-slate-200">
                  <span>{activeShot.caption}</span>
                  <span className="font-mono text-sky-400">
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
                        ? "border-sky-500 ring-2 ring-sky-500/30"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img src={shot.src} alt={shot.caption} className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                <Layers className="h-4 w-4" />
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
                    className="rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
                  >
                    {mod}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="font-display text-sm font-bold tracking-wider text-slate-900 uppercase dark:text-white">
                Overview &amp; Problem Solved
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.summary}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {project.problemSolved}
              </p>

              <h4 className="mt-5 font-display text-sm font-bold tracking-wider text-slate-900 uppercase dark:text-white">
                My Role
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                {project.role.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-indigo-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold tracking-wider text-slate-900 uppercase dark:text-white">
                Key Features
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600 dark:text-slate-300">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-5 font-display text-sm font-bold tracking-wider text-slate-900 uppercase dark:text-white">
                Tech Stack
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:brightness-110"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Open Live Demo</span>
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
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

