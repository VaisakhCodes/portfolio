# Vaisakh Mohan — Portfolio

Personal developer portfolio built with React, TypeScript, Vite, and Tailwind CSS, showcasing five live full-stack and AI web applications.

**Live site:** [vaisakhmohan.netlify.app](https://vaisakhmohan.netlify.app/)

## Overview

- Initial `001`–`100` loading screen with progress bar, synced to a `Software Developer` typewriter Hero and matte graphite 3D keyboard visual.
- Seamless dark canvas (`#0B0B0C`) with warm amber accents (`#D4A017`), `Geist Variable` typography, and Framer Motion scroll-reveal animations.
- Five-project auto-rolling circular carousel with touch swipe, pagination indicators, real app screenshots, and case study modals.
- Minimal navigation (`Home`, `About`, `Projects`, `Contact`), About section with portrait and MCA details, EmailJS contact form, and centered footer.
- Responsive across desktop, tablet, and mobile with `prefers-reduced-motion` support.

## Featured Projects

| Project | Summary | Stack |
| --- | --- | --- |
| **CiteBench** | AI evaluation benchmark web application with overview and spot-check endpoints | Python, FastAPI, React, Vite |
| **SlotGuard** | Appointment scheduling AI assistant with conflict resolution, step limits, and email confirmation | Python, FastAPI, React, Gemini API, Vercel |
| **ReceiptLens** | Bill-to-expense extractor for printed, handwritten, and crumpled English and Malayalam bills | React, JavaScript, Vanilla CSS, Gemini API, Vercel |
| **DocuCite** | Grounded PDF RAG app supporting up to 50 MB / 500 pages with page-cited answers | React, Vite, Google AI Studio API, Vercel |
| **TutorFlow** | Tutoring management platform with role-based access, scheduling, and AI session notes | Next.js, TypeScript, Tailwind CSS, Supabase, Gemini API |

Live demos and case studies for all five projects are linked directly on [vaisakhmohan.netlify.app](https://vaisakhmohan.netlify.app/).

## Tech Stack

- **Core:** React, TypeScript, Vite 8
- **Styling & Motion:** Tailwind CSS, Framer Motion, Lucide React
- **Contact & Tooling:** EmailJS, Oxlint

## Project Structure

```text
public/
  images/projects/     # PNG screenshots for the five projects
  favicon.svg
  iso-tech-sculpture-graphite.webp
  portrait.webp
  share.jpg
src/
  components/
    layout/            # Navbar, Footer, layout wrappers
    portfolio/         # Carousel cards, case study modal, ScrollReveal, ProjectMedia
    ui/                # LoadingScreen, TypewriterEffect, Button, Modal, Toast
  data/                # navigation.ts, profile.ts, projects.ts
  sections/            # Hero, About, Projects, Contact
  styles/              # portfolio.css and global styles
  types/               # project.ts
  App.tsx
```

## Running Locally

```bash
git clone [https://github.com/VaisakhCodes/portfolio.git](https://github.com/VaisakhCodes/portfolio.git)
cd portfolio
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

> The contact form uses EmailJS. Configure your EmailJS keys in a local `.env` file (kept out of version control) when testing form submissions locally.

## Contact

- **Website:** [vaisakhmohan.netlify.app](https://vaisakhmohan.netlify.app/)
- **GitHub:** [github.com/VaisakhCodes](https://github.com/VaisakhCodes)
- **LinkedIn:** [linkedin.com/in/vaisakh-mohan](https://linkedin.com/in/vaisakh-mohan)
- **Email:** [vaisakhmohan002@gmail.com](mailto:vaisakhmohan002@gmail.com)