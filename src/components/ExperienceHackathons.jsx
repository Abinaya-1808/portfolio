import { useState } from "react";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Calendar,
  Github,
  MapPin,
  Trophy,
} from "lucide-react";
import { hackathons, internships } from "../data/portfolioData";
import ImageLightbox from "./ImageLightbox";

export default function ExperienceHackathons({ onNavigate }) {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section
      id="experience"
      className="bg-section-alt min-h-[calc(100vh-4.25rem)] scroll-mt-16 border-y py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="inline-block rounded-md border border-[#E8DADD] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#5B1020] uppercase dark:border-[#5B1020]/60 dark:bg-[#080808] dark:text-[#F5F0F1]">
            04 / Experience &amp; Hackathons
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#160609] sm:text-4xl dark:text-[#FFFFFF]">
            Internships &amp; Hackathons
          </h2>
        </div>

        {/* Internships */}
        <div
          className={
            internships.length === 1
              ? "grid gap-6"
              : "grid gap-6 lg:grid-cols-2"
          }
        >
          {internships.map((intern) => (
            <div
              key={`${intern.company}-${intern.role}`}
              className="surface-card flex flex-col justify-between rounded-2xl border p-6 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#350B16] via-[#5B1020] to-[#8E263D] text-[#FFFFFF]">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
                        {intern.role}
                      </h3>
                      <p className="text-base font-bold text-[#5B1020] dark:font-semibold dark:text-[#F5F0F1]">
                        {intern.company}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#5B1020]/35 bg-[#F8F3F4] px-3 py-1 text-xs font-bold text-[#5B1020] dark:border-[#8E263D]/60 dark:bg-[#350B16] dark:font-semibold dark:text-[#FFFFFF]">
                    {intern.mode}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#5B1020] dark:text-[#8E263D]" />
                    {intern.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#5B1020] dark:text-[#8E263D]" />
                    {intern.location}
                  </span>
                </div>

                <div className="surface-inner mt-4 rounded-xl border p-3.5">
                  <p className="text-sm font-bold text-[#160609] dark:font-semibold dark:text-[#FFFFFF]">
                    Key Deliverable: {intern.projectHighlight}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {intern.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="surface-card rounded-md border px-2.5 py-1 font-mono text-xs font-semibold text-[#160609] shadow-2xs dark:font-normal dark:text-[#F5F0F1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-base font-medium text-[#51464A] dark:font-normal dark:text-[#F5F0F1]">
                  {intern.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8E263D]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#E8DADD] pt-4 dark:border-[#350B16]">
                {intern.certificateImage && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: `${intern.role} — ${intern.company}`,
                        issuer: intern.certificateLabel,
                        date: intern.duration,
                        image: intern.certificateImage,
                      })
                    }
                    className="btn-primary-burgundy inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>
                )}

                {intern.linkedProjectId && (
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate("projects")}
                    className="btn-secondary-burgundy inline-flex items-center gap-1 rounded-xl border px-3.5 py-2 text-xs font-semibold"
                  >
                    <span>See FocusFlow in Projects</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Hackathons */}
        <h3 className="mt-12 mb-5 font-display text-xl font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
          Hackathons
        </h3>
        <div className="grid gap-6 md:grid-cols-2">
          {hackathons.map((hack) => (
            <div
              key={hack.title}
              className="surface-card flex flex-col justify-between rounded-2xl border p-6 shadow-sm"
            >
              <div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E8DADD] bg-[#F8F3F4] text-[#5B1020] dark:border-[#8E263D]/50 dark:bg-[#350B16] dark:text-[#FFFFFF]">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
                      {hack.title}
                    </h4>
                    <p className="mt-0.5 text-base font-semibold text-[#51464A] dark:font-normal dark:text-[#F5F0F1]">
                      {hack.organizer}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
                      {hack.date}
                    </p>
                  </div>
                </div>

                {hack.rounds && (
                  <div className="mt-4 space-y-2">
                    {hack.rounds.map((r) => (
                      <div
                        key={r.label}
                        className="surface-inner flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5"
                      >
                        <div>
                          <span className="font-mono text-[11px] font-bold text-[#5B1020] uppercase dark:text-[#A9A1A3]">
                            {r.label}
                          </span>
                          <p className="text-sm font-bold text-[#160609] dark:font-semibold dark:text-[#FFFFFF]">
                            {r.project}
                          </p>
                        </div>
                        <a
                          href={r.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary-burgundy inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Repo</span>
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {hack.certificateImage && (
                <div className="mt-5 border-t border-[#E8DADD] pt-4 dark:border-[#350B16]">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: hack.title,
                        issuer: hack.organizer,
                        date: hack.date,
                        image: hack.certificateImage,
                      })
                    }
                    className="btn-primary-burgundy inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>View Certificate</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
}
