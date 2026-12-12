export interface SocialLink {
  label: string;
  username: string;
  url: string | null;
  note?: string;
}

export interface CvDocument {
  id: "fullstack" | "data-ai";
  title: string;
  subtitle: string;
  fileName: string;
  publicPath: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  technologies: string[];
  responsibilities: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  period: string;
  status?: string;
  focus: string;
}

export interface LanguageItem {
  name: string;
  level: string;
}

export const personalInfo = {
  brandName: "AHMED.",
  fullName: "Ahmed Oubelkacem",
  headline: "Full Stack Developer | Data Engineer | AI/ML Enthusiast",
  heroGreeting: "Hi, I'm Ahmed Oubelkacem.",
  heroSummary:
    "I'm a Full Stack Developer and Data Engineering & AI enthusiast, passionate about building intelligent applications and scalable data solutions.",
  identityStatement:
    "I build web applications, develop data pipelines, and explore AI-powered solutions.",
  statusBadge: "Student & Aspiring Software Engineer · Open to Internship Opportunities",
  email: "oubelkacemahmed78@gmail.com",
  location: "Morocco",
  profileImagePath: "/images/profile.jpg",
  aboutParagraphs: [
    "I am a Full Stack Web Development student at YOUCODE (UM6P) in Safi, building on a Bachelor's degree in Mathematical Sciences and Computer Science from Ibn Zohr University in Agadir. My academic foundation in mathematics and computer science shapes how I approach software architecture, problem-solving, and data-driven systems.",
    "Across my projects and internship experience, I bridge full-stack web engineering with data engineering and artificial intelligence—connecting Laravel, React, and REST APIs with ETL pipelines, Apache Airflow orchestration, PostgreSQL data warehouses, and machine learning models.",
    "As an aspiring software engineer continuously learning through hands-on projects, I am focused on writing clean, maintainable code and building practical web applications and intelligent data systems.",
  ],
  socialLinks: {
    github: {
      label: "GitHub",
      username: "OUBELKACEMhub",
      url: "https://github.com/OUBELKACEMhub",
      note: undefined,
    } satisfies SocialLink,
    linkedin: {
      label: "LinkedIn",
      username: "ahmed-oubelkacem",
      url: "https://www.linkedin.com/in/ahmed-oubelkacem",
      note: undefined,
    } satisfies SocialLink,
  },
  cvDocuments: [
    {
      id: "fullstack",
      title: "Full Stack Development CV",
      subtitle: "Web development, Laravel, React, APIs & software design",
      fileName: "Ahmed_Oubelkacem_Full_Stack_CV.pdf",
      publicPath: "/cv/fullstack-cv.pdf",
    },
    {
      id: "data-ai",
      title: "Data Engineering & AI CV",
      subtitle: "ETL pipelines, Airflow, PostgreSQL, MLflow & Deep Learning",
      fileName: "Ahmed_Oubelkacem_Data_AI_CV.pdf",
      publicPath: "/cv/data-ai-cv.pdf",
    },
  ] satisfies CvDocument[],
  languages: [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "A2" },
    { name: "English", level: "A2" },
  ] satisfies LanguageItem[],
  experience: [
    {
      role: "Developer Intern",
      company: "DISPark",
      location: "Morocco",
      period: "June 2026 – August 2026",
      technologies: ["Laravel", "Python", "MySQL", "ZKTeco", "BioStar"],
      responsibilities: [
        "Developed an automated attendance management solution integrating biometric devices (ZKTeco and BioStar) with a Laravel web dashboard.",
        "Developed Python synchronization scripts to integrate biometric devices.",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      degree: "Full Stack Web Development",
      institution: "YOUCODE (UM6P)",
      location: "Safi, Morocco",
      period: "In Progress",
      status: "Currently Studying",
      focus:
        "Practical training in modern full-stack web engineering, software architecture, databases, and collaborative agile workflows.",
    },
    {
      degree: "Bachelor's Degree in Mathematical Sciences and Computer Science",
      institution: "Ibn Zohr University",
      location: "Agadir, Morocco",
      period: "2020 – 2024",
      focus:
        "Strong theoretical and applied foundation in mathematics, algorithms, programming, and computer science fundamentals.",
    },
    {
      degree: "Baccalaureate in Mathematical Sciences A",
      institution: "High School",
      location: "Morocco",
      period: "2018 – 2019",
      focus: "Mathematics and scientific track.",
    },
  ] satisfies EducationItem[],
};

export const navigationLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;
