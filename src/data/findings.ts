export type Verdict = 'lift' | 'drag' | 'expensive-lift';

export interface Profile {
  task?: string;
  harness?: string;
  models?: string;
  os?: string;
  runs?: string;
}

export interface Finding {
  id: string;
  surface: string;
  claim: string;
  verdict: Verdict;
  figure: string;
  figureNote: string;
  reveal: string;
  profile: Profile;
  source: { title: string; url: string };
}

export const verdictLabel: Record<Verdict, string> = {
  lift: 'Lift',
  drag: 'Drag',
  'expensive-lift': 'Expensive lift',
};

const blog = (slug: string) => `https://developer.microsoft.com/blog/${slug}/`;

// Every number below was read from the cited article. Don't round or restate without checking the source.
export const findings: Finding[] = [
  {
    id: 'json-args',
    surface: 'CLI',
    claim: 'Let agents pass your CLI arguments as one JSON payload.',
    verdict: 'drag',
    figure: '4–11×',
    figureNote: 'cost per task. Correctness never went up.',
    reveal:
      'With plain arguments, every model got every run right. With JSON, the strong models got there after retrying shell-escaping failures. Haiku 4.5 dropped from 5 of 5 to 2 of 5.',
    profile: {
      harness: 'GitHub Copilot Chat',
      models: 'Sonnet 5, Sonnet 4.6, GPT-5.3-Codex, Haiku 4.5, MAI-Code-1-Flash',
      os: 'Windows, PowerShell',
      runs: '5 per model per mode',
    },
    source: { title: "Don't rewrite your CLI for agents", url: blog('dont-rewrite-your-cli-for-agents') },
  },
  {
    id: 'json-output',
    surface: 'CLI output',
    claim: 'Add structured JSON output to your CLI.',
    verdict: 'lift',
    figure: '72 → 85',
    figureNote: 'of 85 configuration checks.',
    reveal:
      'The agent read structured output instead of guessing at text. Similar is not the same, though: switching that output to JSONL cost 2.6× more tokens, with worse outcomes on every dimension.',
    profile: { task: 'SPFx project upgrade, changes emulated with Dev Proxy' },
    source: {
      title: 'How to test agent experience changes without shipping them',
      url: blog('how-to-test-agent-experience-changes-without-shipping-them'),
    },
  },
  {
    id: 'docs-tip',
    surface: 'Docs',
    claim: 'Add a tip to your docs that points agents to the right tool.',
    verdict: 'drag',
    figure: '1/5',
    figureNote: 'runs used the tool.',
    reveal:
      'The agent planned to bump npm packages before it read the page. A tip offers an option, it doesn\u2019t say the plan is wrong. A warning that named the approach that would fail moved it to 5 of 5.',
    profile: { task: 'SPFx 1.21.1 to 1.22.2 upgrade', runs: '5' },
    source: { title: 'Your agent already has a plan', url: blog('your-agent-already-has-a-plan') },
  },
  {
    id: 'smartest-model',
    surface: 'Model',
    claim: 'Use the smartest model available.',
    verdict: 'expensive-lift',
    figure: '+1 point',
    figureNote: 'at 5.6× the cost per run.',
    reveal:
      'Upgrading SPFx projects with a skill, Claude Sonnet 4.6 scored 98% at $0.92 per run. GPT-6 Astra scored 99% at $5.14. On a JDK migration with a skill, Astra scored about 4 points lower at 5.3× the cost.',
    profile: {
      harness: 'GitHub Copilot Chat in VS Code',
      models: 'Claude Sonnet 4.6, GPT-6 Astra',
      os: 'Windows',
      runs: '5 per profile',
    },
    source: {
      title: 'Your work might not need the smartest model',
      url: blog('your-work-might-not-need-the-smartest-model'),
    },
  },
  {
    id: 'mcp-docs',
    surface: 'MCP server',
    claim: 'Give the agent another documentation source through an MCP server.',
    verdict: 'drag',
    figure: '0/5',
    figureNote: 'runs called its tools.',
    reveal:
      'The context7 MCP server added no meaningful lift. Its tools didn\u2019t load in 3 of 5 runs and weren\u2019t called in the other 2.',
    profile: { task: 'SPFx project upgrade', runs: '5' },
    source: { title: 'What is Agent Experience (AX)?', url: blog('what-is-agent-experience-ax') },
  },
  {
    id: 'cli-instruction',
    surface: 'Instructions',
    claim: 'Tell the agent which CLI to use for upgrades.',
    verdict: 'lift',
    figure: '30 → 75',
    figureNote: 'of 80 configuration checks.',
    reveal:
      'It only helps developers who know about the CLI or install the skill that carries the instruction. Fixing the release notes the agent already read made every run use the CLI, for every developer.',
    profile: {
      harness: 'GitHub Copilot Chat',
      models: 'Claude Sonnet 4.6',
      os: 'Windows',
      runs: '5',
    },
    source: { title: 'What is Agent Experience (AX)?', url: blog('what-is-agent-experience-ax') },
  },
  {
    id: 'newer-model',
    surface: 'Model',
    claim: 'Switch to the newer model. Its tokens are 33% cheaper.',
    verdict: 'expensive-lift',
    figure: '3.7×',
    figureNote: 'cost per run.',
    reveal:
      'On SPFx code upgrades, Claude Sonnet 5 completed 100% of tasks to Sonnet 4.6\u2019s 60%, at $2.01 per run to $0.55. On Azure architecture work, it completed the same share at lower quality, 78% against 90%.',
    profile: {
      harness: 'GitHub Copilot Chat in VS Code',
      models: 'Claude Sonnet 4.6, Claude Sonnet 5',
      os: 'Windows',
      runs: '5 per model per scenario',
    },
    source: { title: 'Not all model upgrades are upgrades', url: blog('not-all-model-upgrades-are-upgrades') },
  },
  {
    id: 'script',
    surface: 'Docs',
    claim: 'Ship a ready-to-run upgrade script with your docs.',
    verdict: 'drag',
    figure: '0/10',
    figureNote: 'runs ran the script.',
    reveal: 'In zero runs out of ten did the agent pipe the script to a shell. A script nobody runs changes nothing.',
    profile: { task: 'SPFx project upgrade', runs: '10' },
    source: {
      title: 'How to test agent experience changes without shipping them',
      url: blog('how-to-test-agent-experience-changes-without-shipping-them'),
    },
  },
];
