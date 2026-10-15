import type { Kind } from '../lib/feeds';

// Curation only. Titles, dates, authors, and excerpts come from the sources (see src/lib/articles.ts),
// so every URL here must be in src/data/articles.json. Run `npm run sync:articles` after a new post.
export interface Pick {
  url: string;
  note?: string;
  series?: string;
}

export interface Question {
  id: string;
  question: string;
  pieces: Pick[];
}

const blog = (slug: string) => `https://developer.microsoft.com/blog/${slug}/`;
const essay = (slug: string) => `https://blog.mastykarz.nl/${slug}/`;

export const sources: Record<Kind, { label: string; site: string; url: string }> = {
  research: { label: 'Research', site: 'Microsoft Developer Blog', url: 'https://aka.ms/agent-experience' },
  opinion: { label: 'Opinion', site: 'Waldek\u2019s blog', url: 'https://blog.mastykarz.nl/tag/agent-experience/' },
};

// Research first, then opinions. The homepage shows the first three of some questions.
export const questions: Question[] = [
  {
    id: 'start',
    question: 'Where do we start?',
    pieces: [
      { url: blog('what-is-agent-experience-ax') },
      { url: blog('introducing-the-agent-experience-ax-practitioner-playbook') },
      { url: blog('the-ax-stack-whats-fixed-where-you-can-win'), series: 'S1' },
      { url: blog('how-ai-coding-agents-actually-use-your-technology'), series: 'S2' },
    ],
  },
  {
    id: 'extension',
    question: 'Is our skill or MCP server actually working?',
    pieces: [
      {
        url: blog('is-your-agent-extension-actually-working'),
        series: 'S3',
        note: 'Static checks passed 90%+. The projects didn\u2019t compile.',
      },
      { url: blog('when-your-agent-extensions-fight-each-other'), series: 'S4' },
      { url: blog('stop-overloading-your-skills') },
      {
        url: blog('stop-skillmaxxing-save-your-tokens'),
        note: '50 skills: about 10,000 tokens before the first prompt.',
      },
      { url: essay('test-knowledge-skill') },
      { url: essay('does-every-agent-skill-need-eval') },
    ],
  },
  {
    id: 'deprecated',
    question: 'Why does the agent use our old version?',
    pieces: [
      {
        url: blog('your-agent-just-scaffolded-a-project-from-2020'),
        note: 'SPFx v1.11.0 instead of v1.23.0. Twelve versions, six years.',
      },
      { url: blog('competing-against-yourself') },
      { url: blog('your-agent-already-has-a-plan'), note: 'A tip: 1 of 5 runs. A warning: 5 of 5.' },
      { url: blog('when-the-model-has-never-seen-your-code'), series: 'S5' },
      {
        url: blog('knowledge-cutoff-is-a-poor-proxy-for-model-capability'),
        note: '18% of Dev Proxy tasks passed, on both sides of the cutoff.',
      },
      { url: essay('knowledge-cutoff-ceiling-snapshot') },
      { url: essay('whats-volatile-about-your-technology') },
    ],
  },
  {
    id: 'model',
    question: 'Which model should our developers use?',
    pieces: [
      {
        url: blog('not-all-model-upgrades-are-upgrades'),
        note: 'Same prompt, same model: 16,000 tokens in one run, 6.6 million in another.',
      },
      {
        url: blog('your-work-might-not-need-the-smartest-model'),
        note: 'One more point of quality at 5.6× the cost.',
      },
      { url: blog('what-ai-benchmarks-are-not-telling-you'), series: 'S6' },
      { url: blog('models-dont-have-preferences-they-have-context') },
      { url: essay('what-is-task-worth-ai-agents') },
    ],
  },
  {
    id: 'eval',
    question: 'Can we trust our eval?',
    pieces: [
      { url: blog('building-ax-evals-that-actually-work'), series: 'S8' },
      {
        url: blog('the-hidden-variables-in-your-agent-eval'),
        series: 'S7',
        note: 'An \u201cazureuser\u201d home folder nudged the agent toward Azure.',
      },
      { url: blog('your-ai-coding-agent-evaluation-is-only-as-good-as-its-sandbox') },
      { url: essay('eval-user-success-product-behavior') },
      { url: essay('eval-score-half-result') },
      { url: essay('agent-eval-more-than-result') },
    ],
  },
  {
    id: 'ship',
    question: 'How do we test a fix before we ship it?',
    pieces: [
      {
        url: blog('how-to-test-agent-experience-changes-without-shipping-them'),
        note: 'A ready-to-run script: used in 0 of 10 runs.',
      },
      { url: blog('how-to-test-agent-skills-without-hitting-real-apis') },
      { url: blog('dont-rewrite-your-cli-for-agents'), note: 'JSON input: 4–11× the cost, no gain in correctness.' },
    ],
  },
];
