# Plan: click the trunk to shut it, click it again to open it

Status: accepted 2026-12-29, version 2 (version 1 was a three-stop line; you asked for this instead). Tier: Lite.
Scene: Session 1, "What a Summary Leaves on the Curb". Nothing in the repository has changed.
Read at commit 730ad50 of claude/project-thread-8g2biy: LESSON-DESIGN.md, ANALOGIES.md, the scene, its two tests and the run sheet.

## What is wrong now
The answers appear only if you load three boxes, slide to Shut, then slide back to Open. Nothing on the page says to go back. The labels in the trunk also cover each other.

## How it will work
1. Load three boxes. A small sign on the trunk counts: "0 of 3 loaded".
2. At three, the sign turns yellow and pulses: "Click the trunk to shut it". The whole trunk is clickable, not only the sign.
3. It shuts. The curb empties. The sign says "Click the trunk to open it".
4. It opens with the answers: right and wrong on the three you loaded, and "Missed" in red on any box left on the curb that sets the bill. Each has its "i".
5. With all three right, the line points to the IRA form still on the curb, which "Try it out in Claude" asks about next.

The slider goes. The labels in the trunk no longer cover each other.

Details:
- A click on the trunk before three are in says how many more fit. It does not shut.
- Before the first shutting, a click that lands on a loaded label counts as a click on the trunk. To take a box out at that point, drag it out. Once the answers show, one click takes a box out, so students can fix a wrong one and try again.
- By keyboard, the sign is a button. With motion reduced, it is outlined instead of pulsing.

Unchanged: the car, the eight facts, the answer key and reasons, the reset arrow, the text under the trunk floor and the Try it out strip. Its wording was checked and still fits.

## One rule to know about
LESSON-DESIGN section 3 says a scene should answer the hand as it moves, and that "press-and-watch fails". Loading the boxes is still done by hand, but shutting becomes a click. I recommend it anyway: the slider was the confusing part. It goes in the decision log as your choice; the rule stays.

## Files
- session-1/index.html: the scene's control, script and styles; "shut the hatch" in the guess panel becomes "shut the trunk"
- scripts/test-lesson-scenes.mjs and scripts/test-marks.mjs: the car's steps click the trunk instead of moving the slider. Expected right and wrong answers stay the same; checks are added for "Missed" and for clicking the car itself
- instructor-notes/session-1.md: the line on shutting the hatch
- ANALOGIES.md (the car's row)
- CHANGELOG.md, changelog/index.html, docs/next-term/DECISIONS.md, docs/deferred-work.md (only if something stays open), docs/changes/<date>-trunk-scene/

scripts/scenes-baseline.json does not change.

## Order
Wait until the two threads ahead are done, start from their latest commit, save this plan, change the tests and see them fail, change the scene, run the full gate, look at screenshots at desktop and phone width, one fresh review, push the branch with a handback. No merge.

## Risks
- The fix for controls covered on scroll touches the same scene, so this waits for it.
- Riskiest step: telling a click on the trunk from a click on a box's label. Handled as above.
- As today, students can see which boxes were right before they lock their tax guess. The bill stays hidden.

## Tried on the mock-up
Clicking the sign, the car body and a label; dragging a box out; five fast clicks; keyboard; reset; two and three right; 1366 and 390 px, in an automated browser. Not tried: a real phone, a Zoom share.

## Departures from plan
All inside the named files.
- A click on a loaded label counts as the trunk only when three are in. With one or two in, it takes the box out, as before.
- A fourth box is now answered in words, and the boxes lie in rows where the browser cannot draw the scene. Both came from the fresh review.
- MAINTAINING.md needed no change: it never described the slider.
