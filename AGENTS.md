# Project Instructions — GLAUKE (`/ˈɣlaf.ci/`)

## Project Overview

This is the personal blog and independent digital publication of **Apostolos Kakampakos**, branded as **GLAUKE (`/ˈɣlaf.ci/`)**, built with **Astro** and hosted on **GitHub Pages**.

- **GitHub repository:** https://github.com/tolios/tolios.github.io
- **Live website:** https://tolios.github.io/
- **GitHub username:** `tolios`
- **Framework:** Astro (`^7.4.13`)
- **Hosting:** GitHub Pages
- **Deployment:** GitHub Actions (`.github/workflows/deploy.yml`)
- **Package manager:** npm
- **Local development:** macOS, VS Code, Terminal

The website is designed to be a long-term, content-driven publication. Publishing a new article only requires adding a Markdown file in `src/content/writing/` (and any images in `public/images/`).

## Working Style and Collaboration

The user is learning web development while building and maintaining this website.

When helping with this project:

1. Explain changes clearly and concisely, including which files were modified or should be opened.
2. Briefly explain what each change accomplishes and why.
3. Do not assume deep familiarity with Git, Astro, or deployment internals; explain terminology briefly when relevant.
4. Troubleshoot errors using the actual terminal output.
5. Preserve existing functionality and design decisions unless the user asks for changes.
6. Explain significant architectural or visual design changes before making them, and get approval before major redesigns.
7. Avoid unnecessary complexity, dependencies, and premature abstractions.

## Development

### Environment

- **Node.js:** `>=22.23.4` (per `package.json`; GitHub Actions uses Node `24`)
- **Package manager:** `npm`
- **Astro:** `7.x`

If dependencies are not installed yet:

```bash
npm install
```

### npm Scripts

- `npm run dev` — Start the local Astro dev server at `http://localhost:4321/`
- `npm run build` — Build the static production site into `./dist`
- `npm run preflight` — Alias for `npm run build`
- `npm run preview` — Preview the production `./dist` build locally
- `npm run check:markdown` — Run the custom Markdown linter (`scripts/check-markdown.js`) on `src/content/writing/`
- `npm run fix:markdown` — Auto-fix safe Markdown formatting issues in `src/content/writing/`

Before committing significant changes or new articles, run `npm run check:markdown` and `npm run build` to verify there are no errors.

## Git and GitHub Workflow

- **Remote:** `https://github.com/tolios/tolios.github.io` (public repository)
- **Live URL:** `https://tolios.github.io/`
- **Pages source:** GitHub Actions

### Deployment (`.github/workflows/deploy.yml`)

Pushing to `main` (or triggering `workflow_dispatch`) automatically runs:

1. `npm ci`
2. `npm run build`
3. Upload `./dist` and deploy to GitHub Pages

Check `.github/workflows/deploy.yml` before modifying deployment configuration. Never overwrite or force-reset the remote repository without first checking its contents and explaining the consequences.

## Technology and Architecture

The website uses **Astro** with **Astro Content Collections** (`glob` loader) and `@astrojs/rss`. No frontend UI framework (React, Vue, Svelte) or CSS framework (Tailwind) is used or needed unless explicitly requested.

### Project Structure

```text
tolios.github.io/
├── .github/
│   └── workflows/
│       └── deploy.yml                  # GitHub Pages build & deploy workflow
├── public/
│   ├── images/                         # Static images (including social-preview.jpg)
│   └── robots.txt
├── scripts/
│   └── check-markdown.js               # Custom Markdown linter & formatter
├── src/
│   ├── components/
│   │   └── SEO.astro                   # Title, meta, Open Graph, Twitter, RSS link tags
│   ├── content/
│   │   └── writing/
│   │       └── *.md                    # Markdown articles
│   ├── content.config.ts               # Content collection schema (`writing`)
│   ├── layouts/
│   │   └── ArticleLayout.astro         # Focused single-article page layout
│   ├── pages/
│   │   ├── index.astro                 # Homepage (12 full articles/page + archive sidebar)
│   │   ├── about.astro                 # About page (/about/)
│   │   ├── rss.xml.js                  # RSS feed (/rss.xml)
│   │   ├── archive/
│   │   │   └── [year]/
│   │   │       └── [month].astro       # Monthly archive pages (/archive/YYYY/MM/)
│   │   ├── page/
│   │   │   └── [page].astro            # Paginated homepage (/page/2/, ...)
│   │   └── writing/
│   │       └── [...slug].astro         # Dynamic focused article routes (/writing/<id>/)
│   └── styles/
│       └── global.css                  # CSS variables, outer starry background, shared header/footer
├── astro.config.mjs                    # Sets site: 'https://tolios.github.io'
├── package.json
├── tsconfig.json
├── README.md
└── AGENTS.md
```

### Pages & Routing

- **Homepage (`src/pages/index.astro`) & Pagination (`src/pages/page/[page].astro`):**
  - Queries `getCollection('writing')` and sorts newest first.
  - Renders **full article bodies** inline (`ARTICLES_PER_PAGE = 12`) with a `READ IN FOCUSED VIEW ↗` link to `/writing/<article.id>/`.
  - Includes a left sidebar listing all months that have published articles, linking to `/archive/YYYY/MM/`.
  - Never hardcode articles into the homepage or archive pages.
- **Focused Article View (`src/pages/writing/[...slug].astro` + `src/layouts/ArticleLayout.astro`):**
  - Dynamically generates `/writing/<filename-without-md>/` from the `writing` collection.
  - Renders article metadata (`category`, formatted `date`, `title`, `description`), article body slot, `SEO.astro`, and `BlogPosting` JSON-LD structured data.
- **Monthly Archives (`src/pages/archive/[year]/[month].astro`):**
  - Dynamically groups articles by year and month.
- **About (`src/pages/about.astro`):**
  - Static bio page at `/about/`.
- **RSS Feed (`src/pages/rss.xml.js`):**
  - Generates `/rss.xml` sorted newest first using `@astrojs/rss`.

### Content Collection Schema (`src/content.config.ts`)

The `writing` collection uses Astro's `glob({ pattern: '**/*.md', base: './src/content/writing' })` loader with this Zod schema:

- `title`: `z.string()` (required)
- `description`: `z.string()` (required)
- `date`: `z.coerce.date()` (required; `YYYY-MM-DD` recommended, readable date strings like `"26 NOV 2026"` also coerce)
- `category`: `z.string()` (required; uppercase tags such as `"ENGINEERING"`, `"WRITING"`, `"DEVELOPMENT, ALIGNMENT"`)

There are currently **no** cover-image frontmatter fields (`image`, `imageAlt`, `imageCredit`, `imageCreditUrl`). Keep `src/content.config.ts`, `ArticleLayout.astro`, `index.astro`, `scripts/check-markdown.js`, and `README.md` aligned if the schema changes.

## Writing, Markdown Linting, and Images

### Article Format

New articles go in `src/content/writing/<lowercase-hyphenated-slug>.md`:

```yaml
---
title: "My New Article"
description: "A short introduction to the article."
date: "2026-12-02"
category: "ENGINEERING"
---
```

### Markdown Preflight (`scripts/check-markdown.js`)

When creating or editing articles in `src/content/writing/`, follow the rules enforced by `npm run check:markdown`:

- Closed YAML frontmatter (`---`) with `title`, `description`, `date`, and `category`.
- Unix line endings (`LF`), no UTF-8 BOM, no tabs, no trailing whitespace, single trailing newline.
- ATX headings (`## Heading`) with a blank line above and below; avoid skipping heading levels or using standalone bold/italic lines as headings.
- Closed code fences (` ``` `).
- Non-empty alt text on every image (`![alt](src)`) and descriptive link text (avoid `"click here"`, `"here"`, `"read more"`, `"more"`).

### Images

- Store local images in `public/images/` and reference them inline in Markdown as `![Descriptive alt text](/images/filename.ext)`.
- Direct external HTTPS image URLs may also be used inline (`![Alt](https://...)`), provided reuse rights and hotlinking allow it.
- Keep images optimized for fast page loads and reasonable repository size.

## Design Direction

### General Principles

- Clean, restrained, editorial, and readable with generous whitespace.
- Prioritize typography and content over UI clutter or unnecessary animations.
- Maintain responsive layouts across desktop and mobile (`<=650px`, `<=390px`).

### Visual Identity (`src/styles/global.css` & page layouts)

Preserve the established visual tokens unless the user asks for a redesign:

- **Brand:** `GLAUKE` with IPA `/ˈɣlaf.ci/` and subtitle `personal blogspot of Apostolos Kakampakos`
- **Outer background:** Deep night-sky navy (`#080e1b`) with subtle CSS radial-gradient stars framing a centered white editorial card (`#fff`, max-width `1050px`)
- **Accent color (`--accent`):** `#286ba5`
- **Text colors:** `--text: #202630`, `--text-secondary: #68717d`, `--muted: #9299a3`, `--border: #e5e8ec`
- **Typography (Google Fonts):**
  - Headings & brand: `Space Grotesk` (`--font-heading`)
  - Body text: `Inter` (`--font-body`)
  - Monospace metadata, IPA, nav & labels: `IBM Plex Mono` (`--font-mono`)

### Branding Consistency

Keep the brand (`GLAUKE`, `/ˈɣlaf.ci/`), author (`Apostolos Kakampakos`), and site URL (`https://tolios.github.io/`) consistent across `astro.config.mjs`, `SEO.astro`, `index.astro`, `page/[page].astro`, `archive/[year]/[month].astro`, `ArticleLayout.astro`, `about.astro`, and `rss.xml.js`.

## General Rules

- Keep the website lightweight and fast; prefer Astro's native features.
- Avoid introducing unnecessary npm packages or JS frameworks.
- Keep content separate from presentation.
- Preserve dynamic content collection rendering across homepage, pagination, archives, article pages, and RSS.
- Run `npm run check:markdown` and `npm run build` before recommending deployment.
- Keep GitHub Actions deployment working.
- Consult https://docs.astro.build when working with unfamiliar Astro APIs.

The guiding principle is:

**Build a simple, elegant, content-driven independent publication that the user can maintain and grow without needing to become a full-time developer.**
