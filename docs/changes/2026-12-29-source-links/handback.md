# Handback: each confidence tag opens its source
Branch: `claude/project-thread-pync6x`. Change: `docs/changes/2026-12-29-source-links/`. Tier: Lite. Status: verified.

## Summary
Every H, M and L tag that names a source, in all six lessons, now opens that source in the side panel: highlighted, with its web link and a "Back to the tag" button. The links come from the key each tag already carried, so a rebuilt lesson keeps them. Session 2's two tags with no source now name their paper. A new test clicks every tag in every lesson at three widths. No pull request, no merge.

## What changed
- Click, tap or press Enter on a tag: the Sources panel opens at that tag's source. It works in class view, after a reset and on tags drawn after an answer.
- "Back to the tag" returns to the sentence. Under 1280 px, where the panel lies over the lesson, it also closes the panel. A tag among the terms comes back to the Terms tab.
- The panel's Close button and Escape leave the lesson where it was and take the highlight away.
- Tags are underlined. The samples in the legends are not links.
- Session 2, Appendix B6: the definitions of zero-shot, one-shot and few-shot cite Brown and others (2020), read 2026-12-29. Both tags go from M to H.

## What to watch for
- Click a tag beside a figure you know. The source that opens should be the one you would cite for it. If not, the tag was keyed wrongly before this change, and it is now easy to see.
- Open a source from section 04, scroll on, and press Close. The page should not move.

## How to read the result
A link shows which source a tag names. It does not show that the source supports the sentence. The tag rates the claim and the list rates the source, so the two letters may differ: 38 do, listed in `letters-that-differ.md`.

## Verification output
Run 2026-12-29 on the branch with `main` at `6601f31` merged in.

```
build-clients.mjs --check: PASS  every client is in its lesson
build-lesson-kit.mjs --check: PASS  the lesson kit is current
test-clients.mjs: PASS  every client matches CLIENTS.md
test-reset.mjs: PASS  333 of 333 reset checks on 1 lesson(s) at 1366 px
test-reset.mjs phone: PASS  333 of 333 reset checks on 1 lesson(s) at 390 px
test-marks.mjs: PASS  2470 of 2470 right-and-wrong checks on session-1 at 1366 px
test-marks.mjs phone: PASS  2470 of 2470 right-and-wrong checks on session-1 at 390 px
test-picker.mjs: PASS  test-picker: 730 of 730
test-tryit.mjs: PASS  every scene is followed by a Try it out
test-source-links.mjs: PASS  222 of 222 source-link checks
build-appendix.mjs --check: all generated regions agree with their sections
build-outline.mjs --check: summary: outline region b60d813a1681 in 6 lessons
build-scene.mjs --check: PASS  6 lessons carry the same two picture helpers
test-scene.mjs: PASS  141 of 141 scene checks
test-play.mjs: PASS  193 of 193 picture checks
test-lesson-scenes.mjs mouse: PASS  92 of 92 frame checks
test-lesson-scenes.mjs phone: PASS  99 of 99 frame checks
test-lesson-scenes.mjs keys: PASS  90 of 90 frame checks
test-lesson-scenes.mjs flat: PASS  80 of 80 frame checks
test-frame-scroll.mjs: PASS  no lift handle covers a scene's controls
verify-scenes.mjs: PASS  every scene is in place
build-handouts.mjs --check: PASS  session-5-teaching-aid  htm current, pdf current, 2 page(s)
build-readings.mjs --check: summary: 6 card region(s) across 7 page(s); 0 stale; 17 rows, 0 tentative
build-sources.mjs --check: 
inject-sources.mjs --check: every lesson carries the current SOURCES.md block
build-bibliography.mjs --check: all three generated files are current
build-unsourced.mjs --check: current       docs/unsourced-claims.md  (0 marked claim(s), 0 not a claim; A16 population 0, hub 0)
build-changelog.py --check: OK    changelog/index.html matches CHANGELOG.md
test-build-changelog.py: summary: 4 passed, 0 failed
facts/build-facts-md.mjs --check: current       facts/FACTS.md
verify-migration.mjs: summary: 6 passed, 0 failed
verify-sources.mjs --check: summary: 6 of 6 lessons carry the current SOURCES.md block
verify-facts.mjs: summary: clean; 24 high-volatility record(s) past their window, advisory until --as-of or --session names the 
verify-editorial.mjs: summary: 16 rule(s) clean, 0 hard failure(s), 3 advisory
test-editorial-regions.mjs: summary: 9 passed, 0 failed
verify-style.mjs: summary: style fence clean
verify-stamps.mjs: summary: 0 stale (today 2026-12-29)
test_live_console.js:   137 passed, 0 failed
verify-browser.mjs: summary: 0 failure(s).
docs/next-term/checks.mjs: summary: 0 failure(s)
docs/design/meridian/test-outline.mjs: summary: outline and earned checks behave as checkpoint 3 asks
validate_lesson.py session-0.1/index.html --minutes 80 --case Doyle: RESULT: PASS (0 fail, 2 warn)
validate_dom.js session-0.1/index.html: OK    the override label reflects the revealed state
validate_lesson.py session-1/index.html --minutes 102 --case Doyle: RESULT: PASS (0 fail, 2 warn)
validate_dom.js session-1/index.html: OK    the override label reflects the revealed state
validate_lesson.py session-2/index.html --minutes 120 --case Anita: RESULT: PASS (0 fail, 3 warn)
validate_dom.js session-2/index.html: OK    the override label reflects the revealed state
validate_lesson.py session-3/index.html --minutes 130 --case Dana: RESULT: PASS (0 fail, 2 warn)
validate_dom.js session-3/index.html: OK    the override label reflects the revealed state
validate_lesson.py session-4/index.html --minutes 164 --case Luis: RESULT: PASS (0 fail, 3 warn)
validate_dom.js session-4/index.html: OK    the override label reflects the revealed state
validate_lesson.py session-5/index.html --minutes 128 --case Ellen: RESULT: PASS (0 fail, 2 warn)
validate_dom.js session-5/index.html: OK    the override label reflects the revealed state

53 of 53 commands exited 0.
```

An earlier full run, with four browser tests at once, failed one frame check ("keys curtain: the picture did not change"). The same tests passed in every run since. The page's scene code was not touched.

The new test was broken on purpose three ways, in copies: a tag opening the next source, a tag opening nothing, and a tap area that reaches the next line. It failed each time.

## Self-review findings
One fresh reviewer that did not build it read the first version. It had no browser. Three Important findings, all confirmed and fixed: the way back did nothing for tags among the terms; Close and Escape could scroll the lesson back to an earlier tag; from 701 to 1279 px the way back could leave the tag under the panel. Its nits were fixed too: the highlight outlived Close, the focus ring was faint on dark scenes, the test was narrower than it said, some records were ahead of the facts, and the tap area reached the next line (measured: seven tags would have opened a neighbour, and two reading links were partly covered).

Security: no request, no storage, no text from a learner is read. Looked for and did not find: a flip card turning or an outline check earned when a tag is clicked; a tag that stops being a link after a reset.

## Rejected options
A jump to the foot of the page; a pop-up on each tag; links typed by hand (reasons in `plan.md`). Changing the panel's own scripts to fix Close: the same result was reached inside the new script.

## Flags
### Blocking
None.

### Non-blocking
- 14 tags on Session 4's flip cards open by mouse or touch only, because they sit inside buttons (DW-363).
- `README.md` still says a tag may point to "a source named in the same section". No tag does now. The plan did not name README, so it was left; the clause can go.
- Departure from the plan: Session 2's two tags were raised from M to H when they gained their source (D-599).
- Departure from the plan: the plan's `test-outline.mjs` change was not needed.

## Not checked
Whether each source supports its sentence. A real phone, a Zoom screen share, a live class, a screen reader.

## Next session should
Start from this branch's head. Write new tags as before, `class="conf h"` with a `data-src` key that `SOURCES.md` lists for the lesson, and keep them out of buttons.
