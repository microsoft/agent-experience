# Idea: a skill that coaches people through writing evaluation criteria

Status: **not started.** Parked until we have real examples of failed criteria.

## Why

- Many people struggle to write good scenarios, and even more struggle with evaluation criteria. A quickstart that skips these steps risks giving them false confidence.
- A skill puts the playbook's guidance into the agent people already work in, at the moment they're writing criteria.
- It scales what we know about criteria failures beyond the evals we can review ourselves.
- It applies our own method: we ship an extension, measure it against a bare baseline, and publish the result.
- Installs and invocations are a trackable signal for the "practicing" stage in [FUNNELS.md](FUNNELS.md).

## Risks

- **False confidence in a new form.** Criteria the agent writes look polished even when they're wrong.
- **People hand over their judgment.** If the skill writes the criteria, nobody learns to write them.
- **It's an extension, so it has to earn its place.** It needs to show lift at an acceptable cost. It also adds metadata tax (the tokens its description costs every session).
- **Overlap.** The AX Practitioner skill already has review and exercise-coach modes.

## Design: a coach, not a generator

1. **Interview first.** Ask what task the developer gives the agent, what success looks like for the developer (not for the product), what a plausible-but-wrong result looks like, and when a check should be skipped.
2. **The user drafts.** The skill only writes criteria when asked, and labels them as its own.
3. **Critique against known failure patterns.** For example:
   - The criterion checks product behavior ("the tool was called") instead of the user's success.
   - It relies only on static checks, with no build or run.
   - It combines several checks in one criterion.
   - It asks about something the judge can't observe.
   - It has no skip condition.
   - The scenario leaks the expected answer.
   - It only works for one model.
4. **Use the playbook's format.** Output criteria in Chapter 5's four-part format, ready for Scope or Vally.
5. **Require calibration before "done".** The user scores 5–10 known outputs, and the skill shows where the judge disagrees with them.
6. **Cite the playbook.** Every piece of feedback links to the playbook section it comes from.

## Measure it

- **Profiles to compare:**
  - bare baseline
  - the AX Practitioner skill with a new criteria mode
  - a separate criteria skill

  The results decide between a mode and a separate skill.
- **Scenarios:** 10–15 criteria-design tasks across technologies (SPFx, Dev Proxy, and others).
- **Reference sets:**
  - expert-written criteria
  - a collection of real failed criteria, each with a note on what was wrong
- **Score:**
  - how many known flaws it catches and misses
  - agreement with the expert criteria
  - whether the criteria are framed as the user's success
  - whether calibration happened
  - task cost
- **Publish the result.** It's a research article, and it's the proof point for the site.

## Reuse

The same collection of failed criteria feeds three things:

- the "Spot the flaw" cards
- the skill's critique checklist
- the skill's eval dataset

## Open questions

- Who collects the 20–30 real failed criteria, each with a note on what was wrong?
- Do we start as a mode of the AX Practitioner skill or as a separate skill? (The eval decides this.)
