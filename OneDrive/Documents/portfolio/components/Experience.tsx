import { Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { personalInfo } from "@/data/personal";
import { FadeIn } from "./ui/MotionPrimitives";
import { SectionHeading } from "./ui/SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Experience"
            title="Professional Internship"
            description="Practical industry experience integrating biometric hardware systems with web dashboards and automated synchronization."
          />
        </FadeIn>

        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-slate-800 before:to-transparent md:before:left-6">
          {personalInfo.experience.map((item) => (
            <FadeIn key={`${item.company}-${item.period}`} delay={0.05}>
              <article className="relative pl-12 md:pl-16">
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-2 flex h-4 w-4 items-center justify-center rounded-full border border-indigo-400 bg-[#060913] md:left-4"
                >
                  <span className="h-2 w-2 rounded-full bg-indigo-400" />
                </span>

                <div className="rounded-2xl border border-slate-800/80 bg-[#0b1120]/90 p-6 shadow-xl shadow-black/20 sm:p-8">
                  <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-indigo-300">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Internship</span>
                      </div>
                      <h3 className="mt-2 text-xl font-semibold text-slate-50">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-indigo-300">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-slate-300 sm:flex-col sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 font-mono">
                        <Calendar
                          className="h-3.5 w-3.5 text-indigo-400"
                          aria-hidden="true"
                        />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5">
                        <MapPin
                          className="h-3.5 w-3.5 text-slate-400"
                          aria-hidden="true"
                        />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Key Responsibilities
                    </h4>
                    <ul className="mt-3 space-y-2.5">
                      {item.responsibilities.map((resp, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 border-t border-slate-800/70 pt-5">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      Technologies Used
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-xs text-indigo-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
