export interface Talk {
  title: string;
  speakers: string;
  url?: string;
  event?: string;
  date?: string;
  // ISO date of the talk. Until the day has passed, the talk is marked as upcoming.
  endsOn?: string;
  videoUrl?: string;
  slidesUrl?: string;
  summary?: string;
}

// The /talks/ page is only built once this list has entries.
export const talks: Talk[] = [
  {
    title: 'AI Agents Are Your New Users',
    speakers: 'Patrick Chanezon',
    url: 'https://tessl.io/speaker/patrick-chanezon',
    event: 'AI DevCon NYC',
    date: 'November 4, 2026',
    endsOn: '2026-11-04',
    summary:
      "AI coding agents are becoming users of your APIs, docs, tools, and services, and they don't behave like human developers. Patrick introduces Project Scope, an open-source system for evaluating real developer scenarios across models, coding-agent harnesses, and extensions, and shares twelve months of lessons on designing services agents can use successfully.",
  },
  {
    title: 'From Findings to Fixes: How SCOPE and Azure Cosmos DB Improved the Agentic Product Experience',
    speakers: 'Jay Gordon and Cedric Vidal',
    url: 'https://globalai.community/e/783bfa20',
    event: 'Global AI New York',
    date: 'September 21, 2026',
    videoUrl: 'https://www.youtube.com/watch?v=SxaKOmqX-rk',
    summary:
      'The Scope and Azure Cosmos DB teams tested eight AI-generated apps across six technology stacks, and traced failures to broken SDK usage, expensive queries, unsafe data patterns, outdated examples, and gaps in Agent Kit rules. In eight weeks, that led to 33 Agent Kit rule changes and 51 fixed issues across 45 documentation pages. The talk follows real failures from finding to fix, then back to the same scenarios to see which changes worked.',
  },
  {
    title: 'Make your coding agent actually work for you',
    speakers: 'Waldek Mastykarz and Garry Trinder',
    url: 'https://ecs.events/sp/session/0cb77e0e-f348-40fa-87df-fc1416f02f6a',
    event: 'European AI and Cloud Summit 2026',
    date: 'May 6, 2026',
    slidesUrl:
      'https://api.run.events/api/assets/download/SessionMaterialFile/daccad5b-a155-4b5d-be84-ac05b1771416/cloud-summit-agent-eval.pdf',
    summary:
      'Every model, MCP server, skill, and extension you add changes how your coding agent behaves, and most people have no idea whether it helps or hurts. A simple, repeatable way to find out what works in your setup, drop the dead weight, and tune your agent to the way you work.',
  },
];
