"use client";

import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { navigationLinks, personalInfo } from "@/data/personal";

export function Footer() {
  const { github, linkedin } = personalInfo.socialLinks;
  const currentYear = new Date().getFullYear();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="border-t border-slate-800/80 bg-[#050811] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="font-mono text-base font-bold tracking-tight text-slate-100"
            >
              {personalInfo.fullName}
            </a>
            <p className="mt-1.5 text-xs text-slate-400">
              {personalInfo.headline}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-400">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition hover:text-slate-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            {github.url ? (
              <a
                href={github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-indigo-400/60 hover:text-white"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
            ) : null}

            {linkedin.url ? (
              <a
                href={linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-indigo-400/60 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            ) : (
              <a
                href="#contact"
                aria-label={`LinkedIn (${linkedin.username})`}
                title={linkedin.note}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-indigo-400/60 hover:text-white"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            )}

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email Ahmed Oubelkacem"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-indigo-400/60 hover:text-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 text-xs font-medium text-slate-300 transition hover:border-indigo-400/60 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800/70 pt-6 text-center text-xs text-slate-500 sm:text-left">
          © {currentYear} {personalInfo.fullName}. Built with Next.js,
          TypeScript, and Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
