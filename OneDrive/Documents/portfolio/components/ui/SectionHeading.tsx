import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`mb-12 flex flex-col gap-4 ${
        isCentered
          ? "items-center text-center mx-auto max-w-2xl"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCentered ? "" : "max-w-2xl"}>
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-medium tracking-wider text-indigo-300 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
          {eyebrow}
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-base leading-relaxed text-slate-400">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
