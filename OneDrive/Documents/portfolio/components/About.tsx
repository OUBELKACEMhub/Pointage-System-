import { Code2, Cpu, Database, Globe2, GraduationCap } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { FadeIn } from "./ui/MotionPrimitives";
import { SectionHeading } from "./ui/SectionHeading";

const pillarCards = [
  {
    icon: Code2,
    title: "Web Application Development",
    description:
      "Designing responsive interfaces and structured backends using Laravel, React, Blade, Tailwind CSS, and REST APIs.",
    accent: "text-sky-400 border-sky-500/25 bg-sky-500/10",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Building ETL pipelines with Python, PostgreSQL, MySQL, Bronze / Silver / Gold architecture, and Apache Airflow orchestration.",
    accent: "text-cyan-400 border-cyan-500/25 bg-cyan-500/10",
  },
  {
    icon: Cpu,
    title: "Artificial Intelligence",
    description:
      "Exploring machine learning, deep learning CNN models, MLflow experiment tracking, and Gemini AI API integration.",
    accent: "text-violet-400 border-violet-500/25 bg-violet-500/10",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="About Me"
            title="Bridging Full Stack Engineering, Data Pipelines & AI"
            description="A computer science graduate and full-stack student focused on building practical, well-structured software and data systems."
          />
        </FadeIn>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Narrative */}
          <FadeIn delay={0.05} className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-slate-800/80 bg-[#0b1120]/80 p-6 sm:p-8">
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {personalInfo.aboutParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 grid gap-4 border-t border-slate-800/80 pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Current Focus
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-100">
                      Full Stack Web Development @ YOUCODE (UM6P)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-300">
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Languages
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {personalInfo.languages.map((lang) => (
                        <span
                          key={lang.name}
                          className="rounded-md border border-slate-700/80 bg-slate-900/90 px-2 py-0.5 text-xs text-slate-200"
                        >
                          {lang.name}{" "}
                          <span className="text-slate-400">({lang.level})</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          {/* Three disciplines */}
          <FadeIn delay={0.1} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-4">
              {pillarCards.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-800/80 bg-[#0b1120]/80 p-5 transition hover:border-slate-700"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${pillar.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-semibold text-slate-100">
                          {pillar.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
