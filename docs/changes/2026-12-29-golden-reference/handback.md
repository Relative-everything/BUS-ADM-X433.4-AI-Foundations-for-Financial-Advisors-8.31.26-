# Handback: Session 1 as the golden reference
Branch: claude/project-thread-o35xj6. Change: docs/changes/2026-12-29-golden-reference/. Tier: Lite. Status: verified.

## Summary
The instructor asked for every interaction on Session 1 to be played, reviewed from at least five expert views, and the page made the reference for the other lessons. All 21 accepted steps are built, from main `cd4d847`. Session 1 changed in what it says, how it lays out and how its discussion and Try it out steps run; three new files let the next lesson copy it (`REFERENCE.md`, `section-starter.html`, `scripts/test-reference.mjs`). Every gate check passes. Not merged, no pull request. Whether Session 1 is signed off as the reference is the instructor's word.

## What changed
- The closing key, the self-check and the birthday result give two causes for a wrong answer (nothing checks it; the sampler draws), not the sampler alone.
- Section 03's large line reads "A model graded like this exam learns to guess."
- River, canoe, shelf and car lines follow what the learner did. A drifted canoe fork is no longer called steering. A live birthday run that declines is reported as declining.
- The first slider is on the first screen at 1366 x 768. The live-model box sits in section 03, bytes unchanged.
- A scene picks its layout from its own width. Hotel, car and exam labels no longer collide at seven measured widths, lift shut and open.
- The postcard is one gesture: tap to black out, tap again to undo.
- The discussion opens position, defense, complication and second vote one at a time; its panel says 15 minutes.
- Section 01's result leads with the bill; the eight-fact list is in a fold.
- Each Try it out line asks its question. Postcard: which detail gives her away. Shelf: a second prompt.
- Six fallbacks quote Claude Opus 5.6, run once on 2026-12-29 in a coding tool, labelled as not the Claude app. The desk strip's is still illustrative.
- Minutes: core 71, standard 104, advanced 113.
- American spelling in what a learner reads.

## What to watch for
- Open the page on a 1366 x 768 window: the Cold/Hot slider and "Add the 2027 IRS page" must be visible without scrolling.
- River: press "Add the 2027 IRS page", then pull the slider to both ends. The line should ask for the end you have not tried, then say heat only changed how many agree.
- Canoe: press "Let the current pick" six times. It should never say "You steered".
- Section 01: $40,000,000 less $15,480,000 is $24,520,000; at 40% the bill is $9,808,000. These figures were not changed.
- Car strip: the 2026-12-29 run used the 2026 exemption because the prompt names no year (DW-379).
- Narrow the window to about 1100 px with the outline open: hotel and car labels should not sit on each other.

## How to read the result
The quoted fallback answers are real output from a coding agent, shortened where dots show. They are not what a signed-in Claude app would say, so "Last run" in `TRY-IT-OUT.md` still reads never. The 71 minutes is the old 60 plus the live steps, added, not timed.

## Verification output
All run on 2026-12-29 after the last edit unless noted.
- `validate_lesson.py session-1 --minutes 113 --case Doyle ...`: RESULT: PASS (0 fail, 2 warn). Run before the reviewer fixes.
- `validate_dom.js session-1` (DOM mode): OK, scripts executed with no thrown errors. Run before the reviewer fixes.
- `verify-style`: style fence clean. The raw `restyle_sweep --check` exits 1 on the two fragments by design.
- `build-clients`, `build-lesson-kit`, `build-appendix`, `build-outline`, `build-scene`, `build-handouts`, `build-readings`, `build-sources`, `inject-sources`, `build-bibliography`, `build-unsourced`, `facts/build-facts-md`, `build-changelog.py`, each `--check`: current.
- `test-build-changelog.py`: 4 passed, 0 failed.
- `test-clients`: PASS. `test-reset`: 333 of 333 at 1366 and at 390. `test-marks`: 2476 of 2476 at 1366 and at 390.
- `test-picker`: 730 of 730. `test-tryit`: 411 of 411. `verify-tryit-register`: 350 of 350. `test-source-links`: 222 of 222.
- `test-scene`: 141 of 141. `test-frame-scroll`: PASS. `test-play`: 193 of 193.
- `test-lesson-scenes` (alone): 373 of 373. `test-reference` (alone): 160 of 160. It failed 50 of 140 on the page before the fixes.
- `verify-scenes`: PASS, session-1 1,798 words of 1,800. `verify-migration`: 6 passed. `verify-sources --check`: 6 of 6. `verify-facts`: clean, 24 records past their window, advisory. `verify-editorial`: 16 rules clean, 2 advisory. `test-editorial-regions`: 9 passed. `verify-stamps`: 0 stale.
- `test_live_console.js`: 137 passed, 0 failed. `verify-browser`: 0 failures. `docs/next-term/checks.mjs`: 0 failures. `docs/design/meridian/test-outline.mjs`: passes.
- Two checks failed on the way and were resolved: `test-outline` expected the old postcard message (expectation reworded); `test-editorial-regions` T7 read 34 dashes against a pinned 37 (re-recorded on the instructor's word, D-626).

## Self-review findings
One fresh reviewer who did not build it returned 15 findings, 7 important. Thirteen are fixed (D-627). Two are rows: lift headings skip a level (DW-382); the label test does not measure finished scenes or Class view (DW-383).
Looked for and did not find: a wrong tax figure; a line that still blames the sampler alone; a page and run sheet that disagree on minutes; a client name in a prompt; a student name, key or browser storage; a new em dash.

## Rejected options
- New scenes, a new look, a higher word cap, moving model names to 5.6, removing the live-model box, marking the page signed off: all as in the plan.
- Keeping labels visible with a lift open: they piled up; they are hidden until it shuts (D-622). With a lift open the car and shelf cannot be worked.
- Giving `test-marks` and `test-lesson-scenes` a lesson argument now: out of this plan; `REFERENCE.md` says they open Session 1 only.

## Flags
### Blocking
None.

### Non-blocking
- A pinned baseline moved: Session 1's em dash count, 38 to 35, by the instructor's card on 2026-12-29 (D-626).
- A test expectation was edited so the page passes: `test-outline.mjs` (the postcard's message), `test-play.mjs`, `verify-browser.mjs`, `test-tryit.mjs` and `test-picker.mjs` (plan items 12, 16, 17).
- Four files outside the plan's list changed (D-625).
- Not checked: any prompt in a signed-in Claude app; the desk lamp strip; a live key in the birthday panel, so the new "declined" line was read, not seen; a real phone; a Zoom share; a class; a screen reader; a timed run of 71 minutes; scenes played to the end at middle widths.
- Legal and tax wording: no figure changed. "Federal estate tax" was added where the page said "estate tax". The 2026-12-29 agent run quoted in the shelf fallback cites Rev. Proc. 2026-35; that is the model's own claim, shown as a model's answer, and the check under it asks whether it opened the page.
- The next lessons cannot use the starter until they carry the kit and Session 1's helper block (`REFERENCE.md`, "Starting the next lesson").

## Next session should
1. Read `docs/design/meridian/REFERENCE.md`, then this file.
2. Wait for the instructor's review of the branch; merge only on their word. The thread "Fix new Google keys in Sessions 1 and 4" builds after this commit; next free numbers are D-628 and DW-384.
3. For Session 2 (DW-327): follow "Starting the next lesson" in `REFERENCE.md`.
