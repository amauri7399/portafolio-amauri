# Amauri Rodriguez Santos — Portfolio

Dark-premium personal portfolio built with **Svelte 5** (runes), **Tailwind CSS 4** and **Vite**. Fully static, ready to deploy on GitHub Pages.

> UX/UI Designer · Front-End Developer · AI Orchestrator

---

## ✦ Stack

- **Svelte 5** — `$state`, `$derived`, `$effect` runes
- **Tailwind CSS 4** — via `@tailwindcss/vite` (no v3 deprecated classes)
- **Vite 5** — bundler / dev server
- 100% custom UI — no external UI framework
- SVG icons inline (Feather / Lucide style)
- Fonts: Syne (headings), Space Mono (labels), DM Sans (body)

## ✦ Sections

Hero (typewriter) · About · Projects · AI Workflow · Tech Stack · Design Systems · Experience timeline · Contact.

---

## ✦ Getting started

```bash
pnpm install      # install dependencies
pnpm run dev      # local dev server  → http://localhost:5173
pnpm run build    # static build      → /dist
pnpm run preview  # preview the build
```

---

## ✦ Add your real content

### CV PDFs
Place your two PDFs in `public/cv/` with these exact names:

```
public/cv/Amauri-Rodriguez-EN.pdf
public/cv/Amauri-Rodriguez-ES.pdf
```

The "Download CV" buttons already point to `./cv/...`.

### Project images
Project cards currently use generated letter placeholders. To use real images,
drop them in `public/projects/` and wire them into `src/lib/data/projects.js`
plus `ProjectCard.svelte`.

### Editable content
All text lives in plain data files — no need to touch components:

```
src/lib/data/projects.js     # project cards
src/lib/data/experience.js   # timeline
src/lib/data/tools.js        # AI tools, tech stack, design systems
```

---

## ✦ Deploy to GitHub Pages

This repo ships with a GitHub Actions workflow (`.github/workflows/deploy.yml`)
that builds and deploys automatically.

### 1. Set the correct `base`
In `vite.config.js`, `base` **must match your repository name**:

```js
// repo: https://github.com/<user>/portfolio
base: '/portfolio/'
```

- Project site (`<user>.github.io/<repo>/`) → `base: '/<repo>/'`
- User site (`<user>.github.io`) or custom domain → `base: '/'`

### 2. Push to `main`

```bash
git add .
git commit -m "Portfolio"
git push origin main
```

### 3. Enable Pages
In **Settings → Pages → Build and deployment**, set **Source = GitHub Actions**.
The site deploys on every push to `main`.

### Manual alternative (gh-pages)

```bash
pnpm add -D gh-pages   # already in devDependencies
pnpm run deploy        # builds and pushes /dist to the gh-pages branch
```

---

## ✦ Design tokens

Defined once in `src/app.css` (CSS variables + Tailwind `@theme`):

| Token | Value |
|-------|-------|
| `--bg` | `#0a0a0f` |
| `--bg2` | `#111118` |
| `--bg3` | `#16161f` |
| `--accent` | `#6366f1` |
| `--accent2` | `#a78bfa` |
| `--accent3` | `#38bdf8` |
| `--green` | `#34d399` |
| `--yellow` | `#fbbf24` |

---

Built with Claude Code.
