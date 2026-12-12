"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, FileText, Info, X } from "lucide-react";
import { personalInfo, type CvDocument } from "@/data/personal";

export type CvAvailability = Record<CvDocument["id"], boolean>;

interface CvDownloadMenuProps {
  cvAvailability: CvAvailability;
  variant?: "primary" | "secondary" | "compact";
  align?: "left" | "right";
}

export function CvDownloadMenu({
  cvAvailability,
  variant = "secondary",
  align = "right",
}: CvDownloadMenuProps) {
  const [open, setOpen] = useState(false);
  const [missingDoc, setMissingDoc] = useState<CvDocument | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        setMissingDoc(null);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const buttonClasses =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500 active:scale-[0.99]"
      : variant === "compact"
        ? "inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-100 transition hover:border-indigo-400/60 hover:bg-slate-800/90"
        : "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-5 py-3 text-sm font-medium text-slate-100 backdrop-blur-sm transition hover:border-indigo-400/60 hover:bg-slate-800/80";

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={buttonClasses}
      >
        <Download className="h-4 w-4 text-indigo-300" aria-hidden="true" />
        <span>Download CV</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          aria-label="CV download options"
          className={`absolute z-50 mt-2 w-72 rounded-2xl border border-slate-700/70 bg-[#0b1120]/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl ${
            align === "right" ? "right-0" : "left-0"
          }`}
        >
          <div className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-400">
            Select CV Version
          </div>
          <div className="mt-1 space-y-1">
            {personalInfo.cvDocuments.map((doc) => {
              const isAvailable = cvAvailability[doc.id];

              if (isAvailable) {
                return (
                  <a
                    key={doc.id}
                    role="menuitem"
                    href={doc.publicPath}
                    download={doc.fileName}
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-3 rounded-xl p-2.5 text-left transition hover:bg-indigo-500/10"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium text-slate-100">
                        {doc.title}
                      </span>
                      <span className="mt-0.5 block text-xs leading-snug text-slate-400">
                        {doc.subtitle}
                      </span>
                    </span>
                  </a>
                );
              }

              return (
                <button
                  key={doc.id}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setOpen(false);
                    setMissingDoc(doc);
                  }}
                  className="flex w-full items-start gap-3 rounded-xl p-2.5 text-left transition hover:bg-slate-800/80"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80 text-slate-300">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2 text-sm font-medium text-slate-100">
                      <span>{doc.title}</span>
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                        PDF
                      </span>
                    </span>
                    <span className="mt-0.5 block text-xs leading-snug text-slate-400">
                      {doc.subtitle}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {missingDoc ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setMissingDoc(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-700/80 bg-[#0b1120] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-300">
                  <Info className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3
                    id="cv-notice-title"
                    className="text-base font-semibold text-slate-100"
                  >
                    {missingDoc.title}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Original PDF file not yet attached
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMissingDoc(null)}
                aria-label="Close notice"
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              To keep CV downloads authentic, this portfolio only serves your
              original PDF documents. Place your PDF file at{" "}
              <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-indigo-300">
                public{missingDoc.publicPath}
              </code>{" "}
              and this button will download it directly.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
              <a
                href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                  `Request for ${missingDoc.title}`
                )}`}
                onClick={() => setMissingDoc(null)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-indigo-400/60 hover:bg-slate-800"
              >
                Request CV via Email
              </a>
              <button
                type="button"
                onClick={() => setMissingDoc(null)}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-indigo-500"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
