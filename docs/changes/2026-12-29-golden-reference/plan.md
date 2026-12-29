# Plan: Session 1 as the golden reference (version 1, 2026-12-29)
Status: ACCEPTED by the instructor, 2026-12-29, all 21 steps. No repository file is edited before acceptance. Start from main cd4d847. Numbers from D-615 and DW-379.
Branch: claude/project-thread-o35xj6. Ends on a pushed branch with a handback. No merge without the instructor's word.

## How the page was tested
Live page (byte for byte main) played in Chromium with web fonts: nine scenes, every core task, every lift, all eight Try it out strips, ten appendix sections with a scripted pass (first choices, sliders, locks). Widths: 1366 throughout, stills at 390, 1024, 1140 and 1920 and in Class view; label collisions measured at twelve widths, 720 to 1920. axe-core 4 accessibility scan at 1366 and 390. No page error. NOT tested: prompts in a signed-in Claude, a real phone, a Zoom share, a class.

## A. Correct what teaches or tells the learner something wrong
1. Closing key and the birthday result blame the sampler for a false answer. The river shows the opposite: with no randomness, all 100 agree and are wrong. Reword to two causes: the model scores what is likely and no step checks it (why it can be wrong); the sampler draws (why a second run can differ). Same change in the self-check line, the run sheet and its polls where they repeat it.
2. Section 03's large line "Confident tone ... is the output of the scoring rule" says more than the paper. Replace with: "A model graded like this exam learns to guess." Its source (Kalai and others 2025) says grading rewards guessing over admitting uncertainty.
3. Shelf: the comment on the object just tapped appears under the next question's title. Name the object in it: "Desk lamp, yes. But a person would ask...".
4. River: after the IRS page is added it always says "turn it hot again", even when it is already hot. Make the line follow the slider, and name the finding once the learner has tried it.
5. Canoe: "The easiest way down reads smoothly, and it is false" shows whatever path was taken. Three endings: the top-word path, the true sentence, any other path.
6. Car: say "federal estate tax", since the state-tax box is marked as not one of the three.
7. Desk lamp lift: add that a real context window holds far more than three papers (fact claude-context-window); what is usually missing is a page nobody attached.

## B. Fix what looks or works wrong
8. First screen: at 1366 x 768 the river's slider is 214 px below the fold. Title on one line, and the "Live model" box moved, unchanged, to section 03, where it is used. In a trial copy the slider is on the first screen.
9. Hotel, car and exam at middle widths. Measured collisions: hotel at 720 to 1200 px, car at 720 to 1280 px (DW-371 records only the hotel). Use the side layout from a frame width of 760 px, with a narrower text column and smaller labels. A trial copy removed the hotel's collisions at 860, 1140 and 1200 px and cut the car's from 13 to 3 at 1140; the build finishes the car and the 720 px case.
10. Lift open: labels pile up in the car and on the shelf, and the reset arrow covers a label in the river and the canoe. Hide pinned labels that no longer fit; keep the arrow clear.
11. Curtain: names under the stage run together. Postcard: the title sits on the pigeonholes; give it a plain ground. Hotel: white text crosses the peach morning sky.
12. Postcard: one gesture. Tap to black out, tap again to undo; whatever is not blacked out goes out when you lock. Today each of the four public lines takes a tap and then a separate button. Remove "name the one you would miss", which has no place to answer.
13. Small: American spelling (summarize, defense), "1 point" not "1.0 point", the outline's status line on one line, dragging an empty part of the desk no longer selects text, one main landmark and a clean heading order.

## C. Raise the teaching
14. Discussion, one step at a time: position, defense, complication, second vote. Today the 250-word complication and three more questions open together with the defenses, though the page says to read them after arguing.
15. Section 01's result: fold the second list of eight boxes, which repeats the marks already on the car. The worked bill then leads.
16. Try it out: each closed line carries its own question (for example "Try it out in Claude: will it guess a birthday?"), and the four page changes in DW-368 (postcard, shelf twice, curtain). TRY-IT-OUT.md changes in the same commit.
17. Time: chips, top bar and progress count the live steps. Core 71, Standard 104, Advanced 113 (6, 12, 7, 8, 6, 11, 16, 5). Closes DW-362. PEDAGOGY section 4's Try it out row says today that the chips leave them out; that row changes with it.
18. Run the prompts for real. Each prompt that needs no account setting goes to a blank Claude agent here, once or as many times as the strip says. Its answer replaces the "illustrative" fallback, with model and date. This is an exception to the no-subagents rule. It is not the claude.ai app: the desk lamp strip (saved instruction, incognito) and any check of app buttons stay with the instructor.

## D. Make it copyable
19. `docs/design/meridian/REFERENCE.md`, under 1,200 words: the parts of a section in order, what each is for, which shared piece makes it, the rules learned here, and a pass or fail list for signing a lesson off.
20. `docs/design/meridian/section-starter.html`: one empty section with every part wired (scene frame, lift, task with marks and reset, Try it out). Not served in navigation.
21. Tests that hold the standard: no label covers another at seven widths, lift open and shut; the first scene's control is on the first screen at 1366 x 768; each scene's closing line matches what the learner did.

## Kept
All nine scenes and the picture in the baseline; the 1,800-word cap (now 1,799, so each added word replaces one); every figure; Frances's file; the other five lessons' content.

## Rejected
- New scenes or a new look: the user called this version much better, and nothing found calls for either.
- Moving model names to 5.6 now: the instructor chose one sweep before the term (DW-319).
- Raising the word cap.
- Removing the live-model box: it is shared with Session 4 and used by appendix A6.
- Marking the page as signed off: that is the instructor's word.

## Files
session-1/index.html; docs/design/meridian/assets/frame.css, frame.js, lesson-kit.css, lesson-kit.js; the two new files in D; scripts: build-appendix.mjs, test-lesson-scenes.mjs, test-marks.mjs, test-reset.mjs, test-tryit.mjs, test-picker.mjs, test-clients.mjs, test-play.mjs, test-frame-scroll.mjs, test-scene.mjs, test-editorial-regions.mjs, verify-browser.mjs (expectations that name changed words, minutes or controls, only as items above require), one new test-reference.mjs; instructor-notes/session-1.md and session-1-polls.md; TRY-IT-OUT.md; ANALOGIES.md (postcard row); CLIENTS.md (closing key wording, if it holds it); PEDAGOGY.md (item 17's row and its log); LESSON-DESIGN.md (section 9, one pointer); MAINTAINING.md; CLAUDE.md (one table row); CHANGELOG.md and changelog/index.html; docs/next-term/DECISIONS.md; docs/deferred-work.md; docs/changes/2026-12-29-golden-reference/; other files the repository's own generators rewrite.

## Order and risk
A, then B, C, D, one commit per group. Riskiest: item 9, because the 3D cameras and labels are shared by three scenes; the new width test comes first and must fail before the fix. Item 17 moves expected minutes in test-picker, on this plan's acceptance only.

## Proof
Full gate in MAINTAINING.md, the new test, screenshots at 1366, 1140 and 390 looked at twice, then one fresh reviewer who did not build it. Undo: revert the group's commit.

## Departures from plan (recorded during the build)
- Item 9: the side layout starts at a frame width of 600 px, or 760 px when the frame is taller than wide, not at 760 px flat. A 720 px frame in the side layout was too cramped.
- Item 8: the opening frame is also capped to the height of the first screen; the one-line title and the moved box alone left the slider at 857 px.
- Item 18: six strips got a captured answer and the exam strip its four refusals. The desk strip stays illustrative, as planned.
- Four files the plan did not name changed: `scripts/verify-style.mjs`, `docs/design/meridian/test-outline.mjs`, `SOURCES.md`, `scripts/editorial-baseline.json` (D-625, D-626). The last moved a pinned figure, 38 to 35, on the instructor's word by card.
- After the fresh review (D-627): a live birthday run that declines gets its own result line, and the canoe tells a drifted fork from a steered one. Neither was in the plan; both are the plan's rule (a line matches what the learner did) applied to places the review found.
