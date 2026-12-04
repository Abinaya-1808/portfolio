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
      className="relative flex min-h-[calc(100vh-4.25rem)] scroll-mt-16 items-center overflow-hidden border-b border-slate-200/70 bg-grid-pattern py-14 sm:py-20 dark:border-slate-800/70"
    >
      {/* Subtle ambient gradient orbs */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/12" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/15" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/40 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-800 sm:text-sm dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span>{personalInfo.availability}</span>
          </div>

          <h1 className="mt-5 font-display text-[clamp(1.65rem,6.6vw,3.5rem)] font-extrabold tracking-tight text-slate-950 dark:text-white">
            <span className="block text-xl font-bold text-slate-800 sm:text-2xl dark:text-slate-300">
              Hi, I&apos;m
            </span>
            <span className="mt-1 inline-block max-w-full whitespace-nowrap bg-gradient-to-r from-sky-600 via-cyan-600 to-indigo-600 bg-clip-text pb-2 leading-[1.2] text-transparent dark:from-sky-500 dark:via-cyan-400 dark:to-indigo-500">
              {personalInfo.name}
            </span>
          </h1>

          <div className="mt-2 flex items-center gap-2.5 text-lg font-bold text-slate-900 sm:text-2xl dark:text-slate-200">
            <Sparkles className="h-5 w-5 shrink-0 text-sky-600 dark:text-sky-500" />
            <span>{personalInfo.roles[roleIndex]}</span>
          </div>

          <p className="mt-5 max-w-2xl text-base font-medium leading-relaxed text-slate-800 sm:text-[1.08rem] dark:font-normal dark:text-slate-300">
            {personalInfo.intro}
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5 text-sm font-semibold">
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-slate-900 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
              <GraduationCap className="h-4 w-4 text-sky-600 dark:text-sky-500" />
              {personalInfo.college} • {personalInfo.yearOfStudy}
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-slate-900 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
              <Award className="h-4 w-4 text-indigo-600 dark:text-indigo-500" />
              CGPA: {personalInfo.cgpa}
            </span>
            <span className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-slate-900 shadow-xs dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200">
              <MapPin className="h-4 w-4 text-emerald-600 dark:text-emerald-500" />
              {personalInfo.location}
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:brightness-110 sm:w-auto sm:text-base"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={personalInfo.resumeUrl}
              download="Sabari_Abinaya_K_Resume.pdf"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-xs transition-all hover:-translate-y-0.5 hover:border-sky-500 hover:text-sky-600 sm:w-auto sm:text-base dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-transparent px-4 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 sm:w-auto sm:text-base dark:text-slate-300 dark:hover:bg-slate-800/70"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </button>
          </div>

          <div className="mt-8 border-t border-slate-300/80 pt-6 dark:border-slate-800/80">
            <p className="mb-3 text-xs font-bold tracking-wider text-slate-700 uppercase sm:text-sm dark:font-semibold dark:text-slate-400">
              Connect &amp; Coding Profiles
            </p>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-all hover:border-sky-500 hover:text-sky-700 sm:text-sm dark:border-slate-800 dark:bg-slate-900/70 dark:font-medium dark:text-slate-300 dark:hover:border-sky-500/60 dark:hover:text-sky-400"
                >
                  <Code2 className="h-4 w-4 text-sky-500" />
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
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-sky-500/40 via-cyan-400/20 to-indigo-500/40 blur-lg" />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-2xl dark:border-slate-800 dark:bg-[#0d1526]">
              <div className="overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-900">
                <img
                  src={personalInfo.photo}
                  alt={personalInfo.name}
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-xl border border-slate-300/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/80">
                  <p className="text-xs font-semibold text-slate-600 dark:font-medium dark:text-slate-400">
                    Degree
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-950 dark:text-white">
                    B.Tech – AI &amp; DS
                  </p>
                </div>
                <div className="rounded-xl border border-slate-300/80 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/80">
                  <p className="text-xs font-semibold text-slate-600 dark:font-medium dark:text-slate-400">
                    Current Year
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-sky-700 dark:text-sky-400">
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
