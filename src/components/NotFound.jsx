import { ArrowLeft, Compass, FolderKanban, Mail } from "lucide-react";

export default function NotFound({ onGoHome, onGoSection }) {
  return (
    <section className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-16 sm:px-6">
      <div className="surface-card w-full max-w-xl rounded-3xl border p-8 text-center shadow-lg sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E8DADD] bg-[#F8F3F4] text-[#5B1020] dark:border-[#8E263D]/60 dark:bg-[#350B16] dark:text-[#FFFFFF]">
          <Compass className="h-8 w-8" />
        </div>

        <p className="mt-5 font-mono text-sm font-bold tracking-widest text-[#5B1020] uppercase dark:text-[#A9A1A3]">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-[#160609] sm:text-4xl dark:text-[#FFFFFF]">
          Page Not Found
        </h1>
        <p className="mt-3 text-base font-medium text-[#51464A] dark:font-normal dark:text-[#F5F0F1]">
          The page or route you requested does not exist on this portfolio. Use one of the links below to jump back in.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onGoHome}
            className="btn-primary-burgundy inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => onGoSection("projects")}
            className="btn-secondary-burgundy inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold"
          >
            <FolderKanban className="h-4 w-4" />
            <span>Projects</span>
          </button>

          <button
            type="button"
            onClick={() => onGoSection("contact")}
            className="btn-secondary-burgundy inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold"
          >
            <Mail className="h-4 w-4" />
            <span>Contact</span>
          </button>
        </div>
      </div>
    </section>
  );
}
