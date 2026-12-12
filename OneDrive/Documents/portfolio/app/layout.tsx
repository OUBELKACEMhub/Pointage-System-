import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmed Oubelkacem | Full Stack Developer & Data / AI Enthusiast",
  description:
    "Personal developer portfolio of Ahmed Oubelkacem — Full Stack Web Development student at YOUCODE (UM6P) with a Bachelor's in Mathematical Sciences & Computer Science, building web apps, ETL data pipelines, and ML/DL solutions.",
  keywords: [
    "Ahmed Oubelkacem",
    "Full Stack Developer",
    "Data Engineer",
    "AI ML Enthusiast",
    "Laravel",
    "React",
    "Python",
    "Apache Airflow",
    "YOUCODE UM6P",
    "Morocco",
  ],
  authors: [{ name: "Ahmed Oubelkacem" }],
  openGraph: {
    title: "Ahmed Oubelkacem | Full Stack Developer & Data / AI Portfolio",
    description:
      "Building web applications, developing data pipelines, and exploring AI-powered solutions.",
    type: "website",
    locale: "en_US",
    siteName: "Ahmed Oubelkacem Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Oubelkacem | Full Stack Developer & Data / AI Portfolio",
    description:
      "Full Stack Developer, Data Engineer & AI/ML Enthusiast based in Morocco.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#060913] text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}
