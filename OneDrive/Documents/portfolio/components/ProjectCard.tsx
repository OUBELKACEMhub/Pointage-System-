"use client";

import { ArrowUpRight, Eye, Lock } from "lucide-react";
import { GithubIcon } from "./ui/BrandIcons";
import type { ProjectItem } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectCardProps {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}

const categoryBadgeColors: Record<ProjectItem["category"], string> = {
  "Full Stack Development":
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  "Data Engineering": "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
  "Machine Learning": "border-violet-500/30 bg-violet-500/10 text-violet-300",
  "Deep Learning": "border-blue-500/30 bg-blue-500/10 text-blue-300",
};

export function ProjectCard({ project, onInspect }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-800/85 bg-[#0b1120]/90 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-950/30">
      <button
        type="button"
        onClick={() => onInspect(project)}
        className="w-full text-left focus:outline-none"
        aria-label={`View details for ${project.title}`}
      >
        <ProjectVisual project={project} compact />
      </button>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
              categoryBadgeColors[project.category]
            }`}
          >
            {project.category}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-slate-50 transition group-hover:text-indigo-300">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="text-left"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {project.shortDescription}
        </p>

        {/* Highlights */}
        <ul className="mt-4 space-y-1.5 text-xs text-slate-300">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <span
                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-indigo-400"
                aria-hidden="true"
              />
              <span>{feature}</span>
            </li>
          ))}
          {project.features.length > 3 ? (
            <li className="pl-3 font-mono text-[11px] text-indigo-300">
              +{project.features.length - 3} more features in details
            </li>
          ) : null}
        </ul>

        {/* Tech stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-800 bg-slate-900/90 px-2 py-0.5 font-mono text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-800/80 pt-4">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600/90 px-3 py-2 text-xs font-medium text-white transition hover:bg-indigo-500"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Details</span>
          </button>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-indigo-400/60 hover:text-white"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onInspect(project)}
              title="Repository URL not yet linked — configure githubUrl in data/projects.ts"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs font-medium text-slate-400 transition hover:border-slate-700 hover:text-slate-200"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>Repo Soon</span>
            </button>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-700/80 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-indigo-400/60 hover:text-white"
            >
              <span>Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span
              title="Live demo URL is only shown when a real deployment URL is provided"
              className="inline-flex items-center gap-1 rounded-xl border border-slate-800/70 bg-slate-900/40 px-2.5 py-2 text-[11px] text-slate-500"
            >
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>Demo</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
