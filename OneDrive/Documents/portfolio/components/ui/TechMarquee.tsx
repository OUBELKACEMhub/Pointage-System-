const marqueeItems = [
  { name: "Laravel 11", group: "Full Stack" },
  { name: "React", group: "Frontend" },
  { name: "Tailwind CSS", group: "UI" },
  { name: "Python", group: "Data & AI" },
  { name: "Apache Airflow", group: "Orchestration" },
  { name: "PostgreSQL", group: "Data Warehouse" },
  { name: "MySQL", group: "Database" },
  { name: "Scikit-learn", group: "Machine Learning" },
  { name: "TensorFlow / Keras", group: "Deep Learning" },
  { name: "MLflow", group: "Experiment Tracking" },
  { name: "FastAPI", group: "API Serving" },
  { name: "Docker", group: "Containers" },
  { name: "Gemini AI API", group: "GenAI" },
  { name: "Streamlit", group: "Data Apps" },
];

export function TechMarquee() {
  const repeated = [...marqueeItems, ...marqueeItems];

  return (
    <div
      aria-label="Core technologies overview"
      className="group relative overflow-hidden border-b border-slate-800/70 bg-[#070b16]/90 py-4"
    >
      {/* Left & right fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#070b16] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#070b16] to-transparent sm:w-28"
      />

      <div className="animate-marquee flex items-center gap-3 px-4">
        {repeated.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            className="flex shrink-0 items-center gap-2.5 rounded-full border border-slate-800/90 bg-[#0b1120]/90 px-4 py-1.5 text-xs text-slate-300 transition hover:border-indigo-500/40 hover:text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
            <span className="font-medium">{item.name}</span>
            <span className="font-mono text-[10px] text-slate-500">
              {item.group}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
