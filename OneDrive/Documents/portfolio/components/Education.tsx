import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { FadeIn } from "./ui/MotionPrimitives";
import { SectionHeading } from "./ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Education"
            title="Academic Background"
            description="A foundation in mathematical sciences and computer science, paired with intensive practical full-stack web training."
          />
        </FadeIn>

        <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-slate-800 before:to-transparent md:before:left-6">
          {personalInfo.education.map((edu, index) => (
            <FadeIn key={`${edu.institution}-${edu.period}`} delay={index * 0.05}>
              <article className="relative pl-12 md:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-2 flex h-4 w-4 items-center justify-center rounded-full border border-indigo-400 bg-[#060913] md:left-4"
                >
                  <span className="h-2 w-2 rounded-full bg-indigo-400" />
                </span>

                <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 transition hover:border-slate-700/90">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-indigo-300">
                          <GraduationCap
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>{edu.institution}</span>
                        </span>
                        {edu.status ? (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                            {edu.status}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="mt-2 text-lg font-semibold text-slate-50">
                        {edu.degree}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-slate-300 sm:flex-col sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1 font-mono">
                        <Calendar
                          className="h-3.5 w-3.5 text-indigo-400"
                          aria-hidden="true"
                        />
                        {edu.period}
                      </span>
                      {edu.location ? (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1">
                          <MapPin
                            className="h-3.5 w-3.5 text-slate-400"
                            aria-hidden="true"
                          />
                          {edu.location}
                        </span>
                      ) : null}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {edu.focus}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
