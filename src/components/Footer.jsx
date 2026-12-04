import { personalInfo } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white py-8 dark:border-slate-800/80 dark:bg-[#060b16]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center text-sm text-slate-500 sm:flex-row sm:px-6 sm:text-left dark:text-slate-400">
        <p>
          &copy; {new Date().getFullYear()}{" "}
          <strong className="text-slate-700 dark:text-slate-200">
            {personalInfo.name}
          </strong>
          . All rights reserved.
        </p>
        <p>
          {personalInfo.degree} • {personalInfo.location}
        </p>
      </div>
    </footer>
  );
}
