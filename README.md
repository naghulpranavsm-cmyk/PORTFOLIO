# Naghul Pranav · Developer Portfolio

A responsive React and TypeScript portfolio built with Vite, Tailwind CSS, Framer Motion, GSAP and Lucide icons. The hero ribbon and project illustrations are original local assets.

## Run locally

Install Node.js 20.19+ or 22.12+ and npm, then run

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite. For a production check, run

```bash
npm run build
npm run preview
```

## Edit content

- `src/data/profile.ts` contains contact links, the resume path, statistics, experience and certifications.
- `src/data/projects.ts` contains project descriptions and optional `github` and `demo` URLs. Buttons remain unavailable until real URLs are supplied. IntelliMeet and SecureBox are marked as concepts because they appear in the brief and are absent from the resume.
- `src/data/skills.ts` contains the skill groups. Statistics default to counts of listed projects, technologies and certifications. Set overrides in `profile.stats` if needed.
- Replace the PDF in `public/` and update its path in the profile to change the downloadable resume.
- Edit `src/index.css` for styling. The ribbon can be regenerated with `python scripts/create-hero.py`.

## Contact form

The form validates inputs and opens a prefilled draft in the visitor’s email application. It does not send email or store submissions. Connect a backend or email service if direct delivery is needed.

## Deploy to Vercel

Import the repository into Vercel and select the Vite preset. The included `vercel.json` sets the build command to `npm run build` and output directory to `dist`. No environment variables are required.
