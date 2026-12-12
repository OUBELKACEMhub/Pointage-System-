import {
  BrainCircuit,
  Code2,
  Container,
  Database,
  Layout,
  PenTool,
} from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/skills";
import { FadeIn } from "./ui/MotionPrimitives";
import { SectionHeading } from "./ui/SectionHeading";

const categoryIcons: Record<string, typeof Layout> = {
  frontend: Layout,
  backend: Code2,
  "data-engineering": Database,
  "ai-ml": BrainCircuit,
  "devops-tools": Container,
  "software-design": PenTool,
};

const accentStyles: Record<
  SkillCategory["accent"],
  {
    iconBox: string;
    badgeHover: string;
    dot: string;
    topGlow: string;
  }
> = {
  sky: {
    iconBox: "border-sky-500/30 bg-sky-500/10 text-sky-300",
    badgeHover: "hover:border-sky-500/40 hover:bg-sky-500/10",
    dot: "bg-sky-400",
    topGlow: "via-sky-500/40",
  },
  indigo: {
    iconBox: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300",
    badgeHover: "hover:border-indigo-500/40 hover:bg-indigo-500/10",
    dot: "bg-indigo-400",
    topGlow: "via-indigo-500/40",
  },
  cyan: {
    iconBox: "border-cyan-500/30 bg-cyan-500/10 text-cyan-300",
    badgeHover: "hover:border-cyan-500/40 hover:bg-cyan-500/10",
    dot: "bg-cyan-400",
    topGlow: "via-cyan-500/40",
  },
  violet: {
    iconBox: "border-violet-500/30 bg-violet-500/10 text-violet-300",
    badgeHover: "hover:border-violet-500/40 hover:bg-violet-500/10",
    dot: "bg-violet-400",
    topGlow: "via-violet-500/40",
  },
  emerald: {
    iconBox: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    badgeHover: "hover:border-emerald-500/40 hover:bg-emerald-500/10",
    dot: "bg-emerald-400",
    topGlow: "via-emerald-500/40",
  },
  amber: {
    iconBox: "border-amber-500/30 bg-amber-500/10 text-amber-300",
    badgeHover: "hover:border-amber-500/40 hover:bg-amber-500/10",
    dot: "bg-amber-400",
    topGlow: "via-amber-500/40",
  },
};

export function Skills() {
  return (
    <section
      id="skills"
      className="border-t border-slate-800/70 bg-[#070b16] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Tools, Languages & Architectures"
            description="Organized across full-stack software development, data engineering pipelines, AI/ML workflows, and system modeling."
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.id] ?? Code2;
            const styles = accentStyles[category.accent];

            return (
              <FadeIn key={category.id} delay={index * 0.04}>
                <article className="group relative flex h-full flex-col rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 transition hover:border-slate-700/90">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent ${styles.topGlow} to-transparent opacity-0 transition group-hover:opacity-100`}
                  />

                  <div className="flex items-start gap-3.5">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${styles.iconBox}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-slate-100">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-400">
                        {category.description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className={`inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition ${styles.badgeHover}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${styles.dot}`}
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                        <span className="font-mono text-[10px] text-slate-500">
                          {skill.tag}
                        </span>
                      </span>
                    ))}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
