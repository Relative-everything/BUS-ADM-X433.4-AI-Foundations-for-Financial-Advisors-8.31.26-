# REFERENCE.md

What a rebuilt lesson is made of, in the order a learner meets it, and how to tell when it is fit to copy. Session 1 is the worked example. `LESSON-DESIGN.md` says why; `MAINTAINING.md` says how each piece is built; this page is the short version to hold beside the screen. Starting markup: `section-starter.html`, in this folder. The test that holds it: `scripts/test-reference.mjs`.

Session 1 was brought to this standard on 2026-12-29. Whether it is signed off as the lesson to copy is the instructor's word, not this file's.

## A section, in order

| # | Part | What it is for | Made by |
|---|---|---|---|
| 1 | Kicker, minutes, title | Where you are and how long it takes. The minutes count the Try it out | page markup; `build-appendix.mjs` adds them up |
| 2 | Scene (`.fr`) | One AI idea as one familiar thing, worked by hand | `frame.js`, `frame.css`, the scene's own script |
| 3 | Lift (`.lift`) | The words under the scene, ending on where the likeness stops | `frame.js` |
| 4 | Task (`.panel.q.dock`) | The same idea asked about the session's client: commit, then the key | `lesson-kit` (`Fresh`, `Mark`) and the page script's helpers (`pickRow`, `stdShow`) |
| 5 | Try it out (`details.try`) | The scene's question put to Claude: predict, send, check | `lesson-kit`; a row in `TRY-IT-OUT.md` |
| 6 | Sources fold | Where each claim comes from | chips with `data-src`; `inject-sources.mjs` |

A page has one opening scene marked `data-signature`, then its sections, then a closing scene that asks for every idea back and a written check with a key in parts.

## A page, in order

| # | Part | In Session 1 |
|---|---|---|
| 1 | Top bar: version picker (Core, Standard, Advanced, Appendix), Class view, the side panel button | Yes |
| 2 | Opening scene, its first control on the first screen | Yes: the river |
| 3 | Bridge: a few one-pick items on earlier sessions, asking about the earlier object as well as the term (PEDAGOGY 3.15). It follows the whole opening module, never sits ahead of it or inside it (PEDAGOGY 3.4) | No. First built in Session 2 |
| 4 | The session's client: about ten lines and one question, from `CLIENTS.md` | Yes: Frances Doyle |
| 5 | Core sections, each as in the table above. Two to four of them end in a named piece of the client's answer, and the full answer opens at the last piece (PEDAGOGY 5.8) | Yes. Session 1 is the exception on the last point: its one sum is worked in section 01 |
| 6 | The named discussion, one step at a time (rule 8) | Yes: the curtain |
| 7 | Closing scene and the written check, which ask the client's answer back | Yes: the shelf |
| 8 | Appendix sections, added from the picker | Yes |

A section the instructor chose to teach with no comparison (`ANALOGIES.md` says so) has a plain graphic or a live demonstration in row 2 of the section table. Its graphic is entered in `scripts/scenes-baseline.json` as a `picture:`, not a `frame:`, on the instructor's word like any other entry; `verify-scenes` fails it as a frame. Session 1 has none.

## Rules learned on Session 1

Each of these was a fault found by playing the page, not by reading it.

1. **The first control is on the first screen.** At 1366 x 768, the opening scene's slider or button is visible before any scroll. Nothing optional sits above the first scene; the live-model box lives in the section that uses it.
2. **A frame is laid out by its own width, never the window's.** With the outline open, a 1366 px window gives a frame of about 1070 px, and a zoomed Zoom share gives less. `F.tall` is a phone or a narrow tall frame; everything else is `F.side`, and the frame carries the class `wide`, plus `mid` under 960 px. Size labels with those classes or a container query, not a media query.
3. **The live line says what this learner did.** Every ending is written for each way of getting there. "Turn it hot" when it is already hot, or "it is false" over the true path, teaches that the page is not watching.
4. **A comment names its object.** When a reply to one tap appears under the next question, it starts with the thing tapped: "Desk lamp, yes. But...".
5. **One gesture per decision.** Tap to choose, tap again to undo. Never a tap and then a separate button, and never an instruction with no place to answer.
6. **An open lift leaves a picture.** Pinned labels that no longer fit step aside while the lift is open. The reset arrow keeps the top right corner; no words go under it.
7. **Words stand on a ground of their own** wherever the picture behind them changes color: a plain plate, not a shadow.
8. **One step at a time.** A discussion opens position, defense, complication and second vote in turn. A panel never opens three things when the learner asked for one.
9. **The result leads with the answer.** The worked figure first; the full table of reasons in a fold.
10. **A cause is the right cause.** Before a line says "the reason is", check it against what the scenes showed. Session 1 once blamed the sampler for a false answer that its own river gave with no randomness at all.
11. **A sentence says no more than its source.** A pull line is a claim. If the paper says "rewards guessing", the line does not say "confident tone is the output of the scoring rule".
12. **Each Try it out line asks its question,** and its fallback is a captured run with model and date, or is labeled illustrative.
13. **American spelling, plain numbers** ("1 point", not "1.0 point"), one `main` landmark, headings in order.

## Signing a lesson off

Run these from the repository root with `NODE_PATH=$(npm root -g)`. All pass, or the lesson is not done.

| Check | What a pass means |
|---|---|
| `node scripts/test-reference.mjs session-N` | As each scene opens, none of its labels covers another at 390, 720, 860, 1024, 1140, 1200 and 1366 px, lift shut and open; the first control is on the first screen. Not measured: a finished scene, Class view |
| `node scripts/verify-scenes.mjs` | Every scene is in place and the words in view are under the cap |
| `node scripts/test-lesson-scenes.mjs session-N` (alone) | Each scene plays by mouse, touch and keyboard, and without WebGL. **Holds Session 1's frames only today: any other lesson fails until its own are added** |
| `node scripts/test-marks.mjs session-N`, `test-reset.mjs` | Every answer is marked right or wrong with a reason; every reset restores the start. `test-marks` **holds Session 1's answers only today: any other lesson fails until its own are added** |
| `node scripts/test-tryit.mjs`, `verify-tryit-register.mjs` | Every core section has its strip, and every strip its row |
| The full gate in `MAINTAINING.md` | Nothing else moved |

Then by eye, because scripts miss most of it:

- Screenshots of every scene at 1366, 1140 and 390 px, lift shut and open, looked at twice.
- Play each scene to every ending and read the live line each time. Do it once in Class view.
- Words painted on a canvas are invisible to the label test. Read them in the screenshots.
- One fresh reviewer who did not build the lesson.

Left to the instructor: a real phone, a Zoom share, each prompt in a signed-in Claude, and a class.

## Starting the next lesson

Planning may start now. The instructor signed Session 1 off as the model on 2027-01-01; building a lesson still waits for its own accepted plan.

1. Read `LESSON-DESIGN.md` in full, then play Session 1 to the end.
2. Settle each scene that has none with the instructor: three familiar things, your pick first. A row marked Accepted or Built in `ANALOGIES.md` is settled. Each lesson's opening scene is not.
3. Give the lesson the kit first; the starter will not run without it. Add the page to `LESSONS` in `build-lesson-kit.mjs`, put the `KIT` fence where Session 1 has it, and bring over Session 1's helper block (`$`, `el`, `mark`, `setEmpty`, `stdShow`, `pickRow`, `OTHER`) and its `Fresh.page` line. An older lesson's own `pickRow` draws no marks: replace it.
4. Copy `section-starter.html` once per section. Rename the ids, fill the six `data-` lines, add the sources fold, and put the same row in `ANALOGIES.md`.
5. Draw the scene. Copy a frame's wiring from Session 1 and never its world.
6. Add the lesson to `WANT` in `test-tryit.mjs` and `test-picker.mjs`. `test-lesson-scenes.mjs` and `test-marks.mjs` hold expectations for Sessions 1 and 2 (`scripts/lesson-scenes-session-2.mjs` and `scripts/marks-session-2.mjs`), and fail when run with another lesson's name: extend both to the new lesson before trusting a pass. Add it to `test-class-view.mjs` too. A new scene enters `scenes-baseline.json` on the instructor's word only.
7. Write the lesson's run sheet in `instructor-notes/` with the page: where the room predicts, when to switch to Class view, when to reset.
8. Run the sign-off list above.
