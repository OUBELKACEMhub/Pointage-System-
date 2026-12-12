export interface SkillItem {
  name: string;
  tag: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accent: "indigo" | "sky" | "violet" | "emerald" | "amber" | "cyan";
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive interfaces, component architectures, and utility-first styling.",
    accent: "sky",
    skills: [
      { name: "HTML5", tag: "Markup" },
      { name: "CSS3", tag: "Styling" },
      { name: "JavaScript", tag: "Language" },
      { name: "React", tag: "UI Library" },
      { name: "Bootstrap", tag: "UI Framework" },
      { name: "Tailwind CSS", tag: "Utility CSS" },
      { name: "Blade", tag: "Templating" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Server-side applications, APIs, business logic, and multi-language fundamentals.",
    accent: "indigo",
    skills: [
      { name: "PHP", tag: "Language" },
      { name: "Laravel", tag: "Framework" },
      { name: "Python", tag: "Language" },
      { name: "JavaScript", tag: "Runtime" },
      { name: "Java", tag: "OOP" },
      { name: "C", tag: "Systems" },
      { name: "C#", tag: ".NET / OOP" },
    ],
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    description: "Structured ETL workflows, layered storage architectures, and reliable ingestion.",
    accent: "cyan",
    skills: [
      { name: "Python", tag: "Pipelines" },
      { name: "SQL", tag: "Querying" },
      { name: "PostgreSQL", tag: "Database" },
      { name: "MySQL", tag: "Database" },
      { name: "Apache Airflow", tag: "Orchestration" },
      { name: "ETL Pipelines", tag: "Data Flow" },
      { name: "Bronze / Silver / Gold Architecture", tag: "Medallion" },
      { name: "REST APIs", tag: "Ingestion" },
      { name: "Data Quality", tag: "Validation" },
    ],
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence & Machine Learning",
    description: "Supervised and unsupervised modeling, CNNs, experiment tracking, and GenAI integration.",
    accent: "violet",
    skills: [
      { name: "Scikit-learn", tag: "ML" },
      { name: "TensorFlow / Keras", tag: "Deep Learning" },
      { name: "CNN", tag: "Computer Vision" },
      { name: "K-Means", tag: "Clustering" },
      { name: "MLflow", tag: "Tracking" },
      { name: "Pandas", tag: "DataFrames" },
      { name: "NumPy", tag: "Numerical" },
      { name: "Matplotlib", tag: "Visualization" },
      { name: "Gemini AI API", tag: "GenAI" },
      { name: "Deep Learning", tag: "Neural Nets" },
    ],
  },
  {
    id: "devops-tools",
    title: "DevOps & Tools",
    description: "Containerization, web servers, API serving, interactive apps, and version control.",
    accent: "emerald",
    skills: [
      { name: "Docker", tag: "Containers" },
      { name: "Docker Compose", tag: "Multi-Container" },
      { name: "Git", tag: "Version Control" },
      { name: "GitHub", tag: "Collaboration" },
      { name: "FastAPI", tag: "API Serving" },
      { name: "Streamlit", tag: "Data Apps" },
      { name: "Nginx", tag: "Web Server" },
      { name: "Apache", tag: "Web Server" },
      { name: "Postman", tag: "API Testing" },
    ],
  },
  {
    id: "software-design",
    title: "Software Design",
    description: "System modeling, relational data conception, and agile delivery practices.",
    accent: "amber",
    skills: [
      { name: "UML", tag: "Modeling" },
      { name: "MCD", tag: "Data Modeling" },
      { name: "Scrum", tag: "Agile" },
    ],
  },
];
