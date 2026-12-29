# Handback: click the trunk to shut it, click it again for the answers
Branch: `claude/project-thread-ompf5a`, from `67a7166`. Change: `docs/changes/2026-12-29-trunk-scene/`. Tier: Lite. Status: verified.

## Summary
The slider in "What a Summary Leaves on the Curb" is gone. Students load three boxes, click the trunk to shut it, and click it again to see the answers. A sign on the trunk says what to click at each step. Boxes left on the curb that set the tax bill are now marked "Missed". One lesson page and two tests changed. No pull request, no merge.

## What changed
- The sign counts "0 of 3 loaded", then turns yellow and pulses: "Click the trunk to shut it", then "Click the trunk to open it". Any part of the trunk works. By keyboard, the sign is a button.
- Opened after shutting on three, the loaded boxes are marked right or wrong as before, and missed ones are red on the curb, each with its "i".
- With all three right, the line points to the IRA form still on the curb.
- A box that does not fit is answered: "The trunk is full", and how to swap.
- Labels in the trunk no longer cover each other. Where the browser cannot draw the scene, the boxes sit in rows.
- The run sheet says when to click. The guess panel says "shut the trunk".

## What to watch for
- Load the $40 million, the divorce and the missing gifts. All three should be green, and the IRA form should stay on the curb, unmarked.
- Load the IRA form instead of the divorce. Two green, one red in the trunk, and the divorce red on the curb as "Missed".
- Drag the third box in. The trunk should stay open until you click it.

## How to read the result
The marks come from the same key as the worked bill under the scene. No figure or reason changed.

## Verification output
Run 2026-12-29 on the finished page. 53 of 53 commands passed.

```
SKILL/scripts/validate_dom.js session-0.1/index.html :: 
SKILL/scripts/validate_dom.js session-1/index.html :: 
SKILL/scripts/validate_dom.js session-2/index.html :: 
SKILL/scripts/validate_dom.js session-3/index.html :: 
SKILL/scripts/validate_dom.js session-4/index.html :: 
SKILL/scripts/validate_dom.js session-5/index.html :: 
SKILL/scripts/validate_lesson.py session-0.1/index.html --minutes 80 --case Doyle :: RESULT: PASS (0 fail, 2 warn)
SKILL/scripts/validate_lesson.py session-1/index.html --minutes 102 --case Doyle :: RESULT: PASS (0 fail, 2 warn)
SKILL/scripts/validate_lesson.py session-2/index.html --minutes 120 --case Anita :: RESULT: PASS (0 fail, 3 warn)
SKILL/scripts/validate_lesson.py session-3/index.html --minutes 130 --case Dana :: RESULT: PASS (0 fail, 2 warn)
SKILL/scripts/validate_lesson.py session-4/index.html --minutes 164 --case Luis :: RESULT: PASS (0 fail, 3 warn)
SKILL/scripts/validate_lesson.py session-5/index.html --minutes 128 --case Ellen :: RESULT: PASS (0 fail, 2 warn)
docs/design/meridian/test-outline.mjs :: summary: outline and earned checks behave as checkpoint 3 asks
docs/next-term/checks.mjs :: summary: 0 failure(s)
facts/build-facts-md.mjs --check :: current       facts/FACTS.md
scripts/build-appendix.mjs --check :: all generated regions agree with their sections
scripts/build-bibliography.mjs --check :: all three generated files are current
scripts/build-changelog.py --check :: OK    changelog/index.html matches CHANGELOG.md
scripts/build-clients.mjs --check :: PASS  every client is in its lesson
scripts/build-handouts.mjs --check :: PASS  session-5-teaching-aid  htm current, pdf current, 2 page(s)
scripts/build-lesson-kit.mjs --check :: PASS  the lesson kit is current
scripts/build-outline.mjs --check :: summary: outline region b60d813a1681 in 6 lessons
scripts/build-readings.mjs --check :: summary: 6 card region(s) across 7 page(s); 0 stale; 17 rows, 0 tentative
scripts/build-scene.mjs --check :: PASS  6 lessons carry the same two picture helpers
scripts/build-sources.mjs --check :: 
scripts/build-unsourced.mjs --check :: current       docs/unsourced-claims.md  (0 marked claim(s), 0 not a claim; A16 population 0, hub 0)
scripts/inject-sources.mjs --check :: every lesson carries the current SOURCES.md block
scripts/test-build-changelog.py :: summary: 4 passed, 0 failed
scripts/test-clients.mjs :: PASS  every client matches CLIENTS.md
scripts/test-editorial-regions.mjs :: summary: 9 passed, 0 failed
scripts/test-frame-scroll.mjs :: PASS  no lift handle covers a scene's controls
scripts/test-lesson-scenes.mjs flat :: PASS  82 of 82 frame checks
scripts/test-lesson-scenes.mjs keys :: PASS  92 of 92 frame checks
scripts/test-lesson-scenes.mjs mouse :: PASS  97 of 97 frame checks
scripts/test-lesson-scenes.mjs phone :: PASS  102 of 102 frame checks
scripts/test-marks.mjs :: PASS  2476 of 2476 right-and-wrong checks on session-1 at 1366 px
scripts/test-marks.mjs phone :: PASS  2476 of 2476 right-and-wrong checks on session-1 at 390 px
scripts/test-picker.mjs :: PASS  test-picker: 730 of 730
scripts/test-play.mjs :: PASS  193 of 193 picture checks
scripts/test-reset.mjs :: PASS  333 of 333 reset checks on 1 lesson(s) at 1366 px
scripts/test-reset.mjs phone :: PASS  333 of 333 reset checks on 1 lesson(s) at 390 px
scripts/test-scene.mjs :: PASS  141 of 141 scene checks
scripts/test-source-links.mjs :: PASS  222 of 222 source-link checks
scripts/test-tryit.mjs :: PASS  every scene is followed by a Try it out
scripts/test_live_console.js ::   137 passed, 0 failed
scripts/verify-browser.mjs :: summary: 0 failure(s).
scripts/verify-editorial.mjs :: summary: 16 rule(s) clean, 0 hard failure(s), 3 advisory
scripts/verify-facts.mjs :: summary: clean; 24 high-volatility record(s) past their window, advisory until --as-of or --session names the ritual
scripts/verify-migration.mjs :: summary: 6 passed, 0 failed
scripts/verify-scenes.mjs :: PASS  every scene is in place
scripts/verify-sources.mjs --check :: summary: 6 of 6 lessons carry the current SOURCES.md block
scripts/verify-stamps.mjs :: summary: 0 stale (today 2026-12-29)
scripts/verify-style.mjs :: summary: style fence clean
```

The two tests were changed first and failed on the slider, then passed. A first full run found one fault, extra space in the sign's class after a reset; it was fixed on the page and not in the test.

## Self-review findings
- A fresh reviewer read the code (it had no browser) and reported eleven findings. Nine were fixed and two left, all in D-604. The serious one: dragging the third box in also shut the trunk. A test now covers it.
- Screenshots were read at 1366 and 390 px, in class view, with the floor lifted, with three missed boxes, and without 3D.
- Security: no request, no storage, no client data added.

## Rejected options
A line with three stops, a switch, and marks while loading: the instructor tried all three and chose the click (D-601).

## Flags
### Blocking
None.
### Non-blocking
- Shutting is a click, and LESSON-DESIGN section 3 prefers controls that follow the hand. This is the instructor's choice; the rule stands (D-601).
- As before, students can see which boxes were right before they lock their tax guess. The bill stays hidden.
- Not checked: a real phone, a Zoom share, a class.

## Next session should
1. Start from this branch until it is merged. Next free numbers: D-605 and DW-364.
2. Merge only when the instructor asks.
