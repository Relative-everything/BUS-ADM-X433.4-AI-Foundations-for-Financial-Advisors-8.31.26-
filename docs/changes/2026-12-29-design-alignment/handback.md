# Handback: the guidance files agree with the December design
Branch: `claude/project-thread-te3meo`, from `main` at `b035723`. Change: `docs/changes/2026-12-29-design-alignment/`. Tier: Lite. Status: verified.

Two addenda below were built later the same day, each from its own accepted plan: the no-comparison exception in `PEDAGOGY.md`, and the instructor's planning answers. Decisions now run D-632 to D-648 and open items DW-385 to DW-391.

The status rests on the last run of every check. One check, `test-lesson-scenes`, failed once in four runs with no file changed between them and passed on the runs before and after; it is a known loose test (DW-377) and is reported below in full.

## Summary

The instructor accepted an 11-step plan to bring the repository's own guidance into line with the design choices of 25 to 29 December 2026, so that the rebuild of Sessions 2 to 5 can be planned from files that agree. All 11 steps are built. Nineteen files changed: thirteen guidance and record files edited, two new guidance files, two tests, and the changelog and its page. No lesson page, scene, word cap, figure or baseline changed. Ten decisions (D-632 to D-641) and five open items (DW-385 to DW-389) are recorded. One fresh reviewer found twelve points; eleven are fixed and one is a question for the instructor (Flags, blocking).

## What changed

- **A new file, `docs/design/WHY.md`,** gives the reason for each December choice: what was chosen, why, what it replaced or rejected, which file holds the rule and how far it reaches. Words in quotation marks are the instructor's; the rest is summary.
- **`LESSON-DESIGN.md` 1.3.** A tap or a pick now counts as steering when each one changes what the learner is watching and can be undone, by its own control or the reset arrow. A section the instructor chose to teach with no comparison is allowed: a plain graphic or a live demonstration, a task an answer can be wrong on, and a Try it out. No sound for now. No toggle switch to add or take out a section of the page. "Leave out:" beside the tick. Planning may use Session 1 before it is signed off; building another lesson waits. The worked examples and source table moved, unchanged, to `docs/design/lesson-design-sources.md`; the file is 2,992 words against its own limit of 3,000.
- **`PEDAGOGY.md` 3.5.** Stale lines corrected: the case page row is marked retired, section 9.6 is retitled, the 29 December additions have a version row, the skill item is restated. One exception added: one fresh reviewer.
- **American spelling** is the rule (`EDITORIAL.md` B8). `README.md`, `DESIGN.md`, `LESSON-DESIGN.md` and `REFERENCE.md` were brought across; the other guidance files change when next edited, and Sessions 0.1 and 2 to 5 at their rebuild.
- **`REFERENCE.md`** gains "A page, in order" (eight parts, with which ones Session 1 shows), a run-sheet step, and a line that planning may start while building waits for sign-off.
- **`CLAUDE.md`** names WHY.md and states two rules that bit earlier sessions: Accepted or Built rows are settled; one fresh reviewer.
- **Two tests** (`test-marks`, `test-lesson-scenes`) take a lesson name, fail with a plain message on any lesson but Session 1, and refuse a word they do not know.
- **Smaller corrections** in `README.md`, `MAINTAINING.md`, `DESIGN.md`, the "Start here" note, DW-209 and DW-377, and a projector note on two older documents.

## What to watch for

- Open `docs/design/WHY.md` and read each quoted reason. Every quotation should sound like something you said. Any that does not is wrong and should be struck; I could not check them against anything but the project's chat records.
- In `LESSON-DESIGN.md` section 3, read the steering sentence. If you did not mean the reset arrow to count as "can be undone", the canoe scene fails the test as written, and the sentence should lose that clause.
- In `LESSON-DESIGN.md` section 6, the switch rule now covers only the page's own controls. Two of your Accepted scenes switch parts on and off inside a frame; if you meant no switches anywhere, those two scenes need a different control.
- `docs/deferred-work.md` should say 67 rows are open.

## How to read the result

Nothing a student sees has changed, so there is nothing to look at on the site. The result is that a session starting the rebuild plan reads one consistent set of rules. The WHY file is a record of reasons, not a rule file: where it and a rule file differ, the rule file wins.

## Verification output

Run on the final files unless marked. `NODE_PATH=$(npm root -g)`, `LESSON_BUILDER_SKILL` set to the installed skill.

```
validate_lesson session-0.1   RESULT: PASS (0 fail, 2 warn)
validate_lesson session-1     RESULT: PASS (0 fail, 2 warn)
validate_lesson session-2     RESULT: PASS (0 fail, 3 warn)
validate_lesson session-3     RESULT: PASS (0 fail, 2 warn)
validate_lesson session-4     RESULT: PASS (0 fail, 3 warn)
validate_lesson session-5     RESULT: PASS (0 fail, 2 warn)
validate_dom, all six         MODE=jsdom, 0 FAIL, exit 0 (jsdom installed in a scratch folder; without it
                              sessions 0.1 and 4 fail in static mode on #clientFacts and #mfLine)
restyle_sweep (write)         summary: 8 current, 0 rewritten, 2 without fence; exit 1 by design
                              (section-starter.html and client-panel.html carry no fence; verify-style is the gate)
build-clients --check         PASS  every client is in its lesson
build-lesson-kit --check      PASS  the lesson kit is current
test-clients                  PASS  every client matches CLIENTS.md
build-appendix --check        all generated regions agree with their sections
build-outline --check         summary: outline region b60d813a1681 in 6 lessons
build-scene --check           PASS  6 lessons carry the same two picture helpers
verify-scenes                 PASS  every scene is in place
build-handouts --check        PASS  (last line: session-5-teaching-aid htm current, pdf current)
build-readings --check        summary: 6 card region(s) across 7 page(s); 0 stale; 17 rows, 0 tentative
build-sources --check         exit 0 (33 records with no chip, advisory)
inject-sources --check        every lesson carries the current SOURCES.md block
build-bibliography --check    all three generated files are current
build-unsourced --check       current
verify-migration              summary: 6 passed, 0 failed
verify-sources --check        summary: 6 of 6 lessons carry the current SOURCES.md block
verify-facts                  summary: clean; 24 high-volatility record(s) past their window, advisory
verify-editorial              summary: 16 rule(s) clean, 0 hard failure(s), 2 advisory
test-editorial-regions        summary: 9 passed, 0 failed
verify-style                  summary: style fence clean
verify-stamps                 summary: 0 stale (today 2026-12-29)
test_live_console.js          exit 0
verify-tryit-register         PASS  350 of 350 register checks: 38 rows, 8 built, 8 strips on the pages
build-changelog.py --check    OK    changelog/index.html matches CHANGELOG.md
test-build-changelog.py       summary: 4 passed, 0 failed
facts/build-facts-md --check  current
docs/next-term/checks.mjs     summary: 0 failure(s)
test-reset                    PASS  333 of 333 reset checks on 1 lesson(s) at 1366 px
test-reset phone              PASS  333 of 333 reset checks on 1 lesson(s) at 390 px
test-marks                    PASS  2476 of 2476 right-and-wrong checks on session-1 at 1366 px
test-marks phone              PASS  2476 of 2476 right-and-wrong checks on session-1 at 390 px
test-picker                   PASS  test-picker: 730 of 730
test-tryit                    PASS  every scene is followed by a Try it out
test-source-links             PASS  222 of 222 source-link checks
test-scene                    PASS  141 of 141 scene checks
test-frame-scroll             PASS  no lift handle covers a scene's controls
test-play                     PASS  193 of 193 picture checks
test-lesson-scenes            PASS  373 of 373 frame checks on session-1   (final run, alone)
test-lesson-scenes keys       PASS  92 of 92 frame checks on session-1
test-reference                PASS  160 of 160: session-1 holds the reference at 7 widths (alone)
verify-browser                summary: 0 failure(s)
test-outline                  summary: outline and earned checks behave as checkpoint 3 asks
```

The one failure, in full, from the run that followed three other browser tests in one script:

```
FAIL  mouse hotel: the lift does not close
FAIL  372 of 373 frame checks
```

It passed 373 of 373 twice before and twice after with no page changed. Recorded on DW-377.

The new behavior of the two tests:

```
test-marks.mjs session-2 phone     FAIL  test-marks holds the right and wrong answers for session-1 only. ...  exit 1
test-marks.mjs session2            FAIL  test-marks does not know "session2". ...                              exit 1
test-lesson-scenes.mjs session-3   FAIL  test-lesson-scenes holds the frames and expected figures for session-1 only. ...  exit 1
test-lesson-scenes.mjs session2    FAIL  test-lesson-scenes does not know "session2". ...                      exit 1
```

`git diff --stat b035723 -- index.html 'session-*' scripts/scenes-baseline.json` prints nothing. The only served file that changed is `changelog/index.html`, rebuilt from `CHANGELOG.md`. Added em dashes: 0.

Not run on the final files, because nothing they read changed after their pass: `test-reset`, `test-picker`, `test-tryit`, `test-source-links`, `test-scene`, `test-frame-scroll`, `test-play`, `verify-browser`, `test-outline`, the skill validators and the `build-* --check` scripts other than the changelog's.

## Self-review findings

### Important
- [Compliance] All twelve of the fresh reviewer's Important points were checked against the files and were right. Eleven are fixed in the commit that carries this file. The twelfth is the blocking flag below.

### Nits (showing 3 of 3)
- [Compliance] `plan.md` cites three working files that are kept in the private project files, not here (`audit/`, `A3-skill-update/`). The plan is committed as accepted, so it was not edited.
- [Compliance] Step 5 (WHY.md and CLAUDE.md) shares one commit, and the records took three; the plan said one commit per step.
- [Compliance] `README.md` got one bullet about Session 1's parts where the plan listed three points; the one bullet carries all three.

### Looked for and did not find
- A changed lesson page, scene, word cap or `scenes-baseline.json`: none.
- An edit inside a generated fence other than the rebuilt changelog page: none.
- A line that records Session 1 as signed off: none; four added lines say it is open.
- A class date, a student's name or words, a real client, a key or a token in any added line: none. `plan.md` names DW-372 by its subject and gives no content, as the public register row already does.
- A new em dash: none.
- A change in what the two tests do when called as before (`test-marks`, `test-marks phone`, `test-lesson-scenes`, `test-lesson-scenes keys`): same page, widths, modes and counts.
- A new dependency: none. jsdom was installed in a scratch folder outside the repository to run the skill's DOM check.

## Addendum: the no-comparison exception (same day)

Accepted plan: `plan-pedagogy-exception.md`. Two sentences added to `PEDAGOGY.md` (§3.15 and the §4 Scenes row), a 3.6 version row, D-641 and a changelog line. Checks after it:

```
build-changelog.py --check    OK    changelog/index.html matches CHANGELOG.md
test-build-changelog.py       summary: 4 passed, 0 failed
docs/next-term/checks.mjs     summary: 0 failure(s)
verify-editorial              summary: 16 rule(s) clean, 0 hard failure(s), 2 advisory
verify-stamps                 summary: 0 stale (today 2026-12-29)
verify-style                  summary: style fence clean
```

Self-review: the two sentences match the plan word for word; no page, scene or baseline touched; no em dash added. Looked for a third place in `PEDAGOGY.md` that states the every-section rule without the exception: a search for "every", "each" and "per core section" finds only §3.15 and the §4 row as rules; §3.18 and the §4 Try it out row say "with a scene", and the 2026-12-25 line in §13 is a dated record. The file was not reread end to end. The browser tests were not rerun, since no file they read changed.

## Addendum 2: the planning answers (same day)

Accepted plan: `plan-planning-answers.md`. The instructor answered the rebuild planning's questions on 2026-12-29, and the guidance now says the same.

- `PEDAGOGY.md` 3.7. §3.4: the look-back questions run straight after the opening module (it said a session opens with them). §4: core minutes restated in the instructor's words, near 60 as the aim, a longer core that holds together over a shallow 60, planned times in round tens, Session 5 about 50, advanced sections planned as taught.
- `REFERENCE.md`: the bridge follows the whole opening module; a no-comparison graphic enters the baseline as a picture.
- `WHY.md`: the minutes row widened to every lesson; a row for the look-back placement.
- Register: DW-346 and DW-387 updated; DW-390 (reserve printed as 15, rule 20) and DW-391 (Session 4's notice wording, a source for the instructor to confirm) opened. 69 rows open.
- Decisions D-642 to D-648, five of them the instructor's own choices recorded before the rebuilds.

Checks after it:

```
build-changelog.py --check    OK    changelog/index.html matches CHANGELOG.md
test-build-changelog.py       summary: 4 passed, 0 failed
docs/next-term/checks.mjs     summary: 0 failure(s)
verify-editorial              summary: 16 rule(s) clean, 0 hard failure(s), 2 advisory
verify-stamps                 summary: 0 stale (today 2026-12-29)
verify-style                  summary: style fence clean
verify-scenes                 PASS  every scene is in place
```

`git diff --stat b035723 -- index.html 'session-*' scripts/scenes-baseline.json` still prints nothing. Added em dashes: 0. The browser tests were not rerun, since no file they read changed.

Self-review. Compliance: the four files the plan names, and the records, are the only files changed. Departure: `README.md` and `MAINTAINING.md` also say Session 5's core is about 45; they were not in the plan and were left, and DW-387 now names them (D-648). The plan text names a planning file that is kept in the private project files, not here. Looked for and did not find: any Regulation S-P wording written into a page or a rule (DW-391 states a reading and asks for confirmation); a figure above 60 written as a rule; a baseline change. What to check: in `PEDAGOGY.md` §4, the core minutes row quotes you three times; if "Session 5 about 50" is not what you want, say the figure.

## Departures from plan

- `LESSON-DESIGN.md`: the plan moved only the source table out. The additions took the file to 3,198 words, so the three worked examples moved too and the Engineering paragraph was shortened (D-636).
- `docs/design/WHY.md` is 1,487 words where the plan said about 900 (D-638).
- Three plan items were left undone because the files were already right (D-640): the skill-root wording and "0.1 and 1 Doyle" in `MAINTAINING.md`, and the console fence line in `CLAUDE.md`, which was only clarified.
- Spelling: `DESIGN.md`, `LESSON-DESIGN.md` and `REFERENCE.md` were brought to American spelling as well as `README.md`. `PEDAGOGY.md`, `MAINTAINING.md` and `EDITORIAL.md` still hold British spellings, and B8 now says each guidance file changes when next edited (D-633).
- After the review: the switch rule was moved out of the in-frame list and scoped to the page's controls; "by its own control or the reset arrow" was added to the steering sentence; DW-209 and DW-377 each gained a dated note; the two tests refuse an unknown word. A DW-390 row was added and then folded into DW-377, so that number is unused in the register's final state.
- `MAINTAINING.md` still says "thirteen pages" for the style fence count; not checked, not changed.

## Rejected options

Carried from `plan.md`: writing the cohesion check into the rule files before the instructor has seen it; setting core minutes or opening scenes here; changing spelling on the five lesson pages now; extending `test-tryit` and `test-picker` now. Added during the build: editing `PEDAGOGY.md` section 1 or 4 for the no-comparison sections (the instructor's file, and not in the plan); editing the committed plan to tidy its wording.

## Flags

### Blocking
None. The one blocking flag was answered on 2026-12-29: the instructor chose to add the exception to `PEDAGOGY.md`, and it is in §3.15 and the §4 Scenes row as version 3.6 (D-641, `plan-pedagogy-exception.md`). The flag as it was put:
- **`PEDAGOGY.md` still requires a familiar thing and a steerable scene in every core section, and six of your Accepted sections have neither.** `PEDAGOGY.md` 3.15 says "Every core section ties one AI idea to one familiar thing", and its section 4 table says "One steerable scene per core section". You chose "No comparison" for six sections (Session 0.1 new chat, projects and skills; Session 4 firm policy; Session 5 retirement and eight moments). `LESSON-DESIGN.md` and `DESIGN.md` now carry the exception, but PEDAGOGY outranks both, so a builder following precedence would reject those six. Options: add the same exception to PEDAGOGY 3.15 and section 4 (recommended; it matches what you chose), or give the six sections a comparison after all. This blocks building those six sections, not the planning.

### Non-blocking
- **Whether the reset arrow counts as "can be undone".** See "What to watch for". My reading is yes; it is recorded as my reading in D-632.
- **Whether "no switches" covers scenes.** See "What to watch for". Scoped to page controls for now (D-635).
- **The opening scene of each lesson.** `ANALOGIES.md` says it is one of the lesson's Accepted rows moved to the top. DW-388 now asks which row, not for three new things.
- **The lesson-builder skill** still knows the 25 December design only (DW-385). Its update is written and waits on how you want it applied.
- **Session 1's sign-off** is still open. Nothing here records one.
- Pre-existing, out of scope: `validate_dom.js` fails Sessions 0.1 and 4 in static mode when jsdom is absent (`#clientFacts`, `#mfLine`); MAINTAINING names the second (DW-333) and not the first.

## Next session should

1. Read this file, then `docs/design/WHY.md` and `docs/deferred-work.md`, "Start here".
2. Take the non-blocking flags to the instructor if they are still unanswered.
3. Not merge. The branch is pushed and waits for the instructor's word. To undo after a merge, revert the merge commit with `git revert -m 1`; before a merge, nothing needs undoing.
