import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const posts = (await getCollection('news')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: 'CoCo Homebrew Era news',
    description: 'New releases, announcements and updates for the Tandy Color Computer.',
    site: context.site + base.replace(/^\//, ''),
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.summary,
      link: `${base}/news/${p.id}/`,
    })),
  });
}
