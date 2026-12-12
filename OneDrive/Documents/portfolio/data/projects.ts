export type ProjectCategory =
  | "Full Stack Development"
  | "Data Engineering"
  | "Machine Learning"
  | "Deep Learning";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  shortDescription: string;
  technologies: string[];
  features: string[];
  relatedProject?: string;
  relatedProjectUrl?: string;
  imagePath?: string;
  githubUrl: string | null;
  liveDemoUrl: string | null;
  accentColor: string;
  visualPattern: "pitch-map" | "biometric-sync" | "medallion-flow" | "ml-pipeline" | "mri-cnn";
}

export const projectFilterTabs: Array<{
  label: string;
  value: "All" | ProjectCategory;
}> = [
  { label: "All Projects", value: "All" },
  { label: "Full Stack", value: "Full Stack Development" },
  { label: "Data Engineering", value: "Data Engineering" },
  { label: "Machine Learning", value: "Machine Learning" },
  { label: "Deep Learning", value: "Deep Learning" },
];

export const projects: ProjectItem[] = [
  {
    id: "korabooking",
    slug: "korabooking",
    title: "KoraBooking",
    category: "Full Stack Development",
    shortDescription:
      "A full-stack platform for booking 5-a-side football fields.",
    technologies: [
      "Laravel 11",
      "Blade",
      "MySQL",
      "Tailwind CSS",
      "Gemini AI API",
      "OpenWeather API",
      "Leaflet.js",
    ],
    features: [
      "Football field booking platform.",
      "AI-powered recommendations.",
      "Real-time weather information.",
      "Interactive map.",
    ],
    imagePath: "/images/projects/korabooking.jpg",
    githubUrl: "https://github.com/OUBELKACEMhub/Plateforme-KoraBooking",
    liveDemoUrl: null,
    accentColor: "emerald",
    visualPattern: "pitch-map",
  },
  {
    id: "zkpointe",
    slug: "zkpointe",
    title: "ZKPointe",
    category: "Full Stack Development",
    shortDescription:
      "A web application for automated employee attendance and time tracking.",
    technologies: [
      "Laravel",
      "Python",
      "REST API",
      "MySQL",
      "Tailwind CSS",
      "ZKTeco",
      "BioStar",
    ],
    features: [
      "Automated attendance management.",
      "Integration with biometric devices.",
      "Python synchronization scripts.",
      "Centralized Laravel dashboard.",
    ],
    imagePath: "/images/projects/zkpointe.jpg",
    githubUrl: "https://github.com/OUBELKACEMhub/Pointage-System-",
    liveDemoUrl: null,
    accentColor: "indigo",
    visualPattern: "biometric-sync",
  },
  {
    id: "meteorisk",
    slug: "meteorisk",
    title: "MétéoRisk",
    category: "Data Engineering",
    shortDescription:
      "A weather data pipeline that calculates a risk score to support logistics decision-making in Morocco.",
    technologies: [
      "Python",
      "Open-Meteo API",
      "PostgreSQL",
      "Apache Airflow",
      "Streamlit",
      "Docker",
    ],
    features: [
      "Bronze / Silver / Gold data architecture.",
      "Data quality validation.",
      "Detection of abnormal values.",
      "API request management and recovery mechanisms.",
      "PostgreSQL UPSERT operations.",
      "Airflow orchestration.",
      "Streamlit dashboard.",
    ],
    imagePath: "/images/projects/meteorisk.jpg",
    githubUrl:
      "https://github.com/OUBELKACEMhub/M-t-oRisk-Anticiper-les-perturbations-logistiques-au-Maroc",
    liveDemoUrl: null,
    accentColor: "cyan",
    visualPattern: "medallion-flow",
  },
  {
    id: "diabetes-risk-prediction",
    slug: "intelligent-diabetes-risk-prediction-system",
    title: "Intelligent Diabetes Risk Prediction System",
    category: "Machine Learning",
    shortDescription:
      "An end-to-end machine learning system for diabetes risk prediction.",
    technologies: [
      "Python",
      "Scikit-learn",
      "MLflow",
      "Apache Airflow",
      "FastAPI",
      "Streamlit",
      "Docker",
    ],
    features: [
      "Exploratory Data Analysis.",
      "Missing-value imputation using KNNImputer.",
      "Data standardization.",
      "K-Means clustering.",
      "Model comparison: Logistic Regression, Decision Tree, Random Forest and SVM.",
      "GridSearchCV and RandomizedSearchCV.",
      "MLflow experiment tracking.",
      "Airflow pipeline automation.",
      "Docker deployment.",
    ],
    imagePath: "/images/projects/diabetes-ml.jpg",
    githubUrl:
      "https://github.com/OUBELKACEMhub/Intelligent-Diabetes-Risk-Prediction-System",
    liveDemoUrl: null,
    accentColor: "violet",
    visualPattern: "ml-pipeline",
  },
  {
    id: "brainscan",
    slug: "brainscan",
    title: "BrainScan",
    category: "Deep Learning",
    shortDescription:
      "A brain tumor classification system using CNN and MRI images.",
    technologies: ["Python", "TensorFlow/Keras", "Streamlit", "Docker"],
    features: [
      "Four-class MRI classification: Glioma, Meningioma, No Tumor and Pituitary.",
      "CNN architecture with four convolutional blocks.",
      "Batch Normalization and Dropout.",
      "Data augmentation.",
      "EarlyStopping and hyperparameter optimization.",
      "Streamlit prediction interface.",
      "Docker containerization.",
    ],
    relatedProject: "Diagnostic Multimodal, combining GoogleNet and YOLOv8.",
    relatedProjectUrl: "https://github.com/OUBELKACEMhub/Diagnostic-multimodal",
    imagePath: "/images/projects/brainscan.jpg",
    githubUrl:
      "https://github.com/OUBELKACEMhub/BrainScan-D-tection-du-Cancer-C-r-bral-par-CNN",
    liveDemoUrl: null,
    accentColor: "blue",
    visualPattern: "mri-cnn",
  },
];
