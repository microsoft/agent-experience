import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { articles } from '../../lib/articles';
import { sources } from '../../data/reading';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET(context: APIContext) {
  const items = await articles();
  return rss({
    title: 'Developer Agent Experience (DevAX): research and opinions',
    description: `Every DevAX article, from the ${sources.research.site} and ${sources.opinion.site}. Each item links to the post where it was published.`,
    site: new URL(import.meta.env.BASE_URL, context.site),
    xmlns: { dc: 'http://purl.org/dc/elements/1.1/' },
    items: items.map((a) => ({
      title: a.title,
      link: a.url,
      pubDate: new Date(a.date),
      description: a.description,
      categories: [sources[a.kind].label],
      customData: `<dc:creator>${escape(a.author)}</dc:creator>`,
    })),
  });
}
