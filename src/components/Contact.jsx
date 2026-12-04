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
      className="flex min-h-[calc(100vh-4.25rem)] scroll-mt-16 flex-col justify-center border-t border-slate-200/70 bg-slate-50/70 py-16 sm:py-20 dark:border-slate-800/70 dark:bg-[#080f1e]/60"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="mb-10">
          <span className="font-mono text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
            06 / Get in Touch
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Contact &amp; Connect
          </h2>
          <p className="mt-2 max-w-2xl text-base font-medium text-slate-800 dark:font-normal dark:text-slate-400">
            Interested in internships, AI/ML collaborations, or full-stack software projects? Feel free to reach out directly or send a message below.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Info & Profiles */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0d1526]">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span>{personalInfo.availability}</span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-700 uppercase dark:font-semibold dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="block break-all text-sm font-bold text-slate-950 hover:text-sky-700 sm:truncate dark:font-semibold dark:text-white dark:hover:text-sky-400"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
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
                    className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Email address copied to clipboard!</span>
                  </div>
                )}

                {copyError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{copyError}</span>
                  </div>
                )}

                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                  <div>
                    <p className="text-xs font-bold text-slate-700 uppercase dark:font-semibold dark:text-slate-400">
                      Phone
                    </p>
                    <a
                      href={`tel:+91${personalInfo.phone}`}
                      className="text-sm font-bold text-slate-950 hover:text-sky-700 dark:font-semibold dark:text-white dark:hover:text-sky-400"
                    >
                      +91 {personalInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900/70">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  <div>
                    <p className="text-xs font-bold text-slate-700 uppercase dark:font-semibold dark:text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-bold text-slate-950 dark:font-semibold dark:text-white">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <a
                  href={personalInfo.resumeUrl}
                  download="Sabari_Abinaya_K_Resume.pdf"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-sky-500/20 transition-all hover:brightness-110"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#0d1526]">
              <p className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Social &amp; Coding Profiles
              </p>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <span>{s.name}</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Message Form */}
          <div className="min-w-0 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-[#0d1526]">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Send a Message
            </h3>
            <p className="mt-1 text-sm font-medium text-slate-700 dark:font-normal dark:text-slate-400">
              Complete the fields below to compose a direct email to{" "}
              <a
                href={`mailto:${personalInfo.email}`}
                className="font-medium text-sky-600 underline decoration-sky-500/40 underline-offset-2 dark:text-sky-400"
              >
                {personalInfo.email}
              </a>
              .
            </p>

            {errorMsg && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-700 dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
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
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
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
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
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
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-slate-700 uppercase dark:text-slate-300"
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
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition-all hover:brightness-110 sm:w-auto"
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
