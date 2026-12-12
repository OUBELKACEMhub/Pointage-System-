"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigationLinks, personalInfo } from "@/data/personal";
import { CvDownloadMenu, type CvAvailability } from "./CvDownloadMenu";

interface NavbarProps {
  cvAvailability: CvAvailability;
}

export function Navbar({ cvAvailability }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800/80 bg-[#060913]/85 backdrop-blur-xl shadow-lg shadow-black/20"
          : "border-b border-transparent bg-[#060913]/60 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="group inline-flex items-center gap-2 font-mono text-base font-bold tracking-tight text-slate-50"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-indigo-500/40 bg-indigo-500/15 text-xs text-indigo-300 transition group-hover:border-indigo-400 group-hover:bg-indigo-500/25">
            AO
          </span>
          <span>{personalInfo.brandName}</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navigationLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800/60 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <CvDownloadMenu
            cvAvailability={cvAvailability}
            variant="compact"
            align="right"
          />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <CvDownloadMenu
            cvAvailability={cvAvailability}
            variant="compact"
            align="right"
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-200 transition hover:border-indigo-400/60 hover:text-white"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileOpen ? (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-slate-800/80 bg-[#060913]/95 px-4 py-4 backdrop-blur-xl lg:hidden"
        >
          <ul className="space-y-1">
            {navigationLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-slate-800/70 hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
