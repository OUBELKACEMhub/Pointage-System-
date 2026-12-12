import fs from "node:fs";
import path from "node:path";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import type { CvAvailability } from "@/components/CvDownloadMenu";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { personalInfo } from "@/data/personal";

function checkPublicFileExists(publicRelativePath: string): boolean {
  const sanitized = publicRelativePath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", sanitized);
  return fs.existsSync(fullPath);
}

export default function Home() {
  const cvAvailability: CvAvailability = {
    fullstack: checkPublicFileExists(personalInfo.cvDocuments[0].publicPath),
    "data-ai": checkPublicFileExists(personalInfo.cvDocuments[1].publicPath),
  };

  const hasProfileImage = checkPublicFileExists(personalInfo.profileImagePath);

  return (
    <>
      <Navbar cvAvailability={cvAvailability} />
      <main className="flex-1">
        <Hero
          cvAvailability={cvAvailability}
          hasProfileImage={hasProfileImage}
        />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
