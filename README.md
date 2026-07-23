# South Windsor Wellness Initiative

The website for a student-led initiative connecting South Windsor students with mental health resources, expert voices, and meaningful ways to support one another.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it locally.

## Project Structure

- `app/` — routes (one folder per page, plus `api/` route handlers for the forms)
- `components/layout/` — navbar, footer, search, accessibility panel, scroll/loader UI
- `components/sections/` — page-level building blocks (hero, CTA banner, forms, charts)
- `components/ui/` — small shared primitives (buttons, cards, reveal animations)
- `content/` — site copy and structured content (resources, interviews, stories, etc.)

## Forms

The Anonymous Check-In, Join, Contact, and Newsletter forms post to route handlers under `app/api/`. Those handlers currently validate and accept submissions but do **not** persist or forward them anywhere yet — connect a real data store and/or notification channel (e.g. email) before relying on them for real submissions.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run lint` — run ESLint
