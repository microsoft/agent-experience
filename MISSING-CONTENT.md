# Missing content

This lists what it takes to move people from **discipline-aware to practicing**, and teams from **extended to measured**. See [FUNNELS.md](FUNNELS.md) for those stages.

## What we have

| Need | Status | Where |
|---|---|---|
| Proof that guessing fails | Have | "Call it" on the homepage, and the research on `/articles/` |
| The vocabulary | Have | `/glossary/` |
| A way in for each audience | Partial | Homepage paths for technology owners and agent environment owners. Agent environment owners have one chapter and one research question, and the maturity model doesn't cover them yet. |
| Where you can make a difference (the AX stack) | Have | Homepage |
| The full method | Have | `/playbook/`, 11 chapters and 2 appendices |
| A tool for every step | Partial | `/tools/` lists the tools, but doesn't show how to use them together |
| A worked example | Partial | A short SPFx version on the homepage ("See what measurement reveals"), and the full one in Appendix B of the playbook. There's no standalone case study page yet. |

## Missing pages, in priority order

1. **`/start/`: your first measurement in an afternoon.** **Waiting on tooling:** this needs easy-to-use eval tooling, such as the Scope plugin for Vally, which isn't public yet. Until then, the site makes no "run your first evaluation" promises, and the playbook stays the main call to action. A quickstart for the smallest eval that's still valid:
   - pick 3 real tasks
   - run each 5 times on a bare baseline, and 5 times with your change
   - compare quality and task cost
   - decide: lift, drag, or expensive lift

   It links into the playbook for depth, and into the tools for each step. Once the tooling exists, it becomes the main call to action alongside the playbook.

2. **`/is-it-working/`: for teams that already shipped a skill or MCP server.** It opens with our trap findings: tools that never loaded or got called, a script used 0 of 10 times, a tip that worked 1 of 5 times. Then it walks the reader through comparing runs with and without the extension, and links to `/start/`.

3. **`/assess/`: where is your team?** Five yes/no questions that place a team on the maturity model, show the next step, and link to the right page. The result should be shareable.

4. **"What a first eval costs."** This can be a section in `/start/` or its own page. It should answer, with our own numbers, how many runs, how much time, and roughly how much money. For example, per-run costs in our studies ranged from about $0.01 to $2 depending on the task and model. The exact estimate needs a check before publishing.

5. **`/tools/` workflow section.** One path through the tools for a first eval: run with Scope, convert logs with atifact, inspect trajectories in ATIF Preview, compare in Scope readout preview, and try fixes with Dev Proxy before shipping. Use real commands.

6. **`/cases/spfx/`: one case study from start to finish.** It covers SPFx upgrades from baseline to fix:
   - 30/80 configuration checks at baseline, and 75/80 with the CLI instruction
   - fixing the release notes instead of shipping a skill
   - the plan-breaking warning
   - the final 83/85

   It links to each source article. The homepage's "See what measurement reveals" section is the short version, and should link here once the page exists.

7. **Templates.** Downloadable templates for a scenario, criteria, and a readout. First check whether the playbook already has these, for example in the "Your turn" exercises in chapters 4 and 5.

## Nice to have later

- Per-score share cards for "Call it", to support the advocating stage.
- A "Practicing AX" list of teams or projects that have run evals. This is social proof for the next fiscal year's advocating target.
