// Refreshes src/data/articles.json, the committed snapshot of every DevAX article. Commit the result.
// The build also reads the sources live and falls back to this snapshot for any source it can't read.
import { readFileSync, writeFileSync } from 'node:fs';
import { fetchArticles, merge, type Article } from '../src/lib/feeds.ts';

const file = new URL('../src/data/articles.json', import.meta.url);
const before: Article[] = JSON.parse(readFileSync(file, 'utf8'));
const live = await fetchArticles();
const after = merge(before, live);

for (const [kind, items] of Object.entries(live)) {
  console.log(items ? `${kind}: ${items.length} read` : `${kind}: couldn't read, kept the snapshot`);
}
const urls = (list: Article[]) => new Set(list.map((a) => a.url));
const [was, now] = [urls(before), urls(after)];
for (const a of after) if (!was.has(a.url)) console.log(`+ ${a.title}`);
for (const a of before) if (!now.has(a.url)) console.log(`- ${a.title}`);

writeFileSync(file, `${JSON.stringify(after, null, 2)}\n`);
if (Object.values(live).some((items) => !items)) process.exitCode = 1;
