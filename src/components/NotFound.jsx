import { ArrowLeft, Compass, FolderKanban, Mail } from "lucide-react";

export default function NotFound({ onGoHome, onGoSection }) {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-16 sm:px-6">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200/90 bg-white p-8 text-center shadow-lg sm:p-10 dark:border-slate-800 dark:bg-[#0d1526]">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/15 to-indigo-500/20 text-sky-600 dark:text-sky-400">
          <Compass className="h-8 w-8" />
        </div>

        <p className="mt-5 font-mono text-sm font-bold tracking-widest text-sky-600 uppercase dark:text-sky-400">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
          Page Not Found
        </h1>
        <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
          The page or route you requested does not exist on this portfolio. Use one of the links below to jump back in.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/20 transition-all hover:brightness-110"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => onGoSection("projects")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <FolderKanban className="h-4 w-4" />
            <span>Projects</span>
          </button>

          <button
            type="button"
            onClick={() => onGoSection("contact")}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <Mail className="h-4 w-4" />
            <span>Contact</span>
          </button>
        </div>
      </div>
    </section>
  );
}
