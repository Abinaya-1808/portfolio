import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { personalInfo } from "../data/portfolioData";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Internship" },
  { id: "certifications", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

export default function Navbar({
  isDark,
  onToggleTheme,
  activePage,
  onNavigate,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (pageId) => {
    onNavigate(pageId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8DADD] bg-[#FFFFFF]/90 backdrop-blur-xl transition-colors dark:border-[#350B16] dark:bg-[#080808]/90">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <button
          type="button"
          onClick={() => handleNavClick("home")}
          className="group flex items-center gap-2.5 text-left font-display text-lg font-bold tracking-tight text-[#160609] dark:text-[#FFFFFF]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#350B16] via-[#5B1020] to-[#8E263D] text-sm font-extrabold text-[#FFFFFF] shadow-md shadow-[#5B1020]/30 transition-transform group-hover:scale-105">
            SA
          </span>
          <span className="hidden font-bold sm:inline">Sabari Abinaya K</span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`rounded-lg px-3.5 py-2 text-[15px] font-semibold transition-all ${
                  isActive
                    ? "bg-[#5B1020] text-[#FFFFFF] shadow-sm shadow-[#5B1020]/30 dark:bg-[#350B16] dark:text-[#FFFFFF] dark:ring-1 dark:ring-[#8E263D]/60"
                    : "text-[#51464A] hover:bg-[#F8F3F4] hover:text-[#160609] dark:text-[#A9A1A3] dark:hover:bg-[#160609] dark:hover:text-[#FFFFFF]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8DADD] bg-[#F8F3F4] text-[#5B1020] transition-all hover:border-[#8E263D] hover:bg-[#5B1020] hover:text-[#FFFFFF] dark:border-[#350B16] dark:bg-[#160609] dark:text-[#F5F0F1] dark:hover:border-[#8E263D] dark:hover:text-[#FFFFFF]"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={personalInfo.resumeUrl}
            download="Sabari_Abinaya_K_Resume.pdf"
            className="btn-primary-burgundy hidden items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8DADD] bg-[#F8F3F4] text-[#160609] lg:hidden dark:border-[#350B16] dark:bg-[#160609] dark:text-[#FFFFFF]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E8DADD] bg-[#FFFFFF] px-4 py-4 lg:hidden dark:border-[#350B16] dark:bg-[#080808]">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#5B1020] text-[#FFFFFF] dark:bg-[#350B16] dark:ring-1 dark:ring-[#8E263D]/60"
                      : "text-[#51464A] hover:bg-[#F8F3F4] hover:text-[#160609] dark:text-[#F5F0F1] dark:hover:bg-[#160609]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={personalInfo.resumeUrl}
              download="Sabari_Abinaya_K_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="btn-primary-burgundy mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
