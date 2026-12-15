# Amit A Chengode — Portfolio

Personal portfolio website for [amitachengode](https://github.com/amitachengode), built as a scroll-driven, streaming-text experience.

**Live:** https://amitachengode.github.io

## About

A CSE student's portfolio focused on applied AI and building. The page reads like a live session — every label, name, and description types itself out character by character in a strict top-to-bottom sequence as you scroll.

## Sections

- **Hero** — name, bio, and social CTAs (GitHub, LinkedIn, copy-email)
- **Projects** — horizontal 2-row scrollable grid of project cards
- **Experience** — role log plus a separate Academic log
- **Languages** — language list

## Tech Stack

- **Vite + React 18 + TypeScript**
- **Tailwind CSS v4** via `@tailwindcss/vite` — design tokens in `src/index.css` (`--color-primary` `#1f1f1f`, `--color-secondary` `#2f2f2f`, `--color-fg` `#ffffff`)
- **Google Fonts** — Space Grotesk (display), Inter (body), JetBrains Mono
- No UI libraries; all icons are inline SVGs

## Streaming Engine

`src/components/StreamText.tsx` renders text one character per tick with a blinking `█` cursor. All blocks share a global FIFO queue (`src/streamQueue.ts`) so each one starts only after the previous finishes. It reserves layout height (no CLS), exposes full text to screen readers via `sr-only`, falls back to `<noscript>`, and renders instantly under `prefers-reduced-motion`.

## Project Structure

```
src/
  App.tsx                  # page composition
  streamQueue.ts           # global streaming queue
  index.css                # Tailwind v4 + @theme tokens
  data/
    projects.ts            # project cards data
    experience.ts          # experience + academic entries
    skills.ts              # language groups
  components/
    StreamText.tsx         # character-streaming text
    Projects.tsx           # horizontal scrollable project grid
    Experience.tsx         # experience/academic log rows
    Skills.tsx             # language groups grid
    icons.tsx              # inline SVG icon set
```

## Content & Customization

All content lives in `src/data/` — edit the arrays there to update the site; no component changes needed:

- `projects.ts` — `id`, `name`, `description`, `techStack[]`, `repoUrl`, `liveUrl`, `featured`
- `experience.ts` — `EXPERIENCE` and `ACADEMIC` arrays (`period`, `role`, `org`, `summary`, `status`)
- `skills.ts` — `SKILL_GROUPS` (`title`, `primary[]`, `secondary[]`)

Hero copy and social links are constants at the top of `src/App.tsx`.

## Development

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck + production build → dist/
npm run preview    # preview the production build
```

## Deployment

GitHub Pages via GitHub Actions — every push to `main` runs `.github/workflows/deploy.yml` (build → `upload-pages-artifact` → `deploy-pages`). Requires **Settings → Pages → Source: GitHub Actions**.
