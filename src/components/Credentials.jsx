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
        <span className="inline-block rounded-md border border-[#E8DADD] bg-[#F8F3F4] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#5B1020] uppercase dark:border-[#5B1020]/60 dark:bg-[#160609] dark:text-[#F5F0F1]">
          05 / Credentials &amp; Achievements
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#160609] sm:text-4xl dark:text-[#FFFFFF]">
          Certifications, Badges &amp; Leadership
        </h2>
      </div>

      {/* Top Bento Row: Salesforce Trailhead + Coding Profiles & Leadership */}
      <div className="mb-12 grid gap-6 lg:grid-cols-12">
        {/* Salesforce Trailhead Showcase */}
        <div className="surface-card rounded-2xl border p-6 shadow-sm lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#350B16] via-[#5B1020] to-[#8E263D] text-[#FFFFFF]">
                <Cloud className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
                  Salesforce Trailhead
                </h3>
                <p className="text-xs font-bold text-[#5B1020] dark:font-medium dark:text-[#A9A1A3]">
                  {salesforceProfile.rank} Rank • {salesforceProfile.agentblazer}
                </p>
              </div>
            </div>

            <a
              href={salesforceProfile.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-burgundy inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
            >
              <span>Trailblazer Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="surface-inner rounded-xl border p-3 text-center">
              <p className="font-display text-xl font-extrabold text-[#160609] dark:text-[#FFFFFF]">
                {salesforceProfile.badges}
              </p>
              <p className="text-xs font-semibold text-[#51464A] dark:font-medium dark:text-[#A9A1A3]">
                Badges
              </p>
            </div>
            <div className="surface-inner rounded-xl border p-3 text-center">
              <p className="font-display text-xl font-extrabold text-[#5B1020] dark:text-[#FFFFFF]">
                {salesforceProfile.points}
              </p>
              <p className="text-xs font-semibold text-[#51464A] dark:font-medium dark:text-[#A9A1A3]">
                Points
              </p>
            </div>
            <div className="surface-inner rounded-xl border p-3 text-center">
              <p className="font-display text-xl font-extrabold text-[#8E263D] dark:text-[#FFFFFF]">
                {salesforceProfile.superbadgesCount}
              </p>
              <p className="text-xs font-semibold text-[#51464A] dark:font-medium dark:text-[#A9A1A3]">
                Superbadges
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-2">
            {salesforceProfile.superbadges.map((sb) => (
              <div
                key={sb.name}
                className="surface-inner flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2 text-xs"
              >
                <span className="inline-flex items-center gap-2 font-bold text-[#160609] dark:font-semibold dark:text-[#FFFFFF]">
                  <BadgeCheck className="h-4 w-4 text-[#5B1020] dark:text-[#8E263D]" />
                  {sb.name}
                </span>
                <span className="font-semibold text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
                  {sb.completed}
                </span>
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
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-[#E8DADD] bg-[#F8F3F4] dark:border-[#350B16] dark:bg-[#080808]"
              >
                <img
                  src={shot.src}
                  alt={shot.caption}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-[#080808]/55 opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-5 w-5 text-[#FFFFFF]" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Competitive Programming Links + Leadership & Badges */}
        <div className="surface-card flex flex-col justify-between gap-5 rounded-2xl border p-6 shadow-sm lg:col-span-5">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E8DADD] bg-[#F8F3F4] text-[#5B1020] dark:border-[#8E263D]/50 dark:bg-[#350B16] dark:text-[#FFFFFF]">
                <Code2 className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
                  Competitive Programming &amp; Roles
                </h3>
                <p className="text-xs font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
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
                  className="surface-inner flex min-w-0 items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold text-[#160609] transition-all hover:border-[#8E263D] dark:text-[#F5F0F1]"
                >
                  <div className="min-w-0">
                    <span className="block truncate font-bold text-[#160609] dark:font-semibold dark:text-[#FFFFFF]">
                      {cp.name}
                    </span>
                    <span className="block truncate font-mono text-xs font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
                      @{cp.handle}
                    </span>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#5B1020] dark:text-[#8E263D]" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3 border-t border-[#E8DADD] pt-4 dark:border-[#350B16]">
            {leadershipAndCodingBadges.map((item) => (
              <div
                key={item.title}
                className="surface-inner flex items-center justify-between gap-3 rounded-xl border p-3.5"
              >
                <div className="flex items-start gap-2.5">
                  {item.image ? (
                    <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-[#8E263D]" />
                  ) : (
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#5B1020] dark:text-[#8E263D]" />
                  )}
                  <div>
                    <p className="text-xs font-bold text-[#160609] dark:text-[#FFFFFF]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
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
                    className="btn-secondary-burgundy shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold"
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
      <div className="surface-card rounded-3xl border p-6 shadow-sm sm:p-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#5B1020] dark:text-[#F5F0F1]">
              <Award className="h-4 w-4 text-[#8E263D]" />
              <span>Verified Credentials ({certificates.length})</span>
            </div>
            <h3 className="mt-1 font-display text-2xl font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
              Certificates Gallery
            </h3>
          </div>

          <div className="w-full md:w-72">
            <label
              htmlFor="cert-search"
              className="mb-1 block text-xs font-semibold text-[#51464A] dark:text-[#A9A1A3]"
            >
              Filter by title or issuer
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#51464A] dark:text-[#A9A1A3]" />
              <input
                id="cert-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter certificates by title, issuer, or category"
                className="surface-inner w-full rounded-xl border py-2 pr-3 pl-9 text-sm text-[#160609] outline-none focus:border-[#8E263D] dark:text-[#FFFFFF]"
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
                    ? "btn-primary-burgundy"
                    : "surface-inner border text-[#51464A] hover:border-[#8E263D] hover:text-[#160609] dark:text-[#F5F0F1] dark:hover:text-[#FFFFFF]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-[#FFFFFF]/20 text-[#FFFFFF]"
                      : "bg-[#E8DADD]/60 text-[#51464A] dark:bg-[#350B16] dark:text-[#F5F0F1]"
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
              className="surface-inner group flex flex-col overflow-hidden rounded-2xl border transition-all hover:-translate-y-0.5 hover:border-[#8E263D] hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(cert)}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E8DADD] bg-[#FFFFFF] text-left dark:border-[#350B16]"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-[#080808]/55 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8E263D] bg-[#160609]/95 px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] shadow">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Preview
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-3.5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-[#E8DADD] bg-[#FFFFFF] px-2 py-0.5 font-mono text-[11px] font-bold text-[#5B1020] dark:border-[#5B1020]/50 dark:bg-[#350B16]/70 dark:font-semibold dark:text-[#F5F0F1]">
                      {cert.category}
                    </span>
                    <span className="text-xs font-semibold text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
                      {cert.date}
                    </span>
                  </div>
                  <h4 className="mt-2 line-clamp-2 font-display text-sm font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
                    {cert.issuer}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#E8DADD] pt-3 dark:border-[#350B16]">
                  <button
                    type="button"
                    onClick={() => setLightboxItem(cert)}
                    className="text-xs font-bold text-[#5B1020] hover:underline dark:font-semibold dark:text-[#F5F0F1] dark:hover:text-[#FFFFFF]"
                  >
                    Zoom Certificate
                  </button>
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#5B1020] hover:underline dark:text-[#F5F0F1]"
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
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#51464A] hover:text-[#5B1020] dark:text-[#A9A1A3] dark:hover:text-[#FFFFFF]"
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
          <div className="mt-6 flex flex-col items-center gap-2 border-t border-[#E8DADD] pt-5 dark:border-[#350B16]">
            <p className="text-xs font-medium text-[#51464A] dark:text-[#A9A1A3]">
              Showing {showAll ? filteredCerts.length : INITIAL_VISIBLE} of{" "}
              {filteredCerts.length} certificates
            </p>
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="btn-secondary-burgundy inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-xs font-semibold"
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
            <p className="text-sm text-[#51464A] dark:text-[#A9A1A3]">
              No certificates match &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
              }}
              className="btn-secondary-burgundy mt-3 rounded-xl border px-4 py-2 text-xs font-semibold"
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
