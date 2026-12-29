# A4. Plan: bring the repository's own guidance into line with the December design

**Status: accepted by the instructor, 2026-12-29, all 11 steps (card). Decisions 1 and 2 are on separate cards.**
Tier: Lite (changes inside existing guidance files), with one small code step (step 9) that can be left out.
Branch: `claude/project-thread-te3meo`, from `main` at b035723. Change folder: `docs/changes/2026-12-29-design-alignment/`. Next free numbers, checked in the repository: D-632 and DW-385.

## Why

The governing files were written in layers on 25, 28 and 29 December. Read together they contradict each other in twelve places, and three of the instructor's standing choices are in no file at all. A session that starts the Session 2 rebuild from the repository alone would be told to offer three choices for scenes already chosen, to reject tap scenes the instructor picked, to use British spelling, and that the lesson-builder skill already knows the new design. This plan removes those traps before the rebuild plan is written. It changes no lesson page, no scene, no baseline and no figure.

## Reads

| File | What it established |
|---|---|
| `CLAUDE.md` | Governing files and their order; line 28 says the console fences are byte-paired between Sessions 1 and 4 |
| `LESSON-DESIGN.md` 1.2 (whole) | 3,276 words against its own limit of 3,000; steering test says "continuously" and "press-and-watch fails"; "never an accordion" |
| `docs/design/meridian/REFERENCE.md` (whole) | Six parts of a section; 13 rules; rule 13 American spelling; no page-level order; says three choices per scene |
| `PEDAGOGY.md` lines 3, 169, 318, 366, 475 to 477 | Header says 3.0, changelog runs to 3.4; a live "Case page" row; 9.6 headed "case first"; no subagents with no exception |
| `docs/deferred-work.md` "Start here" | Gates other lessons on a sign-off; says the skill "now knows this way of building" |
| `EDITORIAL.md` 1173 | B8 expects British spelling |
| `MAINTAINING.md` 104, 111, 453 | Gate "from the skill root"; Session 0.1 given a client; skill assets "match again" |
| `README.md` 41 | Live-model box "at the top" |
| `scripts/test-marks.mjs` 18, `test-lesson-scenes.mjs` 18 | Both open Session 1 only |
| `audit/repo-record.md` Part 6, `audit/skill-and-guidance-gap.md` section 3 | The full list of contradictions with file and line |
| Latest handback, `docs/changes/2026-12-29-new-google-keys/` | Verified and merged; nothing to resume |

## Four decisions inside this plan

Project rule: where two rules conflict, show both and recommend one. Each is on its own card.

| # | Rule A | Rule B | Recommendation |
|---|---|---|---|
| 1 | LESSON-DESIGN 3: the learner "moves something continuously... Press-and-watch fails" | You chose click-the-trunk over a slider, and at least 20 of your 30 final scenes are taps and picks | Keep the test and add one sentence: a tap or a pick passes when each one changes what the learner is watching and can be undone; what fails is a press that plays something they only watch |
| 2 | EDITORIAL B8: British spelling | REFERENCE rule 13: American spelling (applied to Session 1 on 29 December, no decision row) | American everywhere, applied to each lesson at its rebuild; B8 rewritten |
| 3 | LESSON-DESIGN 8: every core section keeps a scene with all six parts | You chose "no comparison" for six sections | A no-comparison section carries a plain graphic or a live demonstration in place of the scene, has a task where an answer can be wrong, and still ends in a Try it out |
| 4 | Three of your choices live only in project notes | n/a | Write them into LESSON-DESIGN: no sound yet; no toggle switches for adding or removing content; "Leave out:" beside the tick |

## Steps

Each step is one commit. PEDAGOGY.md and LESSON-DESIGN.md are instructor-owned; accepting this plan is the instructor's word for the lines named here and nothing more.

1. **Commit this plan** verbatim as `docs/changes/2026-12-29-design-alignment/plan.md`.
2. **PEDAGOGY.md, stale lines only.** Header to version 3.5 with a changelog row for 29 December (3.18 Try it out; minutes count the live steps) and this change. Section 4 "Case page" row marked retired 2026-12-28 (5.6). 9.6 retitled "Opening: scene first". 12.6 and R15 gain the exception: one fresh reviewer who did not build the work, required for a finished lesson. Section 7's "depth filter" line names the version picker for a rebuilt lesson. Section 8's check table gains a pointer to REFERENCE's sign-off list. Section 15 item 9 rewritten to today's divergence from the skill. No rule changes meaning.
3. **LESSON-DESIGN.md to version 1.3, under 3,000 words.** Move section 12's source table to `docs/design/lesson-design-sources.md` with a one-line pointer (frees about 330 words). Then add, about 150 words in all: the steering sentence (decision 1); the no-comparison rule (decision 3); the three unwritten choices (decision 4); that the "never an accordion" ban is about the explanation under a scene, not the Try it out strip or the sources fold; one line that planning may use Session 1 as the working reference while building waits for sign-off; "a row marked Accepted or Built in ANALOGIES.md is settled; offer three choices only for a scene that has none".
4. **REFERENCE.md.** Line 63 matches step 3 on three choices. Add "A page, in order": top bar (picker, Class view, side panel), opening scene, bridge (Sessions 2 to 5), client, sections, discussion, closing scene and written check, marking which parts Session 1 shows and which are first built in Session 2. Add to "Starting the next lesson": the run sheet is part of each rebuild (predict as a room, when to use Class view, when to reset). No change to the thirteen rules.
5. **EDITORIAL.md B8** rewritten for American spelling (decision 2); README and DESIGN.md spellings follow.
6. **CLAUDE.md.** Correct line 28 to what MAINTAINING says (Session 4 shares the style and call layer, not the box). Add two working rules: three familiar things for a new scene with the pick first, and an Accepted or Built row is settled; a finished lesson gets one fresh reviewer. Add `docs/design/WHY.md` to the table.
7. **New file `docs/design/WHY.md`:** the decision register in a form fit for a public repository. One row per decision: what, why in the instructor's words (tidied, no chat ids), what it replaced, where it lives, scope. About 900 words. No dates of classes, no student material, and nothing marked inferred. A fresh session then finds the reasons in the repository, not only in this project's notes.
8. **Small corrections.** MAINTAINING 104 (run the gate from the course repository), 111 (Session 0.1 has no client), 453 (the skill's assets no longer match; the override stays until the skill is re-synced). README 41 (the live-model box is in section 03) and three bullets on what Session 1 now does. DESIGN.md page count. One line at the top of the two dated planning documents that mention a projector. `docs/deferred-work.md` "Start here": the skill sentence corrected; planning may proceed before sign-off.
9. **Tests take a lesson argument (optional).** `test-marks.mjs` and `test-lesson-scenes.mjs` accept `session-N`, default to Session 1, and fail loudly on a lesson they have no expectations for. Today a rebuilt Session 2 would pass both because neither opens it. Characterization only: Session 1's counts before and after must be identical (2,476 and the current scene count).
10. **Records.** CHANGELOG entry and `changelog/index.html` rebuilt; DECISIONS D-632 onward, one per judgment; register rows from DW-385: the skill update (this replaces the closed DW-326), the cohesion check and course spine (proposed, with the planning thread), per-session core-minute targets, the five opening scenes, and `test-tryit`/`test-picker` lists to extend at each rebuild.
11. **Gate, review, handback.** The full gate in MAINTAINING with summary lines; `test-lesson-scenes` and `test-reference` run alone; three self-review passes; one fresh reviewer; `handback.md`; push the branch. No pull request and no merge until asked.

## What could break, and the riskiest step

- **Step 9** is the only code. A slip would weaken two tests. Proof: identical pass counts on Session 1 before and after, and a deliberate run against Session 2 that must fail with a clear message.
- **Step 3** edits the file every lesson session must read in full. Risk: a new sentence loosens a rule. Each addition is quoted in the handback beside the decision that allows it, and `verify-scenes` must stay green.
- **Step 2** touches the file that outranks the others. Only stale lines change; the handback lists each old and new line.
- Served pages: none edited. If the changelog rebuild or a spelling fix would touch a lesson page, that is a halt.

## Not in this plan

- Any lesson page, scene, frame, `scenes-baseline.json`, word cap or minutes figure.
- Writing the cohesion check into LESSON-DESIGN or REFERENCE. It is the planning thread's proposal and you have not seen it. It goes in with a second, short plan once you accept it.
- Per-session core-minute targets, the opening scenes, the client chains for Sessions 3, 5 and 4, and removing baseline pictures. Those are decisions of the rebuild plan.
- Recording Session 1 as signed off.
- Removing the paraphrase of a student's private message from public records (DW-372). Still waiting for your answer; it rewrites nothing in history either way.
- The skill itself (separate repository; see `A3-skill-update/`).

## Rejected

- **Rewriting LESSON-DESIGN from scratch.** It works and is read; minimal edits keep its history legible.
- **Putting the full register in the repository.** It quotes chat verbatim and runs to 4,000 words. A short WHY.md serves a builder better.
- **Leaving the contradictions for each rebuild to hit.** Each would be re-argued five times.
- **Extending `test-tryit` and `test-picker` now.** They already take per-lesson lists and fail when a strip or button is missing; only their lists need rows at each rebuild.

## Proof

Gate summary lines pasted in the handback; word count of LESSON-DESIGN under 3,000; `verify-scenes` unchanged; Session 1 counts for `test-marks` and `test-lesson-scenes` identical before and after; a grep showing no served page changed (`git diff --stat main -- index.html session-*/index.html` empty apart from generated changelog links, if any).

## Red team

- **Strongest case against:** this is tidying before the real work, and the instructor's Session 1 notes (expected about 4 January) may change the design again. Answer: every change here records a decision already made; none depends on the notes; and the rebuild plan cannot be made foolproof on top of files that contradict it.
- **Assumption most likely wrong:** that the steering wording in decision 1 matches what the instructor means. If they prefer continuous control wherever possible, several tap scenes in the specs should gain a dragged element, which changes the Session 2 to 5 plan more than this one.
- **What would change the recommendation:** if Session 1 is about to be reworked heavily from the notes, do steps 2, 5, 6 and 8 now (pure corrections) and hold steps 3, 4 and 7 until after.
