# Handback: Session 1 as the model for the other lessons
Branch: `claude/project-thread-b2k8jf`. Change: `docs/changes/2026-12-28-session-1-exemplar/`. Tier: Full. Status: verified.

## Summary
Session 1 has a new look, a Class view, one client with one question, scenes that never lock, and a reset arrow on every scene and activity. The Cole family is gone from it, and Case 1's page is retired. All nine scenes and the 1,800-word limit are unchanged (1,794 in view). The other lessons keep their content; only the shared outline code in them changed.

## Going back
- The state before this work is commit `eb2ca54`. After the merge, `git revert -m 1 <merge commit>` undoes all of it.
- One file: `git restore --source=eb2ca54 <file>`. Case 1's page is `git show eb2ca54:cases/case-1.html`.

## Verification output
- The full gate in MAINTAINING.md, plus the three new checks and the skill's two validators on six lessons: 49 commands, all exit 0.
- `test-reset`: 333 of 333 at 1366 px and 333 of 333 at 390 px. The same test scored 0 of 27 on the old page.
- `test-lesson-scenes`: 361 of 361, by mouse, touch, keyboard and without WebGL.
- `test-clients`: every figure recomputed from `CLIENTS.md`; no Cole name in the lesson.
- `verify-editorial`: 16 rules clean, 0 hard failures, 2 advisory, as before.
- Scene labels: none under 16 px at 1366 px. On a phone the smallest is 14 px.
- Screenshots at 1366 and 390 px, in the normal view and in Class view, looked at and corrected.

## The fresh reviewer
One reviewer that did not build the page read it against the plan. It found the arithmetic and the answer keys right, and reported 15 findings. Thirteen are fixed: section 05 now says which task the setup is for and offers "No skill yet"; its messages use the names on the tabs; the river's title follows the river; the public tax figures and the FINRA lines carry sources; phone labels no longer collide; the polls and notes match the page.

Left, with the reason:
- The live-model box says "synthetic Cole household data" and "Nothing is graded on it". It is byte-identical with Session 4's box (DW-335).
- The fine print drawn on the desk papers is small until a paper is under the lamp. The titles carry the task.

## Departures from the plan
- **Four files the plan did not name.** `scripts/build-sources.mjs` lost `case-1` from its list, in the client commit. `scripts/test-scene.mjs` and `scripts/test-editorial-regions.mjs` still expected the Cole wording and the Case facts block in Session 1; they now expect the new wording, and the expected percentages did not change. `scripts/sources-verified.lock.json` is written by the sources script. The plan covers "the scripts that tie Session 1 to the Coles" and missed these; the instructor's message of 28 December asks for the lesson to be made ready and merged.
- `scripts/build-cardsort.mjs` is removed: the only deck it built was Session 1's.
- The captured summary and letter came off, and no new pair replaces them, because no model could be run here (DW-334). The plan allows this.
- The merge was asked for by the instructor before the other lessons have their clients, against the plan's suggestion.

## What to watch for
- Session 1 shows Frances while Sessions 0.1 and 2 to 5 still show the Coles, until their client change is merged (DW-336).
- Class view hides confidence labels, source lines, folds and the live-model box. Press the button again to read one aloud.
- Poll 2 is new. Its wrong options are the real 2024 and 2026 exemptions (Publication 559; Public Law 119-21). The instructor has not confirmed them, so they are on no page, only in the notes.

## Self-review
- Bugs: fixed while building, a reset that could not reach the page's own variables, and a river title that stayed on "all wrong" after the river had split again. Looked for: listeners doubled by a reset, checks left ticked, a control that stays off. None found.
- Security: no storage, no new outside request, typed text is escaped before it is shown back.
- Compliance: every tax figure traces to the plan's table or the two statements the instructor confirmed on 28 December.

## Not checked
A real phone, a live Zoom share, a class (DW-325), and the live-model box with a real key.

## Next session should
1. Add the instructor's own notes on Session 1 when they arrive (DW-337).
2. Change the clients in the other lessons (DW-336), from `main`.
