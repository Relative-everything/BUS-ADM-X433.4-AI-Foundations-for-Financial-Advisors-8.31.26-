# Plan: repo audit and deferred-work run
From: direct request ("do a repo audit now ... then work on all work + deferred work"). Date: 2026-12-25. Tier: Lite (every item is a registered fix inside an existing surface).
Status: accepted

## Audit result at e51ce15 (main and this branch are the same commit)
- Gate: 27 in-repo checks exit 0. `validate_lesson.py` is red on all six lessons, as MAINTAINING's red-by-design table says.
- Browser: 13 pages at 1280, 820 and 390 px, first load and every key shown: 0 script errors, 0 sideways overflow, 0 duplicate ids, 0 dead links, 0 storage writes, no request but Google Fonts.
- Register: about 100 rows open. Roughly 45 are Claude Code's, 55 the instructor's, 4 need the class API key.
- Defects a learner meets today (severity 2): Case 5 says "Right." to a guess of 1 or 5 cents when the fee was 15 (P9-L-01) and "About right." to any guess from 0 to 61 days when the answer is 61 (P9-L-02).
- Rows open though the tree already meets them: DW-242, 283, 284, 287, 303, 306 (each re-checked before closing).
- New, in no row: Anthropic's pages, read live 2026-12-25, list Claude Opus 5.6 and Sonnet 5.6 as current (prices equal to 5.5: $4/$20 and $2/$10), name `claude-sonnet-5-6` as the replacement for Sonnet 4.5, and retire Opus 4.5 on 2027-01-22. No served page names either model.
- 25 high-volatility FACTS records are past their 14-day window: advisory until the week-before ritual.

## Files that change
Served pages: `session-0.1` to `session-5/index.html`, `cases/case-1.html` to `case-5.html`, `index.html` (only if a minute or card sentence is false), `changelog/index.html` (rebuilt).
Sources of generated text: `scripts/inject-case.mjs`, `CASE.md` Part L (one class on one span), `SOURCES.md`, `facts/FACTS.json`, `docs/design/meridian/assets/components.css` and `typography.css`; every fence they feed is regenerated, never hand-edited.
Tests: `scripts/verify-migration.mjs`, `scripts/verify-case.mjs`, `scripts/test-case-viewer.mjs`, `scripts/test_live_console.js`, `docs/design/meridian/test-outline.mjs`, `outline-commits.json`, `docs/next-term/checks.mjs`.
Records: `docs/deferred-work.md`, `docs/next-term/DECISIONS.md`, `CHANGELOG.md`, `MAINTAINING.md`, `README.md`, `instructor-notes/*`, `docs/changes/2026-12-07-semester-overhaul/*`, generated registers, and this folder.

## Order of work (one commit or more per step, gate after each phase)
1. Wrong or misleading feedback: P9-L-01 to 05 (DW-309), RI-V01 to 03 (DW-311), Session 1's Skill row (DW-236). Then read every other estimate and ranking reveal on the 11 pages for the same fall-through fault.
2. Shared controls: Session 3 depth bar (CO-19, DW-307); one Shift+U breakpoint, 860 px (CO-02); hand-off sentences, Case facts wording and pack citations (DW-315 c, d, e); empty top-bar markup on the case pages (DW-238).
3. Shared sheets and generators: DW-298, 300, 304, the 27 case-viewer rules of DW-215, the dead `#caseModal` rules (DW-221 a), DW-211, DW-278.
4. Order and glossary: Session 2 B1 and B2 after the case (CO-21); appendix numbers in reading order on Sessions 4 and 5 with every citation of them (CO-20, DW-314); a Case 1 glossary from definitions already sourced here (DW-234).
5. Console wording on Sessions 1 and 4, one paired change with the fence version raised (DW-230).
6. Sources and facts: DW-228, 243, 259, 310; primary texts readable from this container (17 CFR 248.3 and 275.204-2, IRC 408A and 402A on govinfo) quoted into their records for DW-239, 246 and 273. The legal reading stays the instructor's.
7. Instructor handouts re-exported from their Markdown, page counts checked (DW-244).
8. Learner run at 1280 and 390 of all 11 pages (right, wrong, show, empty lock, Shift+U), minutes re-measured, defects fixed (DW-307 to 313).
9. Records: the late passes' decisions, hand-backs, RR1-01 to 05, hub and README re-read, the full changelog entry, register closed row by row (DW-312, 316, 317).
10. Instructor rows, by the answer to the question asked with this plan.

## Golden values
No new computed figure. The two Case 5 fixes compare against values already on the page: 15 cents (`TRUE`) and 61 days (30 September to 30 November), by inspection.

## Risks
- Riskiest: step 4's renumbering, because notes, polls and glossary tags cite the numbers. Element ids do not change, so links hold; every "D4"-style citation is listed before and after.
- Step 3 rewrites the style and case fences on 12 or 13 pages: before and after screenshots are compared.
- Nothing is irreversible: all work is on `claude/relaxed-hopper-44mmze`; no pull request and no merge, so the live site does not change until you merge.

## Rejected options
- Re-running the Case 2, 3 and 4 captures (DW-240, 248, 257): needs the class API key, which is not in this container.
- Tax, legal and regulatory rulings by default: they stay open for the instructor whatever the answer below.
- Lowering or raising any editorial baseline: only on instruction.
- Parallel subagents: the sdlc-loop skill forbids them unless asked for by name.

## Proof
Every in-repo gate check exits 0; the browser audit repeats at 0 errors and 0 overflow; `test-outline` prints its closing line; each closed row names the commit that closed it.

## Departures from plan

### Scope added at acceptance (2026-12-25)

The instructor accepted the ten steps and set a priority above them, in these words: "really think about improving interactivity and cutting text, teaching by doing - refer to my artifacts i built for duet and the rules i made around interactivty and ideally more 3d interactions and creative interactison - also accpet the 10 steps is fine". Two further answers: record the new models now and sweep later; apply the recommended defaults to the instructor's rows.

**Rules taken from the instructor's own channel redesign plan (published page, 2026-12-19) and PEDAGOGY:**

1. One signature gesture per page, and no other page uses it.
2. The gesture shows a consequence. A picture that only turns is decoration (PEDAGOGY 3.7).
3. Three dimensions only where the idea has three variables, never as false precision ("3D, once, earned").
4. Commit first, then turn it (PEDAGOGY 3.1 to 3.3).
5. Cut before you add (PEDAGOGY 3.14): each new piece names the text that leaves.

| Page | Gesture | The three variables, and what the learner finds |
|---|---|---|
| Session 0.1 | Lift the layers | What is in front of Claude in each kind of chat |
| Session 1 | Turn a landscape | Candidate word, temperature, probability |
| Session 2 | Drag a box's edges | Tokens, price, tries: the volume is the cost |
| Session 3 | Turn a cloud, then raise it by date | Meaning in two directions, date in the third |
| Session 4 | Send a note down a stack | Which copies stay behind, by plan |
| Session 5 | Slice a cube | Test input, check, model version: same score, different failures |

A shared drawing helper is written once and generated into each page from one source, like the outline script. No library, no network request, no storage. Every scene works by touch, mouse and keyboard, holds still when the reader asks for reduced motion, and has a text readout that says what the picture shows.

Files this adds to the plan: `docs/design/meridian/assets/scene.js`, one injector in `scripts/`, one test. Final placement is decided against each section's text and recorded here.

**Order:** step 1, then the signature interactions with their text cuts, then steps 2 to 10.

### Departures from plan (recorded as built, 2026-12-25)

| Page | Built | What left the page |
|---|---|---|
| Session 0.1, section 01 | Lift the layers: four layers, four kinds of new chat, a lift slider | The three-band figure in the reveal |
| Session 1, section 02 | Turn a landscape: five names, ten temperatures. Finding: no temperature puts the true name first | The 40-token generator, its three statistics and the paragraph around it |
| Session 2, Appendix B8 | Stretch a box: tokens, price and tries on sliders; volume is the bill | Five task cards; the six benchmark kinds fold |
| Session 3, section 02 | Tilt a map: two scores across, date up, and a date floor that re-ranks. Finding: the floor fixes this question and drops the 2009 beneficiary form, which nothing replaced | The two-option embedding question |
| Session 4, section 05 | Turn a page edge-on: the hidden instruction sits on a sheet behind the email | The x-ray range and its sweep button |
| Session 5, section 01 | Cut a block: Document 5B's 160 results by round or by check. Finding: 92% pass, and all 13 failures are one check | The baseline paragraph and the pointer under call 2 |

- **Session 4 changed gesture.** The planned stack of copies would have repeated the plan map and ladder already in Appendix D2. The hidden layer is a real second plane, it is in the core, and it replaced an existing control.
- **Session 5 uses the case's own log**, not simulated results: rounds, checks and drafts from Document 5B.
- **Two dashes stay in Session 1** as empty cells of the new table, where the old panel had them, so the recorded A9 baseline did not move.
- `docs/design/meridian/assets/components.css` gained the shared scene rules; `scripts/build-scene.mjs` and `scripts/test-scene.mjs` are the injector and the test.
- **Text cuts beyond the scenes:** 44 source notes of 40 words or more now fold under "Sources and notes" (3,799 words, every citation kept); 14 long paragraphs shortened; the handoff package's twelve headings, the caching prices, the six benchmark kinds and the vendors' sentences in Appendix D2 fold.

**Steps 2, 3 and 5 (`ed09adc`).** As planned, with these additions: the case pages' hand-off links open the top of the session (decision 6.9), so `docs/next-term/checks.mjs` line 33 asserts the new target; the 27 case-viewer rules moved into `inject-case.mjs`, so check 4 of `verify-case.mjs` was rewritten to look there; Session 2's three appendix sections, Session 4's six and Session 5's ten were renumbered with every citation.

**Step 10 grew.** The instructor's answers of 2026-12-12, on a published page this plan had not read when it was written, settled 62 questions, the tax, legal and regulatory ones among them. Those marked accepted were applied as accepted; the rest as provisional defaults (`c352c95`, `83ce007`; D-396 to D-457). Files this added: `PEDAGOGY.md` (v2.2: the break rows accepted 2026-12-12, the one-task-per-section rule a provisional default), `CASE.md` parts A, E and L, `scripts/build-case.mjs`, `docs/next-term/readings.json`.

**One expected value changed on instruction.** The room left in the 24% bracket is $166,780, measured from ordinary income (decision 6.4, accepted): $403,550 less ($240,870 less $4,100 of qualified dividends). The formulas in `build-case.mjs` and `verify-migration.mjs` changed with it.

**Step 7 (`6aae7f2`).** The handouts are generated rather than re-exported, because hand-kept copies had drifted twice: `scripts/build-handouts.mjs` and `instructor-notes/handouts.json` are new.

**Step 9.** The changelog keeps the summary entry of 2026-12-12; the long draft stays as history (D-395).
