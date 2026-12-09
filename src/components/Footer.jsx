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
    <footer className="border-t border-[#E8DADD] bg-[#FFFFFF] py-10 dark:border-[#350B16] dark:bg-[#080808]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E8DADD] pb-8 md:flex-row md:items-center dark:border-[#350B16]">
          <div>
            <button
              type="button"
              onClick={() => onNavigate && onNavigate("home")}
              className="group inline-flex items-center gap-2.5 text-left font-display text-lg font-bold text-[#160609] dark:text-[#FFFFFF]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#350B16] via-[#5B1020] to-[#8E263D] text-sm font-extrabold text-[#FFFFFF] shadow-md shadow-[#5B1020]/30 transition-transform group-hover:scale-105">
                SA
              </span>
              <span>{personalInfo.name}</span>
            </button>
            <p className="mt-2 text-sm font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
              {personalInfo.degree} • {personalInfo.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[#51464A] dark:font-medium dark:text-[#F5F0F1]"
          >
            {quickNav.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate && onNavigate(item.id)}
                className="transition-colors hover:text-[#5B1020] dark:hover:text-[#FFFFFF]"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <a
              href={`mailto:${personalInfo.email}`}
              className="surface-inner inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold text-[#160609] transition-colors hover:border-[#8E263D] hover:text-[#5B1020] dark:text-[#F5F0F1] dark:hover:text-[#FFFFFF]"
            >
              <Mail className="h-3.5 w-3.5 text-[#5B1020] dark:text-[#8E263D]" />
              <span>Email</span>
            </a>
            <a
              href={`tel:+91${personalInfo.phone}`}
              className="surface-inner inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold text-[#160609] transition-colors hover:border-[#8E263D] hover:text-[#5B1020] dark:text-[#F5F0F1] dark:hover:text-[#FFFFFF]"
            >
              <Phone className="h-3.5 w-3.5 text-[#5B1020] dark:text-[#8E263D]" />
              <span>Call</span>
            </a>
            {topProfiles.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-inner rounded-lg border px-3 py-1.5 text-xs font-semibold text-[#160609] transition-colors hover:border-[#8E263D] hover:text-[#5B1020] dark:text-[#F5F0F1] dark:hover:text-[#FFFFFF]"
              >
                {p.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => onNavigate && onNavigate("home")}
              aria-label="Back to top"
              className="surface-inner inline-flex h-8 w-8 items-center justify-center rounded-lg border text-[#160609] transition-colors hover:border-[#8E263D] hover:text-[#5B1020] dark:text-[#F5F0F1] dark:hover:text-[#FFFFFF]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center text-sm font-medium text-[#51464A] sm:flex-row sm:text-left dark:font-normal dark:text-[#A9A1A3]">
          <p>
            &copy; {year}{" "}
            <strong className="text-[#160609] dark:text-[#FFFFFF]">
              {personalInfo.name}
            </strong>
            . All rights reserved.
          </p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="break-all transition-colors hover:text-[#5B1020] dark:hover:text-[#FFFFFF]"
          >
            {personalInfo.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
