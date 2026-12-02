# GLAUKE (`/ˈɣlaf.ci/`)

Personal blog of Apostolos Kakampakos, built with [Astro](https://astro.build/) and deployed to GitHub Pages at `https://tolios.github.io/`.

Articles are written as Markdown files in `src/content/writing/`. The homepage, focused article pages, monthly archives, pagination, and RSS feed are all generated automatically from that folder.

**The golden rule: to publish a new article, you only need to add a Markdown file in `src/content/writing/` (plus any images in `public/images/`). You do not need to edit any site code.**

---

## 1. Adding a new article

Create a new `.md` file inside:

```text
src/content/writing/
```

Use a short, lowercase filename with hyphens instead of spaces:

- `the-other-alignment.md`
- `decisions-go-further.md`
- `my-new-article.md`

The filename becomes the URL of the article's focused page:

`src/content/writing/my-new-article.md` → `/writing/my-new-article/`

> **Note:** Avoid renaming an article file after publishing, as that will change its URL and break existing links.

### Article template

Copy this frontmatter block to the top of your new file:

```markdown
---
title: "My New Article"
description: "A short one-line summary of the article."
date: "2026-12-02"
category: "ENGINEERING"
---

Opening paragraph goes here.

## Section heading

More text goes here.
```

### Frontmatter fields

Every article must include these four fields (defined in `src/content.config.ts` and checked by `npm run check:markdown`):

| Field | Required? | Notes |
|---|---|---|
| `title` | Yes | Article title |
| `description` | Yes | Short subtitle shown under the title and used in SEO/RSS metadata |
| `date` | Yes | Publication date (use `YYYY-MM-DD`, e.g. `"2026-12-02"`, or `"02 DEC 2026"`) |
| `category` | Yes | Uppercase tag such as `ENGINEERING`, `WRITING`, or `DEVELOPMENT, ALIGNMENT` |

*(Cover image frontmatter fields like `image` or `imageCredit` are not currently part of the site schema — place images directly in the Markdown body instead.)*

---

## 2. Adding images

Images are placed inline inside the Markdown body of an article.

### Option A — Local images (recommended)

Put your image files inside:

```text
public/images/
```

Reference them in your Markdown using a path starting with `/images/`:

```markdown
![Diagram explaining the two API patterns](/images/1-n.jpg)
```

Optional caption directly below the image:

```markdown
![Diagram explaining the two API patterns](/images/1-n.jpg)

*The 2 patterns of API construction*
```

Supported formats include JPG, JPEG, PNG, GIF, SVG, and WebP.

**Tips for local images:**

- Always include descriptive alt text inside `[...]` (required by `npm run check:markdown`).
- Compress/optimize large photos before committing so the site loads quickly and the repository stays light.

### Option B — External images

You can also link to an image hosted elsewhere using a direct HTTPS URL:

```markdown
![Description of the image](https://example.com/images/diagram.png)
```

Make sure you have permission to reuse the image, it does not block hotlinking, and you credit the source in a caption if needed.

---

## 3. Markdown rules & preflight check

The repository includes a custom Markdown linter and formatter (`scripts/check-markdown.js`) tailored for this blog.

Before committing an article, run:

```bash
npm run check:markdown
```

If there are spacing or heading formatting issues, you can auto-fix safe formatting rules with:

```bash
npm run fix:markdown
```

**What `check:markdown` checks:**

- **Frontmatter:** Must be wrapped in `---` and include `title`, `description`, `date`, and `category`.
- **Headings:** Use `#` ATX headings (not `===` or `---` underlines), with a blank line above and below each heading. Do not use standalone **bold text** as a heading.
- **Images & links:** Images must have alt text (`![alt](url)`) and a URL; links must have descriptive text (avoid `"click here"`, `"here"`, `"read more"`, `"more"`).
- **Formatting:** Unix line endings (`LF`), no tabs, no trailing whitespace, no multiple consecutive blank lines, closed code fences, and a single newline at the end of the file.

### Quick Markdown reference

- Headings: `## Main section`, `### Subsection`
- Bold & italic: `**bold**`, `*italic*`
- Links: `[descriptive label](https://example.com)`
- Lists: `- item` or `1. item`
- Blockquote: `> Quote text`
- Inline code: `` `npm run dev` ``
- Code block: wrap with triple backticks ```` ``` ````

---

## 4. Previewing locally

Make sure you have **Node.js `>= 22.23.4`** installed. If this is your first time running the project on this machine, install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open `http://localhost:4321/` in your browser:

- **Homepage (`/`):** Shows up to 12 full articles per page, newest first, with the monthly archive sidebar.
- **Focused article view (`/writing/YOUR-FILENAME/`):** Clean single-article reading view.
- **Monthly archives (`/archive/YYYY/MM/`):** Articles grouped by month.
- **Pagination (`/page/2/`, etc.):** Generated automatically when there are more than 12 articles.
- **About page (`/about/`):** Personal bio page (`src/pages/about.astro`).
- **RSS feed (`/rss.xml`):** Auto-generated from all articles (`src/pages/rss.xml.js`).

Press `Control + C` in the terminal to stop the dev server.

To test a full production build locally before pushing:

```bash
npm run build
npm run preview
```

---

## 5. Publishing changes

The site is deployed automatically via GitHub Actions (`.github/workflows/deploy.yml`) whenever changes are pushed to the `main` branch.

1. Add or edit your Markdown file in `src/content/writing/` (and any images in `public/images/`).
2. Run `npm run check:markdown` (and `npm run fix:markdown` if needed).
3. Preview locally with `npm run dev` and verify the build with `npm run build`.
4. Commit and push to `main`:

```bash
git status
git add .
git commit -m "Publish: My New Article"
git push
```

5. Check the **Actions** tab on GitHub to confirm the `Deploy to GitHub Pages` workflow finishes cleanly.

---

## 6. Project structure

```text
tolios.github.io/
├── .github/workflows/deploy.yml   # Builds and deploys to GitHub Pages on push to main
├── public/
│   ├── images/                    # Static images (including social-preview.jpg)
│   └── robots.txt
├── scripts/
│   └── check-markdown.js          # Markdown linter & formatter (check:markdown / fix:markdown)
├── src/
│   ├── components/SEO.astro       # Meta tags, Open Graph, Twitter cards, RSS discovery
│   ├── content/writing/           # Markdown articles
│   ├── content.config.ts          # Article frontmatter schema
│   ├── layouts/ArticleLayout.astro# Layout for /writing/[slug]/ pages
│   ├── pages/
│   │   ├── index.astro            # Homepage (12 articles per page + archive sidebar)
│   │   ├── about.astro            # /about/ page
│   │   ├── rss.xml.js             # /rss.xml feed
│   │   ├── archive/[year]/[month].astro
│   │   ├── page/[page].astro
│   │   └── writing/[...slug].astro
│   └── styles/global.css          # Theme variables, starry background, shared layout styles
├── astro.config.mjs
└── package.json
```
