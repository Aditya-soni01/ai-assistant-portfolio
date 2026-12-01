# ai-assistant-portfolio

Personal portfolio of Aditya Soni, a full-stack developer (.NET, Python, React) building AI products.
Live: https://ai-assistant-portofolio.vercel.app/

It is a single-page React app with an optional voice-guided tour: the visitor can ask the
on-page assistant for a spoken walkthrough, which scrolls through each section using the
browser's built-in text-to-speech.

## Features
- Hero, about, projects, experience timeline, skills and contact sections
- Optional voice-guided tour (browser `speechSynthesis`), opt-in from a floating widget that
  can be dragged or moved with the arrow keys
- Visitor name personalization for the current browser session only (`sessionStorage`)
- Respects `prefers-reduced-motion` (no smooth scrolling or animation)
- Contact form that posts to a JSON endpoint when `VITE_CONTACT_API_URL` is set, and otherwise
  opens the visitor's email app with the message filled in
- Two downloadable resumes (Python & AI, .NET full-stack)

## Tech stack
- React 18, Vite 5, Tailwind CSS 3
- React Icons
- Self-hosted fonts via Fontsource (Plus Jakarta Sans, Fira Code)
- ESLint 8, Prettier, GitHub Actions (lint + build)
- Hosted on Vercel

## Project structure
```text
public/                  icons, social preview image, manifest, robots, sitemap, resumes
src/
  App.jsx                layout, navigation, hero and about sections
  main.jsx               entry point and font imports
  components/
    Projects.jsx
    Skills.jsx           experience timeline and skills
    Contact.jsx
    voice/
      VoiceAssistant.jsx tour widget
      NeonOrb/           animated orb shown in the widget
  data/data.js           all portfolio content (edit this to update the site)
  utils/motion.js        reduced-motion helpers
  styles/index.css
```

## Development
```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build
npm run preview    # http://localhost:4173
```

## Configuration
See `.env.example`. Both variables are optional:
- `VITE_APP_URL` sets the build's base path when serving from a sub-path.
- `VITE_CONTACT_API_URL` is a JSON endpoint for the contact form (for example a Formspree form URL).

## Updating content
- Text, experience, projects and links live in `src/data/data.js`.
- Years of experience are calculated from the start date at the top of that file.
- Resumes are `public/resume-aditya-soni.pdf` (Python & AI) and
  `public/resume-aditya-soni-dotnet.pdf` (.NET full-stack).
- The site URL appears in `index.html` (canonical, Open Graph, JSON-LD), `public/robots.txt`
  and `public/sitemap.xml`; update all of them if the domain changes.
