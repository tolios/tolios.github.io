
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = await getCollection('writing');

  return rss({
    title: '/ˈɣlaf.ci/',
    description: 'Feed into the void',
    site: context.site,

    items: posts
      .sort((a, b) => new Date(b.data.date) - new Date(a.data.date))
      .map((post) => ({
        title: post.data.title,
        pubDate: new Date(post.data.date),
        description: post.data.description,
        link: `/writing/${post.id}/`,
        categories: post.data.category
          ? [post.data.category]
          : [],
      })),

    customData: '<language>en-us</language>',
  });
}
