import { useEffect } from "react";
import { ExternalLink, FileText, X } from "lucide-react";

export default function ImageLightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-700 bg-white shadow-2xl dark:bg-[#0b1221]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200/80 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white">
              {item.title}
            </h3>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {item.issuer}
              {item.date ? ` • ${item.date}` : ""}
              {item.certId ? ` • ID: ${item.certId}` : ""}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {item.verifyUrl && (
              <a
                href={item.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500/15 px-3 py-1.5 text-xs font-semibold text-sky-600 hover:bg-sky-500 hover:text-white dark:text-sky-400"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Verify</span>
              </a>
            )}
            {item.pdfUrl && (
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:text-slate-200"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Original PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex max-h-[76vh] items-center justify-center overflow-auto bg-slate-100 p-4 dark:bg-slate-950">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-[70vh] w-auto rounded-lg object-contain shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}

