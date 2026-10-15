// Fetches every DevAX article from the two places it's published. Only metadata is kept; posts stay where they are.
// Plain, erasable TypeScript with no imports, so scripts/sync-articles.ts can run it directly with Node.

export type Kind = 'research' | 'opinion';

export interface Article {
  title: string;
  url: string;
  /** ISO 8601 */
  date: string;
  kind: Kind;
  author: string;
  description?: string;
}

const RESEARCH_FEED = 'https://developer.microsoft.com/blog/tag/agent-experience/feed/';
const OPINIONS_PAGE = 'https://blog.mastykarz.nl/tag/agent-experience/';
const OPINIONS_AUTHOR = 'Waldek Mastykarz';
const MAX_PAGES = 50;

const decode = (s: string) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .trim();

const text = (html: string) => decode(html.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ');

const SERIES_BOILERPLATE = /^(This is the \w+(?: and final)? article in a series|The series covers)\b/;

/**
 * WordPress cuts posts without a written excerpt mid-sentence and ends them with "[…]". Keep whole
 * sentences only, skip the AX series intro every series post opens with, and stay under about two lines.
 */
function excerpt(description: string): string | undefined {
  const cut = /\s*\[(?:…|\.\.\.)\]$/;
  if (!cut.test(description)) return description || undefined;
  const sentences = description
    .replace(cut, '')
    .split(/(?<=[.!?][”"’)]?)\s+/)
    .slice(0, -1)
    .filter((s) => !SERIES_BOILERPLATE.test(s));
  let result = '';
  for (const s of sentences) {
    if (result && result.length + s.length + 1 > 240) break;
    result = result ? `${result} ${s}` : s;
  }
  // Don't end on a cliffhanger like "The kicker?".
  return result.replace(/(?<=[.!?][”"’)]?) (?:\S+ ?){1,2}$/, '') || undefined;
}

type Page = { ok: true; body: string } | { ok: false; end: boolean };

async function get(url: string): Promise<Page> {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (res.ok) return { ok: true, body: await res.text() };
    return { ok: false, end: res.status === 404 };
  } catch {
    return { ok: false, end: false };
  }
}

/**
 * Reads pages until one is missing or empty. Returns undefined if any page fails for another reason,
 * so a partial result never replaces a complete one.
 */
async function paged(pageUrl: (n: number) => string, parse: (body: string) => Article[]): Promise<Article[] | undefined> {
  const all: Article[] = [];
  for (let n = 1; n <= MAX_PAGES; n++) {
    const page = await get(pageUrl(n));
    if (!page.ok) {
      if (page.end && n > 1) break;
      return undefined;
    }
    const items = parse(page.body);
    if (items.length === 0) break;
    all.push(...items);
  }
  return all.length ? all : undefined;
}

function isSafeHttpUrl(value: string): boolean {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

const valid = (a: Article) => Boolean(a.title) && isSafeHttpUrl(a.url) && !isNaN(Date.parse(a.date));

function parseResearch(xml: string): Article[] {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, item]): Article => {
      const raw = (tag: string) => item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1] ?? '';
      // devblogs.microsoft.com/blog and developer.microsoft.com/blog serve the same posts.
      const url = decode(raw('link')).replace('https://devblogs.microsoft.com/blog/', 'https://developer.microsoft.com/blog/');
      // The description ends with a "The post ... appeared first on ..." paragraph; keep only the first one.
      const lead = decode(raw('description')).match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? '';
      return {
        title: decode(raw('title')),
        url,
        date: new Date(decode(raw('pubDate'))).toISOString(),
        kind: 'research',
        author: decode(raw('dc:creator')),
        description: excerpt(text(lead)),
      };
    })
    .filter(valid);
}

// The personal blog has no per-tag feed, so read the paginated tag page.
function parseOpinions(html: string): Article[] {
  return [...html.matchAll(/<article class="essay-entry"[\s\S]*?<\/article>/g)]
    .map(([entry]): Article | undefined => {
      const link = entry.match(/<a href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
      const date = entry.match(/<time datetime="([^"]+)"/)?.[1];
      if (!link || !date) return undefined;
      const description = entry.match(/<p class="description[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1];
      return {
        title: text(link[2]),
        url: new URL(link[1], OPINIONS_PAGE).toString(),
        date: new Date(date).toISOString(),
        kind: 'opinion',
        author: OPINIONS_AUTHOR,
        description: description ? text(description) || undefined : undefined,
      };
    })
    .filter((a): a is Article => a !== undefined && valid(a));
}

/** Every article per kind, or undefined for a source that couldn't be read completely. */
export async function fetchArticles(): Promise<Record<Kind, Article[] | undefined>> {
  const [research, opinion] = await Promise.all([
    paged((n) => (n === 1 ? RESEARCH_FEED : `${RESEARCH_FEED}?paged=${n}`), parseResearch),
    paged((n) => (n === 1 ? OPINIONS_PAGE : `${OPINIONS_PAGE}page/${n}/`), parseOpinions),
  ]);
  return { research, opinion };
}

/**
 * A source that was read completely replaces its articles in the snapshot. A source that failed keeps
 * its snapshot articles, so an outage can't shrink the list.
 */
export function merge(snapshot: Article[], live: Record<Kind, Article[] | undefined>): Article[] {
  const kinds: Kind[] = ['research', 'opinion'];
  return kinds
    .flatMap((k) => live[k] ?? snapshot.filter((a) => a.kind === k))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date) || a.url.localeCompare(b.url));
}
