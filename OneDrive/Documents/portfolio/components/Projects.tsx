"use client";

import { useMemo, useState } from "react";
import {
  projectFilterTabs,
  projects,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { FadeIn } from "./ui/MotionPrimitives";
import { SectionHeading } from "./ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="border-t border-slate-800/70 bg-[#070b16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Projects"
            title="Selected Engineering & AI Projects"
            description="Practical applications spanning Full Stack web platforms, Bronze/Silver/Gold data pipelines, machine learning workflows, and deep learning computer vision."
          />
        </FadeIn>

        {/* Category Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap gap-2"
        >
          {projectFilterTabs.map((tab) => {
            const isActive = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.value)}
                className={`rounded-xl px-4 py-2 text-xs font-medium transition sm:text-sm ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                    : "border border-slate-800 bg-[#0b1120] text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.04}>
              <ProjectCard
                project={project}
                onInspect={(proj) => setSelectedProject(proj)}
              />
            </FadeIn>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
