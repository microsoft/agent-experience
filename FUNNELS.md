# AX funnels

There are two models here, and they measure different things:

- The **awareness funnel** follows what one person believes about AX. Moving people through it is the website's job.
- The **maturity model** follows what a team actually does. Moving teams through it is the job of the playbook and the tools.

Both are written for technology owners: SDK, API, framework and DevRel teams. Agent environment owners (platform engineering and AI enablement teams) are our second starting audience. They share the awareness funnel, but the maturity model doesn't cover them yet.

## How we defined the stages

These are the principles behind both models.

- **Behavior over attitude.** Each stage describes something a person or team does that we can observe. "Values measurement" isn't a stage; "has a bare baseline" is.
- **A yes/no test to enter each stage.** Two people looking at the same team should place it at the same stage.
- **Four to six stages, each one concrete.** The top stage has to be something we can check, unlike CMMI's level 5, "optimizing".
- **Our own vocabulary in the stage names.** Placing yourself on the model means using our terms, so the model teaches the vocabulary.
- **Name the trap.** Each model points out the stage where teams get stuck while believing they've made progress.
- **A signal, an asset, and a next step for every stage.** That turns the model into something we can measure and act on.
- **Outcomes over self-assessment.** DORA ranks teams on their delivery metrics rather than on how they rate themselves. Our equivalents are lift, drag, and task cost.
- **The awareness stages follow Eugene Schwartz:** unaware, problem-aware, solution-aware, product-aware, most aware. What we say should match what the reader already knows.

## 1. Awareness funnel (individuals)

| Stage | What they believe | Signal we can measure | What moves them to the next stage |
|---|---|---|---|
| **Unaware** | "Agents aren't our users." | Nothing on the site | Talks, articles, being cited when an LLM is asked "what is AX" |
| **Problem-aware** | "Agents sometimes get our tech wrong." | They land on the site and start "Call it" | "Call it": they find out their instincts are wrong |
| **Discipline-aware** | "There's a practice for this, and it's measured." | They finish "Call it" or visit the glossary or research | The vocabulary, the AX stack, the research |
| **Practicing** | "I can measure our AX." | They open the playbook, download the PDF, install the skill, or copy a tool's install command | The playbook, Scope, atifact |
| **Advocating** | "This is how we talk about it." | They share their result, cite us, or use the terms in their own work | Linkable glossary terms, shareable results |

## 2. Maturity model (teams)

| Stage | Test to enter the stage (yes/no) | Typical behavior | Next step |
|---|---|---|---|
| **0. Unaware** | Do you know which agents your developers use with your technology? | They have no idea how agents use their product | Run one task in an agent and watch what it does |
| **1. Anecdotal** | Have you watched an agent use your technology? | Demos, complaints, "it worked for me" | Write 3–5 real developer tasks |
| **2. Extended** *(the trap)* | Have you shipped a skill, MCP server, or llms.txt? | They follow best practices but haven't measured them | Compare against a bare baseline: lift or drag? |
| **3. Measured** | For your top tasks, do you have a bare baseline, at least 5 runs, and quality and task cost reported together? | One-off evals, with decisions based on evidence | Find out why runs fail: docs, extension, training data, or agent? |
| **4. Fixing the source** | Do you fix docs and interfaces before adding extensions, and test the fix before shipping it? | Fixes to release notes and the CLI, tested with Dev Proxy before shipping | Make evals part of the release |
| **5. Continuous** | Do evals run automatically, rerun when the model or harness changes, and gate releases? | AX is part of the definition of done, and propensity is tracked | Stay there, and help other teams |

Teams can go straight from stage 1 to stage 3. Stage 2 is where many teams that "do AX" are today, and our research shows why it's a trap:

- The context7 MCP server never got its tools called: they failed to load in 3 of 5 runs and weren't called in the other 2.
- A ready-to-run script was used in 0 of 10 runs.
- A tip in the docs worked in 1 of 5 runs.

## Where we focus

### What we're optimizing for

- **Awareness funnel:** moving people from **discipline-aware to practicing**. The site's main call to action is the playbook, and "Call it" exists to get people to discipline-aware fast enough to reach it.
- **Maturity model:** moving teams from **extended (2) to measured (3)**, plus teams that skip from anecdotal (1) straight to measured. Chapters 2–7 of the playbook cover exactly this step.

### Is this the right stage to target?

**The option we chose: discipline-aware → practicing, aimed at teams in the extended stage.**

**Revised for the landing page update:** we now start with two audiences, technology owners and agent environment owners. Both have a direct stake in how well coding agents work and can act on evaluation results. We chose them because AX already fits what they're responsible for, so they don't have to justify extensions they've already built. The extended-stage findings stay as evidence on the site, but "your skill might be drag" is no longer the opening message. The stage target, discipline-aware → practicing, is unchanged.

Pros:

- It changes behavior, not just beliefs. That's the difference between a discipline and a buzzword.
- Everything a practicing team needs already exists: the playbook, Scope, atifact, ATIF Preview, Dev Proxy.
- Teams in the extended stage have already invested in agents. They have a motive and a budget, and they hold a belief our evidence can test: "our skill helps."
- The message "your skill might be drag" is sharp and specific to us. Generic AX advice can't say it.

Cons:

- It's a big ask. A playbook with 11 chapters is a heavy first step for someone who arrived five minutes ago.
- Opening the playbook is only a stand-in for practicing. Whether someone actually ran an eval happens off-site and is hard to see.
- It's a smaller pool than awareness.

**The alternatives:**

| Target | Pros | Cons | Verdict |
|---|---|---|---|
| Unaware → problem-aware | The biggest pool. AX isn't on people's minds yet. | Unaware people don't visit a website about AX. Reaching them is a distribution job (talks, articles, LLM citations), not a site job. | Do it off-site. Make the site the place that distribution links to. |
| Problem-aware → discipline-aware | Cheap and fast ("Call it", the glossary). Matches the goal of getting people to use our vocabulary. Easy to share. | Belief without behavior. It risks vanity metrics and doesn't show impact. | Keep it as the step that feeds our main target, not as the main target. |
| Practicing → advocating | Growth compounds. Others using the term validates the category. | Tiny pool today. It needs practitioners first. | Next fiscal-year target. Prepare with share mechanics now. |
| Maturity 0/1 → 2 | Easy, and teams like shipping things. | It pushes teams into the trap. It goes against our stance. | Don't. |
| Maturity 3 → 4/5 | Deep impact. Produces case studies. | Very few teams are at stage 3. It's high-touch work, not something a website does. | Handle it through direct engagement, not the site. |

**Recommendation:** keep discipline-aware → practicing as the target, with three adjustments:

1. Define "practicing" as **"ran a first comparison against a bare baseline"**, not "opened the playbook".
2. Lower the first step. Offer a small first eval (a few tasks, 5 runs, with and without the extension) before asking for the full playbook. **Waiting on tooling:** this needs easy-to-use eval tooling, which isn't available yet. Until it is, the playbook is the first step, and the site makes no "run your first evaluation" promises.
3. Speak directly to the extended stage: "Already shipped a skill or MCP server? Find out whether it works." **Partly done:** the homepage's "Your technology" path links to "Is our skill or MCP server actually working?" on `/articles/`. Because of the revised audiences, this is now one link on that path, not the opening message.

The upcoming Scope plugin for Vally is the natural tool for that first step once it's public.

### Minimal content to move people from discipline-aware to practicing

1. **Proof that guessing fails.** We have this: "Call it" and the research.
2. **A way to place yourself.** A short self-assessment that ends with "you're at stage N, here's your next step."
3. **A first eval that fits in an afternoon.** A quickstart: 3 tasks, a bare baseline against your extension, 5 runs each, comparing quality and task cost. Waiting on easy-to-use eval tooling.
4. **An entry page for teams in the extended stage.** "Is your skill or MCP server actually working?"
5. **The effort and cost of a first eval, answered up front.** The most likely objection is "how much work and money is this?"
6. **How the tools fit together for that first eval.** Which tool to use, in what order, for what.
7. **One worked example from start to finish.** The SPFx case: what was measured, what was fixed, and the result. The homepage has a short version, and Appendix B of the playbook has the full one.
8. **Templates.** Scenarios, criteria, and a readout, so nobody starts from a blank page.

What we already have, and what's missing, is in [MISSING-CONTENT.md](MISSING-CONTENT.md).
