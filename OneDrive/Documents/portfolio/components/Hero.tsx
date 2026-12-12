"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Layers,
  Mail,
  Sparkles,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { personalInfo } from "@/data/personal";
import { CvDownloadMenu, type CvAvailability } from "./CvDownloadMenu";

interface HeroProps {
  cvAvailability: CvAvailability;
  hasProfileImage: boolean;
}

export function Hero({ cvAvailability, hasProfileImage }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const { github, linkedin } = personalInfo.socialLinks;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[320px] w-[420px] rounded-full bg-blue-500/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span>{personalInfo.statusBadge}</span>
            </div>

            <p className="mt-6 font-mono text-xs tracking-wider text-indigo-300 uppercase sm:text-sm">
              {personalInfo.headline}
            </p>

            <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {personalInfo.heroGreeting}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {personalInfo.heroSummary}
            </p>

            <p className="mt-3 max-w-xl font-mono text-xs text-slate-400 sm:text-sm">
              &ldquo;{personalInfo.identityStatement}&rdquo;
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-500 active:scale-[0.99]"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <CvDownloadMenu
                cvAvailability={cvAvailability}
                variant="secondary"
                align="left"
              />

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/50 px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:bg-slate-800/70"
              >
                <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {github.url ? (
                <a
                  href={github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub profile (${github.username})`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-indigo-400/50 hover:text-white"
                >
                  <GithubIcon className="h-4 w-4 text-slate-300" />
                  <span>GitHub</span>
                </a>
              ) : null}

              {linkedin.url ? (
                <a
                  href={linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn profile (${linkedin.username})`}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-indigo-400/50 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  title={linkedin.note}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-indigo-400/50 hover:text-white"
                >
                  <LinkedinIcon className="h-4 w-4 text-blue-400" />
                  <span>LinkedIn · {linkedin.username}</span>
                </a>
              )}

              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-indigo-400/50 hover:text-white"
              >
                <Mail className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                <span>{personalInfo.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Profile Photo & Technical Focus Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-3xl border border-slate-800/90 bg-[#0b1120]/85 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl">
              <div
                aria-hidden="true"
                className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent"
              />

              {/* Profile photo frame */}
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0d1528] to-indigo-950/60">
                {hasProfileImage ? (
                  <div className="relative aspect-[4/4] w-full bg-slate-100">
                    <Image
                      src={personalInfo.profileImagePath}
                      alt={`${personalInfo.fullName} portrait`}
                      fill
                      priority
                      className="object-cover object-top"
                      sizes="(max-width: 768px) 100vw, 420px"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1120]/55 via-transparent to-transparent"
                    />
                  </div>
                ) : (
                  <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center p-6 text-center">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-dot-pattern opacity-40"
                    />
                    <div className="relative flex h-24 w-24 items-center justify-center rounded-2xl border border-indigo-400/35 bg-indigo-500/15 shadow-inner shadow-indigo-500/20">
                      <span className="font-mono text-3xl font-bold tracking-tight text-indigo-200">
                        AO
                      </span>
                    </div>
                    <p className="relative mt-4 text-sm font-medium text-slate-200">
                      {personalInfo.fullName}
                    </p>
                    <p className="relative mt-1 font-mono text-xs text-slate-400">
                      YOUCODE (UM6P) · Ibn Zohr University
                    </p>
                  </div>
                )}
              </div>

              {/* Quick discipline summary */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-3">
                  <Layers className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <p className="mt-2 text-xs font-medium text-slate-200">
                    Full Stack
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Laravel & React
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-3">
                  <Database className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <p className="mt-2 text-xs font-medium text-slate-200">
                    Data Eng.
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Airflow & ETL
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800/90 bg-slate-900/60 p-3">
                  <Sparkles className="h-4 w-4 text-violet-400" aria-hidden="true" />
                  <p className="mt-2 text-xs font-medium text-slate-200">
                    AI & ML
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    MLflow & CNN
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
