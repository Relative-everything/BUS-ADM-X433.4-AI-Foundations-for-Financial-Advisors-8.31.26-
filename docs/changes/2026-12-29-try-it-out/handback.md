# Handback: Try it out in Claude

**Status: unverified, partial.** (One test was edited, D-594; the instructor was told and then asked for the merge on 2026-12-29.) Every check the repository declares ran and passed, except `validate_dom.js` on the setup page and Session 4, which ran in static mode because jsdom is not installed in this container and fail there before this change too. No prompt was run on a signed-in Claude. Sessions 2 to 5 have run-sheet prompts only.

Branch `claude/project-thread-8g2biy`, from `main` at `acad0df`. Merged into `main` on 2026-12-29 at the instructor's word; the branch is kept.

## Summary

- Session 1: each of the eight scenes is followed by one closed line, "Try it out in Claude". Opened: predict, send one short prompt in your own Claude tab (Copy, Open Claude), check. A reset arrow and a fallback on each. The page sends nothing.
- The strip is part of the lesson kit (`lesson-kit.css` section 9, `lesson-kit.js` last block). It is markup only.
- New rule: PEDAGOGY 3.18 and its section 4 row, LESSON-DESIGN 1.2 section 4, MAINTAINING "The lesson kit".
- New check in the gate: `scripts/test-tryit.mjs` (401 checks at 1366 and 390 px).
- Run sheets: Session 1 has the eight live steps with clock times; Sessions 2 to 5 each have a "Live Claude" table of draft prompts.
- Words in view: 1,799 of 1,800. Cap and `scenes-baseline.json` unchanged. Four lines cut and banked (D-585).

## Checks, 2026-12-29

```
build-clients, build-lesson-kit, build-appendix, build-outline, build-scene, build-handouts, build-readings,
build-sources, inject-sources, build-bibliography, build-unsourced, build-changelog, facts/build-facts-md: all --check, exit 0
PASS  every client matches CLIENTS.md
PASS  test-picker: 730 of 730
PASS  every scene is followed by a Try it out
PASS  141 of 141 scene checks
PASS  193 of 193 picture checks
PASS  361 of 361 frame checks
session-1    11 scenes, 10 in view; 1799 words of 1800      PASS  every scene is in place
verify-migration: 6 passed, 0 failed
verify-facts: clean; 24 high-volatility record(s) past their window, advisory
verify-editorial: 16 rule(s) clean, 0 hard failure(s), 3 advisory
test-editorial-regions: 9 passed, 0 failed
verify-style: style fence clean          verify-stamps: 0 stale
verify-browser: 0 failure(s)             verify-sources: 6 of 6 lessons carry the current block
PASS  333 of 333 reset checks at 1366 px     PASS  333 of 333 at 390 px
PASS  2470 of 2470 right-and-wrong checks at 1366 px     PASS  2470 of 2470 at 390 px
test_live_console.js exit 0      docs/next-term/checks.mjs: 0 failure(s)      test-outline: behaves as checkpoint 3 asks
validate_lesson.py: PASS on all six lessons (0 fail, 2 or 3 warn each)
validate_dom.js: exit 0 on Sessions 1, 2, 3, 5. Exit 1 on session-0.1 (#clientFacts) and session-4 (#mfLine, DW-333),
  static mode, jsdom not installed; session-0.1 fails the same way on main. Neither file was touched.
```

After the reviewer's fixes the checks that read the changed files were run again and passed; the builds that read no changed file were not re-run.

Screenshots looked at: all eight strips open at 1366 px, at 390 px and in Class view; one closed. No sideways scroll at any width.

## Review

One fresh reviewer that did not build it read the strips, run sheets, rules and kit code. Fifteen findings, all acted on (D-590): three run-sheet prompts that could not be sent as written; the grading prompt changed two things at once; the canoe and disclosure prompts did not fit their scenes or undercut their own checks; the desk strip had no "before" run; the note under the pasted client file implied that removing a name is enough; "Copied" stayed on two buttons; three rule texts disagreed; two run-sheet rows gave away a later task.

Self-review. Bugs: Copy falls back to selecting the text when the clipboard is refused; reset restores everything (tested). Security: the strip adds one outbound link, `claude.ai/new`, opened only on a click, `rel="noopener"`; no request, no storage. Compliance: looked for and did not find a client name or a stated confidence in any prompt, grading or instructor language on the page, an em dash in new text, a figure that differs from `CLIENTS.md` or `FACTS.json`, an edit inside a fence other than through `build-lesson-kit`.

## Departures from plan

1. Section 03's "Now Ask a Model" panel is kept whole; the strip follows it (D-582).
2. The postcard prompt asks about the method and sends no details (D-583).
3. The desk strip supplies its own instruction line and asks before and after (D-584, D-590).
4. The canoe, grading and disclosure prompts were reworded after review (D-590).
5. The minute chips still read 60. The accepted option was "core about 70 minutes"; raising the chips would change `build-appendix.mjs` ratified values and `test-picker.mjs`, which the plan did not name (D-586, DW-362).
6. Live time is about 11 minutes, not 9.5, so the core runs to about 71 (D-591).

## Flags

| Severity | What | Evidence | Recommendation |
|---|---|---|---|
| High | No prompt has been run on a signed-in Claude | The browser tool refuses claude.ai from this workspace (D-592) | Run all eight before class; note results on the run sheet (DW-360) |
| Medium | The page says 60 core minutes, the class runs about 71 | D-586, D-591 | Time one run, then say whether the page should read 70 |
| Medium | The section 01 prompt sends an invented client file: no name, but asset sizes and the sister on the IRA form | The postcard scene blacks out the line that her children do not know this; the prompt does not say that | The note under it now says taking out the name is not enough. Decide whether a thinner file is wanted |
| Medium | Tax figures in the closing strip ($15,480,000, 40%, $9,808,000) | Same figures already on the page, from `FACTS.json` (Rev. Proc. 2026-35) and `CLIENTS.md` | No new statement; confirm you are content to see them repeated |
| Low | The desk strip asks learners to save an instruction line in their own account | It may colour later chats | The strip says it can be taken out |
| Low | Session 5 section 03 is changing its claim (instructor, 2026-12-29) | Run-sheet row notes it | Rewrite the row at the rebuild |

## Added after the instructor's review, 2026-12-29

The instructor reported that the bar at the foot of a scene covered its slider after scrolling. Cause: the stage was sticky at all times (`frame.css`), older than this change. Fixed so it is sticky only while the lift is open (D-593), with a new check, `scripts/test-frame-scroll.mjs`: 32 of 160 before the fix, 160 of 160 after. The full gate was run again afterwards.

**A test was edited so the code passes (D-594).** After the fix, `test-reset.mjs phone` failed on the disclosure task: the curtain scene adds its hidden labels the first time it comes into view, and the test recorded the task's fresh state before that. The test now scrolls the section's scene into view first. The comparison it makes is unchanged, and it passes 333 of 333 at both widths. The instructor was told of the edit and asked for the merge afterwards.

Three wording fixes from the research check were applied (D-595).

## Not checked

A real phone, a Zoom screen share, a live class, a signed-in Claude, a screen reader, and how long the eight steps take with a room.

## Next session should

Start from this branch's head. Free numbers: D-596 and DW-363. Add strips to another lesson only inside that lesson's rebuild, and add it to `WANT` in `test-tryit.mjs`.
