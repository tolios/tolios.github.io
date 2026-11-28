# /ˈɣlaf.ci/ — Publishing Guide

Welcome! This is the publishing guide for /ˈɣlaf.ci/.

The website is powered by Astro. Articles are written in Markdown and stored in `src/content/writing/`. The homepage and individual article pages are generated automatically.

**The golden rule: to publish a new article, you only need to add a Markdown file to the writing folder and its images. You do not need to edit the website code.**

---

## 1. Adding a new article

Open:

`src/content/writing/`

Create a new Markdown file. Use a short, descriptive filename with lowercase letters and hyphens.

Examples:

- `my-second-article.md`
- `thoughts-on-ai.md`
- `the-future-of-software.md`

The filename determines the article URL.

For example:

`my-second-article.md`

becomes:

`/writing/my-second-article/`

### Article template

Copy this template into your new file:

```yaml
---
title: "My Second Article"
description: "A short introduction to what this article explores."
date: "2026-11-28"
category: "ESSAY"
image: "/images/my-second-article.jpg"
imageAlt: "A description of the main image"
imageCredit: "Photographer or source"
imageCreditUrl: "https://example.com"
---
```

Then write your article below the second `---`.

For example:

```markdown
This is the opening paragraph of my article.

Another paragraph goes here.

## A section heading

More text goes here.
```

### Frontmatter fields

| Field | Required? | Purpose |
|---|---|---|
| `title` | Yes | Article title |
| `description` | Yes | Short homepage summary |
| `date` | Yes | Publication date, preferably YYYY-MM-DD |
| `category` | Yes | ESSAY, NOTES, TECHNOLOGY, etc. |
| `image` | No | Main cover image |
| `imageAlt` | No | Description of the cover image |
| `imageCredit` | No | Image attribution |
| `imageCreditUrl` | No | Link to image source |

You can omit optional fields entirely.

**Important:** Use a unique filename for every article. Avoid changing filenames after publication, because that changes the article URL.

---

## 2. Adding images

There are two supported approaches: local images and online images.

### Option A — Local images (recommended)

Local images are stored inside your project and published alongside your website.

Put your image files inside:

`public/images/`

Example folder structure:

```text
public/
  images/
    earth.jpg
    moon.jpg
    article-cover.jpg
    diagram.png
```

Reference an image using its path relative to the public folder:

```yaml
image: "/images/article-cover.jpg"
```

For images inside the article:

```markdown
![Earth seen from orbit](/images/earth.jpg)
```

Supported formats generally include JPG, JPEG, PNG, GIF, SVG and WebP.

**Advantages:**
- You control the files.
- No dependency on an external image host.
- Images remain available as long as they remain in your repository.
- No external hotlinking restrictions.
- Easier to organize and maintain.

**Caveats:**
- Large images increase repository size and website loading time.
- Optimize images before adding them.
- Prefer WebP or optimized JPEG for photographs.
- Keep original high-resolution files elsewhere if you want to preserve them.
- GitHub has file and repository size limits; avoid committing huge image collections.

A practical target is to keep ordinary article images around 200–500 KB where possible, without sacrificing too much quality.

### Option B — Online images

You can also use images hosted elsewhere.

For the cover image:

```yaml
image: "https://example.com/images/earth.jpg"
```

For an image inside the article:

```markdown
![Earth seen from orbit](https://example.com/images/earth.jpg)
```

**Important caveats:**

1. Use the direct image URL, not the webpage URL containing the image.
2. The image must be publicly accessible without logging in.
3. Some websites block hotlinking, meaning the image may work in your browser but fail when embedded on another website.
4. External images can disappear if the original owner moves or deletes them.
5. External hosts may change their URLs or impose bandwidth limits.
6. Prefer HTTPS URLs.
7. Make sure you have permission to reuse the image.

For reliability, local images are generally preferable.

---

## 3. Cover images versus images inside articles

There is an important distinction.

### Cover image

The `image` field in the frontmatter defines the main image for the article.

It is displayed:
- On the homepage article listing.
- At the top of the individual article page.

Example:

```yaml
image: "/images/article-cover.jpg"
imageAlt: "A nebula photographed by NASA"
imageCredit: "NASA"
imageCreditUrl: "https://images.nasa.gov/"
```

The cover image is optional. You can omit it entirely:

```yaml
---
title: "An Article Without a Cover"
description: "A short introduction."
date: "2026-11-28"
category: "NOTES"
---
```

The article page and homepage should still work without it.

### Images inside the article

You can insert additional images anywhere in the article body.

Example:

```markdown
The first section of the article.

![Earth from orbit](/images/earth.jpg)

Some text explaining the image.

## Another section

![The lunar surface](/images/moon.jpg)

More text.
```

You can use as many images as you need.

These images are independent of the cover image.

---

## 4. Image credits and NASA imagery

The publication uses space imagery as part of its visual identity.

NASA imagery is a useful source, but there are a few things to remember:

- NASA imagery is generally available for informational and educational use under NASA's media usage guidelines.
- Some material on NASA websites is owned by third parties and may have separate restrictions.
- Do not assume every image hosted on a NASA website is automatically free of restrictions.
- Credit the relevant photographer, institution or source when the information is available.
- Do not use NASA insignia or branding in a way that suggests NASA endorses or sponsors this publication.

Useful sources:

- NASA Image and Video Library: https://images.nasa.gov/
- NASA Media Usage Guidelines: https://www.nasa.gov/nasa-brand-center/images-and-media/
- NASA Science: https://science.nasa.gov/

Example cover-image attribution:

```yaml
imageCredit: "NASA / ESA"
imageCreditUrl: "https://images.nasa.gov/"
```

Use the actual credit information for the specific image rather than copying this example.

---

## 5. Markdown basics

Markdown is the format used to write articles.

A few useful examples:

### Headings

```markdown
## Main section

### Subsection
```

### Bold and italic

```markdown
This is **bold text**.

This is *italic text*.
```

### Links

```markdown
[Visit NASA](https://www.nasa.gov/)
```

### Lists

```markdown
- First point
- Second point
- Third point
```

### Blockquotes

```markdown
> A quotation or highlighted thought.
```

### Code

Inline code:

```markdown
Use `npm install` to install dependencies.
```

Code blocks:

````markdown
```javascript
const message = "Hello world";
console.log(message);
```
````

---

## 6. Previewing an article locally

Before publishing, preview the website on your computer.

Open the repository in VS Code and run:

```bash
npm run dev
```

Open:

http://localhost:4321/

Your new article should appear automatically on the homepage.

Its individual page will be available at:

`http://localhost:4321/writing/YOUR-FILENAME/`

Replace `YOUR-FILENAME` with the filename without `.md`.

If you make changes, save the file and refresh the browser.

If Astro doesn't recognize a new file or reports a collection error, stop the development server with `Control + C` and run `npm run dev` again.

---

## 7. Publishing changes

When the website is connected to GitHub Pages, the publishing workflow will be:

1. Add your Markdown article to `src/content/writing/`.
2. Add any local images to `public/images/`.
3. Preview the article locally.
4. Commit and push your changes to GitHub.
5. GitHub Actions builds and publishes the updated website.

You do not need to manually update the homepage or create an individual article page.

---

## 8. Publishing checklist

Before publishing each article:

- [ ] Filename is lowercase and uses hyphens.
- [ ] Title and description are filled in.
- [ ] Date uses YYYY-MM-DD format.
- [ ] Category is filled in.
- [ ] Cover image is included if needed.
- [ ] All image paths and URLs work.
- [ ] Image permissions and credits have been checked.
- [ ] Article has been previewed locally.
- [ ] Changes have been pushed to GitHub.

---

**The entire publishing system is designed around one simple idea: write the article, add its images, and let the website take care of everything else.**
