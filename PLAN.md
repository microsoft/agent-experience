# Agent Experience (AX) site: plan

Target: `microsoft.github.io/agent-experience`. It's a mini-site that gives AX resources a single home. Goal: make Microsoft's AX resources the go-to reference for understanding, measuring, and improving how AI coding agents work with technology. We want people to discover our work, apply the method, and share the ideas. We optimize for reach, adoption and influence: attracting the right practitioners, helping them apply AX, and making the resources valuable enough that others reference, recommend and build on them.

Hard constraint: the site must not feel like yet another AI-generated site.

---

## 1. Research: what makes landing pages convert

### From Lenny's Podcast

- **Christopher Lochhead.** The company that creates the language of a category wins. Frame, claim and name the problem. Explain the new thing through something people already know: "UX for users, DX for developers, AX for agents." Spend more time on the problem than on the solution.
- **April Dunford.** Decide positioning before writing any copy. A pitch runs in this order: insight → alternatives, with their pros and cons → what a perfect world looks like → value → proof → objections → ask. Use that order for the homepage sections.
- **Arielle Jackson.** The H1 is the sentence you want someone to repeat to a friend. Test it by imagining it said at a bar.
- **Ryan Hoover and Harry Dry.** Write like a person, not a press release. Avoid landing-page words such as unlock, supercharge and empower.
- **Lulu Cheng Meservey.** Your enemy is the status quo. Use one vivid, memorable image.
- **Ben Williams (Snyk).** Hook people with a free tool that shows them they have a problem.
- **Gia Laudi and Laura Schaffer.** Developers skip marketing pages. The first moment of value should be doing something, not reading.
- **Krithika Shankarraman (Stripe).** Developers judge your marketing the same way they judge your product.
- **Grant Lee (Gamma) and Julian Shapiro.** Sharing has to be dead simple, and the product should advertise itself.
- **Ethan Smith.** Get mentioned in many places, so that LLM answers define AX in our terms.
- **Barbra Gago.** Competitors using your category's name confirm that the category exists.

### From the web

- **Julian Shapiro** ([julian.com/guide/startup/landing-pages](https://www.julian.com/guide/startup/landing-pages)):
  - Purchase rate = desire − (labor + confusion).
  - The header should describe what you do, not be a slogan.
  - Show the product in action.
  - The call to action should continue the story the header started.
  - Visitors have short consideration spans, not short attention spans.
- **Harry Dry** ([marketingexamples.com](https://marketingexamples.com)):
  - Cut adjectives.
  - Find the tension.
  - Speak with conviction ("It's how", not "We help").
  - Match the title to how aware the visitor already is of the problem.
- **Bun:** shows reproducible numbers, with the method behind them.
- **Val Town:** quotes named practitioners making specific claims.

### How movements made their vocabulary stick

- **12factor.net:** each principle has its own permalink and a single imperative line, and the site says outright that it's building shared vocabulary.
- **Agile Manifesto:** "X over Y" values, signatories, and "may be freely copied".
- **Reactive Manifesto:** a glossary with anchors that the body text links to, a signing flow with a counter, and a ribbon badge.
- **Ink & Switch local-first essay:** a ✓/—/✗ scorecard of real products with an empty "your app" row, short quotable names for each ideal, and a citable, versioned document.
- **lofi.so:** a hub that grew out of the essay and is community-edited on GitHub.

### What makes a site look AI-generated (avoid all of these)

- **Fonts:** Inter, Geist, Space Grotesk, Instrument Serif.
- **Color and effects:** purple or "VibeCode" gradients, glassmorphism, colored glows, permanent dark mode with low-contrast grey text.
- **The "tasteful" defaults, which are now tells too:**
  - cream background with a serif and a terracotta accent
  - near-black with an acid-green accent
  - a broadsheet layout with hairline rules
- **Layout and components:**
  - a centered hero with a badge above the H1
  - all-caps eyebrow labels and "A · B · C" meta strings
  - cards with a colored left or top border
  - grids of identical icon-topped cards
  - 1-2-3 step rows, and 01/02/03 numbering where there's no real sequence
  - stat banners
  - fade-and-slide-up animation on every section
  - shadcn defaults
- **What reads as crafted instead:**
  - real artifacts: transcripts, real commands, real numbers
  - a recognizable voice with opinions
  - one loud layout idea, repeated throughout
  - motion only when the visitor does something
  - visible proof that the project is maintained (dates, changelog)

---

## 2. What AX is (from the user)

- **Definition** ([What is Agent Experience (AX)?](https://developer.microsoft.com/blog/what-is-agent-experience-ax/)): Agent Experience is the experience AI agents have when discovering, choosing, and using your technology. Practicing AX means systematically improving that experience. Measurement is how you know whether you did.
- **Origin:** the term was coined by Mathias Biilmann (Netlify) in January 2025.
- **Scope: Developer Agent Experience (DevAX).** We only cover coding agents and the developers they work for, so the site is framed as DevAX, not AX broadly. AX stays the parent term: we credit it, define DevAX as AX for coding agents building with developer technology, and keep "AX" in established vocabulary and titles (AX stack, AX Practitioner Playbook, the AX series). Use "DevAX" where first impressions form: brand, titles and meta, OG image, hero, definition, and footer. Qualify "agent" as "coding agent" where the reader could otherwise picture any agent.
- **Direction:** agents are the users. Surfaces covered: APIs, CLIs, docs, SDKs, MCP servers, and agent skills and instructions.
- **Stance:** "Measure, don't guess." Best practices are hypotheses until you measure them. It's the opposite of "trust me, bro" vibes.
- **Objection most often heard:** AX isn't top of mind yet, and most advice is vibes without evidence.
- **Relationship to agentexperience.ax (Netlify):** credit it and move on.
- **Audiences.** We start with two, because both have a direct stake in how well coding agents work and can act on evaluation results. Their responsibilities already line up with what AX offers, so they don't have to justify extensions they've already built. They share one method but come to it with different questions:
  - **Technology owners:** SDK, API, framework and DevRel teams. They want developers to succeed with their technology, so they need to know where agents struggle and which improvements make a difference. *"How can we make our technology work better with agents?"*
  - **Agent environment owners:** platform engineering and AI enablement teams. They want developers to get reliable results from their agents within budget, so they need evidence to choose models, tools and configurations based on outcome quality and task cost. *"How can we make agents work better for our developers?"*
- **Primary conversion:** read or download the AX Practitioner Playbook. It's the most useful resource available today, while easier evaluation tooling is still being built.
- **People:** shown as "DevRel at Microsoft", not as named individuals.
- **Voice:** the same as the [AX articles on the Dev Blog](https://aka.ms/agent-experience). Plain, evidence-led, dry. Constructive, not confrontational: skills, MCP servers and docs can all help, and the question is where they make a difference and whether it's worth the cost. The headline stays provocative, but the site isn't a developer-tooling sales page. Its job is to make AX's practical value immediately recognizable.

### Core vocabulary to get people using

- **Propensity / efficacy:** does the agent choose your technology, and does it use it correctly once it has.
- **AX stack:** the model (fixed), the harness (controlled by the vendor), and agent extensions, docs and interfaces (yours).
- **Lift / drag / expensive lift:** measured against the bare baseline, a change improves outcomes (lift), leaves them the same or worse (drag), or improves them at a token cost that's too high (expensive lift).
- **Task cost:** the cost of completing one task, with every token priced. Always reported next to quality.
- **Agent extensions:** skills, MCP servers, instruction files and custom agents.

### Other terms (about 30 in total)

- bare baseline, agent profile, net lift, composition tax
- discovery / selection / quality / composition
- discovery failure, lack of invocation, application failure
- harness, scenario, criteria (pass/fail/skip), skip condition
- calibration, criteria versioning, gates, Select gate, readout
- trajectory, ATIF, attribution
- plan invalidation, bridge
- closest-match trap, bootstrapping hierarchy, training data gravity, semantic collapse
- subrouting, hidden variables, environment manifest, information boundary
- minimal viable model, skillmaxxing, metadata tax

---

## 3. Resource inventory

### Research: Microsoft Developer Blog

23 articles in total, all at `https://developer.microsoft.com/blog/<slug>`. The tag page is [aka.ms/agent-experience](https://aka.ms/agent-experience). Eight of them form the numbered AX series, S1–S8.

| # | Title | Slug | Date | Key finding |
|---|---|---|---|---|
| 1 | Introducing the AX Practitioner Playbook | `introducing-the-agent-experience-ax-practitioner-playbook` | Oct 9 | The skill scored 95% across 330 questions; 46 improvements to the Cosmos DB Agent Kit; 9 failure patterns |
| 2 | What is Agent Experience (AX)? | `what-is-agent-experience-ax` | Oct 6 | SPFx upgrade went from 30/80 to 75/80 checks; after the release notes were fixed, the agent used the CLI unprompted |
| 3 | Knowledge cutoff is a poor proxy for model capability | `knowledge-cutoff-is-a-poor-proxy-for-model-capability` | Sep 21 | Dev Proxy 18% and SPFx 15% of tasks passed, on both sides of the cutoff |
| 4 | Your AI coding agent evaluation is only as good as its sandbox | `your-ai-coding-agent-evaluation-is-only-as-good-as-its-sandbox` | Sep 16 | 8-step sandbox checklist |
| 5 | Your work might not need the smartest model | `your-work-might-not-need-the-smartest-model` | Sep 9 | Astra 93% vs Sonnet 4.6 76%, at $8.59 vs $1.68 per run |
| 6 | How to test AX changes without shipping them | `how-to-test-agent-experience-changes-without-shipping-them` | Jul 21 | With Dev Proxy: a tip was ignored but a warning moved 5/5 runs; JSON output went from 72/85 to 85/85; JSONL cost 2.6× the tokens |
| 7 | How to test agent skills without hitting real APIs | `how-to-test-agent-skills-without-hitting-real-apis` | Jul 17 | 750+ API calls mocked |
| 8 | S8: Building AX evals that actually work | `building-ax-evals-that-actually-work` | Jul 15 | Run each scenario at least 5 times; calibrate the judge |
| 9 | S7: The hidden variables in your agent eval | `the-hidden-variables-in-your-agent-eval` | Jul 8 | A path containing "azureuser" biased the agent toward Azure |
| 10 | Don't rewrite your CLI for agents | `dont-rewrite-your-cli-for-agents` | Jul 7 | JSON input cost 4–11× more with no gain in correctness |
| 11 | Not all model upgrades are upgrades | `not-all-model-upgrades-are-upgrades` | Jul 6 | Tokens 33% cheaper, but 3.7× the cost per run; 16K vs 6.6M tokens for the same prompt |
| 12 | S6: What AI benchmarks are not telling you | `what-ai-benchmarks-are-not-telling-you` | Jul 1 | Goodhart's law applied to benchmarks |
| 13 | Your agent already has a plan (Garry Trinder) | `your-agent-already-has-a-plan` | Jun 25 | A tip moved 1/5 runs; saying the plan would fail moved 5/5 |
| 14 | S5: When the model has never seen your code | `when-the-model-has-never-seen-your-code` | Jun 24 | Correcting the model takes about 500 tokens; teaching it takes about 3,000 |
| 15 | Models don't have preferences, they have context | `models-dont-have-preferences-they-have-context` | Jun 22 | — |
| 16 | Stop overloading your skills | `stop-overloading-your-skills` | Jun 18 | Lift at 3× the tokens is a net loss |
| 17 | S4: How to diagnose conflicts between AI agent extensions | `when-your-agent-extensions-fight-each-other` | Jun 17 | Composition tax (the +15/+12/+10 figures are a hypothetical example, not a measurement) |
| 18 | Why AI coding agents keep using deprecated CLIs and SDKs | `competing-against-yourself` | Jun 16 | Training data gravity: the agent picked Yeoman over the new CLI |
| 19 | Your agent just scaffolded a project from 2020 | `your-agent-just-scaffolded-a-project-from-2020` | Jun 11 | Got SPFx v1.11.0 instead of v1.23.0 |
| 20 | S3: How to measure AI agent extension effectiveness | `is-your-agent-extension-actually-working` | Jun 10 | Static checks passed at 90%+, but the project didn't compile |
| 21 | Stop skillmaxxing, save your tokens | `stop-skillmaxxing-save-your-tokens` | Jun 10 | 50 skills use about 10K tokens before the first prompt |
| 22 | S2: How AI coding agents actually use your technology | `how-ai-coding-agents-actually-use-your-technology` | May 27 | Seven steps the agent goes through |
| 23 | S1: How to improve AI coding agent support for your SDK, API, or CLI | `the-ax-stack-whats-fixed-where-you-can-win` | May 21 | Introduces the AX stack |

Also relevant: "Behind SPFx Dev Skills: testing what agents know and fixing what they miss", on the Microsoft 365 Dev Blog, Sep 2.

### Opinions: blog.mastykarz.nl/tag/agent-experience

21 essays, July to October 2026. On the site they are listed, linked out to, and labeled as opinion.

### Playbook

- **PDF:** [aka.ms/ax-playbook](http://aka.ms/ax-playbook), which resolves to `microsoft/scope/docs/ax-playbook/ax-playbook.pdf`.
- **Skill:** [aka.ms/ax-playbook/skill](http://aka.ms/ax-playbook/skill), which resolves to `microsoft/scope/docs/ax-playbook/ax-practitioner`. It contains `SKILL.md` and a `references/` folder. Modes: Q&A, guided walkthrough, exercise coach, review against the checklist, and diagnose.
- **Skill eval report:** `docs/ax-playbook/ax-practitioner-skill-report.html`.
- **Structure:**
  - Part 1, Why this matters: Ch1 The game has changed.
  - Part 2, How we evaluate:
    - Ch2 The evaluation model
    - Ch3 The eval lifecycle
    - Ch4 Designing scenarios
    - Ch5 Writing evaluation criteria
    - Ch6 Choosing agent profiles
    - Ch7 Running evals and generating the readout
  - Part 3, From results to impact:
    - Ch8 Interpreting the readout
    - Ch9 Investigating trajectories
    - Ch10 Common failure patterns
    - Ch11 Turning findings into improvements
  - Appendix A: quality checklist.
  - Appendix B: SPFx worked example, going from 30/80 to 83/85.

### Tools (link to all of them, each with a short description)

| Tool | What it does | Install | Step in the loop |
|---|---|---|---|
| Scope ([github.com/microsoft/scope](https://github.com/microsoft/scope)) | Evaluation platform: scenarios, criteria, profiles and gates. Has a portal, CLI and REST API. Doesn't produce a readout yet. | see microsoft.github.io/scope | Measure / compare |
| atifact ([npm](https://www.npmjs.com/package/atifact)) | Converts HAR files and Claude Code, Copilot CLI, Codex and Vally logs into ATIF trajectories | `npm i -g atifact` | Observe |
| ATIF Preview ([waldek.atif-visualizer](https://marketplace.visualstudio.com/items?itemName=waldek.atif-visualizer)) | Interactive trajectory timeline: tool calls, reasoning, cost, subagents | `code --install-extension waldek.atif-visualizer` | Observe / diagnose |
| Scope readout preview ([waldek.scopeviz](https://marketplace.visualstudio.com/items?itemName=waldek.scopeviz)) | Readout viewer showing lift/drag, $/run, and what to change | `code --install-extension waldek.scopeviz` | Compare |
| Dev Proxy | Emulates changes to docs, APIs and MCP servers before you ship them | — | Change without shipping |
| AX Practitioner skill | Lets you ask the playbook questions from inside your agent | — | Learn |

**Coming, not to be teased yet:** a Scope plugin for Vally, so people can try the Scope method without setting up the full platform. It goes on the tools list under Measure once it's published. Vally itself isn't listed.

### Talks

Published:

- "Make your coding agent actually work for you" by Waldek Mastykarz and Garry Trinder, European AI and Cloud Summit 2026, with slides.
- "From Findings to Fixes: How SCOPE and Azure Cosmos DB Improved the Agentic Product Experience" by Jay Gordon and Cedric Vidal, Global AI New York, September 2026, with a recording.

Upcoming:

- "AI Agents Are Your New Users" by Patrick Chanezon, AI DevCon NYC, November 4, 2026. The page marks it as upcoming until the day has passed, based on the build date.

---

## 4. Requirements

- **Stack and hosting:** Astro, on GitHub Pages in the Microsoft org, at `microsoft.github.io/agent-experience`.
- **Content stays on its canonical platform.** Research stays on the Dev Blog and opinions stay on the personal blog. The site never copies article bodies.
- **Playbook:** HTML chapters on the site, plus the PDF.
- **Must-haves:** glossary, tools page, talks page (when there are talks), theme toggle, playbook in HTML.
- **Analytics:** Microsoft 1DS/Clarity, which requires the Microsoft cookie consent banner.
- **No llms.txt.** There's no evidence that agents use it. The AX Playbook skill is the channel for agents.
- **Visual constraints:** none. The site is free to create its own AX identity.
- **Success:** steady growth in usage, measured through the end of FY27. There's no launch date.

---

## 5. Concept

### The big idea: the site is measured against a baseline

**Signature visual: the bare baseline.** A thin vertical rule runs down the whole site, about 40% from the left. Everything is placed relative to it:

- Results that are lift sit to the right of the line.
- Results that are drag sit to the left, drawn with diagonal hatching, so the meaning never depends on color.

The line is the vocabulary drawn as a picture. It's the one loud visual idea, repeated everywhere, and nothing else competes with it.

**First interaction: "Call it."** It sits directly after the hero. The visitor sees a real AX best practice and guesses lift, drag, or expensive lift. The measured result then appears, and the card slides to its side of the baseline.

| Common belief | What we measured |
|---|---|
| "Give your CLI JSON input for agents" | 4–11× task cost, no gain in correctness |
| "Upgrade the model, tokens are 33% cheaper" | 3.7× cost per run |
| "Add a tip telling the agent to use your CLI" | 1 of 5 runs; telling it the plan would fail moved 5 of 5 |
| "Ship a skill to fix SPFx upgrades" | Fixing the release notes worked for every developer |
| ~~"Each extension helped on its own"~~ | Dropped: the numbers are hypothetical. The final 8 cards live in `src/data/findings.ts`. |
| "Static checks pass at 90%+" | The project didn't compile |
| "Use the smartest model" | 93% vs 76%, at $8.59 vs $1.68 per run |
| "It knows anything from before its knowledge cutoff" | 15–18% of tasks passed, on both sides of the cutoff |

Why this converts:

- **First value comes from doing something** (Laudi, Schaffer).
- **It shows people they have a problem** (Snyk): most visitors will get several wrong, which makes "you're guessing" personal.
- **It teaches the vocabulary.** Every reveal uses lift, drag and task cost, and links to the glossary.
- **It's shareable.** "I called 3 of 8" share cards are pre-rendered as 9 static OG images, so no server is needed.
- **Each card links to its research article,** which sends traffic to the Dev Blog.

### Homepage sections

The first version spent more time explaining the problem than helping visitors see why it matters to them and what to do about it. The order still starts from Dunford's (insight, alternatives, value, proof, objections, ask), with three changes:

- **Visitors see themselves early.** Right after the game, technology owners and agent environment owners each find their own question, then share the rest of the page.
- **Proof comes before the method.** "Call it" brings the premise to life, and the SPFx worked example follows with real results. Visitors move from curiosity to evidence before we introduce the method.
- **The next step is obvious.** Repeated explanations are cut, and the playbook is the main call to action throughout.

We're testing which audience and which message lead to meaningful engagement, not just clicks.

1. **Hero.** H1, then what AX helps you do, then **Read the Playbook** and, as the AI-native option, the AX Practitioner skill's install command. Beside them, in the left column, the 90-second DevAX reel: click to play, with only its metadata preloaded (about 170 KB) so the player shows the length up front, and a text version. The PDF is offered in the playbook section, the final call to action, and the playbook pages.
2. **Call it.** "Test your instincts": the full set of 8 cards, with a running score. After the first call: *"Your intuition might be right. But without measuring, you don't know. That's what AX is for."*
3. **What do you want to improve?** Two ways in: your technology, or your agent setup. Each links to a playbook chapter and a research question.
4. **See what measurement reveals.** The SPFx worked example: 30/80 → 83/85 configuration checks, what was evaluated, what changed, and what the numbers mean. Links to Appendix B.
5. **Why it matters.** "Developers judge your technology by what their agent builds with it." Holds the AX definition (`#what-is-ax`) and the 2020 scaffold example.
6. **How teams handle it today.** "Skills, MCP servers, and documentation can all help. The question is where they make a difference, and whether it's worth the cost." Then best-practice checklists, shipping a skill, waiting for better models, and llms.txt, one short line each. Small wink: *"There's no llms.txt on this site. We have a skill instead."*
7. **Where you can win: the AX stack.** Model (fixed), harness (the vendor's), and docs, interfaces and extensions (yours).
8. **Measure, don't guess.** Five steps: define the work, establish a baseline, find the gaps, make targeted changes, measure again.
9. **The playbook.** The primary action: **Read the Playbook**, **Download the PDF**, and the AX Practitioner skill's install command with a copy button, for using the playbook from your agent.
10. **Tools, arranged around the loop.**
    - **Observe:** atifact → ATIF Preview
    - **Measure:** Scope
    - **Compare:** Scope readout preview
    - **Change without shipping:** Dev Proxy
11. **Research, grouped by the questions product teams ask.** For example "Is my extension working?", "Which model should I use?", "Why does the agent use my deprecated tool?", "Can I trust my eval?" Each featured piece shows its one key number.
12. **Objections.** "Isn't this just DX?", "Isn't this GEO?", "Not a priority yet." Each is answered with a number.
13. **Stop guessing.** **Read the Playbook** and **Download the PDF**.

No "run your first evaluation" calls to action, waitlists, or release dates until easy-to-use evaluation tooling is available.

**Footer:** "DevRel at Microsoft", credit to Biilmann for coining AX, a link to agentexperience.ax, and privacy and trademark links.

### H1 options

These are untested candidates. Each is meant to pass Arielle Jackson's "would you say it to a friend at a bar" test.

- **A.** "Every agent best practice is a guess until you measure it." *(recommended: it's the stance)*
- **B.** "Your developers judge your SDK by what their agent builds with it."
- **C.** "Agent Experience: how well AI agents find, choose, and use your technology. Measured."

### Site map

| Route | Purpose |
|---|---|
| `/` | Pitch plus "Call it" |
| `/playbook/` and `/playbook/<chapter>/` | HTML playbook, one permalink per chapter. Glossary terms are linked automatically. Includes PDF download, an "Ask this chapter" button that copies a prompt for the skill, and the skill's install command. |
| `/glossary/#<term>` | About 30 terms, with the core 5 first. Each has a definition, a real number and a source link. |
| `/tools/` | Every tool with a short description, a copy-paste install command, and its place in the loop |
| `/articles/` | The catalog of every DevAX article: curated research and opinions (labeled) grouped by question, then all articles newest first with a Research/Opinion filter. Every link opens the original post. |
| `/articles/feed.xml` | One RSS feed with every article from both sources |
| `/talks/` | Live, with two published talks and one upcoming. Talks are listed in `src/data/talks.ts`. |

### Content strategy: aggregate metadata, no copies

Posts stay on the Dev Blog and the personal blog. The site aggregates their links and metadata, so `/articles/` is the one place to find every DevAX article.

- **Catalog:** `src/lib/feeds.ts` reads every page of the Dev Blog tag feed and the personal blog's tag page, keeping only metadata: title, URL, date, author, kind, and a short excerpt. The build reads both sources live. For a source it can't read completely, it falls back to the committed snapshot in `src/data/articles.json`, so an outage never shrinks the list. Refresh the snapshot with `npm run sync:articles` and commit it.
- **Curation:** `src/data/reading.ts` holds only which question each URL answers, its AX series number, and the one key number. Titles and dates come from the catalog. The build fails if a curated URL isn't in the catalog and warns about research that isn't under any question.
- **All articles:** every article, newest first, with type, date, author, source, and excerpt. It shows the work is ongoing.
- **RSS:** `/articles/feed.xml` combines both sources into one subscription.

### Visual direction

- **Type:** Atkinson Hyperlegible Next for text and Atkinson Hyperlegible Mono for numbers. It was designed for legibility, which fits a site about being legible to agents. Results are set as huge tabular numerals, such as **3.7×** and **1/5 → 5/5**.
- **Color:** cool lab white with near-black ink. In dark mode the two are inverted.
- **One accent:** highlighter yellow, used only for *your guess* and for the playbook call to action.
- **Lift and drag:** lift is a solid fill and drag is hatching. Never red and green.
- **Profile labels:** each finding gets a small bordered specimen label giving the agent profile and run count, for example *Copilot Chat, Sonnet 4.6, Windows, n=5*. Don't use dot-separated meta strings for these.
- **Motion:** only when the visitor does something, such as a card crossing the baseline. Nothing fades in on scroll. Respect `prefers-reduced-motion`.
- **Banned:** everything listed in section 1 under "What makes a site look AI-generated".
- **Copy check at build time:** fail the build on unlock, unleash, empower, supercharge, seamless, revolutionize, game-changer, and "agentic future".

### Technical

- Astro, zero JavaScript by default. The "Call it" game and the theme toggle are the only interactive islands.
- GitHub Actions deploys to Pages, and a nightly scheduled rebuild picks up new RSS items.
- The playbook HTML is generated at build time from the markdown in `microsoft/scope`, if that markdown is the full text. That keeps a single source of truth.
- Analytics: 1DS/Clarity behind Microsoft cookie consent. Events to track:
  - guess made, and full game completed
  - reel played, and reel watched to the end
  - score shared
  - playbook chapter 1 opened, and chapter 11 reached
  - PDF downloaded
  - skill install command copied
  - clicks out to research
- Accessibility: WCAG 2.2 AA. The game works fully by keyboard. Meaning never depends on color alone.

---

## 6. Open questions

1. ~~**H1**~~ **Decided: A.** "Every agent best practice is a guess until you measure it."
2. ~~**Playbook source**~~ **Decided:** the full playbook exists as a single .md file, to be shared later. Use placeholder content until then. The pipeline splits that one .md into chapters by heading.
3. **Site content license:** for example CC-BY.
4. **Install commands** for Dev Proxy, the AX Practitioner skill and the Scope CLI.

## 7. Build status

Done:

- Astro site, the baseline primitive, light and dark themes.
- Homepage with the "Call it" game: 8 verified cards in `src/data/findings.ts`.
- Glossary, tools, read (curated questions plus every article from both sources, with a snapshot fallback and a combined RSS feed), playbook index and chapters.
- Talks page, with talks from the European AI and Cloud Summit 2026 and Global AI New York, and an upcoming one at AI DevCon NYC. The page and its nav link only appear while `src/data/talks.ts` has entries.
- Copy lint (`scripts/lint-copy.mjs`) that runs before every build.
- `public/og.png`.
- The 90-second DevAX reel in the homepage hero (`public/devax-reel.mp4`, 5.9 MB, plus a poster). The source lives in `reel/`, and a full `npm run render` there refreshes the site copy. Accessibility: the reel is labelled as a video version of the text that follows it, which uses WCAG's "media alternative for text" exception for 1.2.1–1.2.5, including audio description. The label is visually hidden and tied to the video with `aria-describedby`. The visible "Read it as text" toggle shows sighted visitors the same relationship. That only holds while the text version in `index.astro` covers everything the reel shows, so update both together. Captions (`public/devax-reel.en.vtt`) note that there's music and no narration.
- GitHub Pages workflow with a nightly rebuild.

To do:

- **Playbook:** replace `content/playbook.md` with the full text. Every `# ` heading becomes a chapter; "Appendix X: ..." headings become appendices.
- ~~**Analytics:** wire 1DS/Clarity and cookie consent into `src/components/Analytics.astro`. Every call to action already emits `data-track` events.~~ Done: Clarity behind the Microsoft (WCP) cookie consent banner. `axTrack` events are sent as Clarity custom events.
- **Share cards:** add per-score share cards for "Call it". The site uses a single OG image today.
- ~~**Install commands:** add the AX Practitioner skill command (`src/data/tools.ts`).~~ Done: `SKILL_INSTALL` in `src/lib/playbook.ts`, shown on the homepage, the playbook pages, and the tools page.
- **Repo:** create `microsoft/agent-experience`. The footer already links to it.
- **Verify on the source articles:** the `newer-model` card is classed as expensive lift (completion 60% → 100% at 3.7× the cost), but the article doesn't use that label.
- **Criteria coaching skill (parked):** a skill that coaches people through writing evaluation criteria and requires calibration before calling them done. Blocked on collecting 20–30 real failed criteria. See [CRITERIA-SKILL.md](CRITERIA-SKILL.md).

Related docs:

- [FUNNELS.md](FUNNELS.md): the awareness funnel, the maturity model, and the stages we target.
- [MISSING-CONTENT.md](MISSING-CONTENT.md): pages needed to move people from discipline-aware to practicing.
- [CONVERSION-ASSESSMENT.md](CONVERSION-ASSESSMENT.md): how each part of the site contributes to conversion, and ideas to improve it.
- [CRITERIA-SKILL.md](CRITERIA-SKILL.md): the parked criteria coaching skill.
- [DESIGN-RATIONALE.md](DESIGN-RATIONALE.md): the design choices, explained for management.
