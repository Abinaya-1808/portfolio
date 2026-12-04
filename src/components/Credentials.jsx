import { useMemo, useState } from "react";
import {
  Award,
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Cloud,
  Code2,
  ExternalLink,
  FileText,
  Search,
  Sparkles,
  Trophy,
  ZoomIn,
} from "lucide-react";
import {
  certificateCategories,
  certificates,
  leadershipAndCodingBadges,
  salesforceProfile,
  socialLinks,
} from "../data/portfolioData";
import ImageLightbox from "./ImageLightbox";

export default function Credentials() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);

  const INITIAL_VISIBLE = 6;

  const codingProfiles = socialLinks.filter((s) => s.category === "coding");

  const filteredCerts = useMemo(() => {
    return certificates.filter((c) => {
      const matchesCat =
        activeCategory === "All" || c.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const categoryCounts = useMemo(() => {
    const counts = { All: certificates.length };
    for (const c of certificates) {
      counts[c.category] = (counts[c.category] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <section
      id="certifications"
      className="mx-auto min-h-[calc(100vh-4.25rem)] max-w-6xl scroll-mt-16 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-10">
        <span className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
          05 / Credentials &amp; Achievements
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Certifications, Badges &amp; Leadership
        </h2>
      </div>

      {/* Top Bento Row: Salesforce Trailhead + Coding Profiles & Leadership */}
      <div className="mb-12 grid gap-6 lg:grid-cols-12">
        {/* Salesforce Trailhead Showcase */}
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm lg:col-span-7 dark:border-slate-800 dark:bg-[#0d1526]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <Cloud className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-extrabold text-slate-950 dark:font-bold dark:text-white">
                  Salesforce Trailhead
                </h3>
                <p className="text-xs font-bold text-sky-700 dark:font-medium dark:text-sky-400">
                  {salesforceProfile.rank} Rank • {salesforceProfile.agentblazer}
                </p>
              </div>
            </div>

            <a
              href={salesforceProfile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200"
            >
              <span>Trailblazer Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-300/80 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-900/70">
              <p className="font-display text-xl font-extrabold text-slate-950 dark:text-white">
                {salesforceProfile.badges}
              </p>
              <p className="text-xs font-semibold text-slate-700 dark:font-medium dark:text-slate-400">
                Badges
              </p>
            </div>
            <div className="rounded-xl border border-slate-300/80 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-900/70">
              <p className="font-display text-xl font-extrabold text-sky-700 dark:text-sky-400">
                {salesforceProfile.points}
              </p>
              <p className="text-xs font-semibold text-slate-700 dark:font-medium dark:text-slate-400">
                Points
              </p>
            </div>
            <div className="rounded-xl border border-slate-300/80 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-900/70">
              <p className="font-display text-xl font-extrabold text-indigo-700 dark:text-indigo-400">
                {salesforceProfile.superbadgesCount}
              </p>
              <p className="text-xs font-semibold text-slate-700 dark:font-medium dark:text-slate-400">
                Superbadges
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {salesforceProfile.superbadges.map((sb) => (
              <div
                key={sb.name}
                className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2 text-xs dark:border-slate-800 dark:bg-slate-900/70"
              >
                <span className="inline-flex items-center gap-2 font-bold text-slate-900 dark:font-semibold dark:text-slate-200">
                  <BadgeCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-500" />
                  {sb.name}
                </span>
                <span className="font-semibold text-slate-700 dark:font-normal dark:text-slate-400">{sb.completed}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2.5">
            {salesforceProfile.screenshots.map((shot) => (
              <button
                key={shot.src}
                type="button"
                onClick={() =>
                  setLightboxItem({
                    title: shot.caption,
                    issuer: "Salesforce Trailhead",
                    image: shot.src,
                  })
                }
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900"
              >
                <img
                  src={shot.src}
                  alt={shot.caption}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-slate-950/40 opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-5 w-5 text-white" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Competitive Programming Links + Leadership & Badges */}
        <div className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm lg:col-span-5 dark:border-slate-800 dark:bg-[#0d1526]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-extrabold text-slate-950 dark:font-bold dark:text-white">
                  Competitive Programming &amp; Roles
                </h3>
                <p className="text-xs font-medium text-slate-700 dark:font-normal dark:text-slate-400">
                  Active coding profiles &amp; community leadership
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {codingProfiles.map((cp) => (
                <a
                  key={cp.name}
                  href={cp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:border-sky-500/50 dark:hover:text-sky-400"
                >
                  <div className="min-w-0">
                    <span className="block truncate font-bold text-slate-900 dark:font-semibold dark:text-slate-200">{cp.name}</span>
                    <span className="block truncate font-mono text-xs font-medium text-slate-700 dark:font-normal dark:text-slate-400">
                      @{cp.handle}
                    </span>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
            {leadershipAndCodingBadges.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="flex items-start gap-2.5">
                  {item.image ? (
                    <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  ) : (
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                  )}
                  <div>
                    <p className="text-xs font-bold text-slate-950 dark:text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-slate-700 dark:font-normal dark:text-slate-400">
                      {item.subtitle} • {item.date}
                    </p>
                  </div>
                </div>
                {item.image && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxItem({
                        title: item.title,
                        issuer: "LeetCode",
                        date: item.date,
                        image: item.image,
                      })
                    }
                    className="shrink-0 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    View Badge
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filterable Certificate Vault */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#0d1526]">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-600 dark:text-sky-400">
              <Award className="h-4 w-4" />
              <span>Verified Credentials ({certificates.length})</span>
            </div>
            <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              Certificates Gallery
            </h3>
          </div>

          <div className="w-full md:w-72">
            <label
              htmlFor="cert-search"
              className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400"
            >
              Filter by title or issuer
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="cert-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter certificates by title, issuer, or category"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-800 outline-none focus:border-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {certificateCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setShowAll(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/20"
                    : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {categoryCounts[cat] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Certificate Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(showAll || searchQuery.trim()
            ? filteredCerts
            : filteredCerts.slice(0, INITIAL_VISIBLE)
          ).map((cert) => (
            <div
              key={cert.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50/70 transition-all hover:-translate-y-0.5 hover:border-sky-400/70 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(cert)}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-white text-left dark:border-slate-800"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-slate-950/45 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-900 shadow">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Preview
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-3.5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-800 dark:bg-sky-500/10 dark:font-semibold dark:text-sky-300">
                      {cert.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-700 dark:font-normal dark:text-slate-400">
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="mt-2 line-clamp-2 font-display text-sm font-extrabold text-slate-950 dark:font-bold dark:text-white">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-slate-700 dark:font-normal dark:text-slate-400">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(cert)}
                    className="text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
                  >
                    Zoom Certificate
                  </button>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 hover:underline dark:text-emerald-400"
                    >
                      <span>Verify</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {cert.pdfUrl && !cert.verifyUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-sky-500 dark:text-slate-400"
                    >
                      <FileText className="h-3 w-3" />
                      <span>PDF</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {!searchQuery.trim() && filteredCerts.length > INITIAL_VISIBLE && (
          <div className="mt-6 flex flex-col items-center gap-2 border-t border-slate-200/80 pt-5 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Showing {showAll ? filteredCerts.length : INITIAL_VISIBLE} of{" "}
              {filteredCerts.length} certificates
            </p>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-800 transition-all hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              {showAll ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>Show All {filteredCerts.length} Certificates</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}

        {filteredCerts.length === 0 && (
          <div className="py-10 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No certificates match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="mt-3 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      <ImageLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </section>
  );
}

