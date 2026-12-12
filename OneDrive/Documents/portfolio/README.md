# Ahmed Oubelkacem — Developer Portfolio

Personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Lucide React**, and **Framer Motion**, combining Full Stack Web Development, Data Engineering, and Artificial Intelligence & Machine Learning profiles.

## Project Structure

```text
app/
  api/contact/route.ts   # Contact form validation & optional webhook forwarding
  globals.css            # Tailwind v4 setup & dark theme styling
  layout.tsx             # SEO, Open Graph metadata & Geist fonts
  page.tsx               # Main portfolio page (checks public/cv & profile photo)
components/
  ui/
    MotionPrimitives.tsx # Reduced-motion-safe reveal animations
    SectionHeading.tsx   # Reusable section heading component
  About.tsx
  Contact.tsx
  CvDownloadMenu.tsx
  Education.tsx
  Experience.tsx
  Footer.tsx
  Hero.tsx
  Navbar.tsx
  ProjectCard.tsx
  ProjectModal.tsx
  Projects.tsx
  ProjectVisual.tsx
  Skills.tsx
data/
  personal.ts            # Personal profile, education, internship, social & CV config
  projects.ts            # Projects, features, technologies & configurable repo/demo URLs
  skills.ts              # Categorized skills & technologies
public/
  cv/                    # Place your original CV PDFs here
  images/                # Place your profile photo & optional project screenshots here
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Build for production:

```bash
npm run build
npm run start
```

5. Run linting:

```bash
npm run lint
```

## Customization & Assets Checklist

- **Original CV PDFs**: Place your two original PDF files at:
  - `public/cv/fullstack-cv.pdf`
  - `public/cv/data-ai-cv.pdf`
- **Profile Photo**: Place your profile photo at `public/images/profile.jpg`.
- **Social & Project Links**:
  - Verify your GitHub and LinkedIn URLs in `data/personal.ts`.
  - Add real `githubUrl`, `liveDemoUrl`, and optional `imagePath` values in `data/projects.ts` when ready.
- **Contact Form Email Delivery (Optional)**:
  - Set `CONTACT_WEBHOOK_URL` (e.g., a Formspree endpoint) in `.env.local` to enable direct server-side email forwarding from `/api/contact`. Without it, visitors are transparently offered a pre-filled email client link (`mailto:`).
