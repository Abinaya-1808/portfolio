import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { personalInfo, socialLinks } from "../data/portfolioData";

export default function Hero({ onNavigate }) {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4.25rem)] scroll-mt-16 items-center overflow-hidden border-b border-[#E8DADD] bg-[#FFFFFF] bg-grid-pattern py-14 sm:py-20 dark:border-[#350B16] dark:bg-[#080808]"
    >
      {/* Subtle Wine Red radial glow */}
      <div
        className="pointer-events-none absolute -top-28 left-1/4 h-96 w-96 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(142, 38, 61, 0.16) 0%, rgba(91, 16, 32, 0.04) 55%, transparent 75%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-28 right-1/4 h-96 w-96 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(91, 16, 32, 0.14) 0%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E8DADD] bg-[#F8F3F4] px-4 py-1.5 text-xs font-bold text-[#5B1020] sm:text-sm dark:border-[#5B1020]/70 dark:bg-[#160609] dark:text-[#F5F0F1]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#8E263D]" />
            <span>{personalInfo.availability}</span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(1.65rem,6.6vw,3.5rem)] font-extrabold tracking-tight text-[#160609] dark:text-[#FFFFFF]">
            <span className="block text-xl font-bold text-[#51464A] sm:text-2xl dark:text-[#A9A1A3]">
              Hi, I&apos;m
            </span>
            <span className="mt-1 inline-block max-w-full whitespace-nowrap bg-gradient-to-r from-[#160609] via-[#5B1020] to-[#8E263D] bg-clip-text pb-2 leading-[1.2] text-transparent dark:from-[#FFFFFF] dark:via-[#F5F0F1] dark:to-[#8E263D]">
              {personalInfo.name}
            </span>
          </h1>

          <div className="mt-2 flex items-center gap-2.5 text-lg font-bold text-[#5B1020] sm:text-2xl dark:text-[#F5F0F1]">
            <Sparkles className="h-5 w-5 shrink-0 text-[#8E263D]" />
            <span>{personalInfo.roles[roleIndex]}</span>
          </div>

          <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-[#51464A] sm:text-[1.08rem] dark:font-normal dark:text-[#F5F0F1]">
            {personalInfo.intro}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5 text-sm font-semibold">
            <span className="surface-card inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[#160609] shadow-xs dark:text-[#F5F0F1]">
              <GraduationCap className="h-4 w-4 text-[#5B1020] dark:text-[#8E263D]" />
              {personalInfo.college} • {personalInfo.yearOfStudy}
            </span>
            <span className="surface-card inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[#160609] shadow-xs dark:text-[#F5F0F1]">
              <Award className="h-4 w-4 text-[#5B1020] dark:text-[#8E263D]" />
              CGPA: {personalInfo.cgpa}
            </span>
            <span className="surface-card inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[#160609] shadow-xs dark:text-[#F5F0F1]">
              <MapPin className="h-4 w-4 text-[#5B1020] dark:text-[#8E263D]" />
              {personalInfo.location}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="btn-primary-burgundy inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold sm:w-auto sm:text-base"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={personalInfo.resumeUrl}
              download="Sabari_Abinaya_K_Resume.pdf"
              className="btn-secondary-burgundy inline-flex w-full items-center justify-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-semibold sm:w-auto sm:text-base"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-transparent px-4 py-3.5 text-sm font-semibold text-[#51464A] transition-colors hover:bg-[#F8F3F4] hover:text-[#160609] sm:w-auto sm:text-base dark:text-[#A9A1A3] dark:hover:bg-[#160609] dark:hover:text-[#FFFFFF]"
            >
              <Mail className="h-4 w-4 text-[#5B1020] dark:text-[#8E263D]" />
              <span>Contact Me</span>
            </button>
          </div>

          <div className="mt-8 border-t border-[#E8DADD] pt-6 dark:border-[#350B16]">
            <p className="mb-3 text-xs font-bold tracking-wider text-[#51464A] uppercase sm:text-sm dark:font-semibold dark:text-[#A9A1A3]">
              Connect &amp; Coding Profiles
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold text-[#160609] sm:text-sm dark:font-medium dark:text-[#F5F0F1]"
                >
                  <Code2 className="h-4 w-4 text-[#5B1020] dark:text-[#8E263D]" />
                  <span>{link.name}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Profile Photo Bento Frame */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-sm">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#5B1020]/35 via-[#8E263D]/20 to-[#350B16]/35 blur-xl" />
            <div className="surface-card relative overflow-hidden rounded-3xl border p-3 shadow-2xl">
              <div className="overflow-hidden rounded-2xl bg-[#F8F3F4] dark:bg-[#080808]">
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="surface-inner rounded-xl border p-3">
                  <p className="text-xs font-semibold text-[#51464A] dark:text-[#A9A1A3]">
                    Degree
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#160609] dark:text-[#FFFFFF]">
                    B.Tech – AI &amp; DS
                  </p>
                </div>
                <div className="surface-inner rounded-xl border p-3">
                  <p className="text-xs font-semibold text-[#51464A] dark:text-[#A9A1A3]">
                    Current Year
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#5B1020] dark:text-[#F5F0F1]">
                    3rd Year • CGPA 8.1
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
