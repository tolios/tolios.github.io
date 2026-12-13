import type { CollectionEntry } from 'astro:content';

export const ARTICLES_PER_PAGE = 12;

export interface CategoryInfo {
  name: string;
  slug: string;
}

export interface CategoryGroup {
  name: string;
  slug: string;
  articles: CollectionEntry<'writing'>[];
}

/**
 * Convert a category label into a URL-safe lowercase slug.
 */
export function slugifyCategory(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Split a comma-separated frontmatter category string into unique category tags.
 */
export function parseCategories(rawCategory?: string): CategoryInfo[] {
  if (!rawCategory) return [];

  const seen = new Set<string>();
  const categories: CategoryInfo[] = [];

  for (const part of rawCategory.split(',')) {
    const name = part.trim().toUpperCase();
    const slug = slugifyCategory(name);

    if (!name || !slug || seen.has(slug)) continue;

    seen.add(slug);
    categories.push({ name, slug });
  }

  return categories;
}

/**
 * Build the route path for a category archive page.
 */
export function getCategoryHref(slug: string, page = 1): string {
  return page <= 1 ? `/category/${slug}/` : `/category/${slug}/page/${page}/`;
}

/**
 * Group sorted articles by each individual category they belong to.
 */
export function groupArticlesByCategory(
  articles: CollectionEntry<'writing'>[]
): CategoryGroup[] {
  const sorted = [...articles].sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf()
  );
  const groups = new Map<string, CategoryGroup>();

  for (const article of sorted) {
    for (const category of parseCategories(article.data.category)) {
      const existing = groups.get(category.slug);

      if (existing) {
        existing.articles.push(article);
      } else {
        groups.set(category.slug, {
          name: category.name,
          slug: category.slug,
          articles: [article],
        });
      }
    }
  }

  return Array.from(groups.values());
}
