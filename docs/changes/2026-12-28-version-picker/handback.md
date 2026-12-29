# Handback: Session 1's version picker and appendix panel
Branch: claude/project-thread-pbhbr0. Change: docs/changes/2026-12-28-version-picker. Tier: Lite. Status: verified.

## Summary
Session 1 now has Core, Standard and Advanced in the top bar on every screen, each with its minutes, and an Appendix panel that
adds or removes one section at a time. Every check in the gate passes. Sessions 2 to 5 did not change by a byte. Nothing is merged.

## Follow-up, 29 December 2026
The instructor asked for a more current control than the switches. Each section in the panel is now a card with an Add button, and
the card is highlighted once the section is in (D-547). What the control does is unchanged. It sits on top of
`claude/project-thread-fhmtm0` (fe174fc, the clients solved by the core), and the whole gate passed on the two together: Session 1 is
at 1,784 words, `test-picker` 608 of 608, `test-lesson-scenes` 361 of 361, and the rest as listed below.

## Second follow-up, 29 December 2026
The instructor asked to drag the sections into another order, with a button to put them back, saw it working and accepted it
(D-548, D-549). `test-picker` drags by mouse, moves by key, crosses headings, calls a drag off with Escape, resets and reloads, and
after each move checks the list, the page from top to bottom, and the outline against each other: 730 of 730.
A second reviewer read this part (source only) and found seven things. Fixed: a press that never moved could reorder near the list's
edge; Escape dropped the keyboard focus; a second finger could drop the row; two small targets; missing tests; stale totals here.
Logged: reordering by tap alone (DW-341). Touch is tested with simulated fingers, not on a phone. The figures under *Verification
output* and *Self-review* below are from the first round; the whole gate passed again after this one.

## Going back
The page before this work is at commit `1f08580`. Revert this branch's commits to return to it. The branch contains
`claude/project-thread-zlhfm9` (the short client cases), which is not merged either: merging this one brings both.

## Verification output
- `test-picker` 608 of 608 (1366 and 390 px, with and without the web font). `test-marks` 2470 of 2470 and `test-reset` 333 of
  333 at both widths. `test-scene` 141 of 141, `test-play` 193 of 193, `test-lesson-scenes` 361 of 361, `test_live_console` 137
  passed, `test-outline`, `verify-browser` 0 failures.
- All `build-* --check` and `verify-*` scripts pass. Skill validator: 0 fail, 2 warnings.
- `test-lesson-scenes` failed one check, then three different ones, right after other suites had run. On a quieter machine it
  passed whole, as did the page before this work.
- `test-reset` now presses the version button by script, because on a phone it sits inside the panel. No expected result changed.
- After the last style edits (phone bar and appendix head, 480 px and under) `test-picker` and the fence checks were repeated; the
  desktop suites, `test-play`, `test-lesson-scenes` and `verify-browser` were not all repeated.
- Printing: the bar, panel and "Go further" row stay off paper. Core prints 8 sections, Advanced 18.

## Independent review
One reviewer that did not build it read the source; it had no browser. Eleven findings. Fixed: the reader's place was lost when
the section being read was removed; phones hid the minutes; focus did not follow a title; the panel stayed open over the section
it had opened; the level was missing from the section's head; a crowded bar near 1050 px; the outline button's state; the voice
label; small panel text in Class view; documents. Logged: Shift+U (D-546). `test-picker` now covers the first four and the bar's fit.

## What to watch for
- Turn on Advanced, scroll into A9, press Core: you land on the core section A9 followed.
- Core 60, Standard 93, Advanced 102. A2 alone makes 65.
- On a laptop the outline steps aside while Terms and sources is open, and comes back after.

## Self-review
- Bugs: nothing important left open. Security: no storage, no new request, no input from outside. Compliance: decisions D-540 to
  D-549, register row DW-340, no scene removed, 1,786 words of 1,800.
- Looked for and did not find: links to appendix sections that no longer open, lost answers after Take out, sideways scroll.

## Not checked
A real phone, a Zoom share, a live class, a screen reader.

## Next session should
Give each of Sessions 2 to 5 the picker when it is rebuilt (DW-340; steps in MAINTAINING, *The lesson kit*).
