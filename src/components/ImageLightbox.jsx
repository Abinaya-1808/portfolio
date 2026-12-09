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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080808]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-[#E8DADD] bg-[#FFFFFF] shadow-2xl dark:border-[#350B16] dark:bg-[#160609]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E8DADD] px-5 py-4 dark:border-[#350B16]">
          <div>
            <h3 className="font-display text-base font-extrabold text-[#160609] sm:text-lg dark:font-bold dark:text-[#FFFFFF]">
              {item.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-[#51464A] dark:font-normal dark:text-[#A9A1A3]">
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
                className="btn-primary-burgundy inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold"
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
                className="btn-secondary-burgundy inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Original PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="surface-inner flex h-8 w-8 items-center justify-center rounded-lg border text-[#160609] hover:border-[#8E263D] dark:text-[#F5F0F1]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex max-h-[76vh] items-center justify-center overflow-auto bg-[#F8F3F4] p-4 dark:bg-[#080808]">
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
