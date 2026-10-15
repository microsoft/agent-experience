import snapshot from '../data/articles.json';
import { questions, type Pick } from '../data/reading';
import { fetchArticles, merge, type Article } from './feeds';

export type { Article, Kind } from './feeds';

export type Piece = Article & Pick;

let cache: Promise<Article[]> | undefined;

/** Every article, newest first: read live at build time, with the committed snapshot as the fallback. */
export function articles(): Promise<Article[]> {
  cache ??= fetchArticles().then((live) => {
    for (const [kind, items] of Object.entries(live)) {
      if (!items) console.warn(`[articles] Couldn't read every ${kind} article. Using the snapshot instead.`);
    }
    return merge(snapshot as Article[], live);
  });
  return cache;
}

type Curated = Array<Omit<(typeof questions)[number], 'pieces'> & { pieces: Piece[] }>;
let curatedCache: Promise<Curated> | undefined;

/** The questions from src/data/reading.ts, with each article's metadata filled in. */
export function curated(): Promise<Curated> {
  curatedCache ??= resolve();
  return curatedCache;
}

async function resolve(): Promise<Curated> {
  const all = await articles();
  const byUrl = new Map(all.map((a) => [a.url, a]));
  const resolved = questions.map((q) => ({
    ...q,
    pieces: q.pieces.map((p): Piece => {
      const article = byUrl.get(p.url);
      if (!article) {
        throw new Error(`src/data/reading.ts links to ${p.url}, which isn't a known article. Fix the URL or run npm run sync:articles.`);
      }
      return { ...article, ...p };
    }),
  }));

  const placed = new Set(questions.flatMap((q) => q.pieces.map((p) => p.url)));
  const unplaced = all.filter((a) => a.kind === 'research' && !placed.has(a.url));
  if (unplaced.length) {
    console.warn(`[articles] Research not under any question in src/data/reading.ts:\n${unplaced.map((a) => `  ${a.url}`).join('\n')}`);
  }
  return resolved;
}
