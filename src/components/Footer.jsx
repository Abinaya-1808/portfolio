import { ArrowUp, Mail, Phone } from "lucide-react";
import { personalInfo, socialLinks } from "../data/portfolioData";

const quickNav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Internship" },
  { id: "certifications", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();
  const topProfiles = socialLinks.filter(
    (s) => s.name === "GitHub" || s.name === "LinkedIn"
  );

  return (
    <footer className="border-t border-slate-200/80 bg-white py-10 dark:border-slate-800/80 dark:bg-[#060b16]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-8 md:flex-row md:items-center dark:border-slate-800/80">
          <div>
            <button
              type="button"
              onClick={() => onNavigate && onNavigate("home")}
              className="group inline-flex items-center gap-2.5 text-left font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-sm font-extrabold text-white shadow-md shadow-sky-500/20 transition-transform group-hover:scale-105">
                SA
              </span>
              <span>{personalInfo.name}</span>
            </button>
            <p className="mt-2 text-sm font-medium text-slate-700 dark:font-normal dark:text-slate-400">
              {personalInfo.degree} • {personalInfo.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-800 dark:font-medium dark:text-slate-300"
          >
            {quickNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate && onNavigate(item.id)}
                className="transition-colors hover:text-sky-600 dark:hover:text-sky-400"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:text-slate-300"
            >
              <Mail className="h-3.5 w-3.5 text-sky-500" />
              <span>Email</span>
            </a>
            <a
              href={`tel:+91${personalInfo.phone}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:text-slate-300"
            >
              <Phone className="h-3.5 w-3.5 text-indigo-500" />
              <span>Call</span>
            </a>
            {topProfiles.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:text-slate-300"
              >
                {p.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onNavigate && onNavigate("home")}
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:text-slate-300"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-sm font-medium text-slate-700 sm:flex-row sm:text-left dark:font-normal dark:text-slate-400">
          <p>
            &copy; {year}{" "}
            <strong className="text-slate-700 dark:text-slate-200">
              {personalInfo.name}
            </strong>
            . All rights reserved.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="break-all transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            {personalInfo.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
