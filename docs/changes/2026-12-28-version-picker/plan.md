# Plan: one version picker in Session 1, always in view, with the appendix behind it

From: the instructor's message of 28 December 2026. Tier: Lite (it reworks a control the lesson already has). Status: accepted 28 December 2026, for Session 1 only; built 29 December 2026.
Starts from branch `claude/project-thread-zlhfm9` (1f08580). The working preview is kept in the project's files, not here.

## What is wrong today
- Session 1's Core/Advanced buttons sit about three and a half screens down, under the river and the setup questions. Sessions 2 to 5 have them on the first screen, in the old look.
- The appendix list is one thin closed row in the middle of the lesson. Nothing in the outline says an appendix exists.
- You can only add sections in bulk. Your run sheets say to raise the depth "only to show one chosen appendix section", which the buttons can't do.

## What you get
1. **The picker, in the top bar, on every screen of the lesson.** Core, Standard, Advanced, each with its minutes. Lessons still open on Core.
2. **An Appendix button beside it.** It opens a side panel listing the sections under the core section each follows, with a switch for each. Switch one on and it joins the lesson where it belongs. The foot adds up the minutes. Click a title to add the section and go to it.
3. **A clear head on every appendix section:** "Appendix A2, optional, 5 min", and a Take out button.
4. **Two more ways in:** an Appendix button under the outline, and a "Go further" row at the end of the lesson. The closed row in the middle goes.
5. **On a phone,** one button shows the version and minutes and opens the same panel.

Adding or removing a section keeps your place on the page. "Foundational" stops being a button and stays as a label on the sections; Standard includes them.

| Session | Core | Standard | Advanced |
|---|---|---|---|
| 1 | 60 | 93 | 102 |

Minutes are added up from each section's own figure. The test adds them up again: 60 core; 15 foundational and 18 standard; 9 advanced.

## Sessions 2 to 5
**Not in this change.** The instructor narrowed the plan to Session 1 on 28 December 2026: "JUST IN SESSION 1 - I MISCLICKED". Sessions 2 to 5 keep today's Appendix depth row until each is rebuilt. The picker lives in the lesson kit, so a lesson gets it when it takes the kit.

## What does not change
No appendix section is rewritten, moved, added or cut. Session 1's ten already carry the new question panels, resets and marks. No scene moves, and words in view stay under the cap (1,794 now, 1,789 in the preview, cap 1,800).

## One fault found on the way
With the Terms and sources panel open on a desktop, Session 1's scenes do not shrink, so their left side slides under the outline. The new panel would do the same. One line in `frame.js` fixes both.

## Files that change
- New: `docs/design/meridian/assets/picker.css`, `picker.js`; `scripts/test-picker.mjs`; this folder.
- Shared sources that only Session 1 carries: `frame.js`, `lesson-kit.css` (old picker rules out); `scripts/build-lesson-kit.mjs`.
- Generator: `scripts/build-appendix.mjs`, a Session 1 form of its contents panel. The other four lessons' output does not change by a byte.
- Page: `session-1/index.html`.
- Checks that read the old row in Session 1: `verify-editorial.mjs`, `test-scene.mjs`, `test-marks.mjs`, `test-reset.mjs`, `test_live_console.js`, `test-outline.mjs`. Pointed at the new controls where needed; no expected result is loosened.
- Words: Session 1's instructor notes, `MAINTAINING.md`, `EDITORIAL.md` A1 to A7, `LESSON-DESIGN.md` only if it names the old control, and one line in `PEDAGOGY.md` §3.13.
- Records: `CHANGELOG.md` and its page, `DECISIONS.md` (from D-540), `docs/deferred-work.md` (from DW-340).

## Order of work
1. Commit this plan. 2. Picker, panel and generator. 3. The scene-width fix. 4. Tests, then notes and records. 5. Full gate, screenshots at desktop and phone width, one fresh reviewer, handback on a pushed branch.

## Risks
- **Riskiest step: the generator.** It writes all five lessons, so its Session 1 form must leave the other four untouched. `git diff` proves it.
- Links into an appendix section from other lessons must still open it. The test follows them.
- Undo: revert the commits. Nothing is merged until the instructor asks.

## Rejected
- **Move today's four buttons up and restyle them.** Smaller, but you still could not add one section.
- **A box under the title.** It scrolls away, and it pushes the opening scene down.
- **A separate appendix page.** Sections would lose their place beside the idea they extend.

## Proof
`test-picker` plays every button, switch, link and Take out at 1366 and 390 px in Session 1, by mouse and keyboard, and checks the table above. The full gate in `MAINTAINING.md` passes.

## Not checked, and yours to try
A real phone, a Zoom share, a live class.

## Departures from plan
- The appendix panel lies over the lesson instead of beside it (D-543).
- From 1280 to 1599 px the outline steps aside while Terms and sources is open (D-544), in the named `lesson-kit.css` and `frame.js`.
- Words in view are 1,786 of 1,800.
- "Shift+U" gives way to the picker from 1101 to 1200 px (D-546).
- `BIBLIOGRAPHY.md`, `DATA-PULL.md` and `docs/source-verification-queue.md` were regenerated: they name the last section before the source list, and that is now the "Go further" row.
- `PEDAGOGY.md` also gained one version-log row.
