# Project Instructions — Independent Publication Website

## Project Overview

This is a personal writing portfolio and independent digital publication built with **Astro** and hosted on **GitHub Pages**.

- **GitHub repository:** https://github.com/tolios/tolios.github.io
- **Live website:** https://tolios.github.io/
- **GitHub username:** `tolios`
- **Framework:** Astro
- **Hosting:** GitHub Pages
- **Deployment:** GitHub Actions
- **Package manager:** npm
- **Local development:** macOS, VS Code, Terminal

The website is designed to be a long-term, content-driven publication. It should be easy to maintain and publish new articles without manually editing the homepage every time.

## Working Style and Collaboration

The user is learning web development while building the website.

When helping with this project:

1. Give clear, direct, step-by-step instructions.
2. Tell the user exactly which file to open and what to change.
3. When code needs replacing, provide the complete replacement code rather than vague snippets whenever practical.
4. Explain briefly what each step accomplishes.
5. Give one manageable set of actions at a time and wait for confirmation when appropriate.
6. Do not assume the ability to edit the user's local files or GitHub repository directly.
7. Do not assume the user knows Git, Astro, terminal commands or deployment terminology.
8. Help troubleshoot errors using the actual terminal output.
9. Preserve existing functionality and design decisions unless the user asks for changes.
10. Avoid unnecessary complexity, dependencies and premature abstractions.

The goal is not only to build the website but also to help the user understand and maintain it independently.

## Development

### Environment

The user works on macOS with:

- Visual Studio Code
- Node.js (version 26.x at the time of setup)
- npm
- Git
- Astro 7.x

The project uses npm.

### Starting the development server

When starting the development server, use background mode:

```bash
astro dev --background
```

Manage the background server with:

```bash
astro dev stop
astro dev status
astro dev logs
```

If the Astro CLI is not available globally, use the project's local executable through npm/npx as appropriate.

The local development website is normally available at:

```text
http://localhost:4321/
```

If the development server reports that Astro cannot be found, check that dependencies have been installed:

```bash
npm install
```

### Building the website

Before publishing significant changes, run:

```bash
npm run build
```

Check for errors before committing and deploying.

The project also provides:

```bash
npm run dev
npm run preview
```

## Git and GitHub Workflow

The local project is connected to:

```text
https://github.com/tolios/tolios.github.io
```

The repository is public.

The website is hosted at:

```text
https://tolios.github.io/
```

GitHub Pages uses GitHub Actions for deployment.

### Publishing changes

The normal publishing process is:

1. Make changes locally.
2. Preview the changes in the development server.
3. Run `npm run build` when appropriate.
4. Check the changes with:

```bash
git status
```

5. Stage the changes:

```bash
git add .
```

6. Commit them:

```bash
git commit -m "Describe the changes"
```

7. Push them to GitHub:

```bash
git push
```

8. Check the repository's Actions tab to confirm that the deployment workflow succeeds.

GitHub Actions automatically builds and deploys the website after changes are pushed to the configured branch.

Do not suggest manually uploading individual files through GitHub unless there is a specific reason.

Never overwrite or reset the remote repository without first checking its contents and explaining the consequences.

### GitHub Pages

The repository's Pages source must be set to **GitHub Actions**.

The deployment workflow is located in:

```text
.github/workflows/deploy.yml
```

Check this file before changing deployment configuration.

The project uses GitHub Pages on a public repository and does not require a paid GitHub plan for the current standard setup.

## Technology and Architecture

The website is built with Astro and uses Astro Content Collections.

The content system is designed so that articles are written as Markdown files and automatically become individual pages.

### Important files and folders

```text
tolios.github.io/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── public/
│   ├── favicon.ico
│   ├── favicon.svg
│   └── images/
│
├── src/
│   ├── content/
│   │   └── writing/
│   │       └── article-name.md
│   │
│   ├── layouts/
│   │   └── ArticleLayout.astro
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   └── writing/
│   │       └── [...slug].astro
│   │
│   └── content.config.ts
│
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
└── AGENTS.md
```

Some additional files may exist. Preserve them unless there is a clear reason to change them.

### Homepage

File:

```text
src/pages/index.astro
```

The homepage retrieves articles from the `writing` content collection using `getCollection('writing')`.

Articles are sorted by publication date, newest first.

The homepage archive is dynamic. Do not hardcode individual articles into the homepage.

When a new article is added to the content collection, it should automatically appear in the archive.

### Article layout

File:

```text
src/layouts/ArticleLayout.astro
```

This is the shared layout for individual articles.

It handles:

- Article title
- Description or subtitle
- Publication date
- Category
- Cover image
- Image attribution
- Article body
- Navigation back to the writing archive

Keep article presentation consistent across all articles.

The layout should support articles both with and without cover images.

### Dynamic article routes

File:

```text
src/pages/writing/[...slug].astro
```

This file generates individual article pages from the writing collection.

Do not create a separate Astro page manually for every article.

### Content collection configuration

File:

```text
src/content.config.ts
```

The `writing` collection uses Astro's `glob` loader and Markdown files stored in:

```text
src/content/writing/
```

The current schema contains:

- `title`: required string
- `description`: required string
- `date`: required date
- `category`: required string
- `image`: optional string
- `imageAlt`: optional string
- `imageCredit`: optional string
- `imageCreditUrl`: optional string

Keep the schema aligned with the article layout and homepage.

## Writing and Publishing Articles

### Adding a new article

The user should only need to create a new Markdown file in:

```text
src/content/writing/
```

For example:

```text
src/content/writing/my-new-article.md
```

Use this frontmatter structure:

```yaml
---
title: "My New Article"
description: "A short introduction to the article."
date: 2026-11-28
category: "ESSAY"
image: "/images/my-cover.jpg"
imageAlt: "Description of the cover image"
imageCredit: "Photographer or source"
imageCreditUrl: "https://example.com"
---
```

The cover image and its attribution fields are optional.

A minimal article without a cover image can look like this:

```yaml
---
title: "My New Article"
description: "A short introduction."
date: 2026-11-28
category: "ESSAY"
---
```

Write the article below the frontmatter using standard Markdown.

### Article content

Supported Markdown includes:

- Headings
- Paragraphs
- Bold and italic text
- Links
- Ordered and unordered lists
- Blockquotes
- Inline images
- Code blocks

The article layout should render these elements cleanly and maintain a readable editorial measure.

### Article URLs

Articles are automatically generated using their Markdown filename.

For example:

```text
src/content/writing/my-new-article.md
```

becomes:

```text
https://tolios.github.io/writing/my-new-article/
```

Use lowercase, descriptive filenames with hyphens.

Avoid renaming published article files without considering existing links.

## Images

Every article should ideally have a relevant space-related or NASA-related visual.

The visual direction favors genuine space imagery rather than generic stock photography.

The publication's editorial subject matter is not restricted to space. Space is a visual identity and recurring visual language, not a limitation on article topics.

### Local images

Store local image files in:

```text
public/images/
```

For example:

```text
public/images/earth.jpg
```

Reference them in article frontmatter as:

```yaml
image: "/images/earth.jpg"
```

Reference inline images in Markdown as:

```markdown
![Earth viewed from space](/images/earth.jpg)
```

### External images

Direct image URLs can also be used:

```yaml
image: "https://example.com/image.jpg"
```

Use a direct image URL, not a webpage URL.

Check that external images:

- Are publicly accessible.
- Use HTTPS.
- Allow external embedding.
- Are not likely to disappear unexpectedly.
- Can legally be reused.

For important images, prefer storing a properly licensed local copy.

### NASA imagery and attribution

NASA imagery is preferred where relevant.

Check the rights, usage restrictions and attribution requirements of each specific image.

Do not assume every image hosted on a NASA website is automatically free of restrictions. Some images may contain third-party material, identifiable people, logos or other restrictions.

Include appropriate attribution where required.

### Cover images versus inline images

The frontmatter `image` field controls the article's cover image.

Inline Markdown images are independent and can appear anywhere in the article.

An article may have a cover image, multiple inline images, both, or neither.

## Design Direction

The publication should feel like a minimalist, modern editorial publication.

### General principles

- Clean and restrained.
- Intellectual and editorial rather than corporate.
- Minimalist, with generous whitespace.
- Easy to read.
- Similar in simplicity to a well-designed independent newsletter or literary publication.
- No unnecessary animations, decorative clutter or excessive UI elements.
- Prioritize typography and content.

### Visual identity

The agreed visual direction is:

- Warm off-white background: `#fafaf8`
- Deep navy: `#17283b`
- Muted blue: `#477fa6`
- Serif headlines: Instrument Serif
- Sans-serif body text: DM Sans
- Monospaced metadata: DM Mono

These are the established design references. Preserve them unless the user requests a redesign.

### Space-inspired visual language

The design uses NASA and space imagery to give the publication a recognizable visual identity.

The site should not look like a NASA website, nor should it imply NASA affiliation or endorsement.

### Publication name

`FIELDNOTES®` has been used as a temporary brand name in the current design.

It is not necessarily the final publication name.

Keep the brand easy to change throughout the site. Avoid hardcoding the publication name in many unrelated places.

The publication is intended to have a separate independent brand rather than being presented under the author's personal name.

## Documentation

Full Astro documentation:

https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

Do not introduce a framework such as React, Vue or Svelte unless there is a clear requirement.

## Future Development Priorities

The website is live, but further development is expected.

Potential next tasks, in a sensible order:

1. Build a dedicated About page.
2. Improve the writing archive and article navigation.
3. Finalize the publication's name and brand identity.
4. Add SEO metadata and social sharing previews.
5. Review accessibility, responsive layouts and image performance.
6. Consider an RSS feed.
7. Consider a custom domain.
8. Improve the editorial publishing workflow.

These are future possibilities, not requirements to implement all at once.

## General Rules

- Keep the website lightweight and fast.
- Prefer Astro's native features.
- Avoid unnecessary dependencies.
- Keep content separate from presentation.
- Preserve the dynamic article collection.
- Do not hardcode article entries into the homepage.
- Ensure optional cover images are handled safely.
- Maintain responsive layouts for mobile and desktop.
- Test builds before deployment.
- Keep GitHub Actions deployment working.
- Explain significant architectural changes before making them.
- Do not make major design changes without the user's approval.

The guiding principle is:

**Build a simple, elegant, content-driven independent publication that the user can maintain and grow without needing to become a full-time developer.**
