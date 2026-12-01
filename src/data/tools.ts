import { SKILL_INSTALL, SKILL_URL } from '../lib/playbook';

export type Stage = 'observe' | 'measure' | 'compare' | 'change' | 'learn';

export interface Tool {
  name: string;
  stage: Stage;
  summary: string;
  url: string;
  install?: string;
  installUrl?: string;
}

export const stages: { id: Stage; name: string; question: string }[] = [
  { id: 'learn', name: 'Learn', question: 'How do we practice DevAX?' },
  { id: 'observe', name: 'Observe', question: 'What did the agent actually do?' },
  { id: 'measure', name: 'Measure', question: 'How often does it get it right, and at what cost?' },
  { id: 'compare', name: 'Compare', question: 'Lift, drag, or expensive lift?' },
  { id: 'change', name: 'Change without shipping', question: 'Will this fix work before we publish it?' },
];

export const tools: Tool[] = [
  {
    name: 'AX Practitioner skill',
    stage: 'learn',
    summary:
      'The playbook as an agent skill. Ask it questions, walk through the method, get coached through exercises, or have it review your eval against the checklist.',
    url: SKILL_URL,
    install: SKILL_INSTALL,
  },
  {
    name: 'atifact',
    stage: 'observe',
    summary:
      'Converts HAR files and Claude Code, Copilot CLI, Codex CLI, and Vally logs into ATIF trajectories, including subagents.',
    url: 'https://www.npmjs.com/package/atifact',
    install: 'npm install -g atifact',
  },
  {
    name: 'ATIF Preview',
    stage: 'observe',
    summary:
      'A VS Code extension that shows a trajectory as a timeline: tool calls, reasoning, tokens and cost, subagents, and which skills were used.',
    url: 'https://marketplace.visualstudio.com/items?itemName=waldek.atif-visualizer',
    install: 'code --install-extension waldek.atif-visualizer',
  },
  {
    name: 'Scope',
    stage: 'measure',
    summary:
      'An open-source evaluation platform for agent experience. Scenarios, criteria, agent profiles, and gates, run where your developers work.',
    url: 'https://github.com/microsoft/scope',
    installUrl: 'https://microsoft.github.io/scope/',
  },
  {
    name: 'Vally',
    stage: 'measure',
    summary:
      'An extensible eval platform for agents, MCP servers, and CLIs. Executors run what you test, graders score the full trajectory, and reporters shape the results. Run it locally, in CI, or in an isolated environment.',
    url: 'https://aka.ms/vally',
    install: 'npm install -g @microsoft/vally-cli',
  },
  {
    name: 'Scope for Vally',
    stage: 'measure',
    summary:
      'A Vally plugin that grades every run against your criteria and build, test, and run gates, compares each setup with a baseline on quality and cost, and suggests what to fix in the docs, skills, and MCP servers you own.',
    url: 'https://github.com/waldekmastykarz/scope-vally',
    install: 'npm install --save-dev @microsoft/vally-cli@0.21.0 scope-vally',
  },
  {
    name: 'skillfid',
    stage: 'measure',
    summary:
      'Tests knowledge skills built from a source corpus. Generates corpus-grounded questions and criteria, then measures the lift the skill adds over a closed-book baseline.',
    url: 'https://github.com/waldekmastykarz/skillfid',
    install: 'npm install -g skillfid',
  },
  {
    name: 'Vally VS Code executor',
    stage: 'measure',
    summary:
      'Runs Vally evals against GitHub Copilot Chat in the VS Code desktop app, then grades the results in a real developer workspace.',
    url: 'https://www.npmjs.com/package/vally-vscode',
    install: 'npm install --save-dev @microsoft/vally-cli vally-vscode',
  },
  // {
  //   name: 'Vally Claude Code CLI executor',
  //   stage: 'measure',
  //   summary:
  //     'Runs Vally evals against the Claude Code CLI in a real workspace, then grades files, tool calls, and responses.',
  //   url: 'https://www.npmjs.com/package/vally-claudecodecli',
  //   install: 'npm install --save-dev @microsoft/vally-cli vally-claudecodecli',
  // },
  {
    name: 'VS Code Controller',
    stage: 'measure',
    summary:
      'A VS Code extension that lets you script GitHub Copilot Chat over a local JSON-RPC socket. Pick the model, agent, and mode, send a prompt, and check that the run used what you asked for.',
    url: 'https://marketplace.visualstudio.com/items?itemName=waldek.vscode-controller',
    install: 'code --install-extension waldek.vscode-controller',
  },
  {
    name: 'Scope readout preview',
    stage: 'compare',
    summary:
      'A VS Code extension that shows a Scope readout: lift and drag per profile, cost per run, and what to change first, with the trajectories behind each result.',
    url: 'https://marketplace.visualstudio.com/items?itemName=waldek.scopeviz',
    install: 'code --install-extension waldek.scopeviz',
  },
  {
    name: 'Dev Proxy',
    stage: 'change',
    summary:
      'Emulates changes to your docs, APIs, and MCP servers so you can measure a fix before you ship it.',
    url: 'https://devproxy.net/',
    installUrl: 'https://devproxy.net/',
  },
];
