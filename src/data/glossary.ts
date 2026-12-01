export interface Term {
  slug: string;
  term: string;
  core?: boolean;
  definition: string;
  example?: string;
  source?: { title: string; url: string };
}

const blog = (slug: string) => `https://developer.microsoft.com/blog/${slug}/`;
const whatIsAx = { title: 'What is Agent Experience (AX)?', url: blog('what-is-agent-experience-ax') };

export const glossary: Term[] = [
  {
    slug: 'agent-experience',
    term: 'Agent Experience (AX)',
    core: true,
    definition:
      'The experience AI agents have when discovering, choosing, and using your technology. Practicing AX means systematically improving that experience. Measurement is how you know whether you did.',
    example: 'Coined by Mathias Biilmann of Netlify in January 2025.',
    source: whatIsAx,
  },
  {
    slug: 'developer-agent-experience',
    term: 'Developer Agent Experience (DevAX)',
    core: true,
    definition:
      'Agent Experience for coding agents and the developers they work for: the experience a coding agent has when a developer asks it to build with your SDK, API, CLI, or framework. It\u2019s what this site and its research focus on.',
    example: 'A developer asks for a new SPFx web part. Does the agent scaffold the current version, or one from 2020?',
    source: {
      title: 'Your agent just scaffolded a project from 2020',
      url: blog('your-agent-just-scaffolded-a-project-from-2020'),
    },
  },
  {
    slug: 'propensity',
    term: 'Propensity',
    core: true,
    definition:
      'Whether the agent finds your technology and chooses it. Test it with tasks that don\u2019t name your product.',
    example: 'Ask for \u201cadd email sending to this app\u201d and see what the agent reaches for.',
    source: whatIsAx,
  },
  {
    slug: 'efficacy',
    term: 'Efficacy',
    core: true,
    definition:
      'Whether the agent uses your technology correctly once it has chosen it. Test it with tasks that name your product.',
    example: 'Does the agent call your current API, or the one you deprecated?',
    source: whatIsAx,
  },
  {
    slug: 'ax-stack',
    term: 'AX stack',
    core: true,
    definition:
      'The layers that shape what an agent does: the model, which is fixed; the harness, which you influence through its vendor; and everything the agent reads and calls, which is yours.',
    source: {
      title: 'How to improve AI coding agent support for your SDK, API, or CLI',
      url: blog('the-ax-stack-whats-fixed-where-you-can-win'),
    },
  },
  {
    slug: 'lift',
    term: 'Lift',
    core: true,
    definition: 'Against the bare baseline, a change that improves outcomes.',
    example: 'Structured JSON output from a CLI: 72 to 85 of 85 configuration checks.',
    source: whatIsAx,
  },
  {
    slug: 'drag',
    term: 'Drag',
    core: true,
    definition: 'Against the bare baseline, a change that leaves outcomes the same or makes them worse.',
    example: 'Passing CLI arguments as one JSON payload: no gain in correctness, 4–11× the cost per task.',
    source: whatIsAx,
  },
  {
    slug: 'expensive-lift',
    term: 'Expensive lift',
    core: true,
    definition: 'A change that improves outcomes at a cost too high to keep. Lift at 3× the tokens is a net loss.',
    example: 'One more point of quality at 5.6× the cost per run.',
    source: { title: 'Stop overloading your skills', url: blog('stop-overloading-your-skills') },
  },
  {
    slug: 'task-cost',
    term: 'Task cost',
    core: true,
    definition:
      'What it costs to complete one task with a given setup, counting every token at its price, not just the token count. Report it next to quality, every time.',
    example: 'A model with 33% cheaper tokens cost 3.7× more per run.',
    source: whatIsAx,
  },
  {
    slug: 'agent-extensions',
    term: 'Agent extensions',
    core: true,
    definition:
      'Everything you put in front of the agent to shape its behavior: skills, MCP servers, instruction files, and custom agents.',
    source: whatIsAx,
  },
  {
    slug: 'bare-baseline',
    term: 'Bare baseline',
    definition:
      'The same tasks run with no extensions, just the harness and the model. It\u2019s what you compare every change against.',
    source: whatIsAx,
  },
  {
    slug: 'agent-profile',
    term: 'Agent profile',
    definition:
      'The setup you ran with: operating system, harness, model and its settings, and the extensions loaded. A result belongs to the profile it was measured with.',
    source: whatIsAx,
  },
  {
    slug: 'harness',
    term: 'Harness',
    definition: 'The agent app that runs the model. It controls the system prompt and how context is assembled.',
    source: {
      title: 'How AI coding agents actually use your technology',
      url: blog('how-ai-coding-agents-actually-use-your-technology'),
    },
  },
  {
    slug: 'scenario',
    term: 'Scenario',
    definition: 'A starting workspace, a realistic prompt, and the criteria the result is judged by.',
    source: { title: 'Building AX evals that actually work', url: blog('building-ax-evals-that-actually-work') },
  },
  {
    slug: 'readout',
    term: 'Readout',
    definition: 'The report of an evaluation: gates, criteria, profile comparison, cost, and what to change next.',
  },
  {
    slug: 'trajectory',
    term: 'Trajectory',
    definition:
      'The step-by-step record of an agent run: what it read, what it called, what it reasoned. ATIF is an open format for it.',
  },
  {
    slug: 'composition-tax',
    term: 'Composition tax',
    definition:
      'The value lost when extensions run together. An extension that produces lift on its own can produce drag next to another one.',
    source: {
      title: 'How to diagnose conflicts between AI agent extensions',
      url: blog('when-your-agent-extensions-fight-each-other'),
    },
  },
  {
    slug: 'training-data-gravity',
    term: 'Training data gravity',
    definition: 'Agents reach for the tool with the most training data, even when a newer one replaced it.',
    source: {
      title: 'Why AI coding agents keep using deprecated CLIs and SDKs',
      url: blog('competing-against-yourself'),
    },
  },
  {
    slug: 'closest-match-trap',
    term: 'Closest-match trap',
    definition: 'When the model doesn\u2019t know your SDK, it maps it to the nearest one it does know.',
    source: { title: 'When the model has never seen your code', url: blog('when-the-model-has-never-seen-your-code') },
  },
  {
    slug: 'plan-invalidation',
    term: 'Plan invalidation',
    definition:
      'Telling the agent that the approach it already planned will fail. A tip offers an option; a plan-breaking warning changes what the agent does.',
    example: 'A tip: 1 of 5 runs used the tool. A warning: 5 of 5.',
    source: { title: 'Your agent already has a plan', url: blog('your-agent-already-has-a-plan') },
  },
  {
    slug: 'hidden-variables',
    term: 'Hidden variables',
    definition:
      'Parts of the environment, like the OS, file paths, user names, and harness version, that quietly change results.',
    example: 'An \u201cazureuser\u201d home folder nudged the agent toward Azure.',
    source: { title: 'The hidden variables in your agent eval', url: blog('the-hidden-variables-in-your-agent-eval') },
  },
  {
    slug: 'skillmaxxing',
    term: 'Skillmaxxing',
    definition:
      'Installing skills for everything. Their descriptions cost tokens before you type a word: 50 skills is about 10,000 tokens.',
    source: { title: 'Stop skillmaxxing, save your tokens', url: blog('stop-skillmaxxing-save-your-tokens') },
  },
  {
    slug: 'minimal-viable-model',
    term: 'Minimal viable model',
    definition: 'The cheapest model that meets your requirements.',
    source: {
      title: 'Your work might not need the smartest model',
      url: blog('your-work-might-not-need-the-smartest-model'),
    },
  },
];

export const termUrl = (slug: string) => `glossary/#${slug}`;
