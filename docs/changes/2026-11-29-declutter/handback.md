# Handback: lesson declutter (heavy text cut; docked case panel; one-tab teaching on Sessions 1 to 5)
Branch: `claude/dreamy-knuth-0hsgrt`. Change: `docs/changes/2026-11-29-declutter/`. Tier: Full. Status: complete (all three phases, Sessions 1 to 5). The Phase 1 report follows, then Phase 2, the Phase 3 pilot, and Phase 3 on Sessions 2 to 5. **Read "Next session should" at the very end, not the one inside the Phase 1 report.**

## Summary
You asked for the repository-describing text off the served pages, a heavy cut of text about page mechanics, and a one-tab teaching layout. Phase 1, the text cut, is done on all 12 served pages: 1,826 words removed (116,403 to 114,577), and the case opener starts 950 to 1,400 px higher in every lesson. The gate reads the same as before the work on all 36 lines. The side panel (Phase 2) and the inline case deliverable (Phase 3) are not built.

## What changed
- The case dialog on all 12 pages no longer carries the paragraph about `CASE.md` and the build scripts. Three source lines say "the case file".
- The footer stamp reads "Last updated 2026-11-29. What changed".
- The hub's "Bookmark this page" box is one sentence. The "every revision is recorded" line is gone.
- Session 1's opening lost the two "Two ways through this session" paragraphs, the Shift+U line under the title and the figure-label legend.
- In Sessions 1 to 5, Appendix contents is one closed row after the case opener. Click it to see the ten cards.
- In the six lessons, the minute table is inside a closed "Minutes by section" row.
- Footers lost the final-project sentence, and the figures-move note joined the synthetic-case paragraph. Session 3's footer paragraph about gating and Shift+U is gone.
- Sessions 2 and 3 no longer print a predicted split. Sessions 2 and 4 no longer print "Instructor:" beside the tally boxes.
- Case pages 1 to 4 show model and capture date; the prompt hash appears on hover. Case 5 is unchanged.

## What to watch for
- Open Session 1 at your teaching zoom. The case opener should be reachable in under two screens. The "Open the case first" callout and the glossary are still there on purpose (Phases 3 and 2).
- Click "Appendix · 10 optional sections · 90 min" under the case opener. Ten cards should open, and each should jump to its section when the depth control shows that section.
- Sessions 2 and 4: the tally boxes under "The room" still take numbers and draw. Their caption now reads "How many picked each statement" or "each event".
- Open your instructor notes for Sessions 2 and 3 and confirm the predicted split there is the one you want, since it is now the only copy.
- Hover a "model claude-sonnet-5-5 · captured 2026-10-12" label on Case 1. The hash should appear as a tooltip.
- Print one lesson if you hand out paper: a closed row prints closed.

## How to read the result
Word counts are every word in the page body, scripts and styles excluded, including text hidden in the case dialog and appendix sections (`word-counts.md`). The pixel figures are the top of the case opener at 1440 x 900 in headless Chromium: Session 1 3,065 to 1,669; Session 2 2,992 to 2,020; Session 3 2,788 to 1,778; Session 4 3,497 to 2,525; Session 5 3,807 to 2,854. The proposal estimated about 2,400 words; the result is 1,826 because the footer notes were merged, not rewritten, and the minute tables are folded, not deleted.

## Verification output
- `bash docs/changes/2026-11-29-declutter/gate.sh`: `gate/baseline.txt` (before any edit) and `gate/after-phase-1.txt` agree on every one of the 36 lines. 24 in-repo checks PASS. The 8 lines red in both are the skill validator's (6 `validate_lesson`, `validate_dom` on Sessions 0.1 and 4), which MAINTAINING lists as red by design; the failure-line counts I compared are unchanged (Session 1: 33 and 33; Session 3: 22 and 22; `validate_dom` Session 4: 2 and 2; Session 0.1: 1 and 1).
- During the work two checks went red and were brought back without moving a baseline: `verify-editorial` A8 on Sessions 4 and 5, and `test-editorial-regions` T7 on Session 3 (D-141).
- Screenshots: `shots/` (Session 1 top at 1440 px, at 130% zoom and at phone width, before and after; the case dialog; the hub; Session 3's footer).

## Self-review findings
Important: none.
Nits (3 of 3): the prompt hash on hover cannot be reached by touch or keyboard; closed rows do not print their contents; `MAINTAINING.md` still describes the old appendix panel. All three are DW-220.
Looked for and did not find: a page script error after the Session 1 script edit (none on load; `verify-browser` passes); a link to `#apx` that a closed row would strand (none); a check that reads the visible hash label (none in `scripts/` or `checks.mjs`); new network requests, storage calls or scripts (none added); a baseline file changed (`scripts/editorial-baseline.json` is untouched).

## Rejected options
- Re-recording the EDITORIAL baseline to allow the shorter footer sentence: you asked to be consulted on each baseline move, and keeping the original sentence avoided the question.
- Rewriting each footer to two uniform lines: it would have reworded no-advice and deliberately-wrong labels that PEDAGOGY 1.3 and 1.5 put in your hands.
- Removing the appendix panel's core-count sentence: EDITORIAL A4 hard-fails without it.
- Light cut, layout A and option C: as in `plan.md`.

## Flags
### Blocking
None for Phase 1.

### Non-blocking
1. **Footer sentence on Sessions 3, 4 and 5.** The sentence "Figures that move — model prices, capability benchmarks, regulatory dates — carry an as-of date where they appear. Verify every benchmark, price and compliance date against the primary source before relying on it outside this classroom." is kept whole. A 16-word version would need the EDITORIAL dash baseline re-recorded for those three pages. Say so if you want the shorter one.
2. **Hub orientation line (D-143).** I kept one sentence about the core and the appendix where the approved table said the box goes. Say so if you want it gone.
3. **Pre-existing, out of scope:** Session 1's footer says Claude pricing is "as of 11 October 2026" while its source list gives a 14 November 2026 retrieval for the pricing page.
4. **Stale governance:** `MAINTAINING.md` on the appendix panel (DW-220a); `docs/design/meridian/content-freeze.mjs` now reads red by design (DW-220d).

## Next session should
1. Read `docs/changes/2026-11-29-declutter/plan.md` and this file, including the Phase 2 section below.
2. Get Jared's approval of the PEDAGOGY wording in Phase 2 flag 1 before any Phase 3 edit.
3. Build Phase 3 (DW-219): a generator that puts each case page's finished deliverable behind the reveal of the lesson's `#sCase` opener, Session 1 first, with a `--check` in the gate; then remove the "Case N" top-bar link and Session 1's "Open the case first" callout.

---

# Phase 2: the docked case panel (2026-11-29)

## Summary
Case facts now opens in a panel docked on the right of all 12 pages, beside the page and not over it. The lesson stays visible and usable while it is open. Session 1's glossary is the panel's Terms tab and is out of the opening scroll, which puts Session 1's case opener at 1,208 px (3,065 px before this work began). The gate reads the same as the baseline on all 36 lines; the viewer's own test file was rewritten and passes 384 assertions.

## What changed
- Pressing Case facts opens a panel 420 px wide under the top bar. From a 1280 px window the page narrows to make room. On a narrower window, including a 1440 px window zoomed to 130%, the panel lies over the right edge of the page with no dimming.
- The panel has a Close control at its top. Escape closes it when the keyboard focus is inside it. The Case facts button opens it and does not close it.
- The Map tab widens the panel to 880 px so the two sheets are readable; Facts and Terms return it to 420 px.
- Session 1 has a third tab, Terms, holding the twelve-term glossary. The other pages have Facts and Map only.
- The fact table stacks each label above its text so it reads at 420 px.

## What to watch for
- Session 1, case opener, panel open: you should be able to rank the three facts while reading the balance sheet beside them. If any exercise looks cramped with the panel open, tell me which one.
- Zoom to your teaching level. Past about 115% on a 1440 px screen the panel covers the right of the lesson; that is intended, and Close is at the top.
- Sessions 3 to 5: the floating Shift+U label at the bottom right is under the open panel. The shortcut still works.
- Press Case facts twice. The panel stays open. If you expected a toggle, see flag 2.

## Verification output
- `gate.sh`: `gate/after-phase-2.txt` agrees with `gate/baseline.txt` on all 36 lines.
- `node scripts/test-case-viewer.mjs`: 384 PASS, 0 failure. The old assertions for a veil and a focus trap were replaced by their opposites (D-145), because the panel is no longer a dialog. This is a rewritten test, named in the plan, and not a test edited to let unchanged code pass.
- Two checks went red during the build and were fixed in the code, not in the checks: `verify-browser` check 13 on five pages (a toggling button; D-146) and the skill's `validate_dom` on Sessions 2, 3 and 5 (the script named an id those pages do not carry; it now finds the glossary by attribute).
- Screenshots: `shots/p2-*.png` (Session 1 with Facts, Terms and Map at 1440 px; Facts at 130% zoom and at phone width; the hub, Case 1 and Session 4).

## Self-review findings
Important: none.
Nits (5 of 6, all DW-221): the shared sheet still carries the overlay rules the panel overrides; the element is still named `#caseModal`; a glossary moved into the panel does not print; Shift+U label under the panel on Sessions 3 to 5; dragging inside an exercise with the panel open was not tested by hand.
Looked for and did not find: a page script that reads `#caseModal`'s old modal attributes (none; `verify-browser` and the outline script use only the ids and the `open` class, both kept); a network request, storage call or new external dependency (none); a difference between the 12 generated copies (`verify-case` passes: one hash); the new tab picking up the glossary (it is removed from the copy; the new-tab assertions pass unchanged).

## Flags
### Blocking for Phase 3 only
1. **PEDAGOGY wording, for your approval.** Phase 3 makes the lesson, not the case page, the thing on screen at minute zero. Proposed text:
   - 3.12, first sentence: "Each session begins on its case opener" (now: "on its case page").
   - 5.6, last sentence: "Lesson pages keep their session > section scroll format. Each lesson's case opener carries the case page's commitment and, behind its reveal, the finished deliverable, generated from the case page so the two cannot drift. The case page remains the pre-class reading and the fuller record: how it was built, and the check." (now: "...and are not rebuilt to accommodate cases.")
   - 9.0 item 3: "Lesson file open at its case opener before the room fills." (now: "Case page and lesson file open in tabs...")
   - 9.1, first bullet: "Open the lesson's case opener at minute zero." (now: "Open the case page at minute zero.")
   - 13.1: one dated row recording the change and its reason (three surfaces in class; the lesson already repeated the commitment).

### Non-blocking
2. **The Case facts button does not toggle (D-146).** A toggle is the more usual behaviour for a side panel. It needs one line in the generator and a change to `verify-browser.mjs` check 13, which presses every control and then expects the panel open. Say so if you want it.
3. **Sessions 2 to 5 have no glossary card**, so no Terms tab, though PEDAGOGY 4 asks for one on every session page (DW-221c). Pre-existing; adding the four glossaries is content work for you to direct.

---

# Phase 3 pilot: Session 1 from one tab (2026-11-29)

## Summary
Session 1 can now be taught without leaving the lesson. After the room commits in the case opener, the reveal shows the finished intake summary, the letter and the advisor's check log as three closed rows, copied from the Case 1 page by a new script. The three prompts to open the case page are gone and the case opener starts at 1,060 px (3,065 px before this work began). The Case facts button is now a toggle. PEDAGOGY is v2.1 with the wording you approved. Sessions 2 to 5 are unchanged in this phase.

## What changed
- Session 1's reveal panel ends with "The finished deliverable": Document 3A, Document 3B, and "What the advisor checked: 12 statements, 1 flagged". Each opens on a click and shows exactly what the Case 1 page shows, including the synthetic and AI-assisted label, the model and the capture date.
- Session 1 lost the "Open the case first" note at the top, the "Case 1" button in the top bar and the "Open Case 1" button above the commit. One link to the Case 1 page follows the deliverable.
- On every page, pressing Case facts a second time closes the panel.
- `PEDAGOGY.md` 3.12, 5.6, 9.0 item 3 and 9.1 say the session opens on the lesson's case opener; version 2.1; one row in 13.1.
- A new gate check, `inject-deliverable --check`, fails if Session 1's copy differs from the Case 1 page.

## What to watch for
- Session 1: rank three facts, pick a prediction, press Commit. Under the room tally you should see the three rows. Open Document 3A with Case facts open beside it: the flagged "15 years" and "13 years" should show their corrections, 14 and 12, as on the Case 1 page.
- Shift+U opens the reveal panel but not the three rows; each row still needs a click. Say so if you want them open by default.
- The legend line reads "The summary has two; the letter has none" and the check log's title reads "1 flagged". Both come from the Case 1 page as written: two flagged figures, one flagged statement. Worth a glance for whether the room will read that as a contradiction.
- The Case 1 page itself is unchanged and still ends with its link into the lesson.

## Verification output
- `gate.sh`: `gate/after-phase-3-pilot.txt` agrees with `gate/baseline.txt` on all 36 baseline lines and adds `PASS inject-deliverable --check`. `validate_lesson session-1` has 33 failure lines, as at baseline.
- `node scripts/test-case-viewer.mjs`: 0 failures after the toggle change. `verify-browser.mjs`: 0 failures; its check 13 was changed by one line to read the panel's state before pressing the button (D-148, on your instruction).
- A real commit was made in headless Chromium on Session 1 (three facts ranked, one prediction, Commit): the reveal opened, the three rows were present, no script error. Screenshots: `shots/p3-*.png`.

## Self-review findings
Important: none.
Nits (2 of 2): the link to the Case 1 page under the deliverable takes the browser's default link colour; the three rows do not print while closed.
Looked for and did not find: an id in the copied deliverable that Session 1 already uses (the script checks and found none); a source chip in the copy that Session 1's source list lacks (`verify-sources` passes); an em dash brought in by the captured text (none; the editorial checks pass unchanged); a change to the Case 1 page (none).

## Flags
### Blocking
None.

### Non-blocking
1. **More instructor wording than phase 1 removed.** My phase 1 scan looked for "Instructor:" and missed third-person lines: "the instructor keys in the Zoom poll counts" (Session 1 twice, Session 5 once), "the instructor reads each option aloud" (Session 1), "The instructor enters the room percentages from the Zoom poll" (Session 2). Session 4 names Zoom 31 times. They are recorded in DW-219(b) and not yet changed. Say whether you want them reworded to plain captions such as "Room tally: counts from the poll".
2. **Sessions 2 to 5 still use the second tab.** Cases 3 and 4 have more than two documents, and Case 4's commitment is longer on its case page than in the lesson, so each needs a look, not a batch run.
3. **Carried from earlier phases:** Sessions 2 to 5 have no glossary card (PEDAGOGY 4); the shared sheet still holds the old overlay rules (DW-221).

## Next session should
1. Read this file and `docs/changes/2026-11-29-declutter/plan.md`, then `scripts/inject-deliverable.mjs`.
2. After Jared has taught or walked through Session 1: extend the pilot to Sessions 2 to 5 one at a time (DW-219), each with screenshots.
3. Reword the remaining third-person instructor lines if Jared confirms (DW-219b).

---

# Phase 3 on Sessions 2 to 5, and the instructor captions (2026-11-29)

## Summary
Every lesson is now taught from one tab. Sessions 2 to 5 carry their case's finished deliverable inside the case opener, as Session 1 does, and no lesson sends the room to the case page before the commit. Seven captions that described what the instructor does were reworded to plain labels. The gate reads the same as the baseline on all 36 lines and the new deliverable check passes for all five lessons.

## What changed
- Session 2's reveal ends with the corrected email, the citation verification log and the advisor's 11-point check.
- Session 3's shows the filed CRM task list, the sent follow-up email and the 17-statement check. The model's first drafts stay on the Case 3 page.
- Session 4's shows the de-identified file, the key, the vendor decision, the breach-response timeline and the 14-statement check.
- Session 5's shows the one-pager, the maintenance log and the 10-statement check.
- In each of the four, the top-bar "Case N" button and the "Open Case N" button above the commit are gone; one link to the case page follows the deliverable.
- Captions reworded: "Room tally ... counts from the poll" (Session 1 twice, Sessions 4 and 5), "each option is read aloud" and "Each one is read aloud first" (Session 1), "The room percentages from the poll go in" (Session 2).

## What to watch for
- In each of Sessions 2 to 5, commit in the case opener and open the first document row with Case facts beside it. It should read as it does on the case page.
- Session 3: a "turn 4" link in the task list now opens the Case 3 page at that turn, because the turns' anchors exist only there. If you would rather it did nothing, say so.
- Session 3's legend says "Underlined text on the right". In the lesson there is no left and right. This needs a wording change on the Case 3 page (DW-219a), which I did not make because it is your copy.
- Session 4's deliverable is long when all five rows are open (about 4,750 px). Closed, it is five lines.

## Verification output
- `gate.sh`: `gate/after-phase-3-all.txt` agrees with `gate/baseline.txt` on all 36 baseline lines and adds `PASS inject-deliverable --check` (5 lessons current).
- Skill validator, by design red on every lesson: Sessions 1, 3, 4 and 5 print the same failure lines as at baseline. Session 2 prints six more, all V2 "external request" lines for the six citation links in the copied log; MAINTAINING lists V2 on `<a href>` links as red by design (DW-219f). No other line is new.
- Each of Sessions 2 to 5 was loaded in headless Chromium with its reveal and all rows opened: no script error; one table 8 px wider than its row (Session 5). Screenshots: `shots/p3-s2..s5-deliverable-rows-open.png` (the dark band in them is the page's fixed top bar caught by the capture, not part of the document).

## Self-review findings
Important: none.
Nits (4 of 4): DW-219 a, b, c and d.
Looked for and did not find: a dead in-page link in any copy (Case 3's 27 turn links now point at the case page, where `#turn-4` exists at run time); an id clash between a copy and its lesson (the script checks each); a new editorial, source, fact or migration failure (all pass); a change to any case page (none).

## Flags
### Blocking
None.

### Non-blocking
1. Instructor wording I left in place and why is DW-219(e). The one you may still want changed is the Session 2 button "Reveal instructor key".
2. Carried forward: Sessions 2 to 5 have no glossary card (PEDAGOGY 4); the shared sheet still holds the old overlay rules (DW-221).

## Next session should
1. Read this file's last section and `docs/deferred-work.md` rows DW-219 to DW-221.
2. Act on Jared's notes from walking the five lessons.
3. If asked, open a pull request from `claude/dreamy-knuth-0hsgrt`; none exists.
