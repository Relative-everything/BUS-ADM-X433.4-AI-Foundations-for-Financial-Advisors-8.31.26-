# Changelog

Every substantive revision to the course materials, newest first.

Each entry corresponds to one or more commits. For the exact character-level
diff of any change, see the
[commit history](https://github.com/Relative-everything/BUS-ADM-X433.4-AI-Foundations-for-Financial-Advisors-8.31.26-/commits/main) on GitHub.

Format: `## YYYY-MM-DD` with changes grouped by session.

---

## 2027-01-02 · Session 2 is rebuilt on six things you already know

Records in `docs/changes/2027-01-02-session-2-build/`; decisions D-652 to D-667; DW-327 and DW-345 closed, DW-392 to DW-395
opened. The files before this work are at commit `5ce2b20`.

### Session 2

- Six scenes carry the core, each worked by hand: four pharmacy bottles, one with someone else's name; a stranger sent across
  town with your directions; a vacation somebody else booked; a child sent to the corner store with a note; four checks at a
  boarding gate; and two flat packs with two manuals. They replace the train and the sieves.
- Anita's question is answered in four pieces across the core: the rules, the number, the assignment and the check.
- The seven planning steps are recalled from memory at the start of section 03 and again at the close.
- Citations get a fourth check: does it fit this client?
- Five sections end in a Try it out. Every answer that can be wrong, in the core and in the ten advanced sections, shows right or
  wrong on itself, with the reason behind an "i". Every activity and scene has a reset.
- The page takes Session 1's look, Class view and version picker. It runs 80, 132 or 139 minutes.
- The last activity drafts three headings of the learner's own Final Project.
- Text taken off the page is kept in `docs/content-bank/session-2.md`.

### Session 1

- The lesson closes on a question that leads into Session 2.

### Reading cards, Sessions 1 to 3

- Each card carries the 2027 list: one video, named pages, and one question to read for on each item.

### Repository

- `test-marks`, `test-reset`, `test-lesson-scenes`, `test-picker`, `test-tryit` and the outline test now play Session 2 too. A new
  test, `test-class-view`, fails when words take the color of what they stand on.
- `PEDAGOGY.md` is 3.8: one entry, on readings. `SOURCES.md` drops four pulls Session 2 no longer makes.

## 2027-01-01 · The public records describe the class, never one student

Records in `docs/changes/2027-01-01-student-privacy/`; decisions D-649 to D-651; DW-372 closed. No lesson page changed.
The files before this work are at commit `b289bff`.

### Repository

- Audits, plans and notes from Fall 2026 now carry whole-class findings only. Scores, counts and findings are unchanged.
- One dated note-taker demonstration file left `instructor-notes/`. Nothing in the current Session 3 plan uses it.
- `PEDAGOGY.md` has three small wording changes in its Fall 2026 evidence and one in the list of retired ideas. No rule changed.

## 2026-12-29 · The guidance files agree with the December design

Records in `docs/changes/2026-12-29-design-alignment/`; decisions D-632 to D-648; new open items DW-385 to DW-391. No lesson
page, scene, word cap or figure changed. The files before this work are at commit `b035723`.

### Guidance

- New `docs/design/WHY.md`: the reason for each December design choice, in the instructor's words, with what it replaced,
  where the rule lives and how far it reaches.
- `LESSON-DESIGN.md` 1.3. A tap or a pick counts as steering when each one changes what the learner is watching and can be
  undone. A section may have no comparison where the instructor chose none. Written into this file: no sound yet,
  no toggle switch to add or take out a section, "Leave out:" beside the tick. Its worked examples and source table moved to
  `docs/design/lesson-design-sources.md`, unchanged, so the file is back under its 3,000-word limit.
- `PEDAGOGY.md` 3.5: stale lines corrected, and one exception added (one fresh reviewer). Then 3.6, on the instructor's word: a section
  marked No comparison carries a plain graphic or a live demonstration in place of the scene. The case page row is marked retired, section 9.6 is
  retitled, one fresh reviewer is allowed, and the 29 December additions have a version row.
- `PEDAGOGY.md` 3.7, from the instructor's planning answers: the look-back questions follow the whole opening module, and
  core minutes are restated (near 60 as the aim, a longer core that holds together over a shallow 60, round tens).
- Spelling is American, in `EDITORIAL.md` B8. Sessions 0.1 and 2 to 5 change when each is rebuilt.
- `docs/design/meridian/REFERENCE.md` gains "A page, in order" and a run-sheet step. A scene marked Accepted or Built is
  settled; three choices are for a scene that has none.
- Smaller corrections in `CLAUDE.md`, `README.md`, `MAINTAINING.md`, `DESIGN.md` and the "Start here" note.

### Repository

- `scripts/test-marks.mjs` and `scripts/test-lesson-scenes.mjs` take a lesson name and fail on a lesson they hold nothing
  for. Session 1's results are unchanged: 2,476 and 373 checks.

## 2026-12-29 · A brand new Google key gets an answer in Sessions 1 and 4

Records in `docs/changes/2026-12-29-new-google-keys/`; decisions D-628 to D-631; new open item DW-384. The pages before this
work are at commit `f4fad06`.

### Sessions 1 and 4, the live-model box

- A Google key now connects to Gemini 3.5 Flash-Lite. The box used to pick Gemini 2.5 Flash whenever Google listed it, but
  since 18 September 2026 Google lets only earlier users call the 2.5 models, so a new key could connect and then fail.
- If Google refuses the chosen model, the box moves once to the next one, sends the prompt again and says so.
- A key that is too new to work says to wait a minute and connect again.
- Models that think before they answer get enough room to finish.
- In Session 1's Appendix A6, a changed temperature goes to an older Gemini model that still takes one, named on the row.
- The Claude key and the captured outputs work as before.

### Repository

- `scripts/test_live_console.js` has 30 new checks for a new Google key. Google's replies are mocked; a real key is still to
  be tried (DW-384).

---

## 2026-12-29 · Session 1 brought to a standard the other lessons can copy

Records in `docs/changes/2026-12-29-golden-reference/`; decisions D-615 to D-627; closes DW-362 and DW-371; new open items
DW-379 to DW-383. The pages before this work are at commit `cd4d847`.

### Session 1

- The closing key no longer blames chance alone for a wrong answer. It gives two causes: the model scores what is likely and
  nothing checks it, and the sampler draws, so a second run can differ. The birthday result and the self-check say the same.
- The large line in section 03 reads "A model graded like this exam learns to guess."
- The river's line follows the slider and asks you to try the other end. The canoe has an ending for each of three routes.
  The shelf names the object you tapped. The car says "federal estate tax".
- The first slider is on the first screen of a 1366 x 768 laptop. The title is one line, and the live-model box moved to
  section 03, where it is used.
- As each scene opens, its labels no longer cover each other in the hotel, the car or the exam hall at seven measured widths
  from 390 to 1366 px, with the words under a scene open or shut. A finished scene and Class view were checked by eye only.
- The postcard takes one gesture: tap a line to black it out, tap again to undo. Whatever is not blacked out goes out.
- The discussion opens one step at a time: position, defense, complication, second vote.
- Section 01's result leads with the worked bill. The list of all eight facts is in a fold.
- Each "Try it out" line asks its own question. The postcard strip asks which detail gives her away, and the shelf strip has
  a second prompt.
- Six fallback answers are now real: Claude Opus 5.6, run once on 29 December 2026 in a coding tool, and labelled as that.
  The desk lamp's is still illustrative.
- The minutes count the live steps: core 71, standard 104, advanced 113.
- American spelling in what a learner reads; "1 point", not "1.0 point".
- A live birthday run that declines is reported as declining. The canoe no longer credits you with a turn the current took.

### Repository

- New: `docs/design/meridian/REFERENCE.md` (the parts of a section, thirteen rules learned on Session 1, the sign-off list)
  and `section-starter.html` beside it, one wired section to copy.
- New check in the gate: `scripts/test-reference.mjs`. It failed 50 of 140 on the old page and passes 160 of 160 now.
- A scene chooses its layout by its own width, not the window's (`frame.js`, `frame.css`).

---

## 2026-12-29 · The records match the finished work

Records in `docs/changes/2026-12-29-merge-readiness/`; decisions D-612 to D-614. No lesson page changed.

### Repository

- `ANALOGIES.md` lists the scenes the instructor chose for all 30 sections of the setup page and Sessions 2 to 5, in place of the old proposals.
- `docs/deferred-work.md` has 13 new rows for items that had none, DW-366 to DW-378; one is already closed. Each lesson's rebuild row names its scenes.
- `README.md` says that a confidence tag opens its source.

## 2026-12-29 · A register of why each Try it out is there

Records in `docs/changes/2026-12-29-try-it-out-register/`; decisions D-605 to D-611. No lesson page changed.

### Repository

- New file `TRY-IT-OUT.md`, beside `ANALOGIES.md`. One row for each Try it out in all six lessons: what it tests, the question
  before the prompt, the question after it, why that prompt was chosen, the sources the reason rests on, and how well each
  source was read. 8 rows are built (Session 1); 30 are drafts or proposals for the lessons not yet rebuilt (26 and 4).
- Each row has a "Last run" date for a run on a signed-in Claude. Every one says "never" today.
- The register holds no prompt. The page keeps the only copy.
- Eight sources were added to `SOURCES.md` for it. None is cited on a lesson page, so no footer changed.
- A new check, `scripts/verify-tryit-register.mjs`, is in the gate. It fails when a strip has no row, a row names a strip that
  is not on the page, a source does not exist, or a reason runs past 40 words.
- Two open items: nobody has confirmed that a saved instruction applies in an incognito chat, which Session 1's desk lamp
  step relies on (DW-364), and some sources were read only in part (DW-365).

## 2026-12-29 · Session 1: click the trunk to shut it, click it again for the answers

Records in `docs/changes/2026-12-29-trunk-scene/`; decisions D-601 to D-604. The pages before this work are at commit `67a7166`.

### Session 1

- "What a Summary Leaves on the Curb" has no slider now. Load three boxes and a sign on the trunk says "Click the trunk to
  shut it". Shut, it says "Click the trunk to open it". Any part of the trunk works, and so does the keyboard.
- It opens with the answers. The three loaded boxes are marked as before, and a box left on the curb that sets the tax bill is
  now marked "Missed", with its reason behind the "i". Before, the marks appeared only after sliding to Shut and back to Open,
  and nothing on the page said so.
- With all three right, the line under the scene points to the IRA form still on the curb.
- The labels in the trunk no longer cover each other.
- A fourth box is answered: "The trunk is full", and how to swap. It used to do nothing.
- Where the browser cannot draw the scene, the eight boxes now sit in rows. They used to lie on top of one another.
- The run sheet says when to click.

## 2026-12-29 · All six lessons: a confidence tag opens its source

Records in `docs/changes/2026-12-29-source-links/`; decisions D-596 to D-600; open item DW-363. The pages before this work are
at commit `6601f31`.

### All sessions

- Click an H, M or L tag and the Sources panel opens at the source behind it, highlighted, with its web link. "Back to the
  tag" returns to the sentence. Enter does the same from the keyboard, and it works in class view.
- The links are made from the key each tag already carries, so none is typed by hand and a rebuilt lesson keeps them.
- A tag with no source stays a plain label. Only the samples in the legends have none.
- New check, `scripts/test-source-links.mjs`, in the pre-push gate: it clicks every tag in every lesson at three widths.

### Session 2

- The definitions of zero-shot, one-shot and few-shot in Appendix B6 now name their paper in the source list (Brown and
  others, 2020). It was read on 29 December 2026, so both tags go from M to H.

## 2026-12-29 · Session 1: a "Try it out in Claude" under every scene

Records in `docs/changes/2026-12-29-try-it-out/`; decisions D-580 to D-595; open items DW-360 to DW-362. The pages before
this work are at commit `acad0df`.

### Session 1

- Each of the eight scenes is now followed by one closed line, "Try it out in Claude". Opened, it has three steps: predict
  what Claude will do, send one short prompt in your own Claude tab, and check the answer against what the scene taught.
  A Copy button and a link to a new chat do the carrying. The page sends nothing and asks for no key.
- No prompt holds the client's name or anything she told in confidence. Each strip has a reset arrow and a fallback
  example for a stalled run, labelled as illustrative.
- Four lines came off the page so the words in view stay under 1,800 (1,799). They are in `docs/content-bank/session-1.md`.
- Fixed: after scrolling part-way down a scene, the bar at its foot covered the scene's slider. The scene now holds still
  under the top bar only while its drawer is open. New check, `scripts/test-frame-scroll.mjs`.
- The page still says 60 core minutes. With the live steps the core runs about 71; the run sheet carries the clock.

### All sessions

- New rule: every core section with a scene ends in Claude (`PEDAGOGY.md` 3.18; `LESSON-DESIGN.md` 1.2, section 4). A
  scene that leaves no question to put to Claude is a game.
- The run sheets of Sessions 2 to 5 each gain a "Live Claude" table of prompts to run from the instructor's own tab until
  the lesson is rebuilt. None has been run on a signed-in Claude yet (DW-360).
- New check, `scripts/test-tryit.mjs`, in the pre-push gate.

## 2026-12-29 · Sessions 1 and 2: the core lesson answers the client

Records in `docs/changes/2026-12-29-client-solved-by-core/`; decisions D-560 to D-566. The pages before this work are at
commit `574bd0f`. Sessions 3, 5 and 4 follow once these two have been played.

### Session 2

- Anita's question, how much to move to a Roth account this year, is now answered in four steps: the rules (01), the number
  (02), the assignment (04) and the check (05). A small strip at the end of each of those sections shows which are done.
- The prompt workshop builds one prompt for her question. Raising each of the five parts changes what comes back: no number,
  an opinion, a wrong figure from memory, then $38,025 with a sum that can be checked. The results are worked out on the
  page and labelled so; no model runs. The three practice inputs it replaces are in `docs/content-bank/session-2.md`.
- The delegation task hands over the table and the draft email, with the recommendation left blank. One line of the report
  hides that the tool filled it in.
- The full answer moved from section 01 to the end of section 05, after the citations
  and the three IRS figures behind the table are checked.
- Her file no longer lists a Roth balance, which no step used, and says the traditional IRA is all pre-tax.

### Session 1

- The closing check asks for Frances's answer first, then what a model's version of it could not settle, and why.

### Rules and checks

- PEDAGOGY 5.8: two to four core sections each give one piece of the client's answer. A client has 8 to 10 lines.
- `test-clients.mjs` works out the workshop's table, its wrong figure and the order of the steps, and fails if the first
  section gives the answer away.
- Added from the IRS: the end of the 10% bracket for 2027, and how traditional and Roth withdrawals are taxed.

## 2026-12-29 · Session 1's versions and appendix, always in reach

Records in `docs/changes/2026-12-28-version-picker/`; decisions D-540 to D-549. The page before this work is at commit
`1f08580`. Sessions 2 to 5 are unchanged.

### Session 1

- Core, Standard and Advanced stay in the top bar, each with its minutes: 60, 93 and 102. They were a row more than three
  screens down the page. On a phone or a narrow window, one button shows the version in use and opens the choice.
- A new Appendix button opens a panel that lists the ten optional sections under the core section each one follows, with an
  Add button for each. One section can now be added on its own, and its card turns green. The panel adds up the minutes.
- The ten can be dragged into another order, or under another core section, by the three lines at the left of each. The lesson
  and the outline follow at once, and "Reset order" puts them back. A reload also brings back the first order.
- Every appendix section has a head that says it is optional and how long it takes, and a "Take out" button.
- The appendix can also be opened from the outline and from a "Go further" row at the end. The closed row in the middle of
  the lesson and the three time tiles are gone; the minutes are in the bar.
- With Terms and sources open on a laptop, the scenes are no longer cut off at the left: the outline steps aside while
  that panel is open.
- No section was rewritten, moved, added or cut.

### Rules and checks

- New check, `scripts/test-picker.mjs`: every button, switch, link and "Take out", at desktop and phone width.

## 2026-12-28 · Session 1 shows right, wrong and why

Records in `docs/changes/2026-12-28-right-wrong-and-why/`; decisions D-506 to D-516. The page before this work is at
commit `c8d9a65`.

### Session 1

- Every activity with a possible wrong answer now marks the answer itself: green for right, red for wrong, amber for "works,
  with a catch". A small "i" on each mark opens the reason. Right answers have one too.
- Marks appear only after an answer is locked or a scene is finished. Moving something clears them, except on the postcard,
  where a line you turn over after the lock is marked again.
- The hotel marks each of the four belongings at morning, for all twenty places they can be left.
- The river, the car, the canoe, the postcard, the desk lamp and the shelf mark their answers in the scene.
- Reasons that used to print under a question sit behind the "i". The sums, tables and charts stay in view.
- "Show the key without answering" marks the right answers and nothing else.
- The vote on telling the client, the curtain and the closing answer are not marked: they are opinions, or marked by the learner.

### Rules and checks

- `LESSON-DESIGN.md` 1.1: if an answer can be wrong, the answer says so, and says why behind an "i".
- New check, `scripts/test-marks.mjs`: it answers every activity wrongly and rightly, at desktop and phone width.

## 2026-12-28 · A new client in every session

Records in `docs/changes/2026-12-28-short-client-cases/`; decisions D-521 to D-539. The site before this work is at
commit `c8d9a65`.

### Every lesson

- The Cole family is gone from the site. Each session has its own client, in ten lines, with one question. The client
  comes after the opening scene, inside the lesson, and there is nothing to read before class.
- The button at the top right opens the client, the terms and the sources beside the page.
- The scenes, the sections, the minutes and the word limits are unchanged.
- Examples written for a page say so. The real runs are still to be made (DW-338).

### Session 2: Anita Rao, "Should I move some to Roth this year?"

- $38,025 fits in the 12% bracket in 2027, and costs $4,563. The email that says her withdrawals begin at 73 is wrong for
  her: they begin at 75.

### Session 3: Dana Ruiz, "Which one do I pay off first?"

- The card, at 26%. An old letter in her file says 12%, and the page's own search ranks that letter first.

### Session 4: Luis Ortega, "What would you do?"

- Three ways out of a business, with different prices and different costs to him and his family. No answer is marked right.

### Session 5: Ellen and James Park, "Do we have enough?"

- Yes, with little to spare: their savings last 25 years if they only match inflation, and about 34 if they beat it by 2%.
- New source: the statute behind what a survivor keeps of two Social Security benefits.

### Session 0.1 and the home page

- The setup page's examples name Session 1's client. The home page lists the five clients and their questions, and the
  links to the case pages are gone.

### Repository

- Removed: `CASE.md`, `cases/case-2.html` to `case-5.html`, and the scripts that served them.
- New: `scripts/build-clients.mjs`. `scripts/test-clients.mjs` now covers all five clients and fails if any served page
  names the old family.
- PEDAGOGY 3.2, EDITORIAL, MAINTAINING, README and the notes follow. Register: DW-240, DW-248, DW-257, DW-335 and DW-336
  closed, DW-338 opened.

## 2026-12-28 · Session 1, with one client, a new look and a way back

Records in `docs/changes/2026-12-28-session-1-exemplar/`; decisions D-493 to D-505. The page before this work is at
commit `eb2ca54`.

### Session 1

- One client, one question. Frances Doyle is 74 and has $40 million: what will the tax bill be, and can she shrink
  it? Her whole file is ten lines, after the opening scene of its section. The Cole family is gone from this lesson.
- A new look for everything outside the scenes: one width, one typeface, and one question panel used by every activity.
- **Class view**, a button in the top bar: larger type and fewer words, for a shared screen.
- A circular arrow on every scene and every activity takes it back to the start, before or after an answer. Undo
  brings back typed words.
- Scenes never lock. The canoe, the postcard and the car stay in your hands after you answer.
- Scene labels are larger, and none overlap on a phone.
- "Terms and sources" opens beside the lesson. The family facts and the map are gone from it.
- New sources: the 2027 estate, gift and standard deduction figures, the estate tax rate, the law before 2026, and which
  paper decides who gets an IRA.

### Case 1

- The page is retired; its client is replaced by the ten lines in Session 1. Cases 2 to 5 are unchanged.

### Repository

- New: `CLIENTS.md`, the lesson kit (`docs/design/meridian/assets/lesson-kit.*`), and three scripts:
  `build-lesson-kit.mjs`, `test-clients.mjs` and `test-reset.mjs`.
- Rules changed: scenes never lock, one client for each session, a reset on everything, one page with an optional
  Class view, and no class records in the repository.
- The instructor notes and polls for Session 1 use the new client.

## 2026-12-28 · Repository cleanup before the 2027 build

Records in `docs/changes/2026-12-28-repo-cleanup/`; decisions D-489 to D-492. No lesson, case page or hub page
changed, and nothing was deleted from the history: the state before this work is commit `d7ec04a`.

### Repository

- The bibliography, the data-pull register and the source verification queue are regenerated. They had fallen
  behind `SOURCES.md` (174 works listed, 184 actual), and their check now runs with the others.
- The deferred-work list holds open rows only, 36 of them, each with an owner and a status. Nine rows closed on
  evidence, one merged into another, and one opened. Its old status blocks moved whole to
  `docs/deferred-work-history.md`.
- The lesson-builder skill has fixed the six problems this repository was waiting on, so a failed line from its
  validators now means a real fault.
- The maintenance guide and the term-start checklist say what is true today.

### Decisions

- Session 4: the breach clock's answer key is confirmed by the instructor. Event 1 or event 2 is accepted as the
  start of the firm's 30 days (D-431). The page already read this way.

## 2026-12-25 · Session 1, rebuilt around things you already know

Records in `docs/changes/2026-12-25-teach-by-analogy/`; decisions D-479 to D-488. Each AI idea in Session 1
is now a familiar thing you move by hand: change it, and see what the model does. Under each scene is
something to lift, with the explanation inside. Keys, sources and minutes are unchanged.

### Session 1

- Opens with a river: make 100 answers agree, then see what a source does.
- A hotel stay for what a new chat still has; one car to pack for what a summary leaves out.
- The river again, from a canoe: six words, one fork at a time.
- An exam hall: change what a wrong answer costs and watch the hands go down. It replaces the confidence dial.
- A postcard for what you type into a tool, a desk lamp for what the model can see.
- A stage curtain for what you would tell a client, and a shelf that matches the day's objects to its ideas.
- About half as many words in view. What came off the page is kept in `docs/content-bank/session-1.md`.
- The four opening questions and the five account settings show one at a time.

### How lessons are designed

- New `LESSON-DESIGN.md` and `ANALOGIES.md`; `PEDAGOGY.md` is version 3.0.
- A check now stops a scene from being removed, and a page from filling back up with words.
- The other five lessons are planned scene by scene, one register row each (DW-327 to DW-331).

## 2026-12-25 · Twelve sections you work with your hands instead of reading

Records in `docs/changes/2026-12-25-picture-first/`; decisions D-470 to D-478. In each one you commit to
an answer first, then the picture shows what it does. All work by touch, mouse or keyboard, and hold still
if your device asks for less motion. Keys, sources and minutes are unchanged; explanations moved into folds.

### All sessions

- **Two more hands-on pictures in every lesson**, twelve in all, in place of tick lists, sorts and sliders.
- **Those twelve sections show about 40% fewer words** when they open.

### Session 0.1

- Connectors: tap the drawers a login opens, then turn the key.
- Memory: roll four chats through two trays and see which copies stay, even after a delete.

### Session 1

- Turn a dial to look for the point where "I don't know" beats a guess.
- Black out the confidential lines on an intake page before it goes into a tool.

### Session 2

- Set a signal at each of the seven planning steps, then run the train.
- Drop four citations through four sieves and see which check stops each.

### Session 3

- Pull a line across 100 answers to say how many are unsupported even with sources attached.
- Fit three filters in a pipe and watch which of seven note-taker faults reach the file.

### Session 4

- Load six records into a machine that stops at the first part it cannot use.
- Tug six policy clauses: two hold, four come loose.

### Session 5

- Pull the retired model out of a five-gear workflow, then fit the replacement.
- Set the finish line for a developer with AI, then watch the measured race.

## 2026-12-25 · One thing to turn, stretch or cut in every lesson; shorter pages; 62 open decisions applied

Records in `docs/changes/2026-12-25-audit-and-deferred-work/`; decisions D-384 to D-469; register rows
DW-319 to DW-321 opened and 80 closed.

### All sessions and case pages

- **Every lesson has one signature interaction**, drawn on the page and worked by touch, mouse or
  keyboard. You commit to an answer first, then see what it does.
- **Less to read.** The words on screen fall about 8% across the six lessons. Long source notes fold
  under "Sources and notes", and every citation is kept.
- **Appendices are numbered in the order you meet them** on Sessions 2, 4 and 5.
- **Shift+U hides at one width** (under 860 px) on every page, and case pages have it too.
- **Openers say what to do if you have done the case page already**: answer again from memory.
- **Every lesson's top bar links to the course home.**

### Session 0.1

- Lift the layers to see what sits in front of a new chat, in four kinds of chat.
- What a usage credit is now has a source.

### Session 1 and Case 1

- Retitled "Prediction, Confident Errors, and What Never Enters a Tool".
- Turn a landscape of next words and temperatures: no temperature puts the true name first.
- The vendor-definition question has a key: two Cole documents fall outside the policy, one inside.
- Case 1 has a glossary, and its summary's second unsupported sentence is marked.
- The fiduciary duty, the Medicare surcharge and the age-75 rule each cite their source.

### Session 2 and Case 2

- Stretch a box of tokens, price and tries: its volume is the bill.
- The Roth conversion email's claims B and C are closed with the statute, Notice 2010-84 and the
  Illinois publication.

### Session 3 and Case 3

- Tilt a map to find each passage's date. A date floor fixes this question and drops the 2009
  beneficiary form.
- What must be written down now rests on Rule 204-2 and the SEC's proposal of 10 December 2026.
- One recall question now reaches back to Session 1.

### Session 4 and Case 4

- Turn an email edge-on to find the instruction hidden behind it.
- The breach clock accepts the cautious start as well as the latest one, and says why.
- Colorado's act carries its exceptions. Three vendor settings are in the facts registry.
- The EU marking rule carries its transition date for systems already on the market.
- One recall question now reaches back to Session 2.

### Session 5 and Case 5

- Cut a block of 160 test results by round or by check: 92% pass, and all 13 failures are one check.
- The design board has six choices, and three slots stay empty. The empty slots no longer give
  themselves away.
- A learner working alone gets a 12-minute version of the discussion.

### Case facts, hub and instructor material

- **Correction:** the room left in the 24% bracket is $166,780, measured from ordinary income. The
  $4,100 of qualified dividends is taxed at its own rate on top.
- The hub's Case facts strip stays visible on tablets, and two session cards name what their
  opening questions cover.
- The four printed handouts are generated from their text and checked before each push.
- PEDAGOGY 2.2: breaks, minutes held back, one task per section, two pages with a live console.

## 2026-12-12 · Every lesson and case page rebuilt for the 2027 term: you commit to an answer, then see the key

Records in `docs/changes/2026-12-07-semester-overhaul/`; decisions D-157 to D-383; register rows
DW-218 and DW-224 to DW-318. This is a summary; a page-by-page draft is in that folder
(`changelog-draft.md`).

### All sessions and case pages

- **One way to answer, everywhere.** Every task asks you to commit to an answer first; the key
  opens only after you do, or when you choose to show it, and the page says which happened.
  Shift+U shows every key on a page at once.
- **Sessions 1 to 5 each open with four multiple-choice recall questions** on what came before.
- **Core time fits the plan.** Each session's core is about 60 minutes (Session 5 about 45),
  measured from the words on the page and each task's stated time; secondary material moved into
  closed panels or the appendix, and nothing was deleted. Every minute chip and case total is
  reprinted at its measured figure.
- **Controls are easier to tap on a phone**: buttons, tabs and switches are at least 40 px tall on
  a 390 px screen, and wide tables and diagrams scroll inside their own box.
- **The depth bar works the same on Sessions 1, 2, 4 and 5** (Session 3 follows, DW-307): one filled button, a status line with the
  core and appendix minutes, and the remembered depth outlined while Core only is on.
- **Glossaries call back earlier terms** in a "From earlier sessions" block, in the words the
  earlier session used.
- **Models and prices are current**: Claude Fable 5.2 is the top tier on every model list,
  including the Case 2, 3 and 4 tables, with prices read from Anthropic's pricing page.
- **Facts and sources were re-read.** Every volatile figure is in the facts registry with a
  retrieval date; the record for SEC Rule 206(4)-7 now quotes the current eCFR text.

### Case facts and readings

- The Case facts panel's household map is drawn at full size, its tabs are 40 px tall on a phone,
  and its title reads in the same form on all twelve pages. The readings card's video label now
  says "watch in your own time".

### Hub, README and maintainer guide

- The hub's session cards describe each page's core, and its minute figures, README and
  `MAINTAINING.md` agree with the pages (DW-312 records the final re-read still owed).

---

## 2026-11-30 · Repository cleanup: stranded branch commits recorded; the changelog builder gains a check

Records in `docs/changes/2026-11-30-repo-cleanup/`; decisions D-154, D-155. No lesson, case or
hub page changes.

### Repository

- **Twelve commits on seven branches are now part of the history.** They were made after their
  pull requests merged, or on branches that never had one. A record-only merge keeps all twelve
  without changing any file, because newer work replaced each of them: the 2027 teaching aids, the
  register audited on 2026-10-27, and regenerated profiles. The merge commit lists each one.
- **The Fall 2026 Session 4 teaching aid**, headed "Monday 2026-09-28", is at commit `02bf9e2`.
  The file in `instructor-notes/` is the 2027 version.

### Tooling

- **`scripts/build-changelog.py --check`** now checks the served page against `CHANGELOG.md` and
  writes nothing. Before, it ignored the flag and rewrote the page.
- **Without the lesson-builder skill**, the builder keeps the page's existing styles instead of
  writing a page with none, and stops without writing when there are none to keep (D-155).
  `scripts/test-build-changelog.py` covers both.

### Corrections to earlier entries

The file's rule keeps old entries as written, so three corrections are recorded here.

- **PR #22 has no entry.** It merged as `98e9686` on 2026-09-10 and added
  `audit/SESSION-2-CONTENT-AUDIT-2026-09-09.md`, the Session 2 page audited against its own claims.
  Its drafted entry, commit `74691c1`, was made after the merge and is in the history only.
- **The 2026-09-18 entry** says PR #31 merged on 2026-09-19. It merged as `1c7c1e0` on 2026-09-18;
  PR #32, which carried that entry, merged on 2026-09-19.
- **The 2026-08-16 entry is above the 2026-08-17 entry**, out of the newest-first order. Both are
  left where they are.

---

## 2026-11-29 · Sources move to a tab in the side panel; bibliography sweep

Records in `docs/changes/2026-11-29-sources-tab/`; decisions D-152, D-153; register rows DW-222, DW-223.

### Every lesson and case page

- **The source list is now the Sources tab** of the Case facts panel, beside Facts, Map and
  (Session 1) Terms. It is no longer at the bottom of the page. Sessions 2 and 4 keep one footer
  sentence saying the Sources tab labels the citation invented for the §05 exercise.
- **Every source was checked on 2026-11-29.** Seven links now point at their moved or canonical
  addresses; 32 retrieval dates moved to 29 November where this build fetched the page; every
  record carries a dated audit line (`docs/changes/2026-11-29-sources-tab/ledger.md`).

### Session 4

- The Arup deepfake loss is cited to Fortune's report of 17 May 2024, with a link, in place of an
  FT article that could not be reached.

### Session 5

- The Vanguard Advisor's Alpha citation no longer carries a link: Vanguard removed the 2022 PDF.

---

## 2026-11-29 · Sessions 2 to 5 are taught from one tab; instructor captions reworded

Records in `docs/changes/2026-11-29-declutter/`; decision D-151.

### Sessions 2, 3, 4 and 5

- **The finished deliverable is inside each case opener**, as closed rows under the reveal, copied
  from the session's case page: the email and citation log (2), the filed task list and email (3),
  the file, the key, the vendor decision and the timeline (4), the one-pager and the maintenance
  log (5), each with what the advisor checked.
- The "Case N" button in the top bar and the "Open Case N" button above the commit are gone. One
  link to the case page follows the deliverable.

### Sessions 1, 2, 4 and 5

- Seven captions that described what the instructor does now read as plain labels, for example
  "Room tally for question 2 · counts from the poll".

---

## 2026-11-29 · Session 1 is taught from one tab (declutter, phase 3 pilot)

Records in `docs/changes/2026-11-29-declutter/`; decisions D-148 to D-150; `PEDAGOGY.md` v2.1.

### Session 1

- **The finished summary and letter are inside the case opener.** After the commit, the reveal
  shows three closed rows: Document 3A, Document 3B and what the advisor checked. They are copied
  from the Case 1 page by a new script, so the two cannot differ.
- **The opener no longer sends the room to another tab.** The "Open the case first" note, the
  "Case 1" button in the top bar and the "Open Case 1" button above the commit are gone. A link to
  the Case 1 page (how it was built, and the check) follows the deliverable.
- The case opener starts at 1,060 px (3,065 px before this work began).

### All sessions, the hub and the case pages

- **The Case facts button is a toggle**: press to open, press again to close.

---

## 2026-11-29 · The case facts open beside the lesson (declutter, phase 2 of 3)

Records in `docs/changes/2026-11-29-declutter/`; decisions D-145 and D-146.

### All sessions, the hub and the case pages

- **Case facts is a docked panel, not a dialog.** It opens on the right, under the bar. From
  1280 px the page makes room for it; on a narrower window it lies over the right edge. Nothing
  behind it is dimmed or blocked, and the lesson scrolls and works while it is open. The Map tab
  widens it so the two sheets can be read.
- **Close is at the top of the panel.** The Case facts button opens it; Close, or Escape pressed
  inside it, closes it.

### Session 1

- **The glossary is the panel's Terms tab** and no longer sits in the opening scroll. The case
  opener starts at 1,198 px, from 3,065 px before this work began.

---

## 2026-11-29 · Pages cleared of text about the repository and about their own mechanics (phase 1 of 3)

Branch `claude/dreamy-knuth-0hsgrt`; intent, spec, plan, gate records, word counts and handback in
`docs/changes/2026-11-29-declutter/`; decisions D-140 to D-144 in `docs/next-term/DECISIONS.md`.
1,826 words leave the 12 served pages (116,403 to 114,577, scripts and styles excluded). No section
body, interaction, source, chip or case fact changed. Phases 2 (case facts in a docked side panel)
and 3 (the finished deliverable inside the lesson's case opener) are register row DW-219.

### All sessions, the hub and the case pages

- **The case dialog no longer describes how it is built.** The paragraph naming `CASE.md` and two
  scripts is gone from all 12 dialogs; the new-tab copy keeps "Synthetic case, classroom anchor only".
  Three source lines say "the case file" where they named a file and its parts.
- **The footer stamp is a date and a link.** "Last updated 2026-11-29. What changed".
- **Footers are shorter.** The minute table sits in a closed "Minutes by section" row on the six
  lessons. The sentence about the final project leaves every footer, and the figures-move note joins
  the synthetic-case paragraph.

### Hub

- The "Bookmark this page" box is one sentence on the core and the appendix. The line about recorded
  revisions is gone; the stamp already links the changelog.

### Session 1

- The opening loses the two "Two ways through this session" paragraphs, the Shift+U line under the
  title and the figure-label legend (the footer carries the legend; the top bar labels Shift+U).

### Sessions 1 to 5

- **Appendix contents is one closed row placed after the case opener.** The case opener now starts
  970 to 1,400 px higher (Session 1: 3,065 to 1,669 px).

### Sessions 2, 3 and 4

- The two predicted-split paragraphs and the two "Instructor:" labels leave the pages. The instructor
  notes already carried fuller predicted splits and now say they are the only copy.

### Case pages 1 to 4

- Captured outputs show the model and the capture date; the prompt hash is on hover. Case 5 keeps
  its hashes, because filing the hash is what that case teaches.

---

## 2026-11-16 · The site restyled to the Meridian design system

Branch `claude/meridian-design-unification-6v4p7m`; plan, ledger and handback in
`docs/changes/2026-11-15-meridian-restyle/`; decisions D-122 to D-139 in
`docs/next-term/DECISIONS.md`. Presentation only: no word, figure, source, chip,
case fact or generated region changed on any page, which
`docs/design/meridian/content-freeze.mjs` checks against the commit the work
started from. Two script blocks changed by twelve colour values, listed below.

### All sessions, the hub and the case pages

- **One visual system on every page.** Navy ink and app bar, teal for the teaching
  voice and for done, amber for work-along, brick for caution; serif reading text
  at 18 px and interface text in the grotesque; eight type sizes and three corner
  radii. Labels are sentence case in the interface face, where many were monospace
  capitals. Evidence chips carry a dot whose fill shows the grade (full, half,
  empty) as well as the colour. Callouts are full tints with no side stripe.
- **One shared style source.** The pages held 5,698 style rules of their own
  beside the shared sheet. 416 repeated a shared rule exactly and are gone; 74
  varied one and were decided one by one; 202 that two or more pages shared moved
  into the shared sheet. 4,364 remain, and the values in them that are off the
  design's tokens fell from 2,238 to 137, each listed with its reason.
- **Legibility.** Text drawn below a 4.5:1 contrast ratio fell from 1,808 places
  to 55. Of those, 48 are states a page fades on purpose (a spent chip, an
  eliminated option) and 7 are text inside drawings that the check could not
  measure, listed with a screenshot each for a read by eye. No page scrolls
  sideways at 320 px; one case page and one lesson did before.
- **The shared style sheets live in this repository** (`docs/design/meridian/assets/`)
  until the lesson-builder skill is brought into line. MAINTAINING's *Shared
  styling* says how the sweep, the style check and this page's generator read them.

### Sessions 0.1 and 1 to 5

- **An outline replaces the dot rail.** A sidebar lists every section with its
  minutes and a check. A check is earned by committing an answer (locking a
  prediction, choosing an option, placing a card), never by opening a key, and
  never by Shift+U. It is held in memory for the sitting and clears on reload.
  Below 1100 px the outline is a drawer behind an Outline button. Nothing gates
  scrolling. Sessions 3 to 5, which float their controls, gained the app bar the
  other lessons have.

### Sessions 2 and 3

- **Two colours written by page scripts were corrected for contrast**, by
  instruction: the hollow mark on Session 2's unchosen rubric, checklist and brief
  buttons (the context grey, 2.18:1, now the muted text colour, 6.46:1) and the
  explanation line under Session 3's answer keys (3.71:1 on its tint, now 5.45:1).
  Six occurrences each; nothing else in either script changed.

### Pre-merge audit, 2026-11-19

- **Content compared before and after, two more ways.** The source of every page
  is byte-identical to the version before the restyle once CSS, inline styles, the
  footer date and the outline's own additions are set aside. Opened in a browser,
  both versions show the same text, the same things visible and hidden, the same
  controls and the same drawings, on all twelve pages
  (`docs/changes/2026-11-15-meridian-restyle/audit-2026-11-19.md`).
- **Sessions 2, 4 and 5: label sizes inside drawings put back.** The restyle had
  enlarged the text inside SVG figures along with everything else, and on Session 5
  and Session 2 labels overlapped or ran off their figures. A size inside a drawing
  is in the drawing's own units, so 294 such rules have their original size again.
  Labels outside a figure: 18 before the fix, none after.
- **Every control on every page used on both versions.** The old page and the new
  one were opened side by side and given the same 3,670 inputs (2,842 real clicks,
  116 fields typed into, the rest key presses), core and full appendix depth, at
  desktop and phone width. After every step the two were compared and agreed.
  Focus rings, the outline by keyboard, and what prints were checked the same way.

### Repository

- New in `scripts/`: `build-outline.mjs`, with `--check` in the gate.
  `verify-style.mjs` and `build-changelog.py` pass the repository's style sheets to
  the sweep. New in `docs/design/meridian/`: `ui-audit.mjs`, `style-snapshot.mjs`,
  `consolidate.mjs`, `restyle-local.py`, `contrast-check.mjs`, `test-outline.mjs`,
  and from the audit `source-audit.py`, `render-audit.mjs`, `layout-audit.mjs`,
  `commit-map-audit.mjs`, `restore-svg-sizes.mjs`, `interaction-audit.mjs`,
  `keyboard-print-audit.mjs`.
- `content-freeze.mjs` pairs each generated region with its own end marker; it had
  paired a one-line region with the next region's.
- Register: DW-210 closed; DW-209 open for the skill; DW-212 to DW-217 opened.

---

## 2026-11-15 · Duplicate colour-token blocks removed from six pages

Branch `claude/adoring-cannon-g71l1a`; handback in
`docs/changes/2026-11-15-local-token-blocks/`; decisions D-117 to D-121 in
`docs/next-term/DECISIONS.md`. No page looks different. This is the first step of
a restyle that is still a draft outside this repository: the shared style sheet
could not change a colour on these pages until the copies were gone.

### All sessions and the hub

- **The hub and Sessions 1 to 5 no longer repeat the thirteen colour tokens after
  the style fence.** Each page declared them twice, once in the fence and once in
  its own CSS with identical values. The second copy is removed, so the fence is
  the only declaration and a swept change to `tokens.css` now reaches these pages.
  Session 0.1 never had a copy. The five case pages declare seven tokens of their
  own, which are not duplicates and stay.
- **Session 2's four chart tokens** stay in the page, and three of them now read
  the fence tokens (`--plot` from `--on`, `--plot2` from `--warn`, `--plot3` from
  `--gold`) instead of repeating their values. `--plot4` keeps its own blue.

### Tooling

- `scripts/build-changelog.py` no longer writes the same thirteen tokens into the
  changelog page, which carries the fence like every other page.
- MAINTAINING's *Shared styling* states the rule: page-local CSS does not redefine
  a fence token.

### The restyle, prepared and not applied

- **`docs/design/meridian/` is new.** It holds the design rules for the restyle
  (working name Meridian), the drafted style sheets and outline script, a
  migration plan, a kickoff prompt for the session that will do the work, and a
  content-freeze check. No served page reads anything in it.
- **The content-freeze check** compares each served page with the same page at a
  git ref and fails if a word of text, a script, an attribute other than `class`
  and `style`, or a generated region other than the style fence has changed. It
  exists so that the restyle can be shown to have changed presentation only.
- The drafts were compared with the installed skill: its three style sheets are
  what the pages carry today, so the drafts apply to the skill without conflict.

### Open

- DW-209: the restyled shared style sheet is drafted, in `docs/design/meridian/`, and not yet applied.
- DW-210: page-local rules that repeat a fence selector, 2 to 221 per page.
- DW-211: `verify-migration` can fail on a screenshot left by an earlier gate run.
## 2026-11-14 · Facts and sources refreshed against live pages

Branch `claude/kind-heisenberg-k8wote`; handback in
`docs/changes/2026-11-14-facts-refresh/`; decisions D-100 to D-106 in
`docs/next-term/DECISIONS.md`. The instruction was a full refresh audit of every
claimed fact and source and of the deferred-work register, then to apply the fixes
that are quantifiably wrong. Of 49 FACTS records, 28 held, 16 had gone stale, 2 were
wrong in part and 3 were only partly confirmable. Anthropic pages were fetched and
read in full; nine other publishers were read once a personal environment allowed
their hosts; everything else is recorded as search-result evidence in the register.

### Sessions 0.1, 1 and 2

- **Claude Fable 5.2 is the top tier.** Released 9 November 2026 at $8 in and $40 out
  per million tokens. The Session 0.1 model-picker check, the Session 1 tier table,
  token-cost strip, practice-cost comparison, document pass and account builder, and
  the Session 2 cost estimator and retrieval bridge now name Fable 5.2 at that price.
- **The $200 plan is Ultra.** Max is the single $100 plan; "Max 5x" and "Max 20x" are no
  longer plan names. The plan menus on Sessions 0.1 and 1, the Figures on File row and
  the subscriptions paragraph say so.
- **The Session 1 document pass priced Haiku 5.5 at the wrong rate.** The pass sends
  108,000 input tokens, which is over the 100K threshold the same section describes.
  The floor is $0.08, not $0.02; with Fable 5.2 on top the ladder runs to $1.30 and the
  spread is $1.22. The input spread across the four tiers is eightyfold, $0.10 to $8.

### Sessions 3 and 5

- **Session 3** dated the Kitces notetaker article 15 Jan 2025 in three places; the
  article, read today, was published 17 March 2025, as the footer already said.
- **Session 5** said about 185 investors had fired an adviser; Morningstar's page says 184.

### Facts and sources

- **FACTS.** New record `claude-api-price-fable-5-2` (50 records). Rewritten from the
  fetched pages: the plans, the skills format, the model ids and retirement dates, the
  cache multipliers, the context window note, the API retention record (Fable 5.2 and
  Mythos 5.2 join the Covered Models) and the Kitces notetaker record. The SEC
  examination-priorities record now carries the FY2027 release of 23 October 2026, unread.
- **SOURCES.** Seventeen records annotated with a dated `Audit 2026-11-14` line saying
  what was fetched and what it showed. `src-brynjolfsson` cites NBER Working Paper 31161
  for the figures Session 5 prints and names the QJE article as the published version.
  `src-owasp` moves its publication date from 4 to 3 August 2026. The link on
  `src-vanguard-alpha` now returns a 404 page.
- **Four figures the last audit could not confirm are confirmed in the papers:** Magesh
  et al.'s 43% for GPT-4 (Figure 4), Dahl et al.'s more than 800,000 queries, Kalai et
  al.'s DeepSeek-V3 on 11 May 2025, and the three Kitces notetaker figures.

### Later the same day

- **Session 5** §02 calendar: Fable 5.1 is a legacy row and Fable 5.2 (not retired
  sooner than 9 November 2027) is the fourth lineup row; the source line reads opened
  14 November 2026.
- **Session 1** leaderboard table: the Artificial Analysis row carries index v5.0.1
  (nine evaluations, four categories at 25% each) and the scores read that day, Claude
  Fable 5.2 (Max) 65 first; the LiveBench cell describes LiveBench 2.0. The Arena row
  is unchanged because the board could not be read.
- **FACTS.** `utah-ai-disclosure` corrected from the Utah Code as read: the 1 July 2027
  repeal covers Chapter 72, the AI Policy Act, and not the disclosure duty in Chapter 77.
  `adoption-t3-2026` confirmed against the survey PDF (52.15%, 41.78%, 42.86%).

### Third pass, on the instructor's answers

- **Sessions 3 and 4 cite the SEC's fiscal 2027 examination priorities**, read in full
  from the PDF the instructor supplied. The disclaimer the pages quote is in it. The
  document writes "super intelligence (SI)" where earlier years wrote AI, and does not
  mention polymorphic malware; two Session 4 lines now give its own examples,
  AI-generated phishing and deepfake voice and video.
- **Session 0.1 and Session 4 say model training is opt-out** on the individual Claude
  plans, from the comparison table on claude.com/pricing.
- **Session 5** no longer says behavioural coaching is about half of Vanguard's figure;
  it gives the about-3% figure and names coaching as a module.
- **Session 2** cites Advisor360's 2026 Connected Wealth Report for the roughly 3% who
  rely on a model's recommendation (new record, medium confidence, unread).
- **Session 4** names FINRA Regulatory Notice 26-14 (9 July 2026) on its sources line.
- **Register.** DW-200, DW-201 and DW-204 closed; five rows open. A new list, *Hold
  until just before the next term*, names everything to refresh in one sitting before
  February 2027, the Session 2 cost-frontier chart first.

### Fourth pass

- **Session 4** §02 gains a note on a name: the SEC's fiscal 2027 priorities write
  "super intelligence (SI)" because Executive Order 14434 (29 September 2026) tells
  federal agencies to, and defines the term as the same technologies; Bostrom's 1998
  definition shows what the word meant before. The course keeps saying AI.
- **Session 4**, from sources read that day: the FBI caption says reported internet
  crime (the IC3 report's "cyber-enabled fraud" is a $17.7 billion subset of the $20.9
  billion); the exfiltration row gives IBM's $4.99 million global and $6.3 million
  financial-services breach averages, the figures its release carries.
- **Case 2**: age 73 applies to people born 1951 through 1958; the final regulations
  reserve 1959.
- **Register**: a list of the documents the instructor will supply before the term.

### Register

- DW-198, DW-199 and DW-202 closed. DW-200, DW-201 and DW-203 narrowed. DW-204 to
  DW-208 opened: the unread FY2027 examination priorities, the Session 1 leaderboards
  and Session 2 OpenAI rates, the four places that keep the earlier lineup on purpose,
  three regulatory records that are wrong or incomplete by search result, and a list of
  small repairs. `claude-sonnet-4-5-20250929` retires on 30 November 2026.

---

## 2026-10-27 · The bibliography audited against live pages

Branch `ccr-ef57ff7a-gwm5uh`, the same day as the register close-out below; plan,
ledger, handback and the six batch audit files in
`docs/changes/2026-10-27-bibliography-audit/`; decisions D-093 to D-099 in
`docs/next-term/DECISIONS.md`. The instruction was a comprehensive update of the
bibliography, every record except the locked Wolfram essay: delete anything
hallucinated, then find the best two alternatives for each source. 142 records were
checked (the synthetic case and the two deliberately fabricated citations excepted):
none is hallucinated and none was deleted for cause. Anthropic pages were fetched
and read; everything else was confirmed by publisher-domain web search, which the
record says.

### Sources

- **135 records corrected or annotated.** Titles, authors, publishers, links and dates
  set to what the live page or the search index carries; a dated `Audit 2026-10-27`
  line on every record saying how it was checked and what it found; 42
  `last_retrieved` dates advanced on the Anthropic pages fetched in full.
- **Four records replaced.** The temperature rule left the Messages API reference and
  the Opus 5.5 migration guide; the five chips now cite the Model deprecations page's
  API parameter deprecations table, and a new record, `src-api-migration-2026-10-21`,
  carries the pinned API version the Session 1 console depends on. The ISS advisor
  survey cites ISS Market Intelligence rather than the trade summary. OWASP cites the
  2026 editions of the LLM Top 10 and the Agentic Top 10.
- **Two duplicate records retired** (`src-anthropic-context` into `src-context-windows`;
  `src-api-messages` and `src-anthropic-sampling` emptied by the move above), the lock
  synced. 144 works, 705 references.
- **Supplements recorded** on 21 records as dated lines naming the better companion
  source (the FY2027 exam priorities, the IC3 annual report PDF, the published journal
  versions of three papers, and so on).

### Served pages

- **API retention.** A new FACTS record, `claude-api-retention`, from the fetched
  platform page: content is not retained by default; the Covered Models keep prompts
  and outputs 30 days. The Session 1 console note, the Session 4 Live API box, Appendix
  D2's business-plan bullet, the ladder rung, the vendor grid and the contract-view
  clause no longer state a blanket 30-day API retention.
- **Session 4.** The voice-clone bar names a Japanese company's branch manager, as
  Forbes does; the Copilot setting is named as Microsoft names it; the memory flip card
  also cites the help article that carries the topics claim; three chips rise to H on
  two or more independent sources; the §07 and B4 source notes name the pages their
  chips now cite.
- **Session 1 and 2.** The temperature chips and source notes cite the deprecations
  page; the console note says why the panel pins the earlier API version.

### Registers

- Six rows opened, DW-198 to DW-203: five figures no search result confirmed, left in
  place at the instructor's instruction, and the audit's method limit.

---

## 2026-10-27 · The deferred-work register is emptied

Branch `ccr-3f106263-7kokop`, the same day as the audit below; rules, six worker
ledgers and the handback in `docs/changes/2026-10-27-register-closeout/`; decisions
D-068 to D-092 in `docs/next-term/DECISIONS.md`. The instruction was to finish or
retire every open row and leave the branch merge-ready. 197 ids: 0 open, 6 recorded
as upstream, 134 closed, 57 superseded. Off-site term tasks moved to
`instructor-notes/term-start-checklist.md`.

### Served pages

- **Hub.** The case dialog's instructor-addressed verification block is one learner
  sentence; its four items are on the Session 2 run sheet (DW-017, DW-056).
- **Setup page.** The Shift+U badge reads *Shift+U: reveal all answer panels*, so the
  narrowed R2 classifier (DW-104) uncovers no dash and the editorial baseline holds.
- **Session 1.** The footer legend is plain labels, not chips (DW-020); `table.mtx` and
  the tight tables scroll inside their box at phone width (DW-161); the frontier
  scatter cites FACTS `aa-frontier-scatter-2026-07` and the Gemini plans row cites
  `src-gemini-plans` (DW-175, DW-181).
- **Session 2.** A closing check in the other lessons' form ends the core (DW-152); the
  handoff threshold is stated as the course's own rule (DW-110); the six `.tg` toggles
  are reachable by keyboard and show a focus ring (they were not focusable at all);
  five dead CSS rules gone (DW-190); the cost-frontier chart and the OpenAI rates cite
  FACTS records (DW-175, DW-176); the one bare URL in a reading list wraps (DW-161).
- **Session 3.** Five *tonight* sites read *this session* (DW-075); the slope chart's
  chip wraps at 320 px (DW-161); orphan `.verify` rules outside the fence removed.
- **Session 4.** The live-console cost line prices the model that answered from a
  four-row table read from FACTS, each row chipped, and says the out count includes
  thinking tokens (DW-185); the Article 50 chip cites `eu-ai-act-article-50`; the two
  sentences that asserted a consumer training default now state none (the FACTS
  record holds it as GAP).
- **Session 5.** The §01 *SESSION MODEL* pointer label sat 2 to 3 units above its
  viewBox and decided `verify-browser` 14b by which font loaded; it and two other
  pointer groups now start inside the figure (DW-170). §07's route figure shows a
  ten-step route's last step with a *+N more* line (DW-163) and the right-column
  desks' wires no longer cross labels (DW-164).
- **Case pages.** Case 1 and Case 4 fit 320 px (the citation-log table wraps, DW-161);
  Case 2's row C carries the Illinois statute link at M instead of *None yet*; Case 4's
  Gemini chip cites `src-gemini-plans`. Every stamp set by `scripts/verify-stamps.mjs`.

### Sources and facts

- SOURCES.md 165 to 146 records: twenty unreferenced evidence records deleted,
  `src-equifax` and `src-capitalone` reclassed background, `src-gemini-plans` added;
  46 `recheck_before`/`content_changed` section labels relabelled to the 2027 sections
  (DW-173, DW-178, DW-181). Lock synced; footers, bibliography, queue regenerated.
- FACTS gains `aa-frontier-scatter-2026-07`, `aa-cost-frontier-2026-08`,
  `openai-api-rates-gpt-5-6`, `eu-ai-act-article-50` (48 records), dated from the
  pages and records, not re-fetched, so the week-before ritual ages them.

### Tooling

- `inject-sources.mjs` writes only as the entry point (DW-159); `verify-sources`
  ADVISEs undated or 180-day-old moving targets (DW-081); `build-sources`
  `deriveUsage` reads to the SOURCES sentinels (DW-179); `verify-case` recurses into
  nested and media-scoped CSS, fails on `.case-*` rules outside its window, and pins
  the seven dollar figures in the v5 sheets to `case-facts.json` (DW-166, DW-191);
  `verify-editorial` exports `ALL_LESSONS`, `build-unsourced` imports it and rebuilds
  template claim text (DW-167, DW-168); `verify-style` and `build-changelog.py`
  resolve the sweep path the same way (DW-169); `verify-facts` reports stale
  high-volatility records as advisory without `--as-of`/`--session` (DW-187);
  `verify-browser` 13b tests the first text box on eight pages (DW-196); the new
  `verify-stamps.mjs` checks and fixes the *Last updated* dates (DW-140);
  `docs/next-term/checks.mjs` §7 compares each lesson's case opener with its case
  page (DW-171); `drags.mjs` measures both font states (DW-162). A8 session-3's
  minority re-recorded 15 to 3 (DW-053); A15 is HARD (DW-023).

### Record

- `CLAUDE.md` (DW-010), `audit/README.md` (DW-193), `instructor-notes/term-start-checklist.md`
  (DW-150 and the rows no repo change closes), small-room lines in every run sheet
  (DW-194), MAINTAINING's gate flags and its *What the skill validator says that this
  repository does not act on* table (DW-136, DW-189), README's M definition (DW-142),
  EDITORIAL's D18, R11, R10 and Class A2 brought to the 2027 state (DW-195, DW-060),
  `docs/repo-updates-plan.md` Phases 5 to 7 retired (DW-082), nine Fall-era documents
  archive-marked (DW-182), the contested audit rulings made (DW-084),
  `scripts/state_space.py` deleted (DW-172), the register compacted (DW-192).

---

## 2026-10-27 · The deferred-work register is audited against the 2027 tree

Branch `ccr-3f106263-7kokop`. Every open row in `docs/deferred-work.md` was re-measured
against `main` at `233bb72`, the first full pass since the 2027-cohort rebuild of
2026-10-13 replaced most of the pages the rows described. No lesson, case page or
instructor note changed; this entry is record only.

### The register

- **Counts.** 86 open rows in, 67 out: 10 closed on the tree (DW-050, DW-054, DW-092,
  DW-105, DW-108, DW-143, DW-160, DW-165, DW-184, and DW-177 moved out of the Open table),
  28 superseded because the rebuild removed their premise or a later row owns the residue
  (the nine ratchet-ratification rows among them, met by the 2026-10-13 re-baseline D-063),
  the six open-upstream rows moved to their own *Open upstream* table (D-20) and confirmed
  for the first time with the skill installed, nine rows re-owned to Claude Code, and
  eleven new rows DW-187 to DW-197.
- **A queue for the 2027 term** replaces the catch-up's waves: P1 (before Session 1,
  all instructor: the off-site checklist, the week-before FACTS re-verify, the seventeen
  tentative readings, the case recaptures, the class-key probe, and the skill-versus-
  PEDAGOGY decision), P2 (served-page correctness and the browser day), P3 (mechanical
  cleanups), P4 (housekeeping).
- **The battery at `233bb72`** with the skill installed: every in-repo check green except
  `verify-facts` (ten FACTS records past their 14-day window, by design between terms,
  DW-187), `case-inventory --report-check` (stale generated report, DW-188) and
  `verify-browser` 14b on session-5 (the DW-170 flake's second occurrence). The skill's
  `validate_lesson.py` ran on every served page: V6's 13-to-15 interaction band fails on
  all six lessons under PEDAGOGY v2.0's uncapped appendix (DW-189), V2 still fires on
  citation links (DW-029), the setup page needs `--minutes 57` (DW-136).
- **Tags.** The seven owed tags were cut locally and the push was refused with HTTP 403
  (a dry-run is accepted); DW-096 and DW-149 record the commits and the one-minute fix.

---

## 2026-10-16 · Claude API keys in the live model console

Branch `claude/peaceful-edison-n73y17`; plan, ledger and handback in
`docs/changes/2026-10-16-claude-api-keys/`. The instructor's Max plan now carries a
monthly Claude API credit, so the two lessons that take a Gemini key take a Claude key
as well and a class can run on a workspace key against that balance.

### Sessions 1 and 4 · the console (`LMBOX v2`, `LM v2`, `LMBOX-S4 v2`; `LMSTYLE` unchanged at v1)

- **One key box, two vendors.** A key beginning `sk-ant-` is sent to `api.anthropic.com`;
  anything else to `generativelanguage.googleapis.com`; never both, and nothing until
  Connect is pressed. Connect validates against each vendor's model list and fills the
  selector from it: Claude's every active model the key reaches, newest first,
  `claude-opus-5-5` the default.
- **One request builder.** `lmBuild()` assembles the request; `lmCall()` sends it and Session
  4's *See the request* prints the same object, now with the two headers a browser must
  carry to Anthropic (`anthropic-version`, `anthropic-dangerous-direct-browser-access`),
  the key masked. Without a key the Gemini request is shown and the Claude alternative named.
- **Claude's rules, read off the model record.** Thinking is switched off where the model
  allows it; where it cannot be (Opus 5.5, Sonnet 5.5, Fable) the request asks for the
  lowest effort and leaves 2048 tokens of room, since thinking tokens count against the
  ceiling and are billed as output. A temperature is never sent to a model that rejects one
  (Opus 4.7 and later); Session 1's Appendix A6 temperature panel routes to the newest
  4.6-or-earlier model the key reaches and names it on each row. `refusal` and an
  all-thinking `max_tokens` stop read as errors, not empty replies; 401, 402, 403, 404,
  429 and 529 each have a sentence. Every Gemini sentence is unchanged.
- **The box's copy** names both addresses, the Commercial Terms behind a Claude key (no
  training, 30-day retention) and that a course-workspace key draws on a class balance that
  stops when spent with nothing charged to the student. Session 4's box also fixes DW-177
  (Plan C is in Appendix D2, Prompt D in §03) and explains why the browser-access header's
  name is the warning. Under a Claude key the cost line says the model's own rate is the
  Haiku figure or higher and that thinking tokens sit in the out count.
- Three source records added (`src-anthropic-api-credits` H, `src-anthropic-browser-access`
  M, `src-anthropic-sampling` M); `src-anthropic-terms` and `src-anthropic-retention` gain
  Session 1 uses. Footers regenerated.

### Tooling and record

- `scripts/test_live_console.js` mocks Anthropic as well as Google and gains sections P to W:
  connect, Opus 5.5 effort and headroom, the temperature re-route, model choice, 401/429/402/
  refusal, forget-then-Gemini, Session 4's shown-equals-sent check, and escaping.
- `MAINTAINING.md`: the origins table, the fallback origin grep and the md5 pairing loop (two
  fence versions now), a *Two vendors, one box* section, and the workspace-key rule. README,
  EDITORIAL's R11 example and the Session 4 teaching aid updated. DW-177 closed; DW-185 and
  DW-186 opened.

---

## 2026-10-13 · Next-term update (2027 cohort)

Branch `next-term-2027`, run from `docs/next-term/RUNBOOK.md` under PEDAGOGY v2.0, one
commit per phase; `docs/next-term/PROGRESS.md` holds every validator run and
`docs/next-term/DECISIONS.md` every call made under the runbook's decision rules
(D-001 to D-067). Fall 2026 is frozen at `da7b003` (the `fall-2026-final` tag, once pushed).
Merged into `main` on 2026-10-13 by a merge commit (`ed2029c`, no fast-forward), which
published these pages; the final readiness review's corrections followed on `main`.

### The case · CASE.md v5.0

- **The Cole household keeps its name and loses every fact.** Meg and David Cole are now a
  pre-retiree couple in Naperville (a nurse manager and a senior mechanical engineer,
  $2,446,000 investable, 70.3% pre-tax, a mortgage, two children, Meg's mother Ruth in a
  senior living community), with one unresolved question running through all five
  sessions: how much to convert to Roth, and when, between the second last paycheck and
  the first required minimum distribution. The v4 IDGT sale, the company, the appraisal,
  the buy-sell and the demand note are retired; CASE.md Part K lists every retired
  string and `verify-migration.mjs` check 1c fails on any of them anywhere served.
- `build-case.mjs` was rewritten for v5 (67 identities recomputed), the Facts and Map
  tabs, the recurring question and the card-sort deck regenerated into every page, and
  774 references outside the generated spans were registered
  (`docs/next-term/P4-cole-reference-register.md`) and migrated; three captured model
  outputs were re-run through the new `scripts/recapture.mjs` and labelled with the
  model id the CLI reported.

### Facts · `facts/FACTS.json`

- A registry of 44 volatile records (prices, plans, model ids and retirements, context
  window, watermarks, training defaults, leaderboards, Reg S-P dates and clocks, exam
  priorities, FINRA 24-09, the corrections register's facts) with `scripts/verify-facts.mjs`
  as a gate and a week-before ritual in MAINTAINING. Every lesson cites it with
  `data-fact` chips (153 on the setup page and Sessions 1 to 5, 76 on the case pages citing
  12 ids, 228 `FACTS:` notes in the instructor notes); the Fall 2026 corrections register was applied wherever repo text
  stated an error; Session 1's token arithmetic was re-derived on the current tokenizer.

### Sessions 1 to 5 · the core at about an hour

- Core 60, 63, 61, 60 and 45 minutes (totals unchanged at 150; 125 for Session 5): the
  cold-open ritual replaced by a case opener from the case page, the named discussion
  into core at 15 minutes, the retrieval bridge at 7 in core, four new appendix sections,
  Session 1's own-account click-along, Session 2's seven-step process and delegation line
  in core, Session 4's 30-day clock and poll in core. Proposals and evidence in
  `docs/next-term/P6-section-proposals.md`.
- Each lesson carries a Case link beside Case facts and a "Reading for Session N" card
  generated from `docs/next-term/readings.json` (every row tentative until the instructor
  edits it).
- The final-project package is described once, identically, on Sessions 2 to 5: one .zip
  with a twelve-heading readme.txt, workflow/, samples/ and selfcheck.txt; Part 2 is an
  8 + 2 + 3 minute slot answering five questions.

### Case files · `cases/case-1.html` to `case-5.html`

- Five standalone case-file pages, 25 minutes of student work before class (Case 4: 26): brief,
  the commit, the captured deliverable (labelled with model id and date, failures flagged),
  how it was built (prompts, tier, checks, the failure caught; case 1 carries the model
  readme.txt), a check and the link into the lesson. The pipeline (case block, sources
  footers, viewer and browser checks) covers them; the hub lists them in a Case files strip.

### Session 0.1 · "Start here: setup and click-along"

- Rebuilt at the same URL as a self-paced setup page (12 sections, 57 minutes, every plan
  and setting from FACTS, the Homework 1 baseline worksheet, the twelve-term vocabulary
  card). The live model console left this page; Sessions 1 and 4 keep it, and the pairing
  rule, pre-push gate and `test_live_console.js` say so.

### Instructor notes

- Run sheets rewritten for the new pages with "Verified facts for this session" cards,
  four polls per session (`instructor-notes/session-N-polls.md`, formats rotated, every
  answer sourced, decision rules keyed to the distribution), a Zoom poll setup card, the
  teaching aids and rule key renumbered and their PDFs re-rendered.

### Merge polish

- The hub, the setup page, Sessions 1 to 5 and the five case files carry a "Last updated
  2026-10-13" stamp (DW-140); the setup page and the case files gain theirs. MAINTAINING's
  layout block lists the case pages, and its change-folder section
  records that the Fall 2026 folders now read red by design, with
  `docs/next-term/checks.mjs` as the regression set.
- The editorial baseline (`scripts/editorial-baseline.json`) is re-recorded for the 2027
  pages: every em-dash figure fell or held, none rose (D-063 in
  `docs/next-term/DECISIONS.md`). `test-editorial-regions` T2 proves the R10 claim on a
  fixture, since no served page carries a captured transcript any more.
- A final readiness review on `main` (six lenses over the merged tree, every finding put to
  three independent refuters) found nine record defects and no page defect, fixed on `main`
  in the commit after the merge: this entry's status line and commit-history link, the chip
  counts, Case 4's minutes, MAINTAINING's "seven copies" text, the case-file stamps and the
  tracked bytecode cache (D-067).

### Verification

- `verify-migration`, `verify-case`, `verify-sources`, `verify-facts`, `verify-editorial`,
  `test-editorial-regions`, `verify-browser`, `test-case-viewer`, `test_live_console` and
  `docs/next-term/checks.mjs` exit 0 on the merged tree. `verify-style` could not run: the
  lesson-builder skill is absent from the cloud container (DW-184). Thirteen deferred-work
  rows (DW-171 to DW-173 and DW-175 to DW-184) record what the run leaves open.

---

## 2026-10-11 · The deferred-work register catches up with a taught course, and seven live-page defects close

Branch `claude/magical-thompson-yhaivm`, after PR #44 merged. Change folder
`docs/changes/2026-10-11-deferred-work-catchup/` (`plan.md`, `ledger.md`). The course was taught
between 2026-08-31 and 2026-10-05; this pass measured every open row of `docs/deferred-work.md`
against the tree and worked the three waves the instructor approved: the register, the live-page
and tooling fixes that needed no decision, and DW-041. No figure, chip confidence or teaching claim
changed on any page, and no em dash was added or removed from lesson prose.

### All lessons · the footer stamps

- **Each page's Last updated stamp now names its last content change** (DW-140). All six were
  behind: the hub read 2026-10-02 (last changed 2026-10-04), Session 1 2026-08-20 (2026-09-25),
  Session 2 2026-09-12 (2026-09-25), Session 3 2026-09-21 (2026-10-02), Session 4 2026-09-27
  (2026-09-28), Session 5 2026-10-02 (2026-10-04). Sessions 1, 2 and 5 read 2026-10-11 because they
  changed today. How the stamps stay right is the instructor's
  decision (D-05 in the plan).

### Sessions 0.1 and 1 · the top bar on a phone

- **At 380 px the Case facts button sat past the right edge** (630 px on Session 0.1, 615 px on
  Session 1) because the Shift+U badge is the widest item in the bar (DW-077). Below 720 px the
  badge is now hidden whether or not the override is on, and the title truncates before the button
  can move; the panels still open. The desktop bar is unchanged.

### Session 1 · two sentences

- **§05's price chip (Capability against price) now resolves to the Anthropic pricing page** the
  sentence names, not to the leaderboard (DW-007).
- **The note on Session 2's workshop** says what it does: it builds up three starter prompts, then
  has you rewrite the weakest of the three you wrote, or one of its starters if you have none
  (DW-091).

### Session 2 · the retrieval bridge and two layout fixes

- **Each of the three bridge questions has its own Lock and reveal**: it locks that answer box and
  opens that key, so the commit-then-reveal order holds per question. *Reveal all three* locks every
  box first (DW-114); the run sheet says so. Each box and button is tied to its question for screen
  readers.
- **§00's navigation label reads Retrieval bridge**, the heading on screen (DW-106).
- **§04's level tiles wrap at phone width**, so the page no longer scrolls sideways at 380 px
  (DW-119).

### Session 5 · two figures at the web font's real size

- **§04's station text and §07's route labels now clear the web fonts' full line height** (DW-131).
  The 2026-10-04 pass measured its drag checks in a container where Google Fonts failed to load, so
  they ran on narrower fallback fonts; with the fonts a learner gets, the checks' text boxes
  touched and three of 36 failed. The §04 station boxes are four units taller, the line pitches of
  the §04 stations and the §07 question and route lines are wider, and the §07 figure is ten units
  taller. All 36 checks pass with the web fonts and without them.

### Case · CASE.md 4.5

- **§A.5 records the engagement every lesson assumes** (DW-041, BLOCKING since Phase 3.6). It
  recorded no investment adviser, with the assets held direct at a custodian, while the Part O
  meeting excerpt has
  an Advisor speaking. The instructor decided on 2026-09-08 to record the engagement; it now names
  the student's firm as financial planner and investment adviser, a planning engagement, the assets
  still held direct at a custodian. The Part O conflict note becomes a dated resolution. §A.5 is not
  in the generated extract, so no lesson's case block changed.

### Repository · the register, the checks, the record

- **`docs/deferred-work.md` re-cut for a taught course.** A 2026-10-11 header that wins over the
  three earlier ones, now kept as history; a Closed table; 9 rows closed that were already closed
  on the tree, 5 superseded by later decisions, DW-041 re-owned, and 40 rows added (DW-131 to
  DW-170): deferrals the Session 3, 4 and 5 passes recorded only in their own folders, checks that
  were red, the register's own defects, and what Wave 2 and its reviews found and did not fix. A
  five-lens review of the pass reopened DW-092: the Session 1 corrections were never delivered in
  class.
- **`verify-case.mjs` now asserts the seven copies of the lesson-local case-viewer layout agree**
  (20 rules), which nothing checked before (DW-043).
- **`verify-style.mjs` and `build-changelog.py` find the restyle sweep the same way**, from
  `RESTYLE_SWEEP`, then `LESSON_BUILDER_SKILL`, then the home directory; `verify-style.mjs` names
  every path it tried when none exists (DW-080). MAINTAINING documents both variables (DW-112), the jsdom the
  change-folder checks need (DW-132), and that an older change folder's checks pin the page its
  pass produced, so a later pass can turn them red (DW-133).
- **`docs/unsourced-claims.md` now lists Session 0.1's four `[UNVERIFIED, needs source]` claims**,
  a form the generator did not read, and the two markers in script comments as not claims (DW-135).
- **The per-section profiles in `docs/audits/profiles/` are regenerated** for all six lessons with
  their DOM measurements; Session 0.1 has one for the first time (DW-134).
- **`docs/changes/2026-09-21-session-3-visual-pass/ledger.md` is reconstructed** from the commit
  bodies, because that pass opened no change folder (DW-137). The 2026-10-04 handback gains an
  errata section (DW-155).
- **README's sentence on legal characterisations is true of every page again** (DW-141): the
  verification blocks it described left Sessions 2 to 4 by instruction.
- **Stale statements corrected with dated notes**: `docs/spine-brief.md` (DW-032), two sentences of
  `docs/repo-updates-plan.md` (DW-033, DW-102), MAINTAINING's superseded follow-ups struck through
  (DW-102), two copies of an old skill path (DW-080).

### The review of this pass

Waves 1 to 3 were read by a five-lens adversarial review (Session 5, the pages, the scripts, the
documents, the register), each serious finding re-run by a second reviewer before anything changed,
and the text written in answer was then fact-checked again. What it changed, beyond the corrections
already folded into the bullets above:

- **DW-092 reopened.** The corrections slot for Session 1 did not run on 2026-09-14, and no record
  says the backlog was delivered; whether the Canvas post went up is the instructor's to confirm.
- **Three checks that failed open now fail closed.** `verify-case.mjs` did nothing when run through
  a symlinked path; `build-unsourced.mjs` could exempt a real string its lexer misread as a
  comment; `build-changelog.py` ignored `RESTYLE_SWEEP`. Each was proved on scratch copies.
- **The register's own text**: about thirty dated corrections, two builder calls moved out of the
  header's table of instructor decisions, a Poll 2 default withdrawn that would have broken a page
  and poll that already agree, and nine new rows for what the reviews found and this pass did not
  fix (DW-162 to DW-170).
- **The catch-up's own checks**: `docs/changes/2026-10-11-deferred-work-catchup/checks.mjs` pins
  the register's integrity, CASE 4.5, each page change and the three script fixes, two of them by
  running the script.

### Corrections to earlier entries

The file's rule keeps old entries as written, so two corrections are recorded here (DW-083).

- **The 2026-08-30 entry** (*The case sheets go sparse, and the ribbon scale becomes true*) says its
  branch was *"unmerged on purpose: parked for Jared to merge after his first class session"*. PR
  #18 merged it as `8442160` on 2026-08-30 at 10:13 -0500, the day before Session 1.
- **PR #17 has no entry.** It merged as `dc8f109` on 2026-08-29 and carried `605d34d` (the
  changelog caught up with nine merged phases, one entry each) and `3585d0e` (the provenance audit
  became a register in `audit/`).

---

## 2026-10-04 · Session 5 rebuilt for interactivity: seven drag beats, the firm's library, the gate and the scorecard, measured against Session 4

Branch `claude/vibrant-hypatia-8iabd0`, after PR #43 merged. The instructor's rule, written down for
the first time: a click that only shows text is not interactivity; dragging shapes, dropping items
into selections and displays that change are. The page's four beats that were only that are gone,
and seven manipulative beats on one shared Pointer Events kit replace them; every drag also works as
click the item, then click the place. A core section was added for the enterprise ask (how a firm
hosts fifteen skills, agents and workflows in one repository and ships them to every desk), so the
page is 125 minutes (core 59, appendix 66). Change folder
`docs/changes/2026-10-04-session-5-interactivity/` (ledger S5I-001 to S5I-021, `checks.mjs` 32
assertions, `drags.mjs` 36 Chromium assertions with 22 real pointer drags, `interactivity.mjs` the five-tier measure,
`handback.md` with the comparison and the source re-check).

**Measured at load, 1280 px, against Session 4 and the page before.** Pointer-drag items 47 (Session
4: 0; before: 0); drop targets 31 (0; 0); sections with a drag interaction 6 of 16 (0 of 17; 0 of
15); beats that only show text 0 (2; 4); visible controls 193 (277; 149), 1.54 a minute against
1.85 and 1.24; words 9,546 (11,544; 8,120); chips 117 (221; 92); footer sources 30 (70; 24). The
handback says where the page is still below Session 4 and why.

### Session 5 · the page

- **A shared drag kit** (`mkDrag`): Pointer Events, a six-pixel threshold, a ghost clone, live
  hit-testing against the drop targets, the hovered target marked, a drop outside bounced with a
  why; the sorter kit gained the same drag, so E3 and §08 drag without new code.
- **§01 The tools change**: the calendar carries the current lineup (Fable 5.1, Opus 5.5, Sonnet
  5.5, Haiku 4.5) and eight legacy models with their not-sooner-than dates, from Anthropic's models
  overview and deprecation pages opened 4 October 2026. The maintenance card is replaced by The Gate
  and the Scorecard: drag one of three model gates and one of two quality rules onto the skill card,
  then advance the model across four generations; the gate stamps RUNS, STOPPED or FAILS and the
  scorecard SHIPPED 5 OF 5 or HELD with the failed check named; the two lines copy with the dated
  source. The instructor's own rule, run only on the two newest generations, is gate B.
- **§02 Explain it first** gained the handoff package: eight loose files (three prompt PDFs, a docx,
  a spreadsheet, a sample note, an email, a chat link) dragged into README, zip or out; the three
  PDFs merge into one prompt.txt; a meter reads before and after.
- **§03 Break it**: the result readout and the answer key cut by about half (227 to 117 and 232 to
  118 words); the mechanic unchanged.
- **§04 Improve it**: the travelling note and its copy button removed; three checkable fixes now run
  the improved version through five stations to READY TO HAND OVER.
- **§05 Measure it**: each trial names its task, people, tool, what was measured and who gained
  most; the four with-and-without sliders unchanged.
- **§06 Wire the Desk** replaces five tool buttons and the Your stack ticks: drag what each tool
  reads and where it goes onto the ports beside five tools; a right pair lights the wires and writes
  the four Session 4 answers; a wrong pair shakes and says why.
- **§07 One Repository, Every Desk (new)**: an invented firm's fifteen skills, agents and workflows
  in one repository and six desks; four adviser questions, or a typed one, route through the
  gatekeeper, de-identify, the matching skills and the record-writer without naming any; Push an
  update takes every desk to v1.5; three proposals dragged onto the repository, the policy or a desk
  (a new skill is a row in review, an unapproved plugin is blocked by enterprise policy, an older
  model is refused by the settings lock). Five Claude Code documentation pages opened 4 October
  2026 carry the mechanics; the firm is labelled invented.
- **§08 What stays human** (was §07): the eight moments drag into their buckets; Rank the Reasons
  replaces the three button-drawn bars: six reasons dragged into order, locked, then the survey's
  order drawn beside the learner's.
- **§09 The reading** (was §08): the confidence sliders no longer blur or fatten the text mid-slide;
  the marker moves by an attribute transform and emphasis is fill-opacity on rectangles.
- Found in Chromium after the build and fixed: the §06 stop icons were pinned at the figure's
  origin by a CSS transform; two §01 step labels, one §04 station line and the §08 rank labels
  overran their columns. Zoomed renders then showed six more, all fixed: §06's stop labels
  colliding and crossing rows, §04's token resting on station text and its stamp overrunning its
  box, §07's lock over a policy line, its route entries overlapping, a desk tag wider than its box
  and a heading crossing a desk. `drags.mjs` now asserts the rendered layout of those figures.

### Session 5 · instructor materials and the repository

- `instructor-notes/session-5.md`, `session-5-polls.md` and the teaching aid (`.htm`, `.pdf`, `.md`)
  rewritten to the new clock: §07 at 8:25, the closing check at 8:42, Poll 4 at 8:47, close 8:52.
- `SOURCES.md`: six new records at H (the models overview and five Claude Code pages), the
  deprecations record re-opened, four trial records given task lines, a dated re-check sentence on
  every blocked record; the lock synced; the hub card and `MAINTAINING.md` updated;
  `docs/deferred-work.md` DW-128 to DW-130.
- The 2026-10-02 folder's `checks.mjs` and five section-test files edited where they pinned a beat
  this pass replaced, each edit dated and tied to its S5I row.

## 2026-10-03 · Session 5 built: the final class as a page, fifteen gated sections in 120 minutes around the student presentations

Branch `claude/practical-fermi-5g0sm0`, after PR #42 merged. The syllabus row for Session 5 (Final
Project and Advisor Use Case Deep Dive: the tools change, the judgment does not; peer presentations
of a classmate's workflow; builder response and peer review; CRM automations, planning support and
note-taking; counselling, values and the relationship of trust; AI-assisted time against the Session
1 baseline; keeping a workflow alive as models retire; Lee and colleagues (2025) and the Kitces AI
search reading) is the section map. The class is shorter because the students present, so the page is
120 minutes (core 54, appendix 66) against the other lessons' 150. Change folder
`docs/changes/2026-10-02-session-5-build/` (ledger S5B-001 to S5B-040, `checks.mjs` 57 assertions,
`section-tests/` 961 assertions, `handback.md` with the Session 4 comparison).

**Measured at load, every appendix shown, 1280 px, against Session 4.** Sections 15 (17); interaction
families 13 (11), none repeated in adjacent sections; gates 15 (17), all ticked by Shift+U; visible
controls 149 (277); words 8,120 (11,544), 67.7 a minute against 77.0; chips 92 (221); footer sources
24 (70); every section's main click moves a figure. The handback says where the page is below Session
4 and why.

### Session 5 · the page

- **The shell is Session 4's**: head, managed style fence (byte-identical), generic page CSS, body
  chrome, case modal and injected CASE span, tier bar, appendix panel, the generated budget and
  sources regions, the script kit. Only the sections are new.
- **§00** opens with three Session 4 recalls, then Five Sessions, One Judgment: a ring of five stops
  around a model box that advances through generations and never changes the ring; all five seen
  writes Session 5's one thing.
- **Cold open, Then and Now**: two prompts about one synthetic client scored on the eight Session 1
  checks (3 and 8 of 8) on one track, then the test the checks cannot see: which could be sent. A
  second beat scores the learner's own oldest and latest prompt the same way.
- **§01** draws Anthropic's own deprecation calendar (opened 2 October 2026, H) as bars from July
  2025 to December 2027; pin the sample workflow to the model it named, its replacement, or whatever
  the app picks, and drag the day: RUNS, DEPRECATED, FAILS, ACTIVE, CHECK, RUNS UNTESTED. A
  three-line maintenance card copies with the dated source.
- **§02, §03, §04 and E1, E2, E4 share one sample workflow**, the meeting-prep brief, held in one
  script block and never retyped: §02 tags its phrases to five design choices and two slots stay
  empty; §03 predicts and runs six inputs, three break (the gap, the conflict, the identifiers); §04
  picks one fix per break and only the checkable one re-stamps the board from 3 of 6 to 6 of 6, and
  the change note writes itself.
- **§05** guesses, locks and reveals four timed trials (writing, consulting, support, coding; all M),
  with METR's felt-against-timed line, then times one task of the learner's own on four sliders.
- **§06** puts five tools on the advisor's desk (chat, note-taker, CRM automation, planning agent, AI
  search); a click lights a tool's data path and Session 4's four stops fill along it with that
  tool's answers; AI search runs the other way, from the firm's public pages to a prospect's question.
- **§07** sorts eight moments of the Cole meeting into a tool can draft it or only you; a trust bar
  fills; three survey bars (Morningstar, Vanguard, CFP Board; M) draw on one press.
- **§08** commits two answers before Lee and colleagues (2025, H, opened in full) answers, reads two
  confidence sliders against the paper's coefficients, seals one line to carry, and closes on the
  five principles and the four stops.
- **Appendices**: E1 a real six-minute clock against five planned beats; E2 the five §03 inputs run
  against three models, the replacement failing on format until a one-line fix, ship or hold; E3 ten
  failures from Sessions 1 to 5 sorted into five kinds; E4 the builder's two minutes, five presenter
  sentences called against a filling dial; E5 the discussion as a balance scale: sealed vote, six
  evidence weights, the complication that moves two to the pivot as explained advice, a second vote.

### Quality-control pass before merge

- **Every figure re-checked against its record, two of them against the live source again**: Anthropic's
  deprecation page (ten retirement dates, the 60-day notice, both quoted sentences, Sonnet 5.5 as the
  replacement, the not-sooner-than date) and the Lee paper (the six activity shares and the three
  coefficients) agree with the page.
- **The callbacks to Sessions 1 to 4 now use those pages' own words**: four of E3's ten failures, two of
  §00's recall options, two of §08's five principles, the cold open's cleaning reference and §06's
  approval line were reworded after reading the earlier pages; the eight checks were confirmed to be
  Session 1's own cold-open analyser.
- **Small consistency fixes**: §02's answer key stamps the check WEAK as the board does; E5's
  Morningstar card uses the record's category name.
- **Phone width**: the five widest figures scroll sideways inside their box instead of shrinking.

### Sources, gates and records

- **14 new `SOURCES.md` records** (two Anthropic pages at H; twelve at M with what would raise each,
  DW-126), `src-lee-cognitive` raised to H with the PDF opened in full, nine existing records given a
  Session 5 use; the lock synced; the footers of Sessions 3 and 5 regenerated.
- **Every generator and checker enumerates five lessons**; the first editorial baseline for
  `session-5` is recorded from the page as built (DW-125, to ratify); the hub card is published; the
  README row and console note; `MAINTAINING.md` records the 2026-08-27 decision and its supersession.
- **Two verification rules refined for false positives, documented in place**: A13's ordered shift
  test ignores a name several footer entries share (Anthropic, three pages); the retired-facts scan
  skips binary files after the teaching-aid PDF's bytes spelled a retired percentage.
- **Instructor materials**: a run sheet with the two presentation blocks and three gated questions,
  four polls, a two-page colour-coded teaching aid.

---

## 2026-09-28 · Session 4 against the instructor's update notes: the live API box, harder identifiers, the clause, the bill, the ladder, the clocks, the flip deck, the record's sources, and a teaching aid

Branch `claude/gracious-cray-2k4fkc`, after PR #40 merged. The instructor's notes asked for every
[VERIFY] item re-verified, every [DECIDE] item decided, a cybersecurity and SynthID strand, the
Gemini API box at the top of the page as on other sessions, personal against enterprise accounts made
plain, more and harder identifiers, a real email from §04's copy button, hiding techniques and skill
language in §05, breach-plan language and a famous breach in D5, a reset in D6, plainer pricer
language in §06, current guidance in D3, the record's sources in §07, and a colour-coded teaching aid.
Change folder `docs/changes/2026-09-28-session-4-notes/` (ledger S4N-001 to S4N-041, `checks.mjs`
47 assertions). Minutes, sections, tiers and all 17 gates are unchanged.

**Measured at load, every appendix shown, 1280 px.** Visible controls 214 to 275 (+29%); words 6,702
to 8,815 (+32%), almost all of it inside new readouts, rung buttons, card fronts and the plan
skeleton rather than paragraphs; chips 130 to 229; footer sources 33 to 70. Bullets under each
section grew by at most one line.

### Session 4 · the Live API box

- **The box sits first on the page, collapsed, as on Sessions 0.1 and 1.** The style and call-layer
  fences are byte-identical with those lessons; only the box's copy is Session 4's, because this page
  teaches the request itself. "1 · See the request" prints the one endpoint, the masked key header and
  the prompt as JSON with or without a key; "2 · Send" appears only once a key is connected; a cost
  line under each reply prices the same tokens at the smallest Claude model. The prompt starts as the
  clean Prompt D from §02 and follows the room's own clean text once §02 has been finished.
- **A free key is plan A, not plan C**, said on the box's face and chipped to Google's API terms.
  `MAINTAINING.md` records the exception to the rule that kept the console off Sessions 2 to 4, and its
  terms; the fence md5 check is rewritten with exact versioned markers; the acceptance suite covers the
  three lessons (86 cases).

### Session 4 · §02, §03, §04

- **§02, The Harder Ones.** A case note with no name left: nine phrases, seven of them
  quasi-identifiers (her title, her exact age, the headcount, the dated purchase from her father,
  the $55 million value, her husband's former profession, the village they live in). The room
  guesses how many it takes, the guess locks, and a people-who-fit figure with seven sieves narrows
  the crowd until nothing points to her; the competitor's letter and the task stay.
- **§03, Personal or Firm Account.** Six rungs between Claude Pro at $20 a month, which you clicked,
  and Team or Enterprise, which your firm signed: training off, retention in writing, a contract the
  firm signs, an audit report on request, SSO and audit logs, breach notice in hours. The client-file
  door at the top opens only on the firm side, and only after all six. Every rung is chipped to
  Anthropic's price page, terms, retention page, DPA or certifications page, opened 27 September 2026.
  The panel ends with the Plan C pointer to the box.
- **§04, the bug and the clause.** "Copy email to vendor" copied the verdict sentence; it now drafts an
  email with a subject line and one question per open lock. A second beat, What the Clause Looks Like,
  fills a contract page one lock at a time with Anthropic's own sentence where verified (verbatim
  labelled verbatim, paraphrase labelled paraphrase), who it binds, and for lock 4 the DPA's 48 hours
  against Regulation S-P's 72.

### Session 4 · §05

- **How it hid.** White text, zero-size font, invisible characters, an image: four techniques, each
  re-rendering the x-ray of email 3 and naming its real case (Mozilla 0Din, Unit 42, ASCII smuggling,
  Trail of Bits).
- **Skill language per fix**, printed in a copyable block and labelled as written for this lesson;
  each verdict names the guidance it rests on (FINRA, OWASP, Anthropic).
- **The bill after the call**: Arup $25.6 million, a UAE bank $35 million, Singapore $3.8 million,
  each with three or more independent publishers behind it, and the FBI's 2025 caption. The
  four-attack board gains a scale line per attack, each figure tagged measured, demanded or projected.

### Session 4 · §06, §07

- **§06** keeps the memo simulation (arithmetic re-verified: 61, 86, 94) and puts the pricer in class
  words: minutes today with no AI, answers you must open and check, the grounded answer from
  Session 3, the record.
- **§07, where the four come from.** Four Why slot buttons: books and records (Rule 204-2; FINRA 4511
  and 17a-4 for a broker-dealer), supervision (FINRA's 2026 report, Notice 24-09), the duty of care,
  the compliance programme (Rule 206(4)-7), and the plain sentence that no rule lists the four. The
  record block can be shown as a skill, with front matter and its own copy button.

### Session 4 · Appendices

- **D1.** "Only the right key shows the mark" now counts aloud: a three-step strip, zone words under
  the meter, the keys renamed, and the closing sentence that only organisations eligible under EU law
  can run the check. A third beat, Images Carry Two Kinds of Mark: a pixel mark that survives a
  screenshot and a signed label that does not. The EU callout says why EU law is on the page; §01's
  item 9 says the same in one line.
- **D2.** The eight outputs alternate prose and number; the detector question says what "no mark
  found" means; the bullets say what a CFP can check (a file, with the Claude Content Checker) and
  cannot (text), and that their own record is the check that works.
- **D3.** Both claims carry the guidance opened today (only 1.0 accepted; effort and adaptive thinking;
  the agent loop) with a what-to-do line; eight flip cards put 2023 against now from Anthropic's own
  pages. "Loop engineering" is not printed, because no source uses it.
- **D5.** The clocks that are law on a day slider (72 hours, 30 days, Illinois, the 30-day states);
  the written plan's three procedures and four notice contents under the clause builder, the room's
  clause as its first line; two real clocks, Equifax at 40 days and Capital One at 10, against the
  30-day line, with what followed and the sentence that the rule did not govern them.
- **D6** gains Start again.

### Sources and instructor materials

- **42 new records**, three updated; every incident on the page rests on three or more independent
  publishers and every Anthropic figure on a page opened 27 September 2026. Eight verified records
  that the page does not cite stay in `SOURCES.md` without a Session 4 use.
- **A three-page colour-coded teaching aid** (`instructor-notes/session-4-teaching-aid.htm`, `.pdf`,
  `.md`): the clock as a colour bar, one row per slot with STOP, ASK, CLICK and SAY cues, the §03 run
  flow, the D5 cue, the live work-along with its legality verdict, three outside-repo demos, the drop
  order. The run sheet carries the same clock.

---

## 2026-09-27 · Session 4 teaching aid: the run of show and the rule key, two pages

Branch `claude/gracious-mendel-dqnpal`, from `main` after PR #40. No lesson page changed. The
instructor asked for a teaching aid for Session 4 in the style of Session 3's, simpler and easier
to read at a glance, on two pages: the run of show, and a key to the rules the session teaches
(when each passed, what it does, and whether it binds AI work or is a duty that holds whether or
not AI is used).

### Instructor materials

- `session-4-teaching-aid.htm`, `.pdf` and `.md`. **Page 1** is the run sheet's clock as 19
  steps, split at the break, with a bar across the top drawing the night to scale (one unit per
  minute) and its four checkpoints. Each step carries one spoken line and its answer in a yellow
  box, so the Answers box Session 3's aid needed is gone. Black numbers are the four steps never
  dropped plus the objective; the three gates are red. **Page 2** takes §01's nine sorter items in
  the page's order, grouped by lane, with the date each passed and came into force, what it does in
  one line, a dot matrix of whom it binds (adviser, broker-dealer, the CFP marks alone, the AI
  vendor; a half dot where a twin rule does the same job), whether it names AI, the page's own line
  to say, and the trap where one exists. Below the table: which rows bind which registration, the
  other authorities the page names, and the answers to the questions most likely to come.
- **Page 2's dates were checked by web search on 2026-09-27.** The regulators' own sites refused
  the build's connection, so every point rests on search results and law-firm summaries and is
  labelled H, M or L; only Anthropic's help page was opened. Four findings changed what the aid
  says. The EU Digital Omnibus (Regulation (EU) 2026/1744) gives tools already on the market
  until 2 December 2026 to mark their output. The 72-hour notice binds the firm, through its
  vendor contract, not the vendor. Anthropic's detector is also open to firms the AI Act obliges
  to check. FINRA has proposed replacing Rule 2210's pre-approval of retail communications
  (Regulatory Notice 26-14, not adopted).
- `session-4.md` points to the aid, and its Verify list carries those four findings and the
  records question.

---

## 2026-09-27 · Session 4 covers the syllabus line list: four vendors, six leaks, four attacks, the third reading

Branch `claude/vigilant-noether-7ep3ev`, after PR #39 merged. The instructor asked for Session 4 to be
analysed, section by section, against the syllabus's eleven lines for the session and for simplicity
and understandability, for every section to be updated as needed while keeping the creativity and
moving away from "click to display text" where possible, and for a merge-ready result with a manual
review list. Change folder `docs/changes/2026-09-27-session-4-syllabus/` (ledger S4S-001 to S4S-019,
`checks.mjs` 19 assertions). Minutes, sections, tiers and all 17 gates are unchanged.

**The audit, in one line each.** Eight of the eleven syllabus lines were covered; three were not
(the four named platforms and their consumer tiers; AI-written malware; the Journal of Accountancy
reading) and two were half covered (where the leaks happen had no leak on the page; data exfiltration
was shown but never named). Of seventeen sections, fifteen already work as figures; two were
click-to-text, the §00 retrieval bridge (a shared construct, left as is) and §03's six places.

### Session 4 · §03, four vendors

- **A vendor row above the plan tiles: Claude, ChatGPT, Copilot, Gemini.** The plan names, the
  switch's own name (Training on your chats; Improve the model for everyone; Model training on text;
  Keep Activity) and the calendar all read the vendor. Personal plans start with the switch on at all
  four; what is kept differs: five years, until you delete it, 18 months, or 18 months with reviewed
  chats drawn to 36 and 72 hours once the switch is off. Business plans exclude training at all four;
  Claude's 30 days stays H, and the other three draw the calendar as dashed squares, "in the contract",
  which §04's locks ask for.
- **Only Claude's figures are H.** help.openai.com, support.microsoft.com, learn.microsoft.com and
  support.google.com could not be opened from the build, so the other vendors' figures are M with a
  retrieval note on each record and a Verify item in the run sheet.

### Session 4 · §03, six leaks

- **The six places to check are six leaks now**, each carrying its syllabus word (the default, logs,
  memory, caches, connectors, features). Opening one names the incident that happened there:
  DeepSeek's open database (January 2025), shared ChatGPT chats in Google results (July 2025),
  EchoLeak, and the Meta AI Discover feed (June 2025), with a chip each. The copy button copies the
  six checks whatever was opened.

### Session 4 · §05, four attacks

- **An untimed board after the two beats: four attacks, one wall.** Prompt injection, data
  exfiltration (named on the page for the first time), deepfake and AI-written malware, each a
  keyboard-operable row; clicking one lights its path to what it reaches and the gate that stops it.
  Row 4 is the one no page can simulate: its gate is ordinary hygiene, drawn dashed, and its readout
  carries the evidence: Anthropic's September 2026 threat report (H, fetched), Google's November 2025
  tracker (M), and the SEC's FY2026 §VII line naming AI and polymorphic malware (M).

### Session 4 · §04 and §07

- **§04's thesis says what approved means**: the six answers are on paper.
- **§07's record block ends with a DECISION line**, so the file holds prompt, output and decision; the
  Journal of Accountancy reading is named under the section and in the footer at M, with no claim
  about its content, because the article could not be opened.

### Sources

- **Eleven new records**, all with the retrieval note pattern `src-cfp-genai` set: OpenAI, Microsoft
  (two), Google (two), Wiz Research, TechCrunch, Tom's Guide, Anthropic's threat report, Google's
  threat tracker, and the Journal of Accountancy. `src-daly` gains its sec.gov link; `src-secpri`'s
  scope now says what §VII holds and carries a second use.

---

## 2026-09-25 · Session 4 polished: sources that read like sources, and less around each figure

Branch `claude/hopeful-newton-hjt0f4`, after PR #38 merged. The instructor asked for a full
professional polish, for things "like this that were missed" to be fixed, naming the footer entry
*"Does not exist. Hallowell v. Commissioner, T.C. Memo. 2023-217. Used for: exercise material in
the §07 audit-record sorter, labelled as invented on the page and in the answer key."*, and for
each section to be simplified a bit while keeping the interactivity. Change folder
`docs/changes/2026-09-25-session-4-polish/` (ledger S4P-001 to S4P-012, `checks.mjs` 19
assertions). Minutes, sections, tiers and gates are unchanged.

**Measured at load, every appendix shown, 1280 px.** Instruction labels 90 to 64 (−29%);
visible controls 223 to 202 (−9%); words 6,562 to 6,085 (−7%); page height 34,661 to 32,382 px
(−7%). Fourteen empty readouts drop from a 110 px grey box to one muted line.

### Session 4 · sources

- **The invented case is set apart.** It sorts after every real source and reads *"Not a real
  source. Hallowell v. Commissioner, T.C. Memo. 2023-217 was invented for the §07 exercise, where
  it is the case cited in record 6 and the answer key names it as invented."* The footer paragraph
  that repeated it is gone.
- **Every source says what it supports and where**, in the reader's words: no "no figure typed",
  no "the lesson drawn is the instructor's", no repository file names, no "this build".
- **EchoLeak is chipped to its CVE record**, which it rested on unchipped; CurXecute, off the page
  since the rebuild and its score unverified, leaves the citation.

### Session 4 · each section, simplified

- **One provenance statement per section.** The dashed "constructed for this lesson" labels
  repeated the source line in 16 places; they are gone, and the source line now carries what two
  of them said (D3's drawings are illustrative; §05's inbox and call are simulated). The one
  label kept marks §08's deliberately gapped package.
- **Each step's controls appear when the step before is done**: §05's x-ray and fixes after the
  assistant runs, §06's rate, length and Check every answer after the first run, D5's clause
  after an event is committed, and the §01 and §07 finale buttons only when they can be pressed.
- **§04.** The six lock tabs repeated the six locks; the locks in the safe are now the keyboard
  buttons.
- **§08.** The seven stations on the route are the picker; the list of seven sentences that
  repeated them is gone, and each sentence names its station and heads the readout. Pack yours
  loses its mini route and route tags.
- **Wording.** Hints that repeated a button are gone (§00, §03), asides are cut (§01, §08), the
  cold open's bullet is one idea, §09's self-test joins the assignment card, four of §06's five
  slider notes go, and D2's doubled full stop is fixed.

### Sessions 1 and 2 · footer, the same defect

- Session 2's *Kessler* entry takes the same "Not a real source" form, and the Artificial
  Analysis and pricing entries in Sessions 1 and 2 no longer point a student at `DATA-PULL.md`.

## 2026-09-25 · Session 4 made graphic: every section is now a figure you work

Branch `claude/amazing-curie-xz0s73`, after PR #37 (the text rebuild) merged. The instructor asked
for Session 4 to be rebuilt in the mode of the most graphic, least text-based sections of Sessions
1 to 3: "creative interactive memorable experiences ... vs mainly text", erring towards more
interaction. Change folder `docs/changes/2026-09-25-session-4-rebuild/` (ledger S4R-024 to
S4R-030, `checks.mjs` now 36 assertions). Minutes, sections and tiers are unchanged: core 11 and
67, appendix 6 and 83, 150 in all.

**What moved, measured.** A graphic-richness audit scored the text rebuild 2.6 of 10 with no SVG
figure in any lesson section; 16 of 17 sections now carry a labelled SVG figure and §09's is an
HTML policy page. Visible words after working every interaction fell from 9,810 to 7,548 (−23%);
at load the page carries 6,367 against 6,440, now around a figure in every section.

### Session 4 · the figures, section by section

- **§00.** Zoom out from the three sessions inside the model to the four stops around it (in,
  where, check, keep); the prompt card walks the stops once. A wrong recall answer now shows the
  right one.
- **Cold open.** Four prompts fall onto one "checks passed" track; Test 2 splits it into two lanes
  and D, the most checks, sinks into "names a client". Every missing check on a card is really
  missing (D 5 of 8, C 4, A 3, B 1).
- **§01.** Nine items stack under three lanes; "What binds you?" drops the four AI-named items
  through the floor. No US securities rule was written for AI.
- **§02.** Clean Prompt D and watch a crowd of dots: with the name and company gone, the town
  column and the trade row still cross on one dot.
- **D5.** Pick the moment the firm became aware; a 30-day bar unrolls against the defensible one,
  and the difference is hatched ("six days late").
- **D6.** A zoom dial from exact to deleted, and a stamp desk: a disguise still gives her away, a
  replacement hides her and still helps, and a cleaned prompt goes only into a vetted tool.
- **§03.** One map, the firm on one side and the vendor on the other: on a consumer plan the
  training switch starts on, and the retention calendar is a wall of 60 months; off, one.
- **§04.** A vendor's safe with six locks; what goes in sets which must shut, only an answer on
  paper shuts one, and every open lock writes a line of the email to the vendor. The vendor's 72
  hours run from becoming aware of a breach.
- **§05.** An agent trace through an inbox, an x-ray that shows the white-on-white line, and a
  video call where the only safe move is the number already on file.
- **D1.** A keyed knockout bracket picks each word; then be the detector on a 24-word email and
  see the same words read differently under the wrong key.
- **D2.** Where a mark can hide (many ways to say it) and where it cannot (one right answer); then
  one paragraph through five histories, with "no mark found" proving nothing.
- **§06.** Lock a guess, run 100 memos, watch a skyline climb against it; then a tower of your own
  minutes, drafting, checking and the record, against the time without AI.
- **D3.** Two 2023 claims whose words stay fixed while the tool under them changes.
- **§07.** Six records through an examiner's scanner: four slots, ON FILE or a hole; record 6 is
  complete and its case does not exist.
- **§08.** Two runners on one package: you, cold, stall at the first gap; the builder, with
  memory, glides through.
- **D4.** A balance loaded with your §06 minutes: vote, read both cases, add the complication
  (setup shared across deliverables), vote again.
- **§09.** A policy page that assembles from your picks and is stamped clause by clause: checkable,
  or too vague to check.

### Page-wide

- One figure kit (SVG built once and updated in place, so transitions play), one numbered badge,
  one stamp, one constructed-material label that no longer looks like the time chip.
- Answer keys in the reading face; the Shift+U hint shows only while the override is on, and
  switching it off keeps the keys a learner earned.
- Quiz state for screen readers; focus handed on after controls that disable themselves;
  reduced motion jumps to end states.
- The Case facts button sits in the bottom corner on phones and is hidden in print; the mono face
  loads the weights the stamps use.

### How it was checked

Six-lens adversarial review of the assembled page (accuracy, cross-section consistency, a
beginner alone, visual coherence, accessibility and performance, text load): 105 findings, each
verified by the section's fixer before any change and confirmed by an independent checker. Three
final verifiers (accuracy, a learner and a designer, robustness and accessibility) found 18 more,
none high; all fixed. Every repo gate is green except the known
red set (the certificate error in `verify-browser`, V2 footer links, the V6 band, `#pnum`, two
unfenced fragments).

---

## 2026-09-25 · Session 4 rebuilt: short bullets, an exercise in every section, and every exercise runs without the case file

Branch `claude/amazing-curie-xz0s73`, from `main` after PR #36, three days before the session.
The instructor asked for the analysis of Sessions 1 to 3 and his own revision notes to be applied
to a whole rebuild of Session 4, which must stand alone outside the class. Change folder
`docs/changes/2026-09-25-session-4-rebuild/` (plan, ledger S4R-001 to S4R-023, `checks.mjs`,
handback). Core 11 sections and 67 planned minutes (was 13 and 72), appendix 6 and 83 (was 5 and
78), 150 in all. Page prose 7,140 words to 3,293; core prose 4,821 to 2,207.

### Session 4 · what the page now teaches, section by section

- **§00.** Title, lede, the pacing cells and depth buttons with no prose, four bullets placing
  Session 4 after Sessions 1 to 3, the Coles in two lines labelled synthetic, the objective as
  "Session 4's one thing", and a three-item bridge on Session 3's core (the note-taker's stages,
  the nearest passage not being the right one, grounding against tuning). The case panel, the
  recurring-question panel, the outcome cards and the Part 1 status note are gone.
- **Cold open.** Choose one of four beginner prompts, one click, the same eight checks; "Compare
  all four" shows that the best-scoring prompt, D, names a client and could never be sent. The
  instructor's decision of 2026-09-17. An optional paste box stays under the four.
- **§01 No AI rulebook.** FINRA's technology-neutral position, the 2026 FINRA report and SEC exam
  priorities, the two 2024 AI-washing penalties under the Marketing Rule, and Director Daly's open
  questions; a nine-item sorter (a rule written for AI, a duty you already have, guidance or a
  proposal) that answers each item as it lands.
- **§02 What counts as client data.** NPI in plain words, the Session 3 re-identification item
  reframed as a callback with Regulation S-P as its authority, and the CFP Board's advice; the room
  cleans Prompt D phrase by phrase while a meter reads Yes, Probably, Possibly or No, then copies
  the clean prompt.
- **§03 Where your prompt goes.** Plan and training switch drive a retention bar (five years
  against 30 days), plus six settings to check, copied out as a to-do list. The leaderboard and
  sticker-price charts are gone; Session 2 owns model economics.
- **§04 Vetting a tool.** Regulation S-P's service-provider oversight and 72-hour notice, CFP
  Board Standard A.14, and six yes, no or don't-know questions whose required set depends on what
  goes in; the unanswered ones assemble into questions to send the vendor.
- **§05 Attacks.** A simulated inbox with a hidden line in email 3: predict, run the assistant,
  reveal the line. EchoLeak and FINRA's prompt-injection primer; then a deepfake video-call
  decision with Arup as the one hard number.
- **§06 What checking costs.** Stanford's per-question error rates, a locked guess, then 100
  randomly drawn memos (the count changes every run, the average does not), and a slider panel that
  prices one of the learner's own deliverables against their estimate of the time without AI,
  defaulting to 90.
- **§07 The record.** Four fields at minimum; six records sorted by whether an examiner could
  re-check them, one citing an invented case labelled in the key and the footer; a record block
  whose model and date lines the learner fills in, because a model cannot reliably report either.
- **§08 The handoff test.** The seven-part Part 1 checklist and a sample package with five gaps on
  purpose, run cold, logging the first thing that stopped you. The relay table and the pairing draw
  moved to the run sheet.
- **§09 The policy.** Six questions a firm AI use policy must answer, each with a strong and a weak
  clause; the chosen clauses assemble a copyable outline; four self-test questions; the course data
  rule; the assignment card; a written closing check.
- **Appendix.** D5 the 30-day clock (instructions now match the single pick; the counsel option is
  six days late, not three weeks); D6 replace, don't just delete (new); D1 how a text watermark
  works; D2 what a watermark can and cannot prove; D3 when a source goes stale (two sourced claims,
  the comparison opening only after both are committed); D4 the discussion, with both cases and the
  complication on the page for a learner alone.

### Session 4 · what was wrong and is now fixed

- **A false claim.** D1 said nothing generated with Claude is watermarked. Anthropic's help-centre
  page, fetched 2026-09-25, says supported Claude models launched from 2 August 2026 mark their
  output, all models by 2 December 2026. Corrected, with the page as a new source.
- **A false premise, eleven times.** No Session 1 baseline was ever captured; every reference now
  asks for an estimate, with 90 minutes as the default.
- **A grade weight.** "It is worth 30% of Part 1" is gone; nothing on the page states a date,
  deadline, grade or weight.
- **Text addressed to the instructor.** Two verification blocks, an instructor-verification note,
  nine unconfirmed-claim markers and the first-person asides left the page; the items to check are
  in the run sheet.
- **Code defects.** The duplicate `var NPI` and its live listener, the §01 key that miscounted
  ("seven of nine"), the stuck log that could not select an earlier item, a vendor verdict that
  ignored what was going in, a dead reveal hook, two Shift+U listeners, a rubric map pointing at
  the wrong sections and a pairing demo for fourteen people. Sixteen of eighteen work-along ticks
  never fired; all seventeen now fire on completion.
- **Contradictions with the case.** "Meg is exploring a sale" became what the case says: a
  competitor wrote and Meg said the company is not for sale. The buy-sell clause is the valuation
  article, not "section 4.2".
- **A units error.** Stanford measured error rates per question; §06 now applies them per answer,
  not per citation.

### Sources

- New: `src-claude-marks` (Anthropic, How Claude marks AI-generated content, H),
  `src-cfp-genai` (CFP Board Generative AI Ethics Guide, M, not retrievable from the build),
  `src-cfp-code` (CFP Board Standard A.14, M, the same), `src-sec-withdraw` (the SEC's June 2025
  withdrawal of the predictive data analytics proposal, M). Lock synced; no `last_verified` moved.
- Newly cited by Session 4: `src-finra2409` (closes the half of DW-021 that was Session 4's),
  `src-sec-ai`, `src-api-messages`, `src-effort`.
- No longer cited by Session 4: `src-gartner`, `src-deloitte`, `src-surfshark`, `src-zhao`,
  `src-owasp`, `src-synthid`. The records stay.
- Regenerated: the Session 4 footer, `BIBLIOGRAPHY.md`, `DATA-PULL.md`,
  `docs/source-verification-queue.md`, `docs/unsourced-claims.md` (now empty corpus-wide),
  `docs/case-fact-inventory.md`, `docs/audits/profiles/session-4.json`.

### Register

- A9 for `session-4` re-recorded 83 to 3 (DW-124); ratification by the instructor is asked for in
  the handback. DW-005, DW-021 and DW-117 carry dated notes closing their Session 4 halves.

### Instructor materials

- `instructor-notes/session-4.md` rebuilt as a run sheet: the objective, a clock from 6:00 with the
  break at 7:00, checkpoints, one correction, five polls with decision rules, three gated questions,
  the Part 1 relay and pairing method, a written closing check, a drop order, per-slot notes and a
  Verify before teaching list. It schedules the D4 discussion, 18 minutes, for the first time.

## 2026-09-21 · Session 3 instructor materials rebuilt for the night as it will be taught

Branch `claude/tender-feynman-p5r3xo`, the afternoon of the session, from `main` after PR #35.
No lesson page changed. The instructor's plan for the night differs from the run sheet's clock:
the seven-step process first, a note-taker block on four surfaces outside the page, a live skill
build after the break, the instructor's own meeting-cycle slide, then the Session 3 page entered
at §03. The instructor materials now describe that night rather than the page's own order.

### Instructor materials

- `session-3-teaching-aid.htm`, `.pdf` and `.md` rebuilt: 20 steps in clock order, each with a
  colour box naming what is on screen (Zoom, Tab 1, Tab 2, an image, a PDF, the artifact, the
  Claude chat, the slide), a setup list for 5:45, five checkpoints, a six-item drop order and the
  answers. The three gated questions survive, relocated to the checklist step, the Kitces CRM
  node and §10. The live skill build is hard-boxed at 27 minutes with a stop time and a fallback,
  against the 19.5 and 50.5 minutes the two audits measured.
- `session-3.md` gains a block dated today: what moved, which page sections the front half
  covers instead, the timing (159 of 180), and three things to say correctly because they could
  not be verified from the build environment: the Stanford chart's version (three bars, 17, 19
  and 43, against the 33 the page cites from the later version), the CFP Board checklist (headings
  unverified; Standards A.9 and A.14 named), and the Kitces image (already `src-kitces-notetakers`).
- `session-3-polls.md` rebuilt: Poll 1 is built, Polls 2 and 3 to build, five new polls written
  for moments that exist only in tonight's order (seven steps before the sorter, note-taker in
  the room, the spread count before Step 5, what the skill will catch, your own hours), Polls 4a
  and 4b demoted to spoken asks under the five-poll ceiling.
- `session-3-before-monday.md` amended: the aid to reprint, the polls to build, and the 5:45
  setup list rewritten for the five surfaces.
- A note-taker demonstration file was added for the instructor; removed on 2027-01-01.

## 2026-09-21 · Session 3 visual pass: the mechanisms are drawn, the firm's paperwork has a section, and the sorter link opens what it points at

Branch `claude/friendly-albattani-fddv0v`, from `main` after PR #33, the afternoon before the
session. Six commits. Core is now 12 sections and 67 planned minutes, the appendix 83; the page
carries seven drawn figures where it carried three; the five minutes the new section takes come
out of the Q&A reserve, so the run sheet still schedules 157 of 180 and the closing check does
not move.

### Session 3 · the link to the seven-step sorter opens the depth that reveals it

§06 sends the room to Session 2's appendix B4 with `../session-2/index.html#s9`. The anchor was
right, but Session 2 boots at core-only depth and `body.core-only section.apx{display:none}` hid
the target, so the browser landed on a section it could not scroll to. The depth control in
sessions 1 to 4 now reads the hash on load and on change: an appendix target opens the tier that
reveals it and is scrolled to, and the scroll repeats on `load` because the charts render after
the first pass. A core section, an unknown id and an empty hash leave the depth alone.

### Session 3 · §01 gains the space itself

Wolfram's feature-space cube over the Cole vocabulary: 228 words in a wireframe box, the eighteen
named terms of the 2-D map at the same x and y plus a z the map throws away, drag to turn,
turning on its own until touched. The four confusable pairs are marked and close on all three
axes, so no rotation separates them; the readout measures each pair in pixels and says why that
does not change. "Flatten it to the map below" collapses z and lands on the map's own layout.
Only the four pairs carry labels. Two prose bullets the picture now carries are gone. Layout is
seeded, so it is identical each time it is taught; reduced-motion suppresses the idle turn.

### Session 3 · §09b, what the firm must have written down

A new core section between §09 and §10, five minutes. Six pages drawn as pages, each a document
the firm writes and keeps and the tool does not supply: the AI use policy, review before the
summary becomes the record, the edit and approval trail, the vendor assessment, a retention rule
naming transcripts and summaries, and the meetings where the tool stays off. A prediction commit
opens it on the ACA Group 2024 figure, 12% of financial-services firms using AI having any formal
risk framework. Regulation S-P's privacy notice and written incident response programme sit in a
separate panel marked as owed for a different reason and taught in Session 4. `src-iskowitz`
moves from background to assigned_reading at M, with a scope recording that it relays the SEC and
FINRA positions rather than quoting rule text; `src-regsp` gains a session-3 line for the
pointer. Footers regenerated.

### Session 3 · §05, §06 and §07 become diagrams

§05: a Monday, Tuesday, Wednesday stepper. Tuesday the tray's 2023 appraisal is swapped for the
2026 one; Wednesday the grounded row answers from the new document with a thread back to the
passage, the tuned row answers from the case's own $38,000,000 with nothing to cite. §06: the
five stages as nodes and arrows with a dashed return from Log to Prep; a click stains that stage
and every stage after it and the footer counts them. §07: the four stages as a narrowing funnel,
five turns in, three out of extraction, the two dropped falling below a dashed line, one labelled
as the clause about Nathan; a click opens that stage's panel. The bullets each picture replaces
are gone; the panels, data and gates are unchanged.

### Session 3 · instructor materials and the checks

Run sheet: §09b at 7:57, §10 at 8:02, §11 at 8:10, the reserve at 8:17 and 15 minutes; a per-slot
note for the new section; Poll 4 retimed; a six-item drop order. Teaching aid: 22 steps, rebuilt
to one landscape page; the .md matches. Polls sheet retimed. `verify-browser` 14b compared
rendered pixels against viewBox units and had been carrying allowances of up to 64 per page for
that reason; it now maps through the svg's own screen matrix, every page measures zero, and the
allowance is zero. `verify-migration` caught three things this pass introduced and each is fixed
in place: a retired term in the cube's filler vocabulary, the minute table not yet regenerated
for §09b, and the S-P chip without a footer entry.

## 2026-09-20 · Session 3 simplify pass: nothing on the page addresses the instructor, and no exercise needs the case study

Branch `claude/adoring-mendel-2luer4`, from `main` after PR #32. Twenty-five ledger items (SM-001 to
SM-025) in `docs/changes/2026-09-19-session-3-simplify/`, one commit each where a commit is an
item, with a jsdom check per item in `checks.mjs`, the handback, the ledger and a disposition record
of all 157 finder results. Core is still 11 sections and 62 planned minutes; the appendix 83; 18
interaction roots, unchanged; the em-dash baseline reproduced at 4 literal plus 3 entity after every
commit; the four §03 preset rankings identical to the decimal before and after.

### Session 3 · the two verification blocks are off the page

Both "Requires instructor verification before it is taught as settled" blocks are gone from the
learner page, the §09 one and the shared case gate inside the Case facts dialog, as Session 2's
were on 2026-09-13. Their items, the §07 excerpt disclosure and the Karmazin, Woelbing and Davidson
line now sit under a Verify before teaching heading in `instructor-notes/session-3.md`. The Case
facts lede no longer names files or scripts; two source lines stop naming CASE.md; Appendix C4's
facilitation protocol, its timed defence phase and its promised room distribution become a method a
reader alone can follow.

### Session 3 · every interaction works without the case study

§00 carries "The Cole file, in four lines", figure-free: the household, the plan with the seed gift
and the demand note, the documents, and what is new. Each §03 preset button prints its question, so
the room can commit to a passage number before the click that ranks it, and the hint names the one
fact the judgement needs. The meaning map's notes and the pair sorter's explanations say which trust
is which and where the discount is asserted, with no IDGT. §06 asks a question with one answer. §07
names Meg and David Cole in its heading and Nathan as their son, and its follow-up stage obeys the
not-given rule §08 teaches. §08's sorter agrees with the summary it runs on and the silent run sends
a learner with no Claude to the example output. §09 says who Nathan is and asks nothing the learner
cannot answer. §10's basis example agrees with the meeting record. A1, A2, A3, C3 and A5 presuppose
no practice, tool, client meeting or vendor; A2 offers a recurring meeting you write up afterwards.

### Session 3 · the case block, and the review of the finished diff

The generated case block a learner opens from Case facts stopped naming CASE.md, its version,
`scripts/build-case.mjs` and "the assignment substrate"; those four strings are generator-side, so
all six lessons were rebuilt, and in the other five the only changes are those strings and the
content stamp. Session 3 now names no file and no build script anywhere a learner can read.

Six independent reviewers then read the whole diff, with one adversarial refuter per finding: 17
confirmed, 8 refuted. The fixes are `SM-026` to `SM-030`. Each §03 preset button prints a written
question from a display field, leaving the frozen ranker queries untouched; the §00 panel and the
§03 hint describe the transaction as the case does; the will sends the residue rather than receiving
it; only the buy-sell formula is credited with triggering events; §06's Log check names the outright
gift rather than a rejected one; the §10 basis example states its reason instead of pointing at the
file; A2's third meeting type reads as prompt text; C3 and C4 stop answering their own reveals; and
the run sheet gains a Changed 2026-09-19 block, with its drop order and its §07, §08 and §09 slots
corrected.

### Session 3 · mechanics and instructor materials

The four work-along gates that never flipped (the map, the presets, the C3 prediction, the C4
re-vote) flip on completion; the checklist completes on copy; the transcription stamps read like
stamps; the sorter progress line no longer runs an item into its instruction. The teaching aid
(`.htm`, `.md`, one-page `.pdf`), the verify brief, the worksheet and the run sheet say what the page
says, and `instructor-notes/session-3-before-monday.md` is the simplified list: five things that
must happen, three worth the time, the Monday setup and the after-class exports. Register: DW-056
and DW-041 carry a dated line.

## 2026-09-18 · Session 3 final pass: the page teaches from bullets, the room answers aloud, and the silent run works first time

Branch `claude/session-3-polish-u5wrkk`, merged as PR #31 on 2026-09-19. Thirty-nine ledger
items (FF-001 to FF-039) in `docs/changes/2026-09-18-session-3-final/`, one commit each, with a
jsdom check per item in `checks.mjs`, the handback, the teachability plan and the ledger. The
2026-09-17 items it builds on are recorded there too: the §01/§02 merge to one section of 7
minutes, §09 trimmed to 4, §11 gaining the course data rule and a Part 1 brief, and the run sheet
rewritten around a costed clock. Core is 11 sections and 62 planned minutes; the appendix 83; 18
interaction roots, unchanged; the em-dash baseline reproduced at 4 literal plus 3 entity after
every commit; the four §03 preset rankings identical to the decimal before and after.

### Session 3 · what the room meets

§00 prints the session objective above the bridge and says in one sentence who the Coles are.
The bridge's four checks carry letters and render in a scrambled order, so the room answers
before anyone clicks (key C A D B). §03 lists the ten passages by number before ranking. §04's
commit carries the Zoom poll's four options with the same letters. Every sorter's items and
buckets, every quiz option, §06's stages, §07's turns and §11's checklist are numbered or
lettered, and each hint asks one question the room answers aloud. §06 links to Session 2's
seven-step sorter. §11's closing block is the written check against the objective.

### Session 3 · §08, the silent run

The three prompts take the §07 summary as their only input: the follow-up letter with every
sentence traced to a summary line, the task table with "not given" where the summary names no
owner or date, and the next agenda. Each Copy button carries the summary with the prompt. The
summary is rendered in the section from the same constant §07 shows. The four steps of the run
are printed in a panel. Example outputs, one model's answers to prompts 1 and 2, sit behind a
button under each. No vendor application is named anywhere on the page or in its footer.

### Session 3 · coherence and the three non-advisors

§06's chain no longer asserts failures §07 shows did not happen; §07's categorisation output
obeys its own five-heading instruction and becomes the constant §08 runs on; §03's document
sentence accounts for all ten passages; §11 stops assuming a recorded Session 1 baseline; §10
names reverse prompting. One paragraph at §06, and one sentence each at §07 and §11, give the
three learners who do not run client meetings a recurring meeting of their own to work with.
Every section's explanatory paragraphs became a thesis line and bullets: core static text
4,054 to 3,303 words, with every source line, chip, hint, prompt and verbatim panel kept.

### Instructor materials

`instructor-notes/session-3.md` rewritten against the page; a one-page teaching aid
(`session-3-teaching-aid.pdf`, with `.htm` source and `.md` copy) built from the two audits'
measured failure modes; six paste-ready Zoom polls; three Canvas posts drafted from the audits'
verdicts; a verify brief for §09. Register: DW-123 records the V5 timing line red since the
minute cuts.

## 2026-09-14 · Session 2 polish: eighteen seams and craft fixes after the three deletion batches, and nine proposals for the instructor

Branch `claude/session-2-execution-314n0n`, eighteen item commits after the
register (PL-002 to PL-033 by id), one finding each, from a seven-dimension
survey of the page at 88d89c9: seams the deletion batches left, sentence
craft, terminology, headings and labels, interaction quality, interaction
uniqueness, and mechanical correctness. Every figure, name, date, chip and
citation reads as it did; the em-dash baseline reproduced at 2 literal plus
38 entity after every commit; every section's word count holds or falls
(24 words fewer in all); the interaction count holds at 19. Records in
`docs/changes/2026-09-14-session-2-polish/`: the register of 37 findings
(18 landed, 9 proposed, 9 examined and kept), the recommendations, the
harness and the handback.

### Session 2 · §01 to §04

§01's explanation of temperature ends "no theory behind that number: it is
simply what works for essays" (PL-005). §02's lede reads "Two models two
dollars apart per million tokens can differ fourfold" (PL-009) and its
frontier paragraph "Plotted together, they scramble the price-sheet
ranking" (PL-010). §03's prompt-length panel is labelled a point, not a
result (PL-016). §04's builder names each level scale as a group for a
screen reader and marks the selected starter prompt pressed (PL-018,
PL-019).

### Session 2 · §05 to §08

§05's feedback on items 2 and 6 prints the section sign where it printed
the literal "&sect;" (PL-020). §06's two subheadings take sentence case
(PL-021), the buy-sell paragraph reads "The questions it asked back are
below" instead of a sentence that misparsed and repeated the panel's label
(PL-022), and the panel's hint line, the third statement of one instruction,
is gone (PL-023). §07's Check 03 card no longer repeats "Training data has a
cutoff; the Code does not" from the Type 03 card (PL-027). §08 opens "§04
rebuilt one of your prompts" rather than "Section 04, the workshop" inside a
section whose own eyebrow reads Workshop (PL-028); the first live-audit
criterion reads "Pasted in as written, it produced something", no longer
addressed to a peer reviewer the 09-13 rebuild retired (PL-029); the three
template buttons carry a pressed state (PL-030).

### Session 2 · appendix

B1's live-run doit points at what §01 now does, "§01 explains the
difference and how to narrow it", where it pointed at the comparison
exercise JN-008 deleted (PL-002). B4's adoption chart lays out for its
three rows: the caption names rows 1 and 3, the axis ends at the last bar,
the caption starts at the frame's edge instead of running past it, and the
frame loses its empty band (PL-025). B5's question reads "if a reliable
prompt has to be specified as carefully as §04 required" (PL-032) and its
two room-percentage boxes carry names (PL-033).

### Records

The committed profile is regenerated: it had recorded §02 at 610 words
from before JN-037 (PL-015). Nine findings are proposed rather than landed
because each changes a figure, a date, a chip, a family tag, a component
or page-level CSS, and are ranked in `recommendations.md`; the first two
are accuracy findings the instructor can settle in a minute each: §07's
"three of the six items would survive" against its own tally's five, and
the footer stamp of 2026-09-12. The run sheet carries a "Changed since the
09-13 run sheet" block and no slot moves.

---
## 2026-09-14 · Session 3: rebuilt after §03 for the room it has, and a third shorter before it

Branch `claude/lucid-volta-bi2rfg`, twenty-eight item commits after the plan
(JN-005 to JN-030), from the instructor's manual-pass notes of 2026-09-13,
given in chat. The plan, the ledger, the verbatim notes, the per-item browser
harness and the handback are in `docs/changes/2026-09-13-session-3-manual-pass/`.

### Session 3 · §00 to §03 say less; the mechanism stays

The pacing panel is the four depth buttons and the three timing cells, as on
Session 2 (JN-018). The opening sentence names Session 3, not tonight
(JN-019); the household restatement block from the case panel to the first
work-along is gone (JN-021); the Case facts button sits at the top-right
(JN-016). §01 is half its length and the meaning map draws a dashed connector
to each of a term's three nearest neighbours with the distance at the midpoint
(JN-024, JN-025). §02 keeps Wolfram's alligator and crocodile in fewer words,
and its sorter lists each pair under the bucket it was placed in, with a tick
or a cross and its why at once, through one sorter function the whole page now
shares (JN-026, JN-027). §03 is four bullets, split, index, rank, answer, and
one paragraph; the term-weighting formula is gone (JN-028, JN-029). The three
sentences that called the 2023 appraisal's retrieval score zero now say it
ranks third at 3.3 because it shares only "value" with the question, and that
Meg and CPC appear in no passage; the four preset rankings are unchanged
(JN-030; DW-001, DW-002, DW-003 and DW-076 close together under D6).

### Session 3 · No cold open; the bridge opens the session

The cold open, its eight-check analyser and its styles leave this page on
the instructor's instruction (JN-022, JN-023); the four-item bridge on the
Session 2 verification order is the opener. Pedagogy s4's ritual parameter
is deviated from on session-3 by instruction.

### Session 3 · The core after §03 is rebuilt at a beginner's depth

§04, "What grounding fixes, and what it does not", is one section where the
old measured-retrieval and measured-hallucination sections were two: a
prediction committed before any figure, then Anthropic's finding-step rate
(5.7% to 1.9%) and the Stanford grounded-tool rates (17% to 33% against 43%)
in plain words with one chart; the volume calculator, the four-option
valuation prediction, the Vectara leaderboard passage and the toggle matrix
are gone (JN-005). §05, grounding compared with fine-tuning, moves from the
appendix into the core with Wolfram's tell-it-once observation and the
Tuesday test, a one-item quiz answered per option (JN-006). §06's workflow
chain says, for each stage, what the tool does, what you check and what is
inherited if you skip it (JN-007). §07 opens the note-taker's four stages one
at a time on the Cole excerpt, says how to use one before, during and after,
and carries a copy-ready instruction; the keyword note scorer is gone
(JN-008). §08 is new: Claude in Word, Excel and PowerPoint for the client
review, one prompt per app, three rules, and a sorter placing six tasks
against the apps or "not an AI task"; the add-ins are named on the
instructor's instruction with no reachable vendor page (JN-009, DW-121). §09
is the two obligations, five vendor questions, a two-item verify block and a
four-item quiz; the state-count paragraph with its marker, the California
exposure and the fabricated case item are gone (JN-010). §10 sorts six lines
from the review as said, recommended or neither and keeps the interrogation
prompt (JN-011). §11 is a ten-step meeting checklist with a gap readout and a
copy button, then the three assignment cards; the peer-exchange scorer and
the AI-usage-policy section's citation widget are gone (JN-012).

### Session 3 · The appendix

C1 (chunk size) and C5 (hybrid search) leave the page (JN-013). Four sections
are new (JN-014): A1, do you need retrieval at all, on Anthropic's 200,000-
token guidance and the context-window record; A2, the intake questionnaire
drafted with AI, a prep-prompt builder; A3, check the summary against the
transcript, a sorter with two lines written wrong on purpose and labelled so;
A5, five questions for a note-taker vendor, an email builder. C3 is trimmed
to the January 2025 article's claims and C4 to its four phases, with no time
of day named anywhere on the page (JN-020). Core 67 minutes over twelve
sections, appendix 83 over six; 150 in all.

### Repository

A9 for `session-3` re-recorded from 86 literal / 12 entity (98) to 6 / 3 (9)
across sixteen commits on the instructor's K1 instruction (DW-122, one line
each); the majority form stays literal. `SOURCES.md`: session-3 clauses
updated for `src-wolfram`, `src-case`, `src-kitces-notetakers`, `src-wiretap`;
removed for `src-vectara`, `src-finra2409`, `src-secpri`, `src-regsp`,
`src-kitces-advisortech`; added for `src-context-windows`. Footers,
bibliography, the unsourced-claims register (11 to 9) and the case-fact
inventory regenerated. Register: the Session 3 decision paragraph, rows
DW-121 and DW-122, dated notes on nineteen rows. The run sheet is rewritten
for the new sections. `docs/audits/profiles/session-3.json` is new.
## 2026-09-13 · Session 2, batch 3: the triage explains itself in bullets, the case gate leaves the page, and §02 says what a benchmark task is

Branch `claude/beautiful-maxwell-1bqad4`, three commits (JN-035 to
JN-037), the last two landed 2026-09-14. The six explanations that follow
a classification in §07's triage were paragraphs of up to 130 words; each
is now four or five short lines in plain language, opening with Correct or
Not this one, with every date, docket, amount and condition as the 09-12
key stated them. The verification gate under the Case facts dialog, the
last one on the page, is gone under the instruction that removed the §04
gate in batch 2; its items are in the run sheet's §07 verify list, and
DW-056 records that the other five lessons keep their copy. §02 has a
second block after the five advisory tasks, "What a benchmark task is":
how the chart's cost per task is measured, then six cards, one per kind of
question the index draws on, each with a prompt written for the page in
the shape of that kind and a line on how it is scored, labelled
illustrative; the kinds are described in general terms and DW-118 lists
the block for a browser check. Records in
`docs/changes/2026-09-13-session-2-manual-pass/`.
---

## 2026-09-13 · Session 2, batch 2: ten sections cut to what the room needs, and four things rebuilt

Branch `claude/beautiful-maxwell-1bqad4`, twenty-nine item commits after the
batch-2 plan (JN-006 to JN-034), from the instructor's second batch of
manual-pass notes, given in chat and implemented the same day. Records in
`docs/changes/2026-09-13-session-2-manual-pass/`.

### Session 2 · §01 to §03 say less and source more

§01's vote now reveals seven plain-language sources of difference between two
runs of one prompt, sourced to the Messages API reference (new record
`src-api-messages`, fetched today: temperature is deprecated on current models
and even zero is not fully deterministic), the context-windows page, the
models overview (every model ID is a pinned snapshot) and the help-centre
records on personalisation and memory. Its explanation is a third of its
length, the comparison exercise is gone, and the three consequence cards are
shorter, the first about a compliance review and the third a consequence
rather than a fact. §02 defines a task with five examples from an advisory
week before it compares costs, loses its decision block, verification panel
and unverifiable token clause, names Fable 5.1 in Finding 01, and its
estimator is a personal task mix priced across a routine and a frontier tier
with constructed token assumptions labelled so. §03's opening paragraphs lose
a third of their words and its rebuild exercise; the persona evidence stands.

### Session 2 · §04 builds prompts one element at a time

The verification gate leaves the page and its six items move to the run
sheet. The fixture pack and the paste-and-rank scorer become one builder:
three premade prompts, each with its Cole input read from the injected case,
four elements at four levels from absent to specified and checkable, the
prompt redrawing with each element labelled by name and level; a load button
hands the assembled version to the rewrite editor, whose scaffold is
unchanged. Forty-eight element variants are written new and name no case
figure.

### Session 2 · §05 to §09

§05 loses its discussion block. §06 opens each interview question on the
click that ticks it, gains five reverse-prompting starters (new root t-s8b),
names the technique in its title, loses the case restatement and the
standing-constraint panel (the run sheet says the rule aloud). §07 chips both
base rates on the sentence (Dahl; Magesh), wraps the chart caption that ran
over the frame, and says how to check whether a ruling or case is
superseded. §08's peer review becomes the instructor's live audit, scored
along by the room, superseding decision D5. §09 keeps its two cards, the
baseline capture and the checklist; the first draft, the reading list, the
grounding paragraphs, the work-along and the closing question are gone, the
reading list and the question carried in the run sheet.

### Session 2 · B2 has Three Cups

A predict-then-reveal click-through (new root t-s2b, family
estimate-then-reveal): predict, three covered cups at 33%, lift one to 50%,
lift another to 100%, the prediction drawn against the number reached, the
constructed-artefact disclosure on the page, play again. The explanation
paragraph is verbatim from the brief with one H chip to Wolfram.

### Repository

A9 for `session-2` re-recorded from 61 to 40 total (59 to 38 entity) across
fourteen commits on the instructor's K1 instruction (DW-115, one line each). `SOURCES.md`: new
`src-api-messages`; session-2 clauses on `src-personalization`, `src-memory`
and `src-models`, the last re-fetched today at its current address. The run
sheet carries the §04 verification list, the live-audit slot, the §09 reading
list and closing question, and the batch-2 changes at the top. Register: the
batch-2 decisions, rows DW-118 and DW-119, notes on ten rows. Appendix
regions regenerated for three retitled sections. The interaction count is 19.
---

## 2026-09-13 · Session 2: the filler goes, and the bridge asks three things Session 1 taught

Branch `claude/beautiful-maxwell-1bqad4`, five item commits after the plan, from
the instructor's first batch of manual-pass notes, given in chat and implemented
the same day. The plan, the ledger, the verbatim notes and the per-item browser
harness are in `docs/changes/2026-09-13-session-2-manual-pass/`, with the kickoff
prompt that governs the pass.

### Session 2 · §00 is the title, the lede, the depth control and the bridge

The block from the case heading to the bridge's work-along gate is gone (JN-002):
four case cards, the L chip line, four outcome cards, the nine-term glossary, the
before-we-start block and the g1 gate. §00 falls from 727 words to 149. The pacing
panel keeps its four depth buttons and three timing cells and loses its heading,
its two paragraphs and the state line under the buttons (JN-004). The footer's
`src-case` entry lost its only chip with the cards, so §04's fixture sentence, the
one sentence still resting on the case file, carries it.

### Session 2 · The bridge is three items, all delivered on 2026-08-31

Tokens: which side of the price is dearer; output is five times input on every
current tier. Context: what travels with a message; all previous conversation
history plus the current message, the system prompt, every message including
tool results, images and documents, and the tool definitions, all billed as
input. The new-chat rule: the instructor's ten-to-fifteen-turn working rule with
the two reasons the vendor documents, the re-sent history and the degradation the
page calls context rot; the key says which part is a heuristic. Both vendor pages
were fetched 2026-09-13; `SOURCES.md` gains `src-context-windows`, and
`src-pricing`'s session-2 retrieval moves to today (JN-005). This supersedes the
D3 text of item 4 and, by instruction, the four-item parameter for this page.

### Session 2 · The cold open is heading, box, button

The opening line, the first-run sentence and the work-along gate are gone
(JN-003); the label above the box stays for screen readers. Session 1 had already
dropped the same opening line (DW-062).

### Session 2 · The Shift+U override is gone

Badge, both handlers and the stale comment (JN-001). Every panel it revealed has
its own reveal control. `scripts/verify-browser.mjs` scopes its two override
assertions to lessons that still bind the override; the skill's V8 and DOM-mode
Shift+U line are red for session-2 by design (DW-116). README no longer says
every lesson page carries the label.

### Repository

A9 for `session-2` re-recorded 66 to 61 total (64 to 59 entity) across three
commits on the instructor's instruction (DW-115). `docs/case-fact-inventory.md`
regenerated as the drift surface fell. `docs/audits/profiles/session-2.json`
regenerated. The run sheet's §00 slot describes the three items and opens with
what changed. Register: the 2026-09-13 decisions in the header, rows DW-115 to
DW-117, dated notes on twelve rows.
---

## 2026-09-12 · Session 2 §00: the opening block loses its excess wording

Branch `claude/bold-mccarthy-b7nvcf`, one commit. The s0 trim that DW-093 held
open, done on instruction.

### Session 2 · §00 from 1,037 words to 768

The block from the case heading to the bridge gate ran 892 words and runs 636.
Cut: the paragraph on the three confidentiality landmines (its two facts, the
inquiry and that Nathan has not been told, survive as one clause in the asset
card); the student-facing time budget and its note, so the `APXMAP` region is
retired from the page, with the pacing panel above and the footer table carrying
every figure it did; the restatement of the outcomes inside "Before we start";
and the sentence that called the cards "injected", which they are not. The case
cards keep every figure and every fact a later section or the spine brief relies
on, in fewer words; the recurring-question card is byte-identical. The nine-term
glossary and the outcome cards stand, Outcome 03 shorter. Both em dashes in the
block stay where they were, so the A9 count is unmoved and no baseline is
re-recorded. `docs/case-fact-inventory.md` regenerated: the drift surface fell by
one.

## 2026-09-12 · Session 2 pre-flight: the page stops saying what is false for this room

Branch `claude/upbeat-galileo-3tbnmw`, eleven commits after the plan. The
review order of 2026-09-11 (`docs/audits/session-2-review-2026-09-11.md`)
found 140 items; this entry lands the decided and mechanical ones and leaves
the rest as register rows. The plan and the handback are in
`docs/changes/2026-09-12-session-2-preflight/`.

### Session 2 · Eight sentences that were false for this cohort

The bridge's fourth item now retrieves the ten-to-fifteen-turn restart rule
Session 1 taught (D3); its old key also named the wrong third confidentiality
landmine against `CASE.md` Part J. The section map no longer says Session 1
established the confidentiality boundary or that the templates were written
before any framework was taught; the workshop says what is true, that the room
heard eight checks read aloud and never saw them rendered. The cold-open
follow-up is a first run, not a comparison with a paste nobody made. The
checklist and the B5 card refer to the baseline recorded in Session 2. "Section
6b" is gone from three sentences that named an id no learner sees.

### Session 2 · §07 stops teaching four things a learner could repeat and be wrong about

The live-run prompt asks about non-voting LLC units, which is what the Cole
structure sells. The Kessler feedback says there is no discount appraisal in
the file, as `CASE.md` F.7 and the page's own close say. The Rev. Rul. 2004-64
Situation 3 feedback states the ruling's own conditions rather than a
related-or-subordinate rule the ruling does not contain, and Davidson is
described as the self-cancelling installment notes it involved. Both Woelbing
dockets are named with their dates. The §04 verification block now lists the
four authorities the key states as holdings, the §2036(b) stock-versus-units
distinction and the portability item, drops five authorities that were never on
the page, and locates Kessler in §07. Every one of these is posed to the
instructor as a question to confirm against the primary text; Situation 3 and
the two dockets rest on secondary sources.

### Session 2 · The workshop runs for a learner with no templates

The fixture pack of the 09-07 audit's §5.5: three inputs read at parse time
from the injected case (a badly drafted reply to Meg built from `COLE`
constants, the Part O meeting excerpt as five untidy lines, the D8 memorandum
chunk with the structure paragraph), three starter prompts each missing two
P.T.C.F elements and labelled exercise material on the page and in the footer,
a five-step procedure, and a button that loads the starter into the scorer. No
figure is typed; the case-fact drift surface fell by one rather than growing.

### Session 2 · Provenance

The slopegraph's published-rate claim was chipped to the synthetic case; it now
chips Anthropic's pricing page (H, re-fetched 2026-09-11) and a new
`src-openai-pricing` record carried at M with its retrieval honestly unrecorded.
The Google prompting guide, taught since the page was built, has its chip. The
Anthropic prompt-length sentence with its bold `[NEEDS SOURCE]` is cut: the
host is unreachable and the 09-07 edit list allowed the cut. The temperature
bars, the Laplace answer set and the parenthesis predictor say they are
constructed; the 41.8% adoption row its record does not cover is gone; the
300M/71M token counts are marked unverified until the re-pull; the case cards
carry the case's own chip; the Magesh figures chip Magesh. Four unsourced
clauses in §02 are narrowed to what the chart shows.

### Session 2 · Mechanics

Every interaction is tagged as the family it is (the estimator a sandbox, the
assemblers assemblers, the vote a commit, the two tick lists gates), §05's quiz
is tagged and §07's triage no longer borrows its id, and the retrieval-bridge
tag sits on the bridge. The retagging exposes a §03 to §04 adjacency that was
always there; it is flagged on DW-094, not fixed. The depth bar lights one
button at load; the frontier toggle is labelled by state; the buy-sell
questions are numbered rather than hidden by transparent text; the illegal
parenthesis is refused instead of taking the count to minus one; B5's four
phases sum to its eighteen minutes; the simulated P.T.C.F readout matches the
Format string it claims to satisfy; a nine-term glossary card opens §00. §08
says it runs between sessions (D5). The footer stamp is current.

### Sessions 2 to 4 · Ritual parity

`COLD_CHECKS` and its renderer are copied byte for byte from Session 1 into
Sessions 2, 3 and 4 (DW-066), and the reader-addressed pacing block and its
"Minutes by section" heading likewise (DW-074). Session 0.1's handler has a
different shape and is untouched; the row says so.

### Repository · Run sheet, register, report

`instructor-notes/session-2.md` is the clock-time run order with the corrections
slot split as D7 decided, six Zoom polls, and the fixture fallback line
(DW-095). Fifteen register rows are annotated or closed and ten opened
(DW-105 to DW-114). The 2026-09-11 review's proposed row numbers collided with
DW-103 and DW-104, which PR A had already used; they are renumbered P-01 to
P-16 in that file. The profiler's acronym list carried a retired term the
migration battery greps for; removed.

### The gate

`test-editorial-regions.mjs` 9 passed and T7 reproduces session-2 at 2 literal
plus 64 entity em dashes after every commit; `verify-editorial.mjs` 0 hard
failures and session-2 no longer appears under A15; `verify-case.mjs` 6 of 6;
`inject-case.mjs --check`, `inject-sources.mjs --check`, `build-appendix.mjs
--check`, `build-bibliography.mjs --check`, `build-unsourced.mjs --check` (11
claims), `build-cardsort.mjs --check` and `case-inventory.mjs --report-check`
all current; `verify-migration.mjs` 15 passed with check 20 pinning session-2's
three figures. The skill's `validate_lesson.py` still reports V6 (17
interactions against the 13 to 15 band, and three adjacencies) by design, and
V2 on the footer hyperlinks by the upstream defect; `validate_dom.js` in DOM
mode executes with no script errors and marks all sixteen gates, failing only
its stale `#pnum` assertion. A scratch jsdom drive of every widget path passes.

---

## 2026-09-08 · Nine decisions taken, and the mechanical bundle lands

Branch `claude/pr-a-mechanical`, seven commits: the decisions, one repair the
first validator surfaced, and PR A's five from `audit/AUDIT-2026-09-07.md` §6.

### Repository · All nine decisions answered

The audit put nine decisions to the instructor, each with a recommended default
and the cost of the alternative. Every default is taken as written and recorded
as a dated block under the register's amended header, in number order, naming
what each one releases. The pages are worked in the room at core-only depth
(D1); DW-041 is recorded in `CASE.md` §A.5 rather than four lessons being
rewritten (D2); bridge item 4 is replaced with the ten-to-fifteen-turn restart
rule the room was actually taught (D3); the assignment is three templates and
nothing else (D4); §08 goes async (D5); the VALOPT constraint lifts after
2026-09-14 (D6); the corrections slot runs at 6:03 PM, split so the
chart-dependent items move to §02's opener (D7); README's four `[UNVERIFIED]`
fields are deleted rather than supplied (D8); and the site does not take on
dates or grade weights now that no external record holds them by reference (D9).
PR B was blocked on D4 and PR C on D3, D4 and D5. Both are now unblocked.

### Session 4 · The lesson parses again

`5ef0842` relabelled the drawing widget's fallback card on 2026-09-08 and wrote
"the browser's drawing surface" into a single-quoted JavaScript string. The
unescaped apostrophe closed the literal, and Chromium had been reporting
`SyntaxError: Unexpected identifier 's'` on load ever since. The block that
failed to parse is 95 KB: every section 04 to 08 widget, the gate marker, and
both Shift+U handlers. The lesson was serving as a static document.

No text checker could see it, and the one battery that executes the page,
`verify-browser.mjs`, is recorded as not run at the 09-03 gate and again at the
09-07 gate. It is the first thing PR A runs. Fixed with the escape the file
already prefers; the rendered card is unchanged. Opened and closed as DW-103.

### Five lessons · The override stops firing from inside a text box

Eight `keydown` handlers acted on Shift+U with no test of the active element.
Two of them had a `TEXTAREA`/`INPUT` guard sitting eight lines too low, where it
protected the arrow keys and never the override; six had none. All eight now
open with the same guard, ahead of the key test, and it tests `contenteditable`
as well. `verify-browser.mjs` gains check 13b, which turns the 09-03
reproduction into a standing negative test: a fresh context per lesson, focus
into the first box a reader can type into and then into the cold-open textarea,
Shift+U, and an assertion that none of the five distinct reveal mechanisms
moved. Session 2's cold-open textarea is the first thing the room types into on
2026-09-14 (DW-064).

The override badge read five different ways and `session-0.1` had no `#ovr` at
all. All five now read "reveal all answer panels"; `session-0.1`'s badge takes
the shared id, with its rule restated in the page's own CSS rather than edited
into the managed style fence. The separator is still per file, because a single
one would either raise two A9 baselines, which is impossible by rule, or lower
three pinned figures, which needs the instructor's instruction. Both residues
are on the row (DW-085).

### The hub · The client-data claim narrows to the one that is true

`index.html:1081` said every example across all five sessions uses one synthetic
household, carrying an `[UNCONFIRMED]` marker and a CLAIM annotation that called
the sentence wrong in both directions. The annotation already held the fix, so
it is applied: the claim narrows to client examples, and to "these lessons",
which stops it counting six published pages as five. The promise a student
actually reads is unchanged. `docs/unsourced-claims.md` is regenerated with the
marker: 13 marked claims to 12, nine `[UNCONFIRMED]` to eight (DW-071).

### Session 1 · Section 02's rank curve says what it is

The chart is a harmonic series the page generates, and nothing on screen said
so; the nearest illustrative label belonged to a panel that closes fifteen lines
above it. On 2026-08-31 the instructor read its figures aloud as measurements,
which is what moved this from a matter of taste to a live defect. The chartbox
now carries an illustrative chip, placed below the readout so it is on screen in
both axis modes, and one caption sentence stating the construction; the log-log
readout says the curve is drawn from that formula rather than measured from a
model. No figure changed and `session-1`'s A9 holds at its pinned 67 (DW-072).

### README · No grade, no calendar, no unverified fields

README told a reader that the Session 1 baseline and the Session 2 rewrites are
graded components of the final project. Nothing here is graded and nothing ever
will be; README sat outside the 2026-08-27 purge population, so it was the last
surface saying otherwise, and it contradicted the rule that nothing on the
site is graded. The replacement names
no session, because the baseline the old sentence assigned to Session 1 was
never captured there. Under D8 the date column and the contact line are deleted
rather than filled in, and three lines say where dates and grading live and why
a date printed on a page goes stale. "Fall 2026" goes from line 3, and from one more
place: `build-changelog.py` was writing it into the eyebrow of every generated
changelog page, so closing it on the hub and on README had left this page as the
last surface on the site carrying a term label. Two residues picked up while
those files were open: the override badge is described as being on each lesson
page rather than in the top bar, which is where two of the five keep it, and
DW-073's "thirteen marked claims" is now twelve, because the hub's marker and
its annotation came out together (DW-078, DW-079, DW-098, DW-073).

### Repository · The delivered tag, cut but not published

`session-1-delivered-2026-08-31` is cut against `8442160`, the tree live during
the session. It could not be pushed: GitHub returns 403 on every attempt while
the same session pushes branches to the same remote, so the credential is scoped
to `refs/heads`. The row stays open rather than being closed on a tag that does
not exist on the remote, and carries the command, the target and the error. The
target commit is immutable, so cutting it later still freezes the right tree
(DW-096).

### Repository · Why session-0.1 measures three em dashes and session-1 sixty-seven

Found while establishing that the override badge could not carry one separator
in all five files. `editorial-regions.mjs` claims its script region with a regex
over the raw text, before the comment rule runs and with no check that the tag
is real, and `session-0.1:10` is a comment whose prose warns against
`<script src>`. That string matches, and the span it opens runs from line 10 to
line 1016, 79,328 bytes, taking the head, the topbar and every section inside it
out of the population A8 and A9 measure. The badge at `:550` classifies as a
script string literal where the same element in the other four lessons is body
prose. The recorded figure is an honest record of what the classifier measures;
what is wrong is how little it measures. Left open, because narrowing the regex
raises a measured count and a rise is impossible by rule, so the fix and its
re-baseline are one instructed edit (DW-104).

The separator claim itself is now measured rather than argued: unifying on a
middle dot gives 1/65, 2/63 and 85/12 against baselines of 1/66, 2/64 and 86/12,
so A9 passes, because a fall is legal to the checker, and T7 fails on three
files (DW-085).

### The gate

`verify-browser.mjs` 0 failures over six files and 10 new 13b assertions;
`verify-editorial.mjs` 16 rules clean, 0 hard, 9 advisory;
`test-editorial-regions.mjs` 9 passed with every A9 figure unmoved;
`verify-migration.mjs` 15 passed; `verify-sources.mjs` 5 of 5;
`inject-case.mjs --check` 6 current; `verify-case.mjs` 6 of 6;
`case-inventory.mjs --report-check` current; `build-unsourced.mjs --check`
current, having exited 1 before this branch; `verify-style.mjs` clean with
`RESTYLE_SWEEP` pointed at the installed skill (DW-080 is the hard-coded path).
The storage grep and the externals allowlist are both empty.

---

## 2026-09-08 · The repository stands alone from the submission platform

Branch `claude/session-1-review-session-2-prep-prjqbf`, one commit.

### Repository · No file names the LMS

By instructor decision the repository no longer refers to the platform through
which assignments are submitted, by name or by role as an authority. The
2026-08-25 purge row in `MAINTAINING.md` now reads "the LMS by name"; the
Tier A and Tier B rationale says that dates, deadlines, submission and grading
are set by the instructor outside this site; the purge check is written as a
bracketed regex so the pattern does not match itself. `docs/deferred-work.md`
records the decision in its header, re-states D4 as a page decision (the site
is the specification of its own assignments) and opens D9 (whether the site
now carries dates and grade weights itself; recommended no). The superseded
inventory section in `docs/session-1-feedback-inventory.md`, one note string
in `scripts/editorial-baseline.json`, and `audit/AUDIT-2026-09-07.md` are
reworded in place; the audit gains §12.5 recording what moved and what
remains.

### Session 4 · One label

The drawing widget's fallback card named the HTML element in its heading, in
a way a reader could mistake for the platform. It now reads "Drawing
unavailable". The `<canvas>` element, its ids and the design-tool
"canvas export" comments in `scripts/build-case.mjs` are untouched; they are
not the platform.

---

## 2026-09-07 · Session 1 measured against the room, and the queue re-cut for Session 2

Branch `claude/session-1-review-session-2-prep-prjqbf`, one commit. No served
lesson, script, baseline, source record or `CASE.md` line changed.

### Repository · The first delivery audit

`audit/AUDIT-2026-09-07.md` reads the Zoom transcript of Session 1 (2026-08-31,
174 minutes) against the page the room saw. The lesson page was opened at
01:18:41 and was on screen for 95.5 minutes; its designed sections ran for
about 42; 2 of 17 interactions fired. Of ten core sections, two ran as built
(§02, §03), one ran without an interaction to fire (§05), four were delivered
as talk without their exercise (the cold open, §07, §08, §09) and three did not
run (§04, §06, §10). §10 holds the baseline capture the page calls the one
thing that cannot be reconstructed later. No appendix section ran. The audit
carries the contiguous timeline, the nineteen-row coverage table, what the
pages said Session 1 would produce against what it did, and the dependency of
`session-2`'s retrieval bridge on it: two of its four items retrieve content
the room never received.

Three things the session showed turned out to be the repository's business, and
each has a row.

### Repository · Twelve rows, one raised, eleven dated

DW-087 to DW-098 open: the `session-2` lines that presume a Session 1 baseline
(DW-087); bridge item 4 (DW-088); the assignment specified three ways (DW-089);
§6b's missing path for a learner with no templates and no clients, answered by
a fixture pack derived from the injected case corpus (DW-090, with DW-091); the
corrections owed to the room, provisional until an adversarial verification
pass returns (DW-092); `session-2`'s prose density and its two adjacent-component
repeats (DW-093, DW-094); the one-line instructor note (DW-095); the missing
delivered tag (DW-096); the forty-one minutes of `session-0.1` content delivered
from the product (DW-097); and README's residue (DW-098). DW-078 rises to
MAJOR: nothing on the site is graded, and README is now the one surface saying otherwise. Dated notes on
DW-005, DW-021, DW-041, DW-050, DW-062, DW-064, DW-066, DW-072, DW-073, DW-074
and DW-075 record what the delivery changed for each.

### Repository · The queue, and the week

The register header now opens with a 2026-09-07 block that keeps the 09-03
text beneath it. Six pull requests in order (mechanical bundle; the §6b fixture
pack; Session-2 pre-flight; the run sheet; the record; a Chromium dry run with
an adversarial read), a time model for 2026-09-14 (44 fixed minutes, a 1.7x
multiplier on planned core minutes measured from Session 1, 65 planned core
minutes fit, §08 goes async), a clock-time run order with the baseline capture
at 6:21 PM and a corrections slot at 6:03 PM, eight decisions with recommended
defaults, and a per-PR model recommendation with its evidence.

### The commits

- **`dba2a51`** This entry, `audit/AUDIT-2026-09-07.md` (new),
  `docs/deferred-work.md`, and the regenerated `changelog/index.html`.
  **Opens DW-087 to DW-098. Raises DW-078.**
- **`f34cef0`** The served changelog page gets its style fence back; the
  build had run without the sweep on its path (DW-080).
- The third commit, 2026-09-08: the audit's §12 folds in four analysts that
  returned overnight (protocol fidelity: 3.5 of 32 section-loop moves
  executed; learner feedback: 24 of 50 terms undefined at first use and a
  §6b premise false for this cohort; repository status: the S-corporation
  remark against `CASE.md` §B.1; Session-2 readiness: a sixteen-item
  line-anchored edit list for PR C). **Opens DW-099 to DW-102. Supersedes
  DW-026 into DW-094. Amends DW-022, DW-041, DW-050, DW-062, DW-073, DW-087,
  DW-092, DW-093.** The refutation pass over the spoken claims died to a
  usage limit twice and is not relaunched; DW-092 stays single-auditor.

---

## 2026-09-03 · The register re-measured, and the queue re-ranked for Session 2

Branch `claude/deferred-work-audit-reprioritize-kh0djg`, two commits. No served
page, script, baseline, source record or `CASE.md` line changed.

### Repository · Every open row measured against the tree

`docs/deferred-work.md`'s header was written on 2026-08-27, eight merged PRs
ago, and its queue still pointed at a course that had not started. Session 1
was taught on 2026-08-31; Session 2 is taught on 2026-09-14. The register's own
tie-break is proximity to teaching, so the audit re-measured all 55 open rows
(DW-001 to DW-070) against `main` at `8442160` and re-ranked what remains, with
the command or the file:line behind every verdict recorded in
`audit/AUDIT-2026-09-03.md`.

Forty-five rows are still true as written. Seven keep their substance with
corrected figures, locators or severity: DW-005 (thirteen SynthID chips now, not
eleven), DW-022 (the `src-aa` divergence is now documented in the record itself),
DW-024 (56 of 60 empty, not 55 of 59), DW-043 (the six CSS copies agree today;
the gap is the missing check), DW-055 (its bold sentence was deleted by Pass 2,
so the four-lesson contradiction is gone and the row drops to MINOR), DW-056
(ten `.verify` gates by class, not thirteen), and DW-064, which is raised to
MAJOR after a Chromium reproduction: with focus in any lesson's first text box,
Shift+U reveals every withheld panel, and `session-2`'s first exercise is that
box. One row had closed on the tree without being amended: DW-009, the hub
footer's term label, gone since `a5ede33`. Nineteen rows carried drifted line
numbers; the quoted string is the locator. DW-007 is re-owned to Claude Code.

### Repository · Sixteen rows the register did not carry

DW-071 to DW-086 open. The ones a student meets: a hub sentence its own
annotation calls wrong (DW-071); the `session-1` §02 rank-probability chart, a
constructed harmonic series with no illustrative label (DW-072); eleven marked
claims with no row, `session-2:1576` among them (DW-073); the instructor-
addressed pacing block and the in-class deixis that the session-1 passes removed
and sessions 2 to 4 still carry (DW-074, DW-075); a `session-3` panel label of
the shape DW-046 removed, holding DW-002's false sentence (DW-076); and the Case
facts control 92px and 76px off-screen at 380px on the two console-carrying
pages (DW-077). The repository ones: README's grading sentence and four
unverified fields (DW-078, DW-079); a verification surface that cannot run from
a clean clone (DW-080); moving-target sources ageing into September with no
re-pull owner (DW-081); the plan's unexecuted Phases 5 to 7 (DW-082); two
changelog defects, this file's newest entry included (DW-083); the 08-29 audit's
two contested rulings (DW-084); a five-way override label (DW-085); and three
lists of open work still living outside the register (DW-086).

### Repository · The queue

The header now states the calendar, what is broken on a served page, and a
ranked sequence in two halves: mechanical fixes that need no decision (DW-064
with DW-085 first, then DW-071, DW-066 with DW-074, seven minutes-each edits,
README and the verification paths), and decisions ordered by how many rows each
unblocks (DW-041, DW-003, DW-050, DW-056, DW-072, DW-021 with DW-073, DW-082,
the six ratchet records on one ratification, DW-084). The rubric behind the
order, and where judgement overrode the score, are the audit's §5 to §7.

An adversarial pass over the audit was attempted three times and never returned,
twice to a usage limit and once to a container restart. The audit says so in
its §9, and no verdict in it is independently refuted.

### The commits

- **`5b42575`** The audit register and the amended deferred-work register: the
  new header and queue, dated notes on 41 rows, DW-009 closed, DW-064 raised,
  DW-007 re-owned, DW-070's phase column filled, sixteen rows opened.
  `audit/AUDIT-2026-09-03.md` (new), `docs/deferred-work.md`.
  **Closes DW-009. Opens DW-071 to DW-086.**
- The second commit is this entry and the regenerated `changelog/index.html`.

---

## 2026-08-30 · The case sheets go sparse, and the ribbon scale becomes true

Branch `claude/case-sheet-redesign`, unmerged on purpose: parked for Jared to
merge after his first class session, not before.

### Case · Part L redesigned as sparse sheets plus a generated detail layer

The two Structure-tab sheets were dense: every balance-sheet row, ledger line
and percentage was drawn into the SVG artwork as a hand-typed literal, the
smallest labels rendered near 5.3 px effective in the modal, and no validator
tied any drawn figure to CASE.md data. Both sheets are redrawn as sparse
relational views, at most six dollar figures each, on a 720-unit viewBox whose
smallest authored text is 12.5 units: the effective minimum in the modal is now
12.5 px against the roughly 5.3 px the old 1240-unit sheets produced.

Everything the sheets no longer draw moved down, not out. Both balance sheets,
the year-1 cash ledgers, the unit-price arithmetic and the years-1-through-4
round-trip note render as HTML tables below each sheet, behind one **Show
detail** toggle, and `scripts/inject-case.mjs` generates every row from
`case-facts.json`: the moved figures are derived from CASE.md rather than
typed into artwork, which the old sheets never had. The toggle is a real
button with `aria-expanded`, and its hiding class is case-scoped
(`.case-dhide`, the `.case-off` precedent), so the Shift+U override cannot
reveal it. The standalone new-tab view removes the control and force-opens
the detail, the same treatment the tablist already receives, because a toggle
whose script did not come with it is a dead control.

### Case · The ribbon disproportion is fixed, and the scale is now stated

Sheet 2 claimed three times that ribbon width is proportional to dollars, and
five of its six flows sat near 5.6 px per million; the *"428 units pro rata ·
$2,140,000"* ribbon was drawn at `stroke-width="3.5"` where that scale demands
about 12, and the key paired 3.5 with $2,140,000 directly beside 11.7 for the
smaller $2,095,236, under the caption *"ribbon width ∝ annual dollars"*. It
had shipped through every check in the repo, because every check pins the
sheets as bytes rather than as facts. Every ribbon on the new sheet is drawn
at exactly 6 px per $1,000,000, tax arrow included, and the sheet caption
states the scale instead of asserting proportionality in the abstract. The
class of defect, drawn literals no validator reads, is opened as
`docs/deferred-work.md` **DW-070**; CASE.md Part N records the correction as
v4.4.

### Repository · What moved with it

The flowchart fragment's self-version is aligned to v4.0, matching the case
sentinels and the visible stamp. Both `<desc>` elements are rewritten for the
new content. `docs/case-fact-inventory.md` was regenerated with
`case-inventory.mjs --report` on Jared's explicit instruction, since the
injected block's counts and line offsets moved with the redesign. No case fact
changed and no figure moved; `editorial-baseline.json` and every recorded
verifier baseline are untouched, and the full migration-check chain, both
Chromium suites included, exits clean.

---

## 2026-08-29 · Verbatim quotations, and a rule for the baselines

Branch `claude/dw-067-wolfram-quotes-5zzqxl`, four commits, merged at `e1eab38`.

### Session 1 · Two paraphrases become quotations, and a script says so

Section 03 summarised the assigned article instead of quoting it, and the A1
n-gram box did the same with its five figures. Both are verbatim spans now. The
work landed against an instructor-supplied copy of the article: the egress block
that opened DW-067 in Pass 4 is still in force, so the article arrived as a file
attached to the task rather than from the web, and it is the sole source for
every span that landed.

`scripts/verify-wolfram-quotes.py` is what makes that a testable claim rather
than an assurance. It normalises whitespace, quote forms and HTML entities on
both sides, splits each quotation at its ellipses, and asserts that every
fragment is a contiguous substring of the article. The branch ends at **17 spans
checked, 15 exact, 2 terminal-period, 0 failed.**

The A1 box is two contiguous spans joined by one ellipsis, and the elision falls
exactly where the article carries an em dash. Splitting the quotation there is
what keeps all five figures verbatim and keeps a dash out of an attributed
quotation at the same time, which is the collision A10 exists to catch.

### Session 1 · A misquote found by the script, raised, then repaired

The verifier found one span in the six reading boxes that is not a contiguous
substring of the article: §02's second box had lost an indefinite article from
the sentence about what a token can be. The pass that found it had no authority
to repair a quotation, so it raised **DW-068** and left the box byte-unchanged.
The next commit restored the missing word and moved the sentence-closing period
outside the quotation marks, because the article carries a comma at that point
and leaving the period inside would have traded a dropped word for an added one.

Five of the six credit lines gained the article section their quotation comes
from in the first commit; the sixth was the flagged box, and it was left alone
twice on purpose before the last commit of the branch gave it its section name.
All six carry one now.

A third quotation, in the A2 paragraph, flattens the article's own quotation
marks around two of its words, so it is not a contiguous substring either. The
verifier **whitelists** it rather than reporting it clean, which means the run's
zero failures does not assert that this span was read. That is **DW-069**, and
it is open.

### Repository · A recorded baseline is re-recorded only on instruction

`MAINTAINING.md`'s re-baselining procedure now opens with a standing rule. Every
figure in `scripts/editorial-baseline.json` is a *recorded* value, the A9 total
that `test-editorial-regions.mjs` T7 pins the classifier to included, and those
figures are re-recorded only when Jared has asked for it, in words, for that
figure. Any unrequested movement of a measured figure away from its baseline is
a halt-and-report condition in **both** directions: a rise was already
impossible by rule, and a fall is not self-service. A red T7 is the report owed,
not a licence to green it.

The rule exists because this branch had already crossed it. A9 for session-1
fell **69 to 67** inside the first commit, the two dashes having sat in the §03
gloss the quotations replaced, and the baseline was lowered by hand in the same
commit because T7 pins the classifier to the recorded figure and goes red until
it moves. Nobody asked for that. It was put to Jared after the fact and
ratified retroactively, so the lowering stands and no revert is owed.
**67 is the standing pinned figure for session-1** and does not move again
without his instruction for that figure, in either direction.

### The commits

- **`52b0bc4`** §03's paraphrase becomes two labelled quotations and the A1 box
  becomes two spans joined at the article's own em dash; five credit lines gain
  their section; `scripts/verify-wolfram-quotes.py` is added, 177 lines, and
  every new span verifies exact. A9 session-1 lowered by hand 69 to 67; A12
  falls from 8 advisories to 7.
  `session-1/index.html`, `scripts/verify-wolfram-quotes.py` (new),
  `scripts/editorial-baseline.json`, `docs/deferred-work.md`.
  **Closes DW-067. Opens DW-068.**
- **`9bdbd08`** Restores the word dropped from §02's second box and moves that
  sentence's closing period outside the quotation marks; gives the A2 neuron
  comparison a credit line naming both of the article sections its two figures
  come from; adds the standing baseline rule to `MAINTAINING.md` and records the
  69-to-67 lowering as ratified after the fact.
  `MAINTAINING.md`, `session-1/index.html`, `scripts/verify-wolfram-quotes.py`,
  `scripts/editorial-baseline.json`, `docs/deferred-work.md`.
  **Closes DW-068.**
- **`8679a7c`** The A2 credit line changes class from `wh` to `src` so it renders
  through the styled rule and registers as a source note rather than body prose:
  three A12 advisories clear and the corpus figure falls from 7 to 4, and A11
  falls from 5 to 3. The verifier's credit-line matcher had located that
  paragraph by its old class and had silently dropped both of its figures from
  the run, so the matcher was extended to accept either class and the tally came
  back to 17 checked.
  `session-1/index.html`, `scripts/verify-wolfram-quotes.py`,
  `docs/deferred-work.md`. **Opens DW-069.**
- **`befe0f3`** The last bare reading-box credit line names its section, copied
  byte-for-byte out of the box two lines away rather than retyped, so all six
  reading boxes carry a section name and DW-067's six-label intent is met. A11
  holds at 3 and A12 at 4, neither forced. `session-1/index.html`,
  `docs/deferred-work.md`.

Both period-outside-quotes edits and the verifier's matcher extension were made
against their commits' stated scope and reported for ratification rather than
assumed. Jared ratified all three on 2026-08-29.

---

## 2026-08-29 · Session 1 Pass 4 · The cold open gets a fixed checklist

Branch `claude/session-1-pass-4-items-8wyomf`, three commits, merged at
`550945b`.

### Session 1 · A walkthrough anchor and a pointer at the case facts

Two anchor callouts now sit between the live-console fence and the start card,
in the lesson's teal callout style. The first says the session opens with a
guided on-screen walkthrough of the model interface and that no prior AI
experience is assumed. The second is one sentence sending the reader to Case
facts in the top bar to review the Cole household before the first exercise.

Two paragraphs stopped gesturing and started saying their point. §02's sampler
paragraph now says the reader has just done what the model does, one word at a
time with no revision, and that some paths produce a false sentence that sounds
exactly as confident as a true one. §04's opener drops its rhetorical bridge for
the fact it was pointing at: a system that predicts likely next words has no
lookup step for facts, which is why exact recall fails.

### Session 1 · The cold open stops improvising and renders eight fixed checks

Pressing **Analyse what I typed** used to produce a free-form response. It now
renders a fixed eight-point prompt checklist: an explicit ask, at least 15
words, a named output format, context beyond the ask, a named audience or role,
a constraint on length, tone or scope, an example or reference point, and what
to do when unsure. Every check is deterministic, offline and readable in source,
a visible word list or a plain measurement, never a relevance score. Each row
renders a mark **and** the word "present" or "missing", never colour alone, with
one plain line on why the item matters, and the response closes with *n* of 8
present. It gates nothing and nothing else on the page reads it.

The eight live in one `COLD_CHECKS` constant, commented as the course-wide
checklist for the other lessons to copy verbatim. **DW-066** opens the September
propagation, because until it lands the flagship diverges from the four lessons
that still run the free-form analyser.

An adversarial read of the diff caught a detection defect before the push: one
token sat inside a word-boundary group where its trailing full stop could never
match, so the alternation was rewritten to match it in normal use.

### Session 1 · The start card verifies a choice instead of a keystroke

The work-along drops the any-text-turns-green input. A picker now offers eight
case figures, every one derived at render time from the injected `COLE`
constants and never typed, plus an unscored free-text "why" field. Any selection
is valid, the exercise has no single right answer, and the gate marks on a real
selection: driven in Chromium, no selection stays incomplete even with why-text
present, and a selection completes it.

### Session 1 · Two tier-quiz items

The §07 concentration item loses its formatting clause, so the task is the
computation alone and both feedback strings speak to it. The email item's
correct answer moves from Haiku-class to Sonnet-class, and both feedback strings
now teach the judgment behind the move: templated is not the same as low-stakes,
the draft goes out under your name, and the error a cheaper tier misses costs
more than the tier saves. The quiz engine and its scoring logic are untouched.

### The commits

- **`af86dcd`** The two anchor callouts and the two prose replacements. New copy
  carries no dates, no instructor-addressed prose and no em dashes.
  `session-1/index.html` (+7/-2).
- **`4a11230`** The eight-check cold open behind `COLD_CHECKS`, and the start
  card's picker over eight injected case figures.
  `session-1/index.html` (+54/-15), `docs/deferred-work.md`,
  `docs/case-fact-inventory.md`. **Opens DW-066 and DW-067.**
- **`8f7687e`** The two §07 `TQ` key edits. `session-1/index.html` (+4/-4).

DW-067 is the row this pass could not close: egress to the assigned article's
host is denied by the network policy, and a quotation mark must never wrap text
that was not read from the source, so nothing was changed and the row records
what the work would be. `A9` for session-1 holds at 69 across all three commits.

---

## 2026-08-29 · A source verified, and two September rows

Branch `claude/session-1-pages-diagnosis-qifct5`, two commits, merged at
`67dddda`.

### Sources · The interleaving citation stops being an unverified record

`src-rohrer`'s identity was confirmed against three independent listings: the
ERIC record, the publisher's abstract page for the DOI, and the author's own
publication list, which hosts the full text. The record now carries the
journal's volume, issue and pages, the DOI link, the retrieval date and
confidence H, and the session-1 footer gains its seventh link.

The full text itself was not pulled and the record's `scope` still says so, so
no figure and no effect size from the paper enters the corpus. `last_verified`
stays empty: it is the instructor's attestation, not this tool's, and the lock
digest proves it did not move.

One consequence is worth naming because it looks like a defect and is not. The
case-fact inventory's *declined* count rises by one: the page range's first
figure collides with a case constant, the context test declined it, and the
undercount is doing its job.

### The register · Two rows dated to the September window

- **DW-064** measures the reveal-override surface. Eight `keydown` handlers
  across the five session files act on the override with no look at the active
  element, so a capital U typed into any text input reveals every withheld
  panel, the §08 card-sort key among them. Two share a guard that arrives too
  late, six have none, and the hub has none to fix. The fix has to move as one
  commit across the carrier files, under the shared-construct discipline the
  register already applies to fences and rituals.
- **DW-065** sends the newly verified `src-rohrer` upstream. The lesson-builder
  skill states the interleaving design claim with no citation and the citation
  now exists at verified/H. The skill is not edited from this repository, so the
  row records where the fix lands instead of landing it.

### The commits

- **`f6699b0`** `src-rohrer` raised to verified/H with volume, issue, pages,
  DOI and retrieval date; footer, bibliography and verification queue
  regenerated behind it. `SOURCES.md`, `BIBLIOGRAPHY.md`,
  `docs/source-verification-queue.md`, `docs/case-fact-inventory.md`,
  `session-1/index.html`.
- **`fee7dee`** Two rows and nothing else. `docs/deferred-work.md` (+2/-0).
  **Opens DW-064 and DW-065.**

---

## 2026-08-29 · Session 1 §08 becomes a withheld-key card sort

Branch `claude/session-1-card-sort-rebuild-nuzjoz`, two commits, merged at
`134ccaa`.

### Session 1 · The old sorter told you the answer as you clicked

Chips were plain buttons, each click lit the correct bucket immediately, and the
score counted clicks. It is replaced rather than patched. Eight cards, each a
Cole fact, place by drag **or** by a keyboard path: every card is a real button;
select it, then place it with an explicit per-bucket control, and focus follows
the placed card so a keyboard reader is never dropped. A placed card stays
placed and can be moved between buckets, and a foreign drag payload cannot
re-file a card.

**Check my work** opens only once all eight are placed, then reports an
aggregate *n* of 8 and nothing else: no per-card class, attribute, ordering or
ARIA change, so nothing a reader can observe says which cards are wrong. The key
panel, one line of why per card, is not rendered into the DOM while the sort is
live. Its rows build only at 8 of 8, or through the labelled override, which
reaches it through the page's own reveal registry. Free scroll is untouched.

### Session 1 · The key is derived from `CASE.md`, not typed into the lesson

The deck and key live between new `CARDSORT` sentinels written by
`scripts/build-cardsort.mjs`. The script derives both from `CASE.md` Part J and
Part H plus `case-facts.json`, and `--check` fails when a fact the deck rests on
moves, so a `CASE.md` edit breaks a check instead of silently orphaning the
answer key. Card text reads the injected `COLE` constants at parse time, so no
case figure is typed into the lesson: the drift surface fell from **107 unguarded
to 105**, quantitative unchanged at 5.

`verify-browser.mjs` gains a six-assertion drive that reloads the lesson and
works the sort through its own controls: the check is inert before completeness;
all-wrong reports 0 of 8 with the key sealed, its rows unrendered and a
byte-identical per-card snapshot; seven right reports 7 of 8 still sealed; and
the reveal renders only at 8 of 8.

The section's source note gains the interleaved-classification citation at
confidence M. The paper was not retrievable from this build environment, so the
record carries the unverified-retrieval markers rather than an invented link.

### Session 1 · A retired figure that no grep in the repository could see

§02's sampler held a hand-typed weight that render-time arithmetic turned into a
retired `CASE.md` Part K percentage on the reader's first click, next to the
retired phrasing's own connector. The source held a decimal; only the widget's
own arithmetic made the string, so no purge check in the tree could find it.

The weight now reads the injected `COLE.discount`, the live combined discount
from `CASE.md`, and the row's remaining four weights renormalise to sum 1. The
value was moved off the source rather than suppressed at display time, so a
`CASE.md` figure move flows into the widget instead of drifting past it.
`verify-browser.mjs` drives the widget through all six distributions plus a
reset and asserts that no Part K render form appears anywhere in the rendered
text at any step, and that every distribution sums to 100 ranked non-increasing.
The banned strings are composed at runtime and never spelled in source, so the
check itself stays clean. Negative-tested against the pre-fix tree, where the
drive reports the step-1 hit.

### The commits

- **`78053ae`** The withheld-key card sort, `scripts/build-cardsort.mjs` (new,
  183 lines), the `CARDSORT` sentinels, the six-assertion browser drive, and the
  interleaving citation. `session-1/index.html` (+118/-29),
  `scripts/build-cardsort.mjs`, `scripts/verify-browser.mjs`, `SOURCES.md`,
  `BIBLIOGRAPHY.md`, `MAINTAINING.md`, `docs/source-verification-queue.md`,
  `docs/case-fact-inventory.md`.
- **`f26395d`** The sampler weight rides the live discount, and the browser
  drive that can see a render-time figure. `session-1/index.html` (+10/-1),
  `scripts/verify-browser.mjs` (+33/-0), `docs/deferred-work.md`.
  **Closes DW-063.**

A9 for session-1 holds at 69 across both commits and the section keeps its seven
minutes.

---

## 2026-08-29 · Session 1 Pass 3 · Titles and voice

Branch `claude/session-1-pass-3-titles-voice-6iknz9`, four commits, merged at
`a3a1551`. This branch ran in parallel with Pass 2 and merged main into itself
part-way through, so the last commit on it is a reconciliation rather than an
edit.

### Session 1 · Thirteen titles stop making claims

The page title and twelve measured ACTION or ASSERTION titles are rewritten as
descriptive noun phrases. Where a widget already named its own content the title
borrows that name rather than inventing one: the wall chart's `aria-label`, the
diagnoser's own readout, §10's table.

Every reader of the one title with readers outside its own section moved in the
same commit. Three of the four generated regions were regenerated with
`scripts/build-appendix.mjs` rather than hand-edited and `--check` agrees;
sessions 2, 3 and 4 were not rewritten. The `<title>` keeps its "Session 1"
prefix and its em dash for two mechanical reasons: the lesson validator reads
the session number out of it, and that dash is the whole of session-1's A9
literal population, so retyping it would move a ratchet for nothing.

**`CHANGELOG.md` and `changelog/` were deliberately not updated**, because they
record what the title was on the day, which is the one thing an updated copy
would destroy.

### Session 1 · The pacing block starts talking to whoever is reading it

Ten instructor-addressed constructs were rewritten and two deleted. The pacing
block now describes two paths to a reader instead of telling a teacher what
always gets taught, and every minute in it is read from the same loop the footer
table sums: **11 sections and 69 minutes core, 7 and 81 appendix, 150 for
everything**, none of them restated from prose.

Thirteen more constructs were found and left, each for a stated reason: a
six-file gate that cannot be fixed in one file, a placeholder byte-paired with
session-0.1, four generated lines from one template shared by all four lessons,
and a tally label that cannot be deleted without orphaning the control it names.

### Session 1 · The inventory measures, and finds a defect doing it

The inventory's parts 4, 6 and 8 are measured rather than transcribed, and three
of the file's own premises turned out to be false. They are corrected in place,
beside the originals, rather than quietly worked around.

The correction that mattered was the least interesting one: the file is in
`docs/`, not `audit/`, and `verify-migration.mjs` excludes `audit/` from the
retired-fact check and does not exclude that path. Writing a Part K retired
figure into it turned check 1 red on a clean tree, and chasing why is what
surfaced the §02 sampler defect above: the widget prints every weight as a
percentage and one of them was the banned value. **The exclusion list was
deliberately not widened to cover the file.** Opened as **DW-058**, later
renumbered DW-063 by the merge, and left unfixed because §02 was record-only
that pass.

One marker stays up honestly. The 59 unexplained hits are not 59 unexplained
hits: the case span is byte-identical across all six served pages, so any
population resident in it is a multiple of six, and 59 is prime, which retires a
whole class of explanations without settling the question.

### The commits

- **`33f771b`** Task 0, committed before any edit: the inventory's measured
  parts, its three self-corrections, and the render-time retired figure it
  found. `docs/session-1-feedback-inventory.md` (+934/-10),
  `docs/deferred-work.md`. **Opens the row later renumbered DW-063.**
- **`a5ede33`** Thirteen titles, ten voice rewrites and two deletions, with
  every reader moved in the same commit and the generated regions regenerated.
  A9 is 77 before and 77 after on all five files, so no ratchet moved and no
  lowering row is owed. `session-1/index.html` (+43/-38), `MAINTAINING.md`,
  `index.html`, `README.md`, the per-lesson notes file outside the served pages.
- **`d023fdb`** Merge of `origin/main` into the branch: Pass 2's deletions meet
  Pass 3's titles, and the deletions win where they met. It is the one merge in
  this window that changes the register, and it changes it by one row: Task 0's
  row is renumbered to **DW-063**, because Pass 2's lowering row had taken
  DW-058 first.
- **`77f4cb3`** Reconciliation. No lesson file is touched. Every edit is a dated
  amendment to a claim the merge made stale, kept beside the original rather
  than written over it, per the register's own supersession rule. The
  inventory's two false premises were true of the tree they were measured
  against and stopped being true the same day, when Pass 2 landed from its
  parallel session; each gets a merge note saying so. `MAINTAINING.md`,
  `docs/session-1-feedback-inventory.md`, `docs/deferred-work.md`.
  **Closes DW-061.**

---

## 2026-08-28 · Session 1 Pass 2 · Deletions and purges only

Branch `claude/session-1-pass-2-deletions-snfy37`, two commits, merged at
`afaa23a`. No title rewrites, no voice rewrites, no new components, no
discretionary trimming.

### Session 1 · Nine calendar words and eight em dashes

Block A found nothing to do: the retired platform name had already gone from the
served pages, and the only remaining hits are the HTML element of the same name
behind session-4's bitmap widget, which is the exclusion `MAINTAINING.md`
documents. Zero edits, zero ambiguous hits held back.

Block B purges the eight calendar-locked references it owns, and Block C's
fourth edit takes a ninth with the sentence carrying it, so none is left in the
file. Where deleting the word left a grammatical sentence it was deleted; where
it was load-bearing it became "this session", the calendar-free equivalent the
repository already uses. Buckets (b), (c) and (d) survive untouched: no citation
year, retrieval date, data vintage, legal identifier or case fact was edited,
and neither was the modal "May" in the §08 title nor the physics "Fall time" in
A2.

Block C applies eleven named edits, none of whose fragments was absent. The §08
deletion is extended by one line to the panel's closing tag, without which the
markup would not balance. Block D rewrites five em dashes as punctuation with
the wording untouched: three colons, one semicolon, and one paired parenthetical
that becomes round brackets.

### Repository · One lowering, two rows, because they are two kinds of event

A9 falls **77 to 69** on session-1 and the baseline moves with it. The lowering
is registered as two rows rather than one: **DW-058** for the four dashes
deleted with the prose that carried them, and **DW-059** for the four punctuated
away while their sentences stayed. Every prior lowering in this file states that
none was converted. This is the first that was, and it must not be read as
another of those.

### The register · Three consequences that no validator sees

A repository-wide check for references to the text the deletion pass removed
found three, none of them a failure and all three decisions, so they became rows
rather than edits.

- **DW-060.** `EDITORIAL.md` B3's worked example quotes a §02 label verbatim and
  argues that four of its terms are undefined at that point. One of the four was
  removed, so the quotation no longer matches the file and the edit partly
  answered B3's own complaint. The line reference was already wrong before this
  pass, so B3's other citations want a re-check too. Rewriting a specification's
  worked example is not a deletions pass's business.
- **DW-061.** `MAINTAINING.md`'s keep-list justifies its data-handling row with
  a sentence Block C's eighth edit deleted. The rule survives, because the panel
  above it carries the same prohibition in a stronger form and was untouched, so
  this is a citation defect rather than a safety regression. A keep-list is a
  ratification, though, and this pass overrode one on an explicit instruction.
- **DW-062.** The cold-open ritual's opening line still stands in the other four
  lessons; Block C's third edit took it out of session-1 only. Nothing catches
  it: the five copies are R1 prose, so no fence pairing, no digest loop, and
  A8/A9 count dashes rather than compare files. The five were never
  byte-identical anyway.

### The commits

- **`acd691f`** Blocks A to D. Widget figures re-derived by loading the page in
  Chromium and reading what it computes, not by reimplementing it; identical on
  every figure. `session-1/index.html` (+16/-28),
  `scripts/editorial-baseline.json`, `docs/deferred-work.md`.
  **Opens DW-058 and DW-059.**
- **`4bb2f99`** Three rows and nothing else. `docs/deferred-work.md` (+3/-0).
  **Opens DW-060, DW-061 and DW-062.**

---

## 2026-08-28 · Two direct commits · Notes and the feedback inventory

Two commits by the repository owner, straight onto main rather than through a
branch.

- **`10fece6`** One line appended to the rebuild-notes file in `audit/`, the
  same file `182239f` had marked DO NOT USE three days earlier (+1/-0). The
  commit message describes the notes; the diff is the one line.
- **`9924f11`** The session-1 feedback inventory arrives, 270 lines, as
  `docs/session-1-feedback-inventory.md`. It is the input Passes 2, 3 and 4 were
  worked from, and Pass 3's first commit is the one that re-measured it.

Both are additive; no served page, script or governance document moved.

---

## 2026-08-27 · Phase 4 · The addressed blocks come off the pages

Merged at `f975742`, ten commits. **The branch name is not reproduced here: it
carries a string the standing purge list retired on 2026-08-26.** `git show
f975742` names it.

### Sessions 0.1-4 · Fifteen blocks, and what had to be true to count

Fourteen were counted against the post-Phase-3.6 files rather than carried from
an earlier count, because the sections they key to had moved in Phase 2. A
fifteenth was found by two independent sweeps, one by string and one by
structure, neither shown the other's answer, and both returned the same
objection to an exclusion the first commit had made.

The test was the **addressee**, not the CSS class. Session-0.1 uses the same
class for ten ordinary reader-facing callouts, and those are lesson prose and
stay. Eleven blocks were labelled and in R1; three more were marked but not
labelled, and two of those sit inside JavaScript string literals, which is
exactly why the brief put script literals in scope.

Four Complication blocks were excluded together, and one of the four was
mis-sorted on the exclusion's own stated grounds: the other three state a
substantive fact to the room, this one is nothing but delivery direction, it is
the only one of the four carrying an explicit addressee marking, and it costs no
curriculum to remove, because the phase is already defined for readers in the
table directly above it and the re-vote flow references that table and never the
panel.

The blocks now live in a new per-lesson directory outside the served pages, one
file per lesson, fifteen blocks compressed to fourteen bullets with one dropped.
Bullets never exceed blocks in any file and no block expands into two; the
longest bullet is 137 characters against a 140 cap; every bullet traces to a
substring of the block it compresses, and nothing is authored. Section ids live
in the new files and nowhere else: no anchor, no id and no comment was left
behind in any lesson.

Two rewrites were changed by adversarial audit. One would have contradicted its
own lesson's stated requirement if read aloud verbatim, and the disagreement
between the source block and the lesson is flagged for the instructor rather
than resolved. The other would have needed data off the page, which the brief
forbids, so the bullet carries the pre-reveal action in a form usable before you
know which item it applies to.

### Sessions 1-4 · The repository stops asserting what it cannot assert

The repository is a live visual aid a room follows during a lecture. The course
platform is the sole authority for scheduling and assessment and is already
built, so a sentence here asserting either is not stale: it has no standing to
make the claim. Session-0.1 received zero edits.

| file | Tier A | Tier B | rewrites |
|---|---|---|---|
| `index.html` | 1 | 0 | 1 |
| `session-1` | 6 | 7 | 13 |
| `session-2` | 17 | 4 | 21 |
| `session-3` | 3 | 7 | 10 |
| `session-4` | 8 | 7 | 15 |

Tier A took the weightings wherever they appeared, **including three that
existed only inside JavaScript output strings** in sessions 2, 3 and 4. A reader
sees those; a search over prose does not. Tier B took every relative sequence
reference installed six commits earlier by the calendar conversion, and
**supersedes that decision**: converting absolute dates into relative sequence
was right while the repository owned the schedule and is wrong now that it does
not. DW-047 records the supersession.

Tier C is why the file exists and none of it moved: the in-room instruction, the
work-along gates, every widget. Tier D was read, enumerated and left alone, and
**DW-050** holds the open question of whether the sessions must be standalone,
because that is one decision and not thirty edits.

**One string could not be purged and it is flagged.** It sits inside the console
fence that must stay byte-identical with session-0.1, which was out of scope.
The edit was made, measured (it raised A9b from 6 shared blocks to 7) and
reverted. **DW-048**, later accepted as-is: the sentence *disclaims* rather than
asserts, so it is not the defect Tier A exists to catch.

Every threshold printed by a widget whose surrounding text changed was
re-derived by driving the widget in Chromium and reading what the page's own
code prints. None moved.

### Sources · A flag with no consumer gets one, and a gate fires both ways

`disclose_on_page` had been arbitrated in Phase 3 and never rendered anything.
`renderEntry()` now emits a record's `scope`, and only when the flag is true, so
the synthetic-case disclosure Phase 3 canonicalised reaches all four lesson
footers in one canonical form. Session-2 is the footer this most matters to: its
prose said only that the case is synthetic and never denied a real-world
referent.

`verify-sources.mjs` used to *measure* the gap and print an advisory. It now
tests the gate, and **both directions are hard failures**: every record with the
flag renders its scope in every citing lesson, and every record without the flag
renders no scope anywhere. Direction 1 catches a footer that stopped carrying a
disclosure it is owed; direction 2 catches a maintainer-facing note leaking onto
a reader-facing page. A gate that only ever fires open is not a gate. Both were
negative-tested rather than assumed: forcing it shut fails three records,
forcing it open fails 67.

Direction 2 immediately caught its first case, and it was a merge blocker. The
flag was also set on the two fabricated records, whose `scope` is written to the
maintainer and ends in an instruction in capitals, so two lesson footers were
printing that instruction to readers. The flag is cleared on both. No disclosure
is lost, because the flag was never what disclosed them.

### Repository · One register, because three lists is how work hides

Three phase sections each recorded what a phase left open and nothing reconciled
them. `docs/deferred-work.md` consolidates all three into one table, 40 rows at
its opening: id, phase, description, `file:line`, severity, owner, status.

The design decisions are stated in the file, because a register nobody trusts is
worse than none. Ids never move and are never reused, so a row can be cited
across phases. The phase column records who *raised* it, so the file reads as
history. A row is superseded, never deleted, which is exactly what had happened
to four bullets that got re-raised by the next person to notice the same thing.
The description quotes the string and not only the line, because line numbers
drift on every reflow.

**Consolidating them was the only way to find that four entries had stopped
being true and were still being read as work.** Every `file:line` in the
register was checked against the tree rather than copied from the section it
came from, and five were wrong.

The register later gained a resume-from-cold header (branch, tip SHA, what
merged and when, what the branch carries, and the next five items in order), an
honest BLOCKING definition, and its rows back in id order. The BLOCKING
definition lost a clause it could never reach; the clause is kept struck through
with the date and the reason rather than deleted, because a severity definition
that quietly changes shape is worse than one that shows its history.

### Repository · A lowered ratchet is a row, in the same commit

The second standing rule of the phase: any figure in
`scripts/editorial-baseline.json` that goes **down** opens a row in
`docs/deferred-work.md` in the same commit, carrying the delta and the reason.
Raising a figure is already impossible by rule. It is the *lowering* that has no
natural alarm, because it is legitimate, it is invisible, and the check goes on
passing afterwards against a slacker bar. The procedure's steps make a lowering
correct; the row is what makes it reviewable, and a row nobody can defend is a
lowering that should not have happened.

Step 6's preference that a baseline change be committed on its own now stops
promising something T7 can take away: T7 requires the baseline to reproduce the
classifier exactly, so a cleanup that moves a counted figure fails T7 until the
baseline moves with it. **DW-045** records the three lowerings made before the
rule existed.

### Repository · A check that asks whether the forbidden subject is nearby

Two words cannot go in the blanket retired list, because the words themselves
are correct of one subject and wrong of another. They had been put in check 4
instead, and check 4 is the wrong instrument for them: it passes a match as soon
as **any** permitting word appears within 240 characters either side, so a
paragraph that discusses the legitimate subject and also mis-attributes the word
contains the permitting terms and passes.

New **check 1b** inverts the question. Not "is a permitting subject nearby" but
"is the forbidden subject nearby", within 160 characters. Both checks are
needed: 4 catches the use with no legitimate subject anywhere near it, 1b
catches the use sitting right beside the subject it is wrong about. R6 and R10
are excluded **by offset, not by filename** (`verify-migration.mjs` imports the
region classifier for this one purpose), because a captured transcript is
verbatim third-party output that may not be edited to satisfy a content rule.

Negative-tested in both directions, and there were **no hits on existing
content**, so no content row was opened and nothing was fixed under cover of a
checker change.

### The commits

- **`a8eca07`** Fourteen addressed blocks come off five lessons and the label
  joins the standing purge list; the six style-fence hits are routed upstream
  rather than hand-edited. A9 lowered in all five files. `MAINTAINING.md`, all
  five session files, `scripts/editorial-baseline.json`,
  `docs/unsourced-claims.md`, `docs/case-fact-inventory.md`,
  `docs/deferred-work.md`. **Opens DW-044.**
- **`ca829f0`** `disclose_on_page` gets its consumer and `verify-sources.mjs`
  tests the gate in both directions. `scripts/verify-sources.mjs` (+63/-43),
  `scripts/inject-sources.mjs`, sessions 1 to 4. **Closes DW-011.**
- **`93470bb`** The lowered-count rule, and step 6 stops over-promising.
  `MAINTAINING.md` (+28/-2), `docs/deferred-work.md`. **Opens DW-045.**
- **`2c71767`** The five per-lesson files outside the served pages, fourteen
  bullets, one drop, and the fifteenth block found by disagreeing with the
  previous commit. A9 session-4 entity 83 to 82. Five new files,
  `session-4/index.html`, `scripts/editorial-baseline.json`,
  `docs/deferred-work.md`. **Opens DW-046.**
- **`fc9e9e9`** The two fabricated records stop printing a maintainer directive
  in a reader-facing footer. `SOURCES.md`, `session-2/index.html`,
  `session-4/index.html`, `docs/case-fact-inventory.md`.
- **`95910ec`** The Tier A and Tier B sweep across `index.html` and sessions 1
  to 4, 60 edits, with every re-derived widget threshold unmoved. A9 session-2
  entity 65 to 64 and session-3 literal 91 to 86. `index.html`, sessions 1 to 4,
  `scripts/editorial-baseline.json`, `docs/deferred-work.md`,
  `docs/case-fact-inventory.md`. **Opens DW-047 to DW-050.**
- **`ac2e8b6`** The purge list gains the two tiers as string sets, the five
  classes the rule does *not* reach with an example and a reason for each, and
  the style-fence exclusion the previous entry left loose. `MAINTAINING.md`
  (+38/-0), `docs/deferred-work.md`. **Opens DW-051.**
- **`54a49c7`** Check 1b, and check 4's abbreviated-figure pattern verified by
  negative test rather than by reading. `scripts/verify-migration.mjs` (+50/-0),
  `docs/deferred-work.md`, `docs/case-fact-inventory.md`.
  **Closes DW-015 and DW-016.**
- **`93cadb4`** The register's front door, the honest BLOCKING definition, five
  new rows, and all 46 open rows back in id order with nothing renumbered,
  reworded or dropped. `docs/deferred-work.md` (+41/-3).
  **Opens DW-052 to DW-056.**
- **`41e4b84`** Three decisions close: session-0.1 stays, stays linked and is
  permanently excluded from the two tiers, with two independent reasons and the
  disposition held for whoever schedules that course; DW-048 accepted as-is; and
  no session-5 lesson file is owed, now or later, recorded above the "Adding a
  session" list because that is the one place a later phase would read it as a
  to-do. DW-056 recounted and found wrong by one in each direction.
  `MAINTAINING.md` (+28/-4), `docs/deferred-work.md` (+22/-30).
  **Closes DW-048. Opens DW-057.**

---

## 2026-08-25 · Phase 3.6 · The corrections Phase 3.5 could not make

Branch `claude/phase-3-6-corrections-5jubi0`, eight commits, merged at
`4674620`.

### Session 1 · A price rise the vendor has cancelled

The source page now states that the introductory pricing is the standard price
and that the September increase will not occur. Six carriers were inspected and
edited individually, none by substitution: the two price rows collapse into one;
the note stops saying the price ends tonight and rises tomorrow and says instead
that published rates move and a workload is priced against the pricing page
rather than a remembered number; and three constants were still computing every
reader's paste, the §06 cost bars and the §06 document-pass readout at the
cancelled rate.

Nothing downstream needed re-deriving and each was checked rather than assumed:
the §03 table is at one rate throughout, the ladder is still ten times end to
end, the document-pass spread is still under $1.50, and every tier is still
under two dollars a pass.

The retrieval date on the pricing record moves to the pull that establishes the
standing price, and the three source notes and the vintage line that cite it
move with it, so the page and the record name the same pull. `last_verified` is
untouched and the lock is unmoved. The vintage line **splits**: the capability
figures are still the earlier pull and only pricing moved.

### Sessions 0.1-4 · Every absolute date becomes relative sequence

Every absolute date and term-specific reference across the six lesson files
becomes relative, so the material survives being taught again without a single
edit. Each occurrence was read and converted individually and nothing that
carried sequencing was deleted.

The ratified decision underneath one of them is preserved and is **now stated
rather than implied by a calendar**: the handoff moves 48 hours earlier than the
session that distributes the packages, so they are screened before that session
and handed out inside it. That rule had been carried only by a date plus a
gloss.

Sessions 3's two occurrences are a **correction, not a conversion**. Both said
the handoff package was owed at the end of Session 4, six days out. Session 2
§09 had revised that and says so in the same words, and session 4 §00 and §09
both record the packages as arriving before that session and being screened
before it. Session 3 was never updated.

Each idiom was inspected rather than skipped by pattern: three references to a
weekday are idioms for being back at work and already relative, one is a
hypothetical rather than a schedule, and session-4's Day 33 / Day 39 is a
regulatory breach-notification clock. The hub's term label is a label on the
offering, and removing it would leave the site's vintage unstated while its 2026
tax parameters stay, so it went to the register instead.

*This decision was superseded two days later.* Phase 4's Tier B sweep removed
the relative references outright, on the grounds that the repository is not the
authority for scheduling; DW-047 records the supersession.

### Session 1 · The course platform is named nowhere

The platform appeared by name in exactly two places in the corpus, both in
session-1 §09 and §10 and both the same discussion assignment. The name is the
institution's choice and can change between cohorts while the lessons do not, so
it comes out and the destination stays.

**Removing a platform must not leave an action with nowhere to go**, and the
audit of the surrounding block found one already in that state before this
commit: a three-item list of prompt templates, owed, with no destination named
anywhere in the lesson, while session-2 §00 opens by telling readers to open the
work they had sent. The instruction was the only silent part, and it now names
the destination.

Every other hit in the tree was read and none is the platform: five are the HTML
element of the same name behind a bitmap widget, and the rest name a design
tool. The standing purge list gains the row **with its exclusion written next to
it**, because a bare search returns five legitimate hits and the entry says
explicitly not to automate this one.

### Session 3 · The buy-sell chunk gets the instrument the case has

`CASE.md` §F.6 records the 2014 agreement as requiring corporate consent for any
transfer. The retrieval corpus carried a right of first refusal with a
descendants-trust carve-out instead, which is not a paraphrase of the same
clause but a different instrument: under the corpus version the transfer Part E
proposes sails through, and under §F.6 it does not move at all without the
corporation saying yes. The carve-out is not deleted but **inverted**, so the
descendants trust is now named as a transfer that still needs consent.

The retriever is a live IDF index over the ten chunks, so editing one chunk can
move every score in the exercise. Every figure was recomputed by **executing the
page's own functions out of the file**, not by re-implementing them or reasoning
about them, and every one of the four presets is unchanged to four decimals.
That is a measured result rather than a lucky one: a first draft moved preset 3
because one of its words also appears in another chunk and lowered its IDF, and
a second draft using a different noun put the chunk itself third. Both
alternatives were measured and rejected.

**Two pre-existing findings were surfaced by the re-derivation and flagged, not
fixed.** Two places tell readers the 2023 appraisal scored zero and never
appeared. Both are false and were false before this commit: it ranks third of
ten and appears in the display. The third copy is inside a scored answer key
that was out of scope, and fixing the two reachable copies while the key kept
the wrong figure would put a contradiction inside one lesson where there is
currently a consistent error.

### Sources · A watermarking page that was actually retrieved

The largest single unverified dependency in the corpus had eleven references, no
link, no publication date, no retrieval date and no reachable page. A page has
now been retrieved outside this build environment and supplied with its
substantiations, and it is recorded as a **new key rather than used to backfill
the old one**. Its `scope` is an allow-list rather than a description, and the
record says the boundary is load-bearing: text only, seven substantiations
enumerated, and no adoption figure or market-share claim among them.

**Exactly one reference was rewired, because exactly one is inside the list.**
Ten stay open and each was checked against the list rather than assumed: two are
specification claims the page does not reach; two rest on a paper the page names
and never restates, and that paper has never been loaded either, so its URL is
now carried in the record; two are robustness claims about other media where the
page's robustness claims are about text; one is an adoption paragraph the page
explicitly substantiates nothing of; and two rest on works that are not this
page.

One sentence asserts what the vendor's own current page states, and no build has
ever loaded that page. It now carries the marker in the declared form with an
annotation naming what would resolve it, and the register picks it up. The claim
is not deleted: the paragraph around it exists to teach that a tenfold spread
reported the same month by the same company is a figure worth not repeating.

### Sessions 0.1-4 · The case viewer is one implementation instead of six

A dialog already existed and `verify-browser.mjs` already asserted that it
opens. What nothing asserted is everything a keyboard reader depends on, and
that is what was missing: of the six hand-written controllers, four returned
focus and two did not, and **none of the six trapped it**. Tab walked straight
out of the dialog into a page the reader could not see.

All six are gone. `scripts/inject-case.mjs` generates one controller into the
case span, so every lesson gets the identical implementation. Escape, backdrop
click and the Close button all close it; focus enters on open and cannot leave
until it closes; focus returns to the control that opened it; the page behind is
`aria-hidden` while it is open and only the nodes the controller hid are
unhidden afterwards, so an `aria-hidden` the page set for its own reasons
survives.

A **new-tab view** that did not exist before is a Blob URL built in the browser
from the injected span. No new HTML file, no fetch, no CDN, no storage; the
page's own stylesheet text is copied in as text rather than linked, because a
link to a font host would be the one request this control exists to avoid.

**Accessibility is asserted, not claimed.** `scripts/test-case-viewer.mjs`
drives Chromium: 29 assertions per lesson, 174 in all, every one read off the
rendered page. It tabs past the last stop and past the first and checks where
focus landed; it presses Escape and reads which element has focus after; it
opens the Blob document for real with its requests recorded and asserts the
count is zero. The non-colour requirement is measured as three independent
channels rather than asserted. One gap is registered rather than hidden: the
layout CSS is still six hand-written copies with nothing asserting they agree.

### Sessions 0.1-4 · The retrieval corpus becomes a case fact

`CASE.md` gains **Part O**. The ten chunks session-3 ranks and the five turns of
its §07 meeting excerpt live there, and the lesson reads them from the injected
span. The brief named three artifacts; all ten chunks moved, because every one
of them restates a Part F document the same way the buy-sell chunk did, and a
corpus half-generated and half-hand-written is a worse invariant than either
end.

`scripts/build-case.mjs` now fails hard if the chunk count or the ids change, if
a chunk falls under 40 characters, if the consent gate leaves the corpus, or if
§F.6 stops requiring one. **That last pair is the structural half of the
promise: the corpus and §F.6 cannot disagree without the build stopping.**

Every preset was re-run through the shipped route rather than the old array and
every figure is unchanged to four decimals. The drift surface moved in the right
direction and is generated rather than asserted: unguarded 110 to 107, injected
1794 to 1812.

One finding was imported rather than resolved. The excerpt is an advisory
meeting with an Advisor speaking, and §A.5 records no investment adviser of
record. Moving it into `CASE.md` does not settle that; it makes it unavoidable.
The conflict is written next to the excerpt in Part O and carried as **DW-041,
BLOCKING**.

### The commits

- **`cce76a6`** The cancelled price rise, across six carriers, with the vintage
  line split. A9 session-1 entity 83 to 81. `session-1/index.html`,
  `SOURCES.md`, `DATA-PULL.md`, `docs/source-verification-queue.md`,
  `scripts/editorial-baseline.json`.
- **`5326e5f`** Every absolute date across the six lesson files and the hub
  becomes relative sequence. A9 session-3 literal 94 to 93. `index.html`, all
  five session files, `scripts/editorial-baseline.json`.
- **`92ff1e3`** The platform name comes out of session-1 §09 and §10, the silent
  instruction gains its destination, and the purge list gains the row with its
  exclusion. `session-1/index.html`, `MAINTAINING.md` (+13/-0).
- **`6041e6b`** The §16.3 buy-sell chunk rewritten to §F.6's consent gate, with
  all four presets re-derived by executing the page. `session-3/index.html`
  (+1/-1).
- **`7c3296b`** The retrieved watermarking page recorded as a new key, one
  reference rewired, ten left open and enumerated by line, and one claim marked.
  `SOURCES.md`, `BIBLIOGRAPHY.md`, `DATA-PULL.md`, `session-4/index.html`,
  `scripts/sources-verified.lock.json`, `docs/unsourced-claims.md`,
  `docs/source-verification-queue.md`.
- **`53d9a1b`** `docs/deferred-work.md` opens at 40 rows, three parallel lists
  are superseded as queues and kept as history, and four stale entries are found
  by the consolidation. `docs/deferred-work.md` (+96/-0), `MAINTAINING.md`,
  `docs/repo-updates-plan.md`. **Opens DW-001 to DW-040**, the register's whole
  opening population.
- **`32f2649`** The one generated case-viewer controller and its Blob new-tab
  view, `scripts/test-case-viewer.mjs` (new, 231 lines, 174 assertions), and
  `CASE.md` Part O with the corpus generated into the span. A9 session-3 literal
  93 to 92, by region change rather than deletion. `CASE.md` (+154/-0),
  `MAINTAINING.md`, all five session files, `index.html`,
  `scripts/inject-case.mjs`, `scripts/build-case.mjs`,
  `scripts/case-corpus.json`, `scripts/test-case-viewer.mjs`,
  `scripts/editorial-baseline.json`, `docs/case-fact-inventory.md`,
  `docs/deferred-work.md`, `docs/unsourced-claims.md`.
  **Opens DW-041, DW-042 and DW-043**, and moves the locators of fourteen
  existing rows that the rewrite displaced.
- **`182239f`** Owner commit on the branch: the rebuild-notes file in `audit/`
  is marked DO NOT USE at its head. No lesson, script or record changed.

---

## 2026-08-25 · Phase 3.5, after the entry that recorded it

Branch `claude/case-unification-7mhzr6`, merged at `7efd595`. The entry below
this one was written at `ae0cc67`; these two commits landed on the same branch
afterwards and were merged with it.

### Session 4 · A marker weakened, and the reason written on the annotation

The luminance-discrimination figure was marked as needing a source, on the
reasoning that the physics is standard. It is. But the marker does not assert
that the physics is standard, it asserts that **somebody checked this figure**,
and nobody had: no primary text stating it in the form the widget uses was
retrieved, the reported spread is wide, and the candidate is a low-confidence
secondary. It moves to the weaker marker, which is the rule the same
phase had just written for itself: default to the weaker marker when unsure,
because a wrong weak marker gets read and discounted while a wrong strong marker
gets read and believed.

The annotation records the change and the reason, so the next reader knows it
was reconsidered rather than never considered. The register moves to 12 marked
claims, 8 weak and 4 strong.

### Repository · A baseline diff that shows which figure moved

The commit that lowered session-2's A9 entity count had reformatted the whole
file doing it, which is the one thing the re-baselining procedure asks a
baseline commit not to do. A 207-line diff shows nothing. Same value, same note,
original layout: against main the file now differs on **two lines**, the figure
and the note recording why.

### The commits

- **`7bc8e6f`** The marker weakening and its annotation. `session-4/index.html`
  (+1/-1), `docs/unsourced-claims.md` (+6/-6).
- **`6eb83a7`** The baseline file's hand formatting restored, reducing the
  ratchet edit to two lines. `scripts/editorial-baseline.json` (+74/-133).

---

## 2026-08-25 · Case unification, source dating, unsourced claims

### All six files · Every quantitative case fact now appears once

The Cole household's figures were written out by hand in 182 places across the
six files, in prose, in answer keys, in chart data and in the feedback strings a
student reads after answering. Every one of those was a copy that could drift
away from `CASE.md` without anything noticing, and several already had.

**Five remain, and all five are inside a captured transcript**, which is left
verbatim because editing a transcript would make it a fabrication.

Everywhere else the figure either comes from the one generated block the case
modal already carries, is read from it by the exercise code, or is pinned so that
changing `CASE.md` without changing it fails the build. A lesson may now say
"Meg's largest asset is her CPC interest"; it may not restate the valuation.

### The same sentence was wrong in four lessons

Sessions 0.1, 1, 3 and 4 all said the structure "moves 900 non-voting LLC units
to a grantor trust by a $2,002,000 seed gift and a $20,020,000 demand note."
The gift and the note move **572**. The remaining 328 are bought over five
years out of the dividend, which is the mechanism the whole five-year schedule
exists to describe.

### Facts that had drifted, and are now what the case says

- **The 2014 buy-sell is executed, not unsigned.** Session 0.1 called it
  unsigned twice. It was signed, never amended, and its transfer restrictions
  are live against the very transfer the proposed structure makes.
- **Meg did not found the company.** Her father founded it in 1987 and sold it
  to her in 2016; what she paid is her basis. Three places called her the
  founder, one of them a revealed answer key.
- **The note is payable on demand.** Two lessons still described it as a
  nine-year interest-only note, and one scored a student for writing so. A third
  called it a balloon.
- **Nobody is buying the company.** A competitor wrote once in October 2025 and
  Meg replied that it was not for sale. Four lessons had a strategic buyer
  expressing informal interest.
- **The three confidentiality landmines are the three the case file names.**
  Three lessons carried a different third.
- **Nothing in the file supports the discount.** Session 4 called the 2023
  appraisal the evidentiary support for it, 25 lines below its own label saying
  the appraisal contains no discount study.
- **There are no seed-gift funds to wire.** The seed gift is 52 units of an LLC.

### Sources · Two dates, and only one of them is yours

Every source record now carries **`last_verified`** and **`last_retrieved`**.
The first says the instructor read the source and confirmed what this repository
says about it. The second says a machine fetched it, and when, and nothing about
whether it is right.

**54 of 58 sources have an empty `last_verified`, and 143 of the 176 citations
in the course stand behind them.** That is the honest state of the evidence, not
a backlog. Nothing in this repository can fill that field in: the tool that
writes it refuses unless a person is at a terminal, and every generator refuses
to run if the date moves without one.

`docs/source-verification-queue.md` is the work list, sorted so that the source
eleven claims rest on comes before the one that carries none.

### Sources · What changed underneath the lessons

- **The Sonnet 5 price rise was cancelled.** Session 1 teaches that it "ends
  tonight and rises 50% tomorrow", on a course dated 31 August. Anthropic's page
  now says the introductory price is the standard price and the increase will
  not occur.
- **The OWASP page cited for prompt injection is now an archive.** The teaching
  claim survives — prompt injection is still number one — and the citation does
  not.
- **Session 3 teaches 3.3% as the best grounded hallucination rate.** It now
  ranks third; the best is 1.8%.

None of these was silently updated. Each is recorded with what depends on it.

### Zhao et al. (2024) is a real paper

Session 4 names it for the regeneration attack on watermarked images and no
source entry existed for it. It is real — NeurIPS 2024, and the authors'
repository carries the citation verbatim — so the source was added and the
confidence chip, which had been pointing at an SEC speech that says nothing
about watermarking, now points at the paper.

### Twelve claims are marked, and the marker says which kind of gap it is

`[NEEDS SOURCE]` means the claim is right and a citation has not been attached.
`[UNCONFIRMED]` means no source corroborates it and the claim itself is in
question. Seven are `[UNCONFIRMED]`.

The heaviest is in Session 4: the page tells students that nothing they generate
in the course is watermarked, and Anthropic appears to have begun marking all
Claude output on 2 August 2026. `docs/unsourced-claims.md` lists all twelve,
sorted by how much depends on each.

---

## 2026-08-25 · Sources

### Sessions 0.1-4 · Twenty confidence chips pointed at the wrong source

A confidence chip tells you where a claim came from. Twenty of them named the
wrong work, and the errors were not random: they came in runs, where a sentence
naming three sources in order carried the three keys shifted by one.

- **Session 4 credited a securities-privacy rule with Anthropic's terms of
  service**, credited an SEC official's speech with two watermarking findings and
  two benchmark scores he never mentioned, and credited FINRA with OWASP's
  ranking of prompt injection. Its Deloitte and Surfshark fraud figures were
  swapped onto each other's neighbours.
- **Session 3's hallucination-rate chart** credited Vectara with Magesh et al.'s
  legal-research study, and Anthropic with Vectara's leaderboard.
- **Session 2 credited Google's prompting guide** with a University of Michigan
  paper on whether personas help.
- **Ten claims were credited to the Cole household**, which is a synthetic
  teaching case that has never said anything about Regulation S-P, FINRA's
  oversight report, or model benchmark scores.

Every rewire is recorded with the evidence for it in `docs/chip-rewiring.md`.

**Nineteen were found by hand and the twentieth by a rule built to find them.**
The rule reads a source's own "Used for" description and asks whether some other
claim on the page matches it better than anything currently pointing at it.

### The whole corpus · One source list, and it is now generated

Four lessons cited Wolfram's essay four different ways: two date formats, two
capitalisations of the title, the publisher named in two of them, and a
confidence label in two. Seven other sources diverged the same way.

**There is now one record per work**, in `SOURCES.md`, and each lesson's footer
is written from it. A source cannot be described two ways any more, because
there is only one description.

- **`BIBLIOGRAPHY.md`** lists every work with its link, author, publication date,
  date last accessed, how many times the course cites it, and every lesson and
  section that does. Wolfram appears in eleven sections; a compliance source
  appears in one.
- **Where a detail could not be verified, the bibliography says so** rather than
  leaving a tidy gap. Fifty-three of fifty-seven records have at least one.
- **`DATA-PULL.md`** lists every figure that moves — prices, benchmark scores,
  vendor policies, leaderboard positions — with when it was retrieved and which
  sections would change if it were retrieved again. Twenty-two of the
  fifty-seven works are moving targets.

### One figure disagrees with itself, and the register now says so out loud

The Artificial Analysis benchmark data appears in three lessons under three
different version labels. **The later label carries figures identical to the
unlabelled one, and the earlier label carries figures that differ from both on
every model they share.** The version is not tracking the data.

Rather than pick one and tidy the appearance, all three retrievals are recorded
and the register runs a check that fails on exactly this: a later retrieval may
not carry an earlier version. It fails today.

**Also recorded and deliberately unresolved:** Session 1's §05 price data is
attributed to Artificial Analysis in five places on the page, and was described
in planning as coming from a different benchmark entirely. The page cannot say
which is right, and it is not guessed at.

### What is flagged rather than fixed

- **Ten claims have no source anywhere in their lesson** and are still credited
  to the teaching case. Among them a named 2024 paper the footer never lists, two
  statutes, and two model specification sheets.
- **Five sources are listed by a lesson that never cites them.** The sharpest:
  Session 2 teaches Google's Persona-Task-Context-Format framework and cites its
  source nowhere.
- **Five moving figures have no retrieval date at all**, one of them behind
  eleven references.

---

## 2026-08-25

### Sessions 1-4 · The appendix reads in place, and the core is what loads

**The single biggest change to how these lessons read since the core/appendix
split was introduced.** The appendix used to be a block at the end of the file.
Each of its sections carried a gold bar saying which two core sections it
belonged between, and each core section carried gold teasers offering the
sections that followed it. A reader had to jump forward, read, and jump back.

Now every appendix section sits where it belongs, in reading order, immediately
after the core section it extends. The forty-two pieces of jump-and-return
furniture are gone: **22 return bars and 20 teasers**, all of which described a
navigation the reader no longer performs.

- **The page loads on the core.** Previously it loaded with everything visible
  and the reader could narrow it. The core is what always gets taught, so it is
  what you get; the depth control adds the appendix back in place, at whichever
  of the three depths you choose.
- **The appendix index moved to the front and became a contents panel**, beside
  the depth control, so what you are skipping and what it would cost are on the
  page from the first screen rather than two thirds of the way down. It stays
  visible in core-only mode, and stays out of a core-only printed handout.
- **Setting a shallower depth now removes a section rather than fading it.**
  A faded section is one people read anyway. In its place is a one-line card
  naming the section, its minutes and its depth, so nothing disappears silently
  and every link into it still lands.
- **Session 3's Hybrid Search and Session 4's The Thirty-Day Clock now have a
  way in.** Sixteen minutes of authored material each, with no index card and no
  link from anywhere on the page since they were added.
- **A closing question in every lesson**, in the last core section, answerable
  from that night's core alone.

### Sessions 1-4 · Nine places stated the running time and they disagreed

The core minute figure was hand-typed in up to nine places per lesson. All nine
are now generated from the sections by `scripts/build-appendix.mjs`, so they
cannot drift apart again, and two of them had never been checked by anything:

- **Session 2's on-page time budget** credited the appendix's next-token section
  with 9 minutes against its actual 16, the final-project section with 10 against
  5, and **had no row at all for the eight-minute cold open** — it predated the
  ritual.
- **Session 3's footer** said twelve core sections running 64 minutes with four
  appendix sections adding 48. The real figures are thirteen, 70, five and 80.
- **Every lesson's time budget claimed "the core alone is the one-hour
  version."** Sessions 3 and 4 run 70 minutes. The page now says what the lesson
  runs, and says it is ten minutes over the hour where it is.
- The Sampler Lab's index card said 18 minutes; the section says **16**.

### Session 4 · A recall question tested something Session 3 never showed

The Session 3 recall bridge asked students to distinguish grounding from
fine-tuning. Session 3 teaches that distinction in exactly one place, an
appendix section — so with the appendix now genuinely optional, the ordinary
student was about to be asked to recall something they had never been shown.

The item now tests the architecture decision Session 3's **core** does teach:
for a corpus of nine documents, well under the published threshold, put the whole
thing in the prompt rather than building retrieval over it. Same slot, same
depth, same point about being sold the wrong thing.

**Three other places assumed appendix material and were rewritten.** Session 1's
close listed five things students "built by hand" and all five happened only in
the appendix; its tier exercise told readers to recall an appendix section by
name; Session 2's temperature section told readers to pull up responses they had
generated in an appendix. **Ratified as a standing rule:** a recall bridge tests
the prior session's core, never its appendix.

### Repository

- **`scripts/build-appendix.mjs`** generates the reflow and every minute copy.
  Idempotent; `--check` detects a hand-edit inside a generated region.
- **The editorial checker's hard findings fell from 28 to 5.** The five that
  remain are the mis-wired confidence chips, which are the next piece of work.
- **`A4` could have been disarmed by a rewording.** Its check matched one exact
  sentence and passed silently when that sentence changed. It now accepts both
  forms and fails when a lesson states no figure at all.
- Two upstream defects are recorded in `MAINTAINING.md` rather than worked
  around: the lesson validator reports every footer citation hyperlink as an
  external network request, which is why the documented pre-push gate has never
  run clean; and Session 1's discussion block is 17 minutes where the ratified
  build parameter says 15.

---

## 2026-08-23

### Repository · Editorial rules and their checker

**No lesson file changed.** This entry adds a rules document, a checker and its
baselines. Every violation the checker finds is reported and left standing.

- **`EDITORIAL.md` ratifies the house rules for student-facing prose.** Nineteen
  Part A rules a validator decides, nine Part B rules needing a human read, and
  the split is the point: a rule a script decides 80% of goes in Part A with its
  residue named as a Part B rule rather than averaged. The open em-dash decision
  is ratified as D1 — existing copy keeps its dashes, newly authored text uses
  none, and there is never a repo-wide substitution.
- **`scripts/verify-editorial.mjs` and `scripts/editorial-regions.mjs`.** The
  classifier assigns every character to one of eleven regions, because every
  alarming raw count in this corpus turned out to be something else once
  classified: the 1,239 hits for `color` are CSS properties, and session 3's 110
  literal em dashes are the original author's convention, present in the first
  upload before any automated pass.
- **The checker is advisory and outside the pre-push gate**, by decision D16.
  It reports 28 hard findings and 31 advisory. The largest are mechanical and
  nothing previously owned them: appendix index cards disagree with their own
  sections in all four lessons, and two appendix sections — session 3's C5 and
  session 4's D5, 16 minutes each — have no index card and no inbound link from
  anywhere on the page.

**Two rules were wrong until seeded violations found them, and that is the
substance of this entry.**

- **A10 could not see `&mdash;`.** The rule guarding dashes inside quoted matter
  matched only the literal character, and this corpus writes its quotations with
  entities. It had been passing clean against every lesson while structurally
  blind to the one case it exists for — a check that cannot fail is not a check,
  and reading it did not reveal that. Fixed to normalise both dash forms
  alongside the quote marks. The corpus is still clean under the corrected rule,
  so the finding that no dash sits inside an attributed quotation survives a rule
  that can now actually see one.
- **A13's first formulation could not catch either cascade.** It fired when a
  chip's source surname was absent from the sentence. But in both real
  off-by-one cascades — session 4's Gartner/Deloitte/Surfshark sentence and
  session 3's Magesh/Vectara/Anthropic caption — every named source *is* present
  and only the attachment is shifted, so no surname is ever absent. It found
  neither and produced four false positives. Replaced by an ordered shift test,
  which catches both and nothing else.

Both were found by seeding a known violation into a scratch copy and requiring
the rule to report it, not by review. A rule that has never been observed failing
is not yet a rule.

- **Three "Known follow-ups" close**, each pointing at what owns it now: the
  em-dash policy (D1, enforced by A8 and A9), the prose-density band (D15, and
  the previously published 73–89 range is not reproducible — whole-file is 43–63,
  the core 52–84), and orphan footer sources (A15, which asserts a chip *or* a
  declared reason, because the blanket rule would have demanded a confidence chip
  on the two deliberately fabricated citations).
- **`docs/editorial-gap-report.md` joins the purge check's register list**,
  alongside the spine brief. Its verification-surface section quotes
  `verify-migration.mjs`'s own check descriptions, which necessarily name every
  retired string they search for — a record of the retirement, not an assertion
  of it.

### All sessions · CASE.md v4.0 migration

- **CASE.md v4.0 replaces the whole fact set** and every lesson is rebuilt
  against it. The Coles are lifelong Illinois residents, the company is in
  Rockford, and the balance sheet is $67,000,000 against $30,000,000. The
  recapitalization is 1,000 LLC units, 100 voting and 900 non-voting, at a 30%
  discount; the seed is 52 units at $2,002,000 and the sale 520 units at
  $20,020,000 on a demand note at 3.82%. Meg bought the company from her father
  in 2016 for $14,000,000 and did not found it. A $1,000,000 inherited IRA is
  new, running a ten-year clock to 31 December 2031 with annual RMDs.
- **Ohio and Dayton are gone, and the replacement is not a name swap.** Ohio
  imposed no estate tax; Illinois taxes estates above $4,000,000, does not index
  it, and does not allow portability, and adjusted taxable gifts are added back
  in testing the threshold. That exposure is now taught rather than absent.
- **QSBS and IRC §1202 are removed entirely** as out of scope for this course,
  and not replaced.
- **The grantor tax is presented as the burn**, a transfer of value to the trust
  that consumes no exemption and is not a gift, per Rev. Rul. 2004-64.
- **The recurring four-session framing question is retired** by CASE.md Part K,
  which forbids reintroducing it and supplies no replacement. Its sockets are
  marked `VOID: needs replacement` in the lesson source and are deliberately
  empty. `docs/spine-brief.md` collects the material for a new one; choosing it
  is the instructor's decision.
- **The case block is now generated, not maintained by hand.**
  `scripts/build-case.mjs` reads CASE.md and emits `case-facts.json`,
  `case-extract.html` and `case-flowchart.html`; `scripts/inject-case.mjs`
  replaces the span between the CASE sentinels in each of the six files;
  `scripts/verify-case.mjs` hashes each injected block and exits non-zero on
  drift. Sessions 0.1 and 1 each carried two copies of the block and now carry
  one. Sessions 2, 3, 4 and the hub had no case modal and now have one, with a
  Structure tab carrying the Part L flowchart.
- **`scripts/diff_case_block.py` retired.** Against CASE.md v4.0 it extracted
  the Part L flowchart as "the canonical block" and could only fail.
- Entries below this one describe the repository as it stood before v4.0 and are
  left unedited. A changelog that is rewritten to match the present is not a
  changelog.

---

## 2026-08-22

### Session 0.1 · The Control Surface (new)

- **Session 0.1 built and published** at `session-0.1/index.html`. It runs
  *before* Session 1, so it carries no retrieval bridge; the page says so. A
  150-minute block with 120 allocated across twelve sections, which is a
  second block format for the 0.x series and is the one parameter this lesson
  does not share with Sessions 1 to 4.
- **Fourteen interactions across twelve component types**, including one new
  mechanism: `ctx-inspector`, the first three-pane component in the corpus.
  Twelve controls, twelve context blocks, three probe prompts. It renders the
  output as one captured base plus composed delta fragments rather than as a
  lookup table, because the legal configuration space is 38,016 states and a
  fifty-cell table would cover 0.132% of it. `scripts/state_space.py` ships
  with the lesson so that figure is reproducible rather than asserted.
- **Illegal states are greyed and visible, never hidden**, each with its reason
  printed next to it rather than only on hover. All seven dependency rules are
  live: no effort selector on Haiku 4.5, thinking locked on Opus 5 and Fable 5,
  thinking not disableable at xhigh or max, skills requiring code execution,
  research forcing web search, and the project blocks greying outside a project.
- **No token counts anywhere.** Window sizes are the only absolute numbers and
  they are sourced. Every per-block figure is an illustrative proportion of the
  window, badged and chipped L. Price per million tokens and knowledge cutoffs
  print `[UNVERIFIED, needs source]` rather than an invented figure.
- **Twelve footer sources**, with the memory article upgraded from M to H and
  the plugins article from UNVERIFIED to H, both per the verified evidence annex.
- New: `scripts/diff_case_block.py`, so the byte-identity check on the Cole
  block is reproducible instead of eyeballed. Current output: CASE.md block
  2,617 bytes, `sha256 5ea2282e`, both copies in the lesson identical.

### Session 0.1 · What is still open, in the order to do it

Read this first when you come back to the lesson. Everything below is known,
labelled on the page where it appears, and none of it blocks the file from
being on the site.

1. **Re-capture probe P2 and P3.** This is the one that matters. Both captures
   in `docs/probe-captures.md` contradict `CASE.md`. P2 was run against a
   prompt naming "David and Sarah Cole"; the canonical household is Meg and
   David Cole and there is no Sarah. P3 models a $12.0M interest with $1.2M of
   basis and a $1.2M seed gift against CASE.md v4.0's $55,000,000 company,
   $38,500 non-voting unit, $14,000,000 basis and $2,002,000 seed. Both ship
   verbatim, because editing
   a transcript would make it a fabrication, and both are labelled on the page
   and in the footer as designed defects in the meantime. When you re-run them,
   the base strings are extracted from `docs/probe-captures.md` programmatically
   at build time, so a rebuild picks up new captures verbatim with no
   hand-editing of the HTML; what you retire by hand is the pair of on-page
   defect notices in section 4 and the two matching footer entries.
2. **Re-verify the twelve sources against the primary articles.** No source was
   fetched during the build. Every H chip inherits the 2026-08-20 verification
   recorded in the build spec's ledger and the annex. This is build-checklist
   item B1 and it is the largest thing the validators cannot cover.
3. **Fetch the body of `src-routing`**, support article 15363606, or cut the
   model-switching paragraph in section 2. Its URL and title are confirmed and
   its body has never been read, so the page currently claims only that the
   behaviour exists and is documented.
4. **Re-confirm the three starred plugin items** at support article 13837440:
   the built-in and GitHub-sourced marketplaces, the Customize action opening a
   Cowork task, and the Plugin Create walkthrough. They are marked with an
   asterisk in the section 7 instructor key.
5. **Walk the live settings interface on the morning you teach.** Record which
   memory experience your own account is on, because the new and legacy
   experiences are both live and put the toggles in different places. The cold
   open already asks the room to report which one they see.
6. **Decide about price per million tokens and knowledge cutoff.** Seven
   `[UNVERIFIED, needs source]` markers are on the page. The models overview
   carries both figures; nobody recorded them at verification.

### Session 0.1 · Timing and known defects

- **Sections 1 and 7 are over budget at the podium**, measured in a browser with
  every panel revealed: section 1 runs about 88 words per minute against seven
  minutes, section 7 about 124 against ten. Sections 4 and 8 read over only
  because the measurement counts material that is revealed on demand, chiefly
  the captured transcripts and the two demo fallbacks. A reallocation that
  keeps the total at exactly 120 and therefore keeps the validator green:
  section 1 from 7 to 9, section 7 from 10 to 12, section 4 from 16 to 14,
  section 8 from 10 to 8. Not applied, because the section map is the build
  spec's and changing it is a deliberate revision rather than a fix.
- **At 380px the topbar Case facts button is pushed off the screen**, by 150px
  in this lesson and 135px in Session 1. This is pre-existing chrome in the
  shared stylesheet, not something Session 0.1 introduced, and fixing it
  restyles every lesson in the repository. One media query at `#topbar` does it.
- **The prose-density figure the validator reports is not a prose measurement.**
  It counts markup as words, because the method never strips tags. Reported
  86.1 words per allocated minute; the tag-stripped section figure is 44.9.
  The metric is unratified and never blocks, but do not quote the reported one.
- **`restyle_sweep.py` has no ignore list.** It walks every `.html` under the
  repository, so any `node_modules` left in the tree fails the style gate on
  files that are not lessons. Keep build tooling outside the repository.

### Session 0.1 · Still to do outside the lesson file

- Ratify the 150/120 block for the 0.x series in the pedagogy spec, and close
  the open em-dash decision. Session 0.1 is the first new build since that
  decision opened; the file bans em dashes in new copy and keeps them verbatim
  in harvested corpus code and captured transcripts. All 32 in the file are
  accounted for that way and none are in new copy.
- Register `ctx-inspector` as component-bank entry 19, but only after it has
  survived one delivery. A mechanism that has run once is not yet a family.
- Add the 0.x series rows to the course document and rerun the
  assignment-alignment audit.
- Tag the lesson after it is delivered:
  `git tag -a session-0.1-delivered-YYYY-MM-DD -m "Session 0.1 as delivered"`.

### Site

- **The hub now carries a Session 0.1 card**, placed above Session 1 because
  0.1 runs before it. The card is marked as a primer so the numbering does not
  read as a missing session.
- Hub last-updated stamp moved to 2026-08-22.

### Repository

- **Four Session 0.1 input files moved onto their intended paths** out of an
  accidental `docs/docs/scripts/docs` nesting, and the empty tree deleted. The
  build spec, the verified evidence annex and the probe captures now sit in
  `docs/`, and the state-space script in `scripts/`. Pure renames, no content
  changed.
- `docs/session-0-1-progress.md` added: the build state, the authority order,
  and the open flags, so the work can be resumed from the file plus the commit
  history rather than from memory.
- **Style payload refreshed across all six existing pages.** Adding the
  `ctx-inspector` block to the shared component stylesheet changes the payload
  hash for every file carrying the managed fence, so the sweep necessarily
  rewrote them. Verified that in all six, every byte outside the fence is
  identical to what was on `main`: no lesson copy and no hub content changed.

### Checks that passed with no change needed

- Session 0.1 is clean against the full standing purge list, not only the name
  the build was given: no Okonkwo, Reyes, Adaeze or Ilesanmi.
- **The hub case-name drift is already fixed.** The maintainer notes still
  carry it as a known defect and the lesson-builder skill still lists it as
  repository backlog item 1, but `index.html` contains no retired name. It was
  resolved in the 2026-08-20 second pass. Both backlogs are stale on this point.

### Live model console · Sessions 0.1 and 1 (new)

Sessions 0.1 and 1 gain an optional live model console. A reader pastes their
own free Gemini API key into a box at the top of the page and the probes on that
page run against a live model instead of the captured outputs. It is off by
default and nothing depends on it.

This is the first time any page in the course makes a network request beyond
Google Fonts, so it is an architectural exception and is recorded as one. The
reasoning, the alternatives rejected, and the pedagogical case are in
`docs/gemini-live-api-feasibility.md` and `docs/live-model-console-plan.md`.

### Live model console · why bring-your-own-key, and why only these two sessions
- **A single shared course key was analysed and rejected.** Google's free tier
  terms permit training on submissions and human review; a key in a static page
  is public the moment it ships and is a GitHub secret-scanning partner pattern;
  and the free quota was cut 92% without notice in December 2025. Each student
  using their own key removes all three problems at once.
- **Scoped to Sessions 0.1 and 1 deliberately.** Every prompt on those pages is
  a public fact or synthetic Cole household data already published on this site,
  so there is nothing confidential to send. Sessions 2 to 4 build on students'
  own client work and must not get this treatment.

### Live model console · Session 1
- **The Kalai probe in section 04 now runs live when a key is connected.** It
  previously rendered three hardcoded dates and asserted its own conclusion,
  which made an empirical claim about model behaviour unverifiable by the reader
  in a course built on the opposite standard. The three captured dates remain
  and render whenever no key is connected or a call fails.
- **The verdict was rewritten to report what happened rather than what was
  supposed to happen.** Divergent answers, identical answers and a refusal are
  now all handled, and each teaches: convergence gets the harder lesson, that a
  stable wrong answer is the one that survives being asked twice. The old text
  could be contradicted by the model it was describing.
- **Appendix A5 gains a live temperature control** below the existing nine-control
  simulator, which is untouched. The simulator teaches why temperature changes
  the output; the live control shows that it does, on a real distribution.
- Source line for the Kalai section now records that the captured dates are the
  paper's DeepSeek-V3 runs and that a live run is the reader's own observation,
  carrying no confidence chip.

### Live model console · Session 0.1
- **Section 08 gains run 4: the same probe with none of the five layers.** Runs
  1 to 3 and the runbook table are unchanged. Run 4 sends the section 01 probe
  through the bare API with no system prompt, personalisation, retrieval, tools
  or history, which makes the five-layer frame a measured difference rather than
  a diagram. Hidden entirely unless a key is connected.
- Prompt is byte-identical to P1 in `docs/probe-captures.md` so the comparison
  against runs 1 and 2 is exact.

### Live model console · both sessions
- Console is collapsed by default, carries the free-tier data warning and an
  instruction to verify the page's only outbound origin before pasting anything,
  and includes a free-form prompt box.
- **No storage of any kind.** The key lives in one JavaScript variable, never
  reaches localStorage, sessionStorage, a cookie or a URL, is never written into
  the DOM, and is cleared from the visible field on connect so it does not sit
  on a projector. The repository's existing storage grep is now the regression
  test for this.
- Every live element degrades to its captured form automatically on no key,
  rate limit, timeout, offline, safety block or empty response. A reader who
  never connects a key sees both lessons exactly as they ran before this change.
- Model list is discovered at runtime rather than hardcoded, so an upstream
  model rename does not break a lesson mid-class. Forty-call per-page ceiling
  protects a student's daily free quota.
- Instructor notes added to both sections: connect before sharing the screen,
  and say aloud that the simulations teach the mechanism while the live call
  shows the mechanism is not a teaching fiction.

### Live model console · repository
- `MAINTAINING.md`: the externals rule now allows a second origin, with the
  conditions on it; a new section documents the three shared fences, the ES5
  constraint, the two-`<script>`-block trap in Session 1, and the rule that
  model output is written with `textContent`; the pre-push gate gains checks
  that the new origin appears only in Sessions 0.1 and 1 and that the shared
  blocks stay byte-identical.
- `README.md`: the "transmits nothing" promise was true and is now qualified
  rather than deleted, with a subsection explaining exactly what the console
  sends, when, and why it is on these two pages and not the others.
- `scripts/test_live_console.js` added: 64 browser assertions against a mocked
  endpoint, covering the no-key path for both lessons, bad keys, rate limits,
  divergent and convergent verdicts, key hygiene, output escaping and print.
- `docs/probe-captures.md`: P4 entry added for run 4, marked UNVERIFIED until
  captured against a real key.

---

## 2026-08-20 (second pass)

A second audit, compiled independently against the same tree, found repository
and chrome work the first pass did not cover. Verified against the working tree
before acting: three of its twelve findings were already fixed, nine were real.
Text authored in this pass avoids em dashes; existing lesson copy is untouched,
since that policy is still open.

### Documentation
- **README.md rewritten for students and instructors.** It previously opened
  with commit discipline, tagging and maintainer workflow, which is the wrong
  front door for someone who just landed on the course. It now leads with the
  live link and covers what the lessons are, that nothing is saved so you must
  copy your own work out, how to use the core and appendix structure, the
  session index, the synthetic Cole household, how confidence chips and
  deliberate defects work, and an educational-use disclaimer.
- **MAINTAINING.md added** for the maintainer and contributors, carrying the
  repo layout, the publish model, commit and tag discipline, the pre-push gate
  with and without the lesson-builder skill, the shared-styling mechanism, the
  standing retired-names purge list, and the known follow-ups. It opens by
  noting that it is publicly served like everything else.
- **CASE.md added** as the canonical source of truth for the Cole household:
  every figure in one table, the document list, the question that stays open,
  and Session 1's block verbatim as the drift reference. Sessions 2 through 4
  carry shorter recall summaries by design; the rule is that their figures must
  match this file.

### Site
- **The changelog is now a styled page** at `/changelog/` instead of raw
  markdown. `scripts/build-changelog.py` renders it from `CHANGELOG.md` with no
  dependencies; every link in the hub and the lessons points at the page.
- **Every page carries a last-updated stamp** in its footer, so a student with
  a stale tab open can tell. Previously a months-old tab was indistinguishable
  from the current page.
- Hub Session 2 card read "Date to be confirmed" while the lesson itself states
  14 September 2026. The lesson wins; the hub now agrees.

### Lessons
- Completed the footer standard, copying wording from Session 2: the confidence
  legend was missing from Sessions 1 and 3, the verify-before-relying line from
  Sessions 3 and 4, and the synthetic-case declaration from Session 4's footer.
- Session 4 keeps its own longer confidence-legend wording rather than being
  normalised to Session 2's, logged here as a deliberate variance.

### Checks that passed with no change needed
- No retired case name appears in the hub or any lesson. Remaining mentions in
  `CHANGELOG.md` and `audit/` are the record of the retirement and are kept.
- No browser storage anywhere. No external request beyond the permitted Google
  Fonts. All internal links resolve. Hub card titles match every lesson H1.
  `.nojekyll` present. The Session 5 card links nowhere and cannot 404.

## 2026-08-20

Works the priority-ranked findings in `audit/AUDIT-2026-08-20.md`, an audit of
all four lessons run under the interactive-lesson-builder protocol. All four
sessions now pass the full scripted gate with zero failures, in DOM-execution
mode rather than the degraded static fallback.

### Critical
- **Repaired 30 broken internal cross-references.** The 18 August renumber
  invalidated every prose reference to a section number: 5 in Session 1,
  17 in Session 2, 2 in Session 3, 6 in Session 4. These sat in student
  instructions, quiz feedback and homework answer keys, so a student following
  them landed in the wrong place.
- **Restored Session 4's Part 1 completeness checklist.** The 17 August rebuild
  deleted its markup and left the JavaScript, which failed silently behind a
  guard clause. A seven-item submission gate had been invisible on the night
  the package is due.

### Evidence and legal apparatus
- **Implemented the chip-to-source contract**, which had never existed. Every
  confidence chip in the body now carries a key resolving to a numbered footer
  entry: 58 source entries across the four sessions, 133 chips wired. Session 1
  and Session 4 gained numbered footers; Session 2 and Session 3 had lists
  already and gained the keys.
- **Added the legal verify gate to Sessions 2, 3 and 4.** It previously existed
  only in Session 1, while the three sessions carrying Regulation S-P, the
  thirty-day clock, the Wiretap Act floor, the disputed all-party state count
  and the grantor-trust authority had none.
- Added illustrative-source badges to the simulated interactives in Sessions 2,
  3 and 4, and citation hyperlinks to Session 4's footer.

### Structure and pacing
- **Every session now allocates exactly 150 minutes**, against a parameter with
  zero tolerance. The core stays near an hour (67/67/70/70) and the appendix
  carries the balance, so the short version is unchanged.
- Added an instructor minute-budget table to each session, listing core and
  appendix rows separately with break and reserve excluded from the sum.
- **The cold-open ritual now runs in every session** at 8 minutes, rebuilt as
  one shared component. It previously existed only in Session 1, which defeats
  the point of a ritual.
- **Added 48 work-along cues to Sessions 2, 3 and 4**, which had none. Every
  section now names the action it expects, and Shift+U marks them all.

### Appendix architecture
- **Complexity tiers are live.** Every appendix section is tagged foundational,
  standard or advanced, and a control in each lesson filters by depth or hides
  the appendix entirely. The readout recomputes minutes for the selection, so
  the choice at 7pm is a number rather than a guess.
- **Fixed the appendix return path.** Sections linked back to where they came
  from but not forward, stranding an instructor who took one in place. Every
  appendix section now links both directions.
- Two new appendix sections: Session 3 C5 on hybrid search and re-ranking, with
  cumulative failure rates and an out-of-order guard; Session 4 D5, a
  Regulation S-P tabletop turning on when the firm became aware.
- Gave the restored Wolfram appendix a commit-first quiz; it was the only
  section in the course with nothing to do.

### Repository mechanics
- **Added the managed style fence to all five pages**, so one edit to the shared
  stylesheets now restyles the whole repository. Verified byte-identical
  rendering before and after adoption, then used the mechanism to ship a
  narrow-viewport fix for confidence chips.
- Tagged every interaction root with its task and component family, so
  diversity and density are now measurable rather than inferred.
- Normalised the Shift+U indicator across all four sessions and gave Session 2
  the visual confirmation it never had; wired Session 1's dead work-along cue;
  added reduced-motion support to Sessions 3 and 4; removed a duplicate budget
  table from Session 3.

## 2026-08-18

### Site
- **Core + appendix architecture across all four lessons.** Every lesson now splits
  into a core session that always gets taught and an appendix of optional depth.
  The core runs in roughly 60–67 minutes, so a lesson can be taught in a one-hour
  slot without deciding in advance what to drop; in a full block, appendix sections
  are taken in place. Each core section links down to the appendix material that
  belongs after it, and each appendix section names the two core sections it sits
  between and links back to that point.
- Appendix sections carry a `data-tier` attribute so per-section complexity levels
  (basic / advanced) can be added later without re-architecting.
- Added a pacing panel to every lesson: core minutes, appendix minutes and the
  total, computed live from the section minute chips.
- Nav rail now distinguishes core from appendix sections.
- Fixed the course hub, which still named the retired Okonkwo–Reyes case. All
  lessons use the Cole household; the hub now says so.

| | Core sections | Appendix | Core minutes | Appendix minutes |
|---|---|---|---|---|
| Session 1 | 11 | 7 | 63 | 83 |
| Session 2 | 10 | 5 | 67 | 58 |
| Session 3 | 12 | 4 | 64 | 48 |
| Session 4 | 12 | 4 | 67 | 43 |

### Session 1 — How the Machine Works, and What It Costs
- Added a 150-minute pacing model and per-section minute chips, matching Sessions
  2–4. Session 1 previously had no time budget of any kind.
- Moved to the appendix: n-gram counting, fitting a model by hand, meaning space,
  the counting-failure lab, the sampler lab, the regulation preview, and the
  disclosure discussion.
- Core keeps the case, the cold open, prediction, tokens, hallucination, the cost
  frontier, practice cost, tier choice, confidentiality, custom instructions and
  the baseline capture.

### Session 2 — Practical AI Usage in Daily Advisory Workflows
- Moved to the appendix: next-token probabilities, Laplace, the counting-failure
  example, the seven-step delegation process, and the specification-cost discussion.
- Fixed three copy-to-clipboard buttons that reported success and threw an
  unhandled rejection when the clipboard write was denied. They now fall back to
  "Select and copy", matching Sessions 3 and 4.

### Session 3 — Gathering and Documenting Client Information
- Moved to the appendix: chunk size and condition orphaning, grounding versus
  fine-tuning, note-taker adoption, and the verification-effort discussion.
- The instructor minute-budget table now reports core and appendix subtotals
  separately instead of one running total.

### Session 4 — Compliance, Security and Responsible Use
- **Restored the Wolfram material cut in the 17 August rebuild.** Session 4 had
  fallen from seven Wolfram references to one. New appendix section D3, "Where the
  Assigned Reading Has Gone Stale", brings back the three-row 2023-versus-2026
  comparison table and the parenthesis mechanism behind the hallucination rate.
  The reproducibility quote is restored to the audit-trail section.
- Moved to the appendix: SynthID provenance, watermark limits, source staleness
  (new), and the logging-burden discussion.

### Prose
- Tightened prose throughout. Core-session prose is down about 28% against the
  pre-restructure lessons. Total document length is up about 7%, because the
  appendix navigation and the restored Session 4 material are additions; the
  lesson that actually gets taught is materially shorter.

## 2026-08-16

### Site
- Published the course as a live site. All lessons now live at stable URLs
  (`/session-1/`, `/session-2/`, …) and are updated in place.
- Added course hub landing page listing all sessions.
- Restructured session files into per-session directories. File history is
  preserved — use `git log --follow` to trace any lesson back through the rename.
- Added this changelog.

### Session 1 — How the Machine Works, and What It Costs
- No content changes *in this commit*. File moved from `session1-lesson-v2.html`
  to `session-1/index.html`; the `-v2` suffix is retired now that git tracks
  versions. All four lessons were substantially rewritten the following day —
  see 2026-08-17 below.

### Session 2 — Practical AI Usage in Daily Advisory Workflows
- No content changes. Moved to `session-2/index.html`.

### Session 3 — Gathering and Documenting Client Information
- No content changes. Moved to `session-3/index.html`.

### Session 4 — Compliance, Security and Responsible Use
- No content changes. Moved to `session-4/index.html`.

---

## 2026-08-17

All four lessons rebuilt from the curriculum development project. These commits
were not recorded at the time; this entry is reconstructed from the diffs.

### All sessions
- **One case now runs through the whole course.** The Cole household — Meg Cole,
  Cole Precision Components, the IDGT sale at a 31% discount on a 2023 appraisal
  never re-verified — replaces the Session-1-only Okonkwo–Reyes household and now
  appears in all four lessons with consistent figures throughout.
- **Cross-session continuity.** References between sessions roughly tripled, and
  students now carry real artifacts forward: the Session 1 cold-open prompt and
  efficiency baseline, the Session 2 IDGT client-explanation prompt, the Session 3
  buy-sell extraction and Part 1 draft.

### Session 1
- Progressive section gating removed. Sections previously unlocked as work-along
  cues were completed; everything now scrolls freely and the cues mark completion
  for feedback only.
- Added the cold-open prompt field, account-level custom instructions, the
  disclosure discussion, and the efficiency baseline capture.

### Session 2
- Added the Session 1 retrieval bridge, the Cole case frame, P.T.C.F scoring of
  submitted prompts, the buy-sell exercise, and the specification-cost discussion.

### Session 3
- Added the AI usage policy assignment, the citation-backed output discussion, and
  the Part 1 peer exchange.

### Session 4
- Added the Session 3 retrieval bridge, vendor due diligence against the Cole
  document set, the Part 1 relay with a derangement pairing draw, the cold first
  run, and the logging-burden discussion.
- Removed the "Where the 2023 account has gone stale" table and most Wolfram
  references. Restored 18 August.
