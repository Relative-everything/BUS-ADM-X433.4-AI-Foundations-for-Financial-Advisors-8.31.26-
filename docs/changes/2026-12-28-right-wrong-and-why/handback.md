# Handback: right, wrong and why in Session 1
Branch: claude/project-thread-k7btkp. Change: docs/changes/2026-12-28-right-wrong-and-why. Tier: Lite. Status: verified.

## Summary
Every Session 1 activity with a possible wrong answer now marks the answer itself, with a border, a sign and an "i" that opens
the reason. Six scenes, the postcard and sixteen activities carry it. A new check answers each one wrongly and rightly: 2,470
checks pass at desktop and at phone width. Every other check in the gate passes. Nothing is merged.

## What changed
- Red is wrong, green is right, amber works with a catch. Right answers have a reason too.
- Nothing is marked until the learner locks an answer or finishes a scene. A reset clears everything.
- The reasons that printed under questions sit behind the "i". Sums, tables, charts and source notes stay in view.
- "Show the key without answering" marks only right answers, even over half-made choices.
- The exam hall, the curtain, the vote and the closing answer are not marked.
- `LESSON-DESIGN.md` is at 1.1 and holds the new standard. The other lessons get it when each is rebuilt.

## What to watch for
- Hotel: put everything on the front desk and slide to Morning. Only "Your style" should be green; the deadline is amber.
- Tax bill: guess $13 million. The reason should name the old law and its smaller exemption, not say "too high" alone.
- Desk lamp: the will alone gives a red answer; the IRA form alone gives amber; both together give green.
- Setup: tick the client's goals and balances. It is the only thing in that activity that should ever turn red.
- Tier choice: a tier above the key is amber, one below it is red.

## How to read the result
A mark judges the answer, not the learner, and nothing is counted or kept. Slider guesses are green inside the range the page
already called close. For the setup questions, green means "the same as this lesson suggests".

## Verification output
- The battery in MAINTAINING.md, 37 scripts plus `test-lesson-scenes`: every one exits 0. In one crowded run `test-marks`
  timed out opening a page (six suites at once); its time limit was raised, and it then passed at both widths.
- `test-marks`: PASS 2470 of 2470 at 1366 px, and at 390 px.
- `test-reset`: PASS 333 of 333 at 1366 px, and at 390 px.
- `test-lesson-scenes`: PASS 361 of 361. `test-scene`: 141 of 141. `test-play`: 193 of 193. `verify-browser`: 0 failures.
- `verify-scenes`: every scene in place; Session 1 has 1,794 words in view of 1,800, as before.
- `verify-editorial`: 16 rules clean, 0 hard failures, 2 advisory.
- Skill validators on Session 1: `validate_lesson.py` exits 0; `validate_dom.js` passes with jsdom.
- No existing test was edited. Screenshots were read at 1366 and 390 px, and at 1366 px in class view.

## Self-review findings
A fresh reviewer that did not build the page found nine things.
- Fixed: a shown key could mark half-made postcard choices red; a green tick could read as "include this" on things to leave
  out (it now says "Leave out:"); a tier that works but overpays was red; mixed live and captured runs were marked; most wrong
  picks in A10 had no real reason; the lamp marked an answer before Ask was pressed again; the hotel had no marks without 3D;
  screen readers did not hear "right" or "wrong"; four reasons did not fit their answer.
- Kept on purpose: a postcard line turned over after the lock is marked again (D-515).
- Looked for and did not find: a learner's typed words in a reason, marks left after a reset, doubled listeners, any storage
  or outside request, a changed figure or key.

## Rejected options
- Marking while the learner is still choosing, hover-only notes, and a score, as in the plan.
- Marking the canoe's whole sentence: Frances's file settles only the name.

## Flags
### Blocking
None.

### Non-blocking
- Amber on the tier question (D-514) goes slightly past the plan's wording, which named amber for the hotel, the lamp and the setup.
- DW-339, found on the way and not fixed: with a key connected and one failed live call, a line under the birthday runs still
  speaks as if all three were captured.
- Not tested by anyone: a real phone, a Zoom screen share, a class, a real screen reader.

## Next session should
1. Merge this branch only when the instructor asks.
2. Use `Mark` and `test-marks.mjs` in each lesson rebuild (MAINTAINING, "The lesson kit").
3. Take the next decision number from D-540 and the next register row from DW-340.
