# Plan: twelve picture-first interactions
From: direct request ("Try to add creative interactivity to each module somehow, not reliant on text as much"). Date: 2026-12-25. Tier: Lite (each replaces a task inside an existing section).
Status: accepted 2026-12-25 ("Build all 12")

Of the 50 core sections, 12 have something to handle when they open. This takes it to 20: four of the twelve upgrade sections that already have a control.

| Lesson | Section | What the learner does | Text it replaces |
|---|---|---|---|
| 0.1 | Connectors | Turns a login key, after tapping which file drawers will light up | Six-line tick list |
| 0.1 | Memory | Drops four chats through two trays and sees what stays behind after a delete | Yes/no grid of eight |
| 1 | Same question, three times | Turns a confidence dial, looking for the point where "I don't know" beats a guess. Under standard scoring there isn't one | Four-option question |
| 1 | What never enters a tool | Blacks out facts on the intake page itself | Eight-card sort |
| 2 | Seven steps | Sets a switch at seven stations, then runs a train to see where it should have stopped for a person | Seven-card, three-column sort |
| 2 | Citations | Drops four citations through four sieves to see which check catches each | Failure-type cards and sort |
| 3 | What grounding fixes | Pulls a line across a wall of 100 answers, then the unsupported ones turn red | Typed number |
| 3 | Note-taker | Fits three filters in a pipe and watches which of seven faults get through | Tick list of rules |
| 4 | The record | Loads a record's four parts into a machine; a missing part stops the re-run | A or B on six records |
| 4 | Firm policy | Tugs each clause to see whether it holds on evidence or comes loose | Six-clause flag list |
| 5 | Case 5 | Pulls the retired model out of a five-gear workflow, after predicting which gear stops first | Two multiple-choice calls |
| 5 | Felt faster | Sets the finish line for two runners, then watches the measured race | Slider and paragraph |

## Rules for each one
- The learner commits before anything moves, and the picture shows the consequence.
- No more than 40 words show before the first touch, and each section loses at least a third of its visible text.
- No gesture repeats. Each lesson then has three distinct gestures, logged as a decision.
- Answer keys, sources and section minutes stay as they are.
- Each works by touch, mouse and keyboard, respects reduced motion, and has a text equivalent.

## Files that change
The six lesson pages, a shared drawing helper and its test, `instructor-notes/`, and the usual records. The Case 5 page keeps its text version.

## Risks
Riskiest: the Session 2 train and sieves, because the picture must not imply a rule the key doesn't support.

## Proof
The full repository checks, a learner run at phone and desktop widths, and before-and-after word counts per section.

## Rejected options
- All 38 sections: discussions, recall openers and timed practice work better as talk and writing.
- Sound, points or badges: they decorate without teaching.

## Departures from plan

- **The helper ships inside the existing `SCENE` fence** (now `v2`), not a new one: `docs/design/meridian/assets/play.js`, bundled by `scripts/build-scene.mjs`. Its style rules are in `components.css`, so the generated blocks on all 13 pages were rewritten.
- **Memory: the chats roll sideways through the trays** instead of dropping, so a row reads in one line on a phone.
- **The record: the machine loads itself.** The learner names the part that will stop it. Placing four parts by hand on six records was 24 moves for one idea.
- **Session 4's four "why this slot" buttons are gone**; their text is in the fold "Behind the four slots".
- **Case 5 gained a second step**, "Fit the replacement". Pulling the model out shows only the loud break; the key's second, quiet break needed its own moment.
- **Three sections cut less than a third** of their visible words (D-478). Two show more than 40 words before the first touch, because the material being judged is itself text: a citation (Session 2) and seven faults (Session 3).
- **`MAINTAINING.md` and the four printed handouts changed** with the instructor notes.
