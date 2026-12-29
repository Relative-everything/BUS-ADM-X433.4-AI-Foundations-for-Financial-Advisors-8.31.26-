# Plan: guidance follow-up for the 29 December planning answers

Status: accepted by the instructor on a card, 2026-12-29.

Branch: `claude/project-thread-te3meo` if it has not merged, otherwise a new branch from `main`. Change folder: `docs/changes/2026-12-29-design-alignment/` (as `plan-planning-answers.md`) or a new dated folder if the first branch has merged. Tier: Lite. Next free numbers: D-642, DW-390 (check in the repository before use).

## Why

On 29 December 2026, about 20:46 UTC, the instructor answered four planning questions (record: `05-course-plan.md`, "After the instructor's answers"). The repository's guidance still says the opposite on one and is silent on three. The planning thread also found three things in the pages and tests. No lesson page is edited by this plan.

## What changes

| # | The instructor's answer or the finding | Rule today | Change |
|---|---|---|---|
| 1 | The look-back questions come after the whole opening module, in every lesson | `PEDAGOGY.md` 3.4: "Each session after the first opens with retrieval on prior material". 3.12 already says each session opens on its signature scene. The two disagree | 3.4: "Each session after the first runs retrieval on prior material straight after its opening module (the instructor, 2026-12-29)". §4 bridge row and §13.1 gain the same note. `REFERENCE.md`, "A page, in order": row 3 says the bridge follows the whole opening module. `WHY.md`: one row |
| 2 | Sessions 3, 4 and 5 take the client steps, with the proposed steps | DW-346 says the plan is accepted and waits for the instructor to play Sessions 1 and 2 | DW-346: a dated note that the instructor said yes on 2026-12-29 and the steps are built at each rebuild. The row stays open. No rule changes |
| 3 | Core minutes: "i want it near 60 ... id rather have a longer core that is cohesive than a shallow core at 60 minutes". Advanced sections will almost certainly be taught. Times are round tens, never decimals | `PEDAGOGY.md` §4: "About 60; Session 5 about 45". DW-387 open | §4 Core minutes row: near 60 is the aim; a longer core that holds together is preferred to a shallow 60; a planned time is a round ten ("just say 60 or 70 minutes or round to nearest 10"), so Session 5's "about 45" becomes "about 50". No figure above 60 is written as a rule; each rebuild plan states its own round figure. One line that the advanced sections are planned as taught. `WHY.md` row on Session 1's minutes widened to all lessons. DW-387 closed or narrowed to "each run sheet agrees" |
| 4 | Session 3 runs find, capture, produce, check | Nothing in the guidance fixes a lesson's section order | No rule. One decision row, so the order is on record before the rebuild |
| 4a | Session 4: both advanced sections (the two watermark sections) are taught live, and the first appendix section and one other of about 10 minutes stay on the page for self-study. The assistant's inbox moves ahead of the record, and the four stops are named In, Where, May do, Keep. Session 5's timed section is the two builds (shelf and wardrobe) with the chart (cards, 2026-12-29) | Nothing in the guidance fixes these | No rule. One decision row each, so they are on record before the rebuilds. The old race picture leaves the baseline only in Session 5's own rebuild plan. The chart's sentence is a claim and gets its source at the build |
| 5 | A no-comparison graphic can enter `scenes-baseline.json` only as a picture, not a frame, or `verify-scenes` fails | `LESSON-DESIGN.md` and `REFERENCE.md` do not say how a no-comparison section is protected | `REFERENCE.md`, the no-comparison note: its graphic is entered in the baseline as a picture, on the instructor's word like any other entry. No baseline change here |
| 6 | Sessions 2 to 4 print a reserve of 15; `PEDAGOGY.md` §4 says 20 | Pages are wrong; they are not edited before their rebuild | New register row: fix at each rebuild. (Session 4's run sheet adding to 189 is already known and goes in the same row) |
| 7 | Session 4's page does not mention "sensitive customer information" or the investigation exception attached to the notice duty (89 FR 47688, read by the planning thread on govinfo.gov) | A regulatory statement needs a primary source and the instructor's confirmation before it goes on a page | New register row only, owner the instructor, naming the source to confirm. No wording is written anywhere by this plan |

Records: `CHANGELOG.md` and its page; one decision per row above that is a judgment; the register rows; an addendum to the handback.

## Order of work

1. Commit this plan as accepted.
2. `PEDAGOGY.md` (rows 1 and 3), version 3.7.
3. `REFERENCE.md` (rows 1 and 5) and `WHY.md` (rows 1 and 3).
4. `docs/deferred-work.md` (rows 2, 3, 6, 7).
5. Records, checks, handback addendum, push. No merge.

## Settled from the record, not asked

- **"About 70" is not written as a rule.** Your words set an aim (near 60), a preference (a longer core that holds together over a shallow 60) and a form (round tens). The rule says those three things; the plans may come out at 70.
- **Session 5's core reads about 50**, because 45 is not a round ten. Say so if you want 40.
- **Session 3 and `PEDAGOGY.md` 5.8 rule 3.** With the opening module first, step 1 of the client's answer would come before her card. The planning documents show one line of her question above that pick, so rule 3 holds and is not changed.

## What could break

Nothing a student sees. The risk is a rule written more firmly than you said it, which is why the minutes row quotes you and question B is asked. Riskiest step: the §4 minutes row.

## Not doing

- Editing any lesson page, run sheet or the baseline.
- Writing the cohesion check or the join names ("Arrives from", "Leads to", "Bridge to detail", "Bridge to Try it out") into the guidance: still proposals you have not accepted (DW-386). They join this plan if you accept them first.
- Any Regulation S-P wording.

## Proof

The changelog, editorial, register, stamp and style checks with their summary lines; `git diff --stat` showing no lesson page and no baseline; no new em dash.
