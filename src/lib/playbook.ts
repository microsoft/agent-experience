import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import { glossary } from '../data/glossary';
import { url } from './url';

export interface Chapter {
  slug: string;
  number: string;
  title: string;
  html: string;
}

export const PDF_URL = 'https://aka.ms/ax-playbook';
export const SKILL_URL = 'https://aka.ms/ax-playbook/skill';
// The skills CLI doesn't discover skills under docs/ from the repo shorthand, so point it at the skill folder.
export const SKILL_INSTALL = 'npx skills add https://github.com/microsoft/scope/tree/main/docs/ax-playbook/ax-practitioner';

const SOURCE = join(process.cwd(), 'content', 'playbook.md');

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/^appendix\s+([a-z]):\s*/, 'appendix-$1-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Link the first mention of each glossary term, skipping headings, links, and code.
function linkTerms(html: string): string {
  const pending = new Map(glossary.map((t) => [t.slug, t]));
  const skip = /^<\/?(a|code|pre|h[1-6])\b/i;
  let depth = 0;
  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        if (skip.test(part)) depth += part.startsWith('</') ? -1 : 1;
        return part;
      }
      if (depth > 0 || !part.trim()) return part;
      let out = part;
      for (const [slug, t] of pending) {
        const name = t.term.replace(/\s*\(.*\)$/, '');
        const re = new RegExp(`\\b(${escapeRe(name)})\\b`, 'i');
        if (re.test(out)) {
          out = out.replace(re, `<a class="term" href="${url(`/glossary/#${slug}`)}">$1</a>`);
          pending.delete(slug);
        }
      }
      return out;
    })
    .join('');
}

// marked has already escaped heading text, so it's safe to reuse inside an attribute.
const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').trim();

// Name task-list checkboxes by their text, and mark tables and code blocks so Base.astro can make them
// keyboard-scrollable when they overflow.
function enhance(html: string): string {
  let heading = '';
  let tables = 0;
  return html
    .replace(
      /<li><input ([^>]*type="checkbox"[^>]*)>((?:(?!<\/?(?:li|ul|ol|p)\b)[\s\S])*?)<\/li>/g,
      '<li><label><input $1>$2</label></li>',
    )
    .replace(/<h([2-4])[^>]*>([\s\S]*?)<\/h\1>|<table>|<\/table>|<pre>/g, (m, _level, text) => {
      if (text !== undefined) {
        heading = stripTags(text);
        return m;
      }
      if (m === '<table>') {
        const label = heading ? `Table ${++tables}: ${heading}` : `Table ${++tables}`;
        return `<div class="table-scroll" data-scroll-region="${label}"><table>`;
      }
      if (m === '</table>') return '</table></div>';
      return `<pre data-scroll-region="${heading ? `Code sample: ${heading}` : 'Code sample'}">`;
    });
}

export function chapters(): Chapter[] {
  const md = readFileSync(SOURCE, 'utf8');
  const parts = md.split(/^# (.+)$/m).slice(1);
  const result: Chapter[] = [];
  let n = 0;
  for (let i = 0; i < parts.length; i += 2) {
    const title = parts[i].trim();
    const appendix = title.match(/^Appendix\s+([A-Z])/i);
    const number = appendix ? appendix[1].toUpperCase() : String(++n);
    result.push({
      slug: slugify(title),
      number,
      title: title.replace(/^Appendix\s+[A-Z]:\s*/i, ''),
      html: enhance(linkTerms(marked.parse(parts[i + 1] ?? '', { async: false }))),
    });
  }
  return result;
}
