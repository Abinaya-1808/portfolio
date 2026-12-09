import { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { personalInfo, socialLinks } from "../data/portfolioData";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Internship / Collaboration Inquiry",
    message: "",
  });

  const handleCopyEmail = async () => {
    setCopyError("");
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(personalInfo.email);
      } else {
        const temp = document.createElement("textarea");
        temp.value = personalInfo.email;
        temp.setAttribute("readonly", "");
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(temp);
        if (!ok) throw new Error("Copy failed");
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError("Could not copy automatically. Click the email address to open your mail app.");
      setTimeout(() => setCopyError(""), 4000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).");
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg("Please enter a valid email address so I can reply to you.");
      return;
    }
    if (trimmedSubject.length < 3) {
      setErrorMsg("Please include a brief subject for your message.");
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg("Please enter a message of at least 10 characters.");
      return;
    }

    const subject = encodeURIComponent(
      `[Portfolio] ${trimmedSubject} — ${trimmedName}`
    );
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSuccessMsg(
      `Success! Opening your email client with your message addressed to ${personalInfo.email}.`
    );
    setFormData({
      name: "",
      email: "",
      subject: "Internship / Collaboration Inquiry",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="bg-section-alt flex min-h-[calc(100vh-4.25rem)] scroll-mt-16 flex-col justify-center border-t py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="inline-block rounded-md border border-[#E8DADD] bg-[#FFFFFF] px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#5B1020] uppercase dark:border-[#5B1020]/60 dark:bg-[#080808] dark:text-[#F5F0F1]">
            06 / Get in Touch
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#160609] sm:text-4xl dark:text-[#FFFFFF]">
            Contact &amp; Connect
          </h2>
          <p className="mt-2 max-w-2xl text-base font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
            Interested in internships, AI/ML collaborations, or full-stack software projects? Feel free to reach out directly or send a message below.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Info & Profiles */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="surface-card rounded-2xl border p-5 shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E8DADD] bg-[#F8F3F4] px-3 py-1 text-xs font-bold text-[#5B1020] dark:border-[#5B1020]/60 dark:bg-[#080808] dark:text-[#F5F0F1]">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#8E263D]" />
                <span>{personalInfo.availability}</span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="surface-inner flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3.5">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#5B1020] dark:text-[#8E263D]" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-[#51464A] uppercase dark:font-semibold dark:text-[#A9A1A3]">
                        Email
                      </p>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="block break-all text-sm font-bold text-[#160609] hover:text-[#5B1020] sm:truncate dark:font-semibold dark:text-[#FFFFFF] dark:hover:text-[#F5F0F1]"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-secondary-burgundy inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8E263D]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {copied && (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-xl border border-[#5B1020]/35 bg-[#F8F3F4] px-3 py-2 text-xs font-semibold text-[#5B1020] dark:border-[#8E263D]/60 dark:bg-[#350B16]/70 dark:text-[#FFFFFF]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8E263D]" />
                    <span>Email address copied to clipboard!</span>
                  </div>
                )}

                {copyError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-[#8E263D] bg-[#350B16]/15 px-3 py-2 text-xs font-semibold text-[#5B1020] dark:bg-[#350B16]/80 dark:text-[#FFFFFF]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-[#8E263D]" />
                    <span>{copyError}</span>
                  </div>
                )}

                <div className="surface-inner flex items-start gap-3 rounded-xl border p-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#5B1020] dark:text-[#8E263D]" />
                  <div>
                    <p className="text-xs font-bold text-[#51464A] uppercase dark:font-semibold dark:text-[#A9A1A3]">
                      Phone
                    </p>
                    <a
                      href={`tel:+91${personalInfo.phone}`}
                      className="text-sm font-bold text-[#160609] hover:text-[#5B1020] dark:font-semibold dark:text-[#FFFFFF] dark:hover:text-[#F5F0F1]"
                    >
                      +91 {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="surface-inner flex items-start gap-3 rounded-xl border p-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5B1020] dark:text-[#8E263D]" />
                  <div>
                    <p className="text-xs font-bold text-[#51464A] uppercase dark:font-semibold dark:text-[#A9A1A3]">
                      Location
                    </p>
                    <p className="text-sm font-bold text-[#160609] dark:font-semibold dark:text-[#FFFFFF]">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[#E8DADD] pt-5 dark:border-[#350B16]">
                <a
                  href={personalInfo.resumeUrl}
                  download="Sabari_Abinaya_K_Resume.pdf"
                  className="btn-primary-burgundy inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

            <div className="surface-card rounded-2xl border p-5 shadow-sm">
              <p className="mb-3 text-xs font-bold tracking-wider text-[#51464A] uppercase dark:font-semibold dark:text-[#A9A1A3]">
                Social &amp; Coding Profiles
              </p>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-inner inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold text-[#160609] transition-colors hover:border-[#8E263D] hover:text-[#5B1020] dark:text-[#F5F0F1] dark:hover:text-[#FFFFFF]"
                  >
                    <span>{s.name}</span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="surface-card min-w-0 rounded-2xl border p-6 shadow-sm sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-extrabold text-[#160609] dark:font-bold dark:text-[#FFFFFF]">
              Send a Message
            </h3>
            <p className="mt-1 text-sm font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
              Complete the fields below to compose a direct email to{" "}
              <a
                href={`mailto:${personalInfo.email}`}
                className="font-semibold text-[#5B1020] underline decoration-[#8E263D]/50 underline-offset-2 dark:text-[#F5F0F1]"
              >
                {personalInfo.email}
              </a>
              .
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#8E263D] bg-[#350B16]/12 px-4 py-3 text-sm font-semibold text-[#5B1020] dark:bg-[#350B16]/80 dark:text-[#FFFFFF]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8E263D]" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#5B1020]/40 bg-[#F8F3F4] px-4 py-3 text-sm font-semibold text-[#5B1020] dark:border-[#8E263D]/60 dark:bg-[#350B16]/70 dark:text-[#FFFFFF]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8E263D]" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-bold text-[#160609] uppercase dark:font-semibold dark:text-[#F5F0F1]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => {
                      setErrorMsg("");
                      setFormData((prev) => ({ ...prev, name: e.target.value }));
                    }}
                    className="surface-inner w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#160609] outline-none focus:border-[#8E263D] dark:text-[#FFFFFF]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-bold text-[#160609] uppercase dark:font-semibold dark:text-[#F5F0F1]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setErrorMsg("");
                      setFormData((prev) => ({ ...prev, email: e.target.value }));
                    }}
                    className="surface-inner w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#160609] outline-none focus:border-[#8E263D] dark:text-[#FFFFFF]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-bold text-[#160609] uppercase dark:font-semibold dark:text-[#F5F0F1]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => {
                    setErrorMsg("");
                    setFormData((prev) => ({ ...prev, subject: e.target.value }));
                  }}
                  className="surface-inner w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#160609] outline-none focus:border-[#8E263D] dark:text-[#FFFFFF]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-bold text-[#160609] uppercase dark:font-semibold dark:text-[#F5F0F1]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => {
                    setErrorMsg("");
                    setFormData((prev) => ({ ...prev, message: e.target.value }));
                  }}
                  className="surface-inner w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#160609] outline-none focus:border-[#8E263D] dark:text-[#FFFFFF]"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="btn-primary-burgundy inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
