// Fails the build when site copy uses words that make it read like every other AI landing page.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const banned = [
  'unlock',
  'unleash',
  'empower',
  'supercharge',
  'seamless',
  'revolutioniz',
  'game-chang',
  'game chang',
  'cutting-edge',
  'next-gen',
  'agentic future',
  'harness the power',
  'in today\u2019s',
  "in today's",
  'elevate your',
  'effortless',
  'skyrocket',
  'world-class',
];

const roots = ['src', 'content'];
const exts = new Set(['.astro', '.ts', '.md', '.mdx']);
const files = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (exts.has(p.slice(p.lastIndexOf('.')))) files.push(p);
  }
}
roots.forEach(walk);

const problems = [];
for (const file of files) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      const lower = line.toLowerCase();
      for (const word of banned) {
        if (lower.includes(word)) problems.push(`${relative(process.cwd(), file)}:${i + 1}  "${word}"`);
      }
    });
}

if (problems.length) {
  console.error(`Copy lint: ${problems.length} banned phrase(s)\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`Copy lint: ${files.length} files clean`);
