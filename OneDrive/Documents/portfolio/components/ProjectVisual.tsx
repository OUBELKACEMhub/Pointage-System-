import Image from "next/image";
import type { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

export function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  if (project.imagePath) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-slate-800 bg-[#060913] ${
          compact ? "h-44" : "h-56 sm:h-64"
        }`}
      >
        <Image
          src={project.imagePath}
          alt={`${project.title} visual background`}
          fill
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 100vw, 480px"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-[#060913]/20 to-transparent"
        />
        <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between gap-2">
          <span className="rounded-md border border-slate-700/80 bg-[#060913]/80 px-2.5 py-1 font-mono text-[10px] text-slate-200 backdrop-blur-md">
            {project.title}
          </span>
          <span className="rounded-md border border-indigo-500/30 bg-indigo-500/15 px-2 py-0.5 font-mono text-[10px] text-indigo-200 backdrop-blur-md">
            {project.technologies.slice(0, 2).join(" · ")}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#0c1427] via-[#09101f] to-[#060913] p-4 ${
        compact ? "h-44" : "h-56"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-45"
      />

      {project.visualPattern === "pitch-map" ? (
        <div className="relative flex w-full max-w-[260px] flex-col gap-2.5">
          <div className="flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300">
            <span>5v5 Pitch Map</span>
            <span>OpenWeather + AI</span>
          </div>
          <div className="relative h-20 rounded-lg border border-emerald-400/25 bg-emerald-950/30 p-2">
            <div className="flex h-full items-center justify-center rounded border border-dashed border-emerald-400/30">
              <span className="h-6 w-6 rounded-full border border-emerald-400/40" />
            </div>
            <span className="absolute top-3 left-5 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/80" />
            <span className="absolute right-6 bottom-3 h-2.5 w-2.5 rounded-full bg-sky-400 shadow-sm shadow-sky-400/80" />
          </div>
        </div>
      ) : null}

      {project.visualPattern === "biometric-sync" ? (
        <div className="relative flex w-full max-w-[270px] items-center justify-between gap-2">
          <div className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-2 text-center">
            <p className="font-mono text-[10px] text-indigo-300">Hardware</p>
            <p className="mt-0.5 text-xs font-medium text-slate-200">
              ZKTeco / BioStar
            </p>
          </div>
          <div className="flex flex-1 flex-col items-center">
            <span className="font-mono text-[10px] text-slate-400">
              Python Sync
            </span>
            <div className="mt-1 h-px w-full bg-gradient-to-r from-indigo-400 via-sky-400 to-indigo-400" />
          </div>
          <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-2 text-center">
            <p className="font-mono text-[10px] text-sky-300">Web App</p>
            <p className="mt-0.5 text-xs font-medium text-slate-200">
              Laravel UI
            </p>
          </div>
        </div>
      ) : null}

      {project.visualPattern === "medallion-flow" ? (
        <div className="relative flex w-full max-w-[280px] flex-col gap-2">
          <div className="grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2 py-2 text-amber-200">
              Bronze
              <span className="mt-0.5 block text-[9px] text-slate-400">
                Raw API
              </span>
            </div>
            <div className="rounded-lg border border-slate-500/35 bg-slate-500/10 px-2 py-2 text-slate-200">
              Silver
              <span className="mt-0.5 block text-[9px] text-slate-400">
                Validated
              </span>
            </div>
            <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-2 py-2 text-cyan-200">
              Gold
              <span className="mt-0.5 block text-[9px] text-slate-400">
                Risk Score
              </span>
            </div>
          </div>
          <div className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-center font-mono text-[10px] text-slate-400">
            Airflow DAG → PostgreSQL UPSERT → Streamlit
          </div>
        </div>
      ) : null}

      {project.visualPattern === "ml-pipeline" ? (
        <div className="relative flex w-full max-w-[270px] flex-col gap-2">
          <div className="flex items-center justify-between gap-1.5 font-mono text-[10px]">
            <span className="rounded border border-violet-500/30 bg-violet-500/10 px-2 py-1 text-violet-200">
              KNNImputer
            </span>
            <span className="text-slate-500">→</span>
            <span className="rounded border border-violet-500/30 bg-violet-500/10 px-2 py-1 text-violet-200">
              K-Means
            </span>
            <span className="text-slate-500">→</span>
            <span className="rounded border border-indigo-500/30 bg-indigo-500/10 px-2 py-1 text-indigo-200">
              GridSearch
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1 text-center font-mono text-[9px] text-slate-300">
            <span className="rounded bg-slate-900/90 py-1 border border-slate-800">
              LogReg
            </span>
            <span className="rounded bg-slate-900/90 py-1 border border-slate-800">
              Tree
            </span>
            <span className="rounded bg-slate-900/90 py-1 border border-slate-800">
              RF
            </span>
            <span className="rounded bg-slate-900/90 py-1 border border-slate-800">
              SVM
            </span>
          </div>
          <div className="text-center font-mono text-[10px] text-slate-400">
            MLflow · Airflow · FastAPI · Docker
          </div>
        </div>
      ) : null}

      {project.visualPattern === "mri-cnn" ? (
        <div className="relative flex w-full max-w-[270px] flex-col gap-2">
          <div className="flex items-center justify-between gap-1">
            {[1, 2, 3, 4].map((block) => (
              <div
                key={block}
                className="flex-1 rounded-lg border border-blue-500/30 bg-blue-500/10 py-2 text-center font-mono text-[10px] text-blue-200"
              >
                Conv {block}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[9px] text-slate-300">
            <span className="rounded border border-slate-800 bg-slate-900/90 px-2 py-1 text-center">
              Glioma · Meningioma
            </span>
            <span className="rounded border border-slate-800 bg-slate-900/90 px-2 py-1 text-center">
              No Tumor · Pituitary
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
