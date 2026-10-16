# Conversion assessment

**What we're optimizing:** reach, adoption and influence. In funnel terms, that means moving people from discipline-aware to practicing, and teams from extended to measured. See [FUNNELS.md](FUNNELS.md). We're also testing which audience (technology owners or agent environment owners) and which message lead to meaningful engagement, not just clicks.

**What counts as a conversion today:** someone opens the playbook. **What it should become:** someone starts a first eval, for example by opening `/start/` or copying a tool's install command. That shift waits on easy-to-use eval tooling. Until it exists, the playbook stays the main call to action, and the site makes no "run your first evaluation" promises.

## Homepage

### Hero (H1, what AX helps you do, playbook, skill, and reel)

**How it helps**
- The H1 states our position, so problem-aware visitors immediately see a point of view.
- The supporting line says what AX helps you do: find what works, fix what doesn't, and measure the impact on quality and task cost. The formal definition moved to "Why it matters" (`#what-is-ax`).
- The skill install command gives an AI-native way in next to the playbook. Copying it counts as practicing, the same as opening the playbook.
- The 90-second reel gives the whole idea to visitors who won't read yet. Its poster shows a "Call it" card undecided on the baseline, so it teases the game without giving away the answer.

**Improvements**
- ~~"Read the playbook" is a big ask before we've shown any value. Lead with "Test your instincts" (the game), or a lighter first step ("Measure your first change"), and keep the playbook as the second option.~~ Decided against: the playbook is the primary action. "Call it" follows directly after the hero, and there's no first-eval call to action until the tooling exists.
- ~~Add a line aimed at extended-stage teams under the definition: "Already shipped a skill or MCP server? Find out if it works."~~ Moved: the "Your technology" path links to "Is our skill or MCP server actually working?"
- Compare `reel_play` and `reel_complete` with what viewers do next (playbook opens, skill installs, "Call it" starts). If the reel pulls attention from the game without lifting the playbook or the skill, move it lower.
- The reel shows the skill in one line. A short clip of someone asking the playbook a question from their agent would back up the skill call to action better.
- The reel reveals 2 of the 8 "Call it" answers (CLI JSON input and the smartest model). Re-cut the web version if that hurts game completion.

### "Call it"

**How it helps**
- It's the fastest way to move from problem-aware to discipline-aware. Visitors take part instead of reading.
- It teaches lift, drag, and expensive lift in context.
- Every card links to its research article, which builds credibility.
- Each reveal says whether the call was right and what the eval found. After the first call, a takeaway ties it to AX: "Your intuition might be right. But without measuring, you don't know."

**Improvements**
- Show the first card in the opening viewport. Today it sits below the hero, and some visitors won't scroll to it.
- Make the result screen send people to `/start/` ("Measure your own"), not only to the playbook. Waiting on eval tooling.
- Add per-score share cards so the result travels.
- Track drop-off per card, to find out which claims keep people playing.

### What do you want to improve? (two ways in)

**How it helps**
- Technology owners ("Your technology") and agent environment owners ("Your agent setup") each see their own question, with a playbook chapter and research question that fit it.

**Improvements**
- Track clicks per path (`path_open`), then compare what happens next, such as chapters read, PDF downloads and skill installs. That tells us which audience engages, not just which one clicks.
- Agent environment owners have less to go on: one chapter and one research question. Add more for them as the research grows.

### See what measurement reveals (the SPFx worked example)

**How it helps**
- It shows what measuring produces right after the game: 30/80 → 83/85 configuration checks by fixing the docs, with no new extension.
- It explains what the numbers count, which keeps the claim honest.

**Improvements**
- Link to `/cases/spfx/` once it exists. Today it links to Appendix B.

### Why it matters (the 2020 scaffold story)

**How it helps**
- One concrete failure makes the problem real for product owners.

**Improvements**
- Add the business consequence in one line: developers blame your product, not the agent.

### How teams handle it today

**How it helps**
- It names the status quo without dismissing it: skills, MCP servers and docs can all help, and the question is where and at what cost. The llms.txt line shows the site holds itself to its own rules.

**Improvements**
- End the section with a link: "Find out whether yours works" → `/is-it-working/`.

### Measure, don't guess (the 5 steps)

**How it helps**
- It's the clearest preview of what practicing involves.

**Improvements**
- Turn it into the entry point to `/start/`. Waiting on eval tooling.
- Add rough effort and cost ("an afternoon, about N runs") to answer the main objection before it comes up.

### The AX stack

**How it helps**
- It shows teams where they can make a difference, which turns "we can't change the model" into a reason to act.

**Improvements**
- Mark the stack as part of the method, not just a concept to learn. Show that docs and interfaces are where to start.

### Playbook section

**How it helps**
- This is the main conversion point, with two ways in: read online or use the skill. The PDF is on the playbook pages.

**Improvements**
- ~~Real content has to land.~~ Done: the chapters now hold the full playbook text.
- Say how long it takes to read, and which chapters to read first (chapters 2–7 for a first eval).
- ~~Link the figure to the case study (`/cases/spfx/`).~~ The figure moved to its own section, "See what measurement reveals", which links to Appendix B.

### Tools

**How it helps**
- It shows a complete open-source toolchain, which lowers the "where do I even start" barrier.

**Improvements**
- List the tools in the order you'd use them for a first eval, not grouped by stage.
- Link to the workflow section on `/tools/`.

### Research

**How it helps**
- It builds credibility.
- Grouping by question meets people where they are.

**Improvements**
- Every click leaves the site. Ask the article authors to add a short "Start practicing AX" link back to the site in each post. That closes the loop.

### Objections

**How it helps**
- It handles "isn't this just DX or GEO" and "later".

**Improvements**
- Add the objection most likely to block someone who's ready to practice: "How much effort and money is an eval?"

### Final call to action

**How it helps**
- It catches people who read to the end.

**Improvements**
- ~~Offer two paths: "Measure your first change" → `/start/`, and "Read the playbook".~~ Decided: "Read the Playbook" and the skill's install command, matching the hero, until eval tooling exists. The PDF is on the playbook pages.

## Other pages

### Header and nav

**How it helps**
- Playbook comes first in the nav.

**Improvements**
- Once `/start/` exists, add it as "Start" and give it a distinct but quiet treatment.

### Glossary

**How it helps**
- Visitors use our vocabulary, and each term has a URL people can cite.

**Improvements**
- Add "See it measured" links from each term to the matching "Call it" card or research.
- Add a "Next: measure it" link at the bottom.

### Tools page

**How it helps**
- It gives install commands with copy buttons, which are the most concrete signal that someone has started practicing.

**Improvements**
- Add the workflow walkthrough.
- ~~Add the AX Practitioner skill's install command once there is one.~~ Done: the skill's `npx skills add` command, with a copy button, sits next to the playbook calls to action and on the tools page.

### Read page

**How it helps**
- The "latest" list shows the field is active, which acts as social proof.

**Improvements**
- Pin a "Start here" question at the top that links to `/start/` and `/is-it-working/`.

### Playbook pages

**How it helps**
- Each chapter has its own link. The "ask your agent" button meets developers in their own tools.

**Improvements**
- ~~Real content.~~ Done.
- Show progress through the chapters.
- At the end of chapter 7, add "Run it now" → `/start/` and tools. Waiting on eval tooling.

### Footer

**How it helps**
- Credits the term's origin and links out to related resources, which builds trust.

**Improvements**
- None needed.

## Measurement and plumbing

### Analytics

**How it helps**
- Every call to action already fires an event (`data-track`).

**Improvements**
- Connect 1DS/Clarity with cookie consent, or none of this can be measured.
- Define the funnel in the dashboard:
  - visit
  - started "Call it"
  - finished "Call it"
  - picked an audience path
  - opened the playbook or `/start/`
  - copied a tool's install command

### Off-site signals

**How it helps**
- Not tracked today.

**Improvements**
- Track as proxies for actually practicing:
  - npm downloads of atifact
  - VS Code Marketplace installs
  - Scope repo stars and clones
  - clicks on the aka.ms links

### Sharing

**How it helps**
- There's one OG image, and "Call it" has a share button.

**Improvements**
- Add per-score cards.
- Add per-term OG images for glossary links. They help advocating and bring problem-aware visitors back in.

### Speed and accessibility

**How it helps**
- The site ships no JavaScript beyond the game and the theme toggle, so it loads fast. It also works without JavaScript, which keeps bounce low.

**Improvements**
- Run Lighthouse and an axe accessibility check before launch.

## Top 5 changes by expected impact

1. ~~Land the real playbook content.~~ Done.
2. Build `/start/` and make it the second main call to action on the hero, the "Call it" result, and the final section. Waiting on easy-to-use eval tooling.
3. Build `/is-it-working/` and link it from the hero and "How teams handle it today".
4. Move the first "Call it" card into the opening viewport.
5. Connect analytics and define the funnel, so these changes can be measured.
