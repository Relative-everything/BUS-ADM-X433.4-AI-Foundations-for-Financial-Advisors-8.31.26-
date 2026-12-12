# P9 walk C: self-paced learner walkthrough of Case 4 and Session 4

Reviewer: independent walkthrough (workflow step P9-walk-C), read-only against commit 8832580
(worktree at a scratch path). Persona: practising CFP at a wealth-management firm, strong on
planning and regulation, has used a chatbot a few times but never at work, taking the course
self-paced without the instructor, on a laptop (1280x800) and then a phone (390x844). Has done
the setup page, Session 1 and Case 1 (and, in course order, Case 2, Session 2, Case 3,
Session 3) before these pages.

Pages walked, in order: cases/case-4.html, session-4/index.html. Hand-offs checked: Session 3 to
Session 4, Case 4 to Session 4, Session 4 to Session 5 (Session 5 read at 8832580, opening only).

Status: COMPLETE (2026-12-11).

## Summary

Both pages work for a learner alone. Every core task on both pages was done with a first-attempt
answer at both widths, some right and some wrong. Every lock answered with the learner's pick beside
the key and a reason. The outline reached 8 of 8 on Session 4 and the rail reached 6 of 6 on Case 4.
The timeline pin earned its check (S4-P7-04 holds), and Shift+U is one-way with its label. No console
error, no storage, no request beyond Google Fonts, and no sideways scroll at either width. Nothing
blocks a learner alone. Twelve findings: three at severity 2, nine at severity 3.

- WC-01: the Case 4 button jumps into Session 4 at section 01, past the core retrieval bridge and the
  four-stop frame.
- WC-02: the four-stop frame (the session's one thing) files section 04, the record, under Check
  and sends Keep to sections 06 and 07. The bridge, section 01 and the closing-check key all say the
  record is what you keep.
- WC-03: until DW-257's re-capture, Case 4 and its Session 4 copy tell the learner the documents
  needed no flag and passed a 14-row check. Three of the captured lines contradict what the same
  pages teach.

The other nine are friction: a one-day miss on Case 4's strip shades nothing; Session 4 re-asks the
case questions as a prediction and points back to the case page; the glossary and the case-file part
letters are out of sight (the Session 4 and Case 4 instances of WA-01 and WA-02); one pointer reads
wrong in its copy; two lines show at load what a reveal or a final step is meant to show; the
clause-4 rewrite drops "as soon as practicable"; and the policy card keeps requirement wording.

## Findings

Severity: 1 blocks a learner alone; 2 wrong or misleading; 3 friction or polish. Owners: K (Session 4,
Case 4), L (Session 5, Case 5), instructor. Line numbers are at 8832580.

### WC-01 · severity 2 · Case 4 to Session 4 hand-off · owner K (instructor for the same link on the other four case pages)

- Where: `cases/case-4.html` line 1911 ("Continue to Session 4", `href="../session-4/index.html#sCase"`),
  line 1031 (the header link, same target), line 1896 ("The lesson opens on these same three
  questions and then teaches..."). `session-4/index.html` `#s0` lines 3900 to 3991 (retrieval bridge and
  the four-stop frame, core, 7 minutes).
- What: the case page sends the learner into Session 4 at section 01. It also says the lesson opens on
  the three case questions. Session 4 actually opens with the core retrieval bridge on Session 3 and
  the four-stop frame that its closing check reuses. A learner who follows the button lands below
  both. Nothing on screen says they were skipped: the outline row "Bridge + frame 0/1" is above the
  fold, and at 390 the outline is closed.
- Evidence: walked at both widths, the button scrolls to "01 · Case 4". Session 3's handoff
  (`session-3/index.html` line 2541) promises "It opens with four questions on this session, then
  Case 4". PEDAGOGY 3.4: "A designed callback that is skipped is worth nothing; it belongs in core,
  not appendix." All five case pages link to `#sCase` (case-1 line 2017, case-2 1816, case-3 1932,
  case-5 1824), and each says "The lesson opens on these same ...".
- Fix: link to `../session-4/index.html` (or `#s0`), and write line 1896 as "The lesson opens with four
  questions on Session 3, then these same three questions, and then teaches the method...". If the
  instructor agrees (question 1), make the same two edits on Cases 1, 2, 3 and 5.

### WC-02 · severity 2 · Session 4 §00 four-stop frame against §01, §04 and §07 · owner K

- Where: `session-4/index.html` `STOPS` line 6047 (the "Answered in" links of the four stops). Compare
  the bridge feedback at lines 5984 and 6003, §01's line 4126, the closing-check key at line 12046, the
  self-check labels at lines 5159 to 5161, and Case 4 line 1896.
- What: the frame is the session's one thing, and its map of where each stop is taught disagrees with
  the rest of the page.
  - It files "§04 The record" under 3 Check.
  - It answers 4 Keep ("What record do you keep? ... could you show an examiner what you ran and
    decided?") with §06 Discussion and §07 Firm policy. Neither teaches what the record holds.
  - It answers 2 Where ("does a copy stay on their server, and for how long?") with §03 The 30-day
    clock, which is about when the breach clock starts. The plan and retention answer is §01's
    question 2 (and Appendix D2).

  Everywhere else, the page and the case put the record under Keep and the plan under Where:
  - the bridge feedback: "Section 04 asks what you keep beside an AI-assisted answer" and "Section 04's
    record keeps who decided, and when";
  - §01: "what you keep (section 04)", and Case 4: "and what you keep";
  - the closing-check key: "Where: a plan the firm signed." and "Keep: prompt, model and date, quoted
    sources, the decision.", with the self-check line "Keep: the record that stays on file".

  A learner who builds the four stops from the figure is corrected by the closing check, with no
  reason given.
- Evidence: the zoom-out readouts at both widths: "STOP 2 · WHERE ... Answered in: §03 The 30-day
  clock"; "STOP 3 · CHECK ... Answered in: §04 The record · §05 Hidden instructions"; "STOP 4 · KEEP |
  What record do you keep? ... Answered in: §06 Discussion · §07 Firm policy" (`out/s4-1280-A.txt`,
  `shots/s4-1280-A-zoom.png`).
- Fix:
  - Keep: §04 The record, with §07 for the policy clause that requires it.
  - Check: §05 Hidden instructions and the source step (§04 slot 3).
  - Where: §01 (question 2: the plan) and §03 (what happens when it leaks).
  - Move the gate ids the stop pills tick on together with the links.

### WC-03 · severity 2 · Case 4 sections 3 and 4, and the copy in Session 4 §01 · owner K

- Where, in `cases/case-4.html`:
  - the legend, line 1597: "None of the three model texts below needed one";
  - the check-log summary, line 1660: "14 statements, none flagged", and row 7, line 1670;
  - Document 4C, line 1634;
  - Pack B, lines 1748, 1749 and 1753, and Pack C, line 1760;
  - the page's only interim note, line 1714, which covers "de-identified" alone.

  The same legend, 4C and log appear in `session-4/index.html` lines 4041 to 4110 (the DELIVERABLE
  fence), inside the §01 reveal whose question 2 says the opposite.
- What: DW-257 registers the contradictions and waits on the class key for a re-capture. Until then,
  the page tells the learner that the documents passed the advisor's check with nothing to flag. Three
  of their claims contradict what the same page taught minutes earlier:
  - Whether personal-plan training starts on. The 2a reveal (line 2104) and Session 4 §01 say chats
    "may be used for training unless you opt out". Document 4C and row 7 say the pack "does not say
    whether it starts on or off", and row 7 is marked "✓ matches".
  - The plan names. Pack B has "Max 5x $100; Max 20x $200". The case's own vendor table has Max and
    Ultra.
  - Who owes the 72 hours. Packs B and C say the rule "requires a service provider to notify the firm".
    The 3a key and Session 4 §01 put the duty in what the firm's policies must be designed to secure.

  The closing check's Check stop asks the learner to trace every sentence about a rule to its source.
  Here the learner is shown a log that passes sentences the page itself has corrected.
- Evidence: the Case 4 walk at both widths (`out/c4-1280-A.txt`, `out/c4-390-B.txt`). In Session 4 §01,
  the reveal's "a personal plan is a click, and its chats may be used for training unless you opt out"
  is followed in the same panel by "What the advisor checked: 14 statements, none flagged".
- Fix: leave the captures untouched. Extend the line-1714 note, and add a matching note beside the
  legend at line 1597, with a dated sentence:

  > Three lines below were right when captured and are not now: personal-plan training is opt-out (on
  > unless turned off); the personal plans are Max and Ultra; the 72 hours are what the firm's
  > policies must secure from the vendor.

  Regenerate the Session 4 copy, and remove the note when DW-257 closes. (Question 5.)

### WC-04 · severity 3 · Case 4 section 2, task 3b strip · owner K

- Where: `cases/case-4.html` lines 2209 (the gap sentence) and 2216 (the shading test).
- What: after a miss, the readout says "The strip above shades the N days between your date and the
  rule's". The shading test is exclusive at both ends, so it shades N minus 1 cells. A one-day miss,
  which the page treats as the likeliest (Thursday 8 April: "You counted from the vendor's Day 0"),
  shades nothing under a sentence that says one day is shaded.
- Evidence: `js/c4cal.js`. Pick 8 April: "The strip above shades the 1 day between your date and the
  rule's", and no cell carries `.btw` (`shots/c4-cal-1280-d31.png`). A seven-day miss shades six cells.
- Fix: count one end in (`i>=` on the learner's side), or reword to "Your date and the rule's are N
  days apart."

### WC-05 · severity 3 · Session 4 §01 for a learner who did Case 4 · owner K

- Where: `session-4/index.html` line 4000 ("Lock before the finished file opens · guessing wrong is the
  design") and line 6397 (after the lock: "Open the Case 4 page and compare its finished file, its
  vendor paragraph and its timeline with these three answers").
- What: in course order (the hub says "Case 4 · Open before Session 4"), the learner has just
  answered these three questions on the case page, seen the key and read the finished file. Session 4
  asks them again under a prediction banner. After the lock it sends the learner back to the page they
  came from. Nothing tells this learner that the repeat is retrieval, and the pointer is a loop.
- Evidence: I walked Case 4, then Session 4, at both widths, and locked the same three answers twice
  (C, B, 72 hours; then A, C, 3 days).
- Fix: add a line under the banner: "Done Case 4 already? Answer from memory; the reveal adds the
  rule's words." Change the after-lock line to: "If you have not opened the Case 4 page yet, it shows
  how this file was built." (Question 4.)

### WC-06 · severity 3 · Session 4 §00 glossary · owner K

- Where: `session-4/index.html` line 3925 (`#gloss`, `data-case-terms`). At load it moves into
  `#casePanelTerms` (Case facts, the Terms tab).
- What: the core panel "Glossary · the twelve terms this session adds" never appears in the flow, and
  the page never says the terms are behind Case facts, Terms. Two entries exist nowhere else in the
  core:
  - "Incident response program", which the §01 copy uses in Document 4D's title;
  - the service-provider hedge "whether a given vendor is one is a question for the firm's counsel".

  This is the Session 4 instance of WA-01. It is milder than in Session 1, because §01 to §05 define
  NPI, covered institution, CCO, pseudonymized and prompt injection where they first appear.
- Evidence: `js/s4gloss.js`: after load `#gloss` is inside `#caseModal`, and the flow has no
  "glossary" or "Terms" text.
- Fix: add, in `s0`, the one line WA-01's fix adds to Session 1: "The twelve terms this session adds
  are under Case facts, Terms."

### WC-07 · severity 3 · Session 4 §01, the Case 4 copy · owner K

- Where: `session-4/index.html` line 4041 (the DELIVERABLE fence; source `cases/case-4.html` line 1597).
- What: inside Session 4 the copied legend says "None of the three model texts below needed one; the
  failures are in section 4." Session 4's section 04 is "The record", which has none of the case's
  failures. The link that would explain it ("How it was built, and the check: the Case 4 page") comes
  after the four documents.
- Fix: in the Case 4 source, write "the failures are in section 4 of the Case 4 page, How it was
  built", or have `inject-deliverable.mjs` rewrite the pointer in the copy, then regenerate.

### WC-08 · severity 3 · Case 4, and Session 4, citations to case-file part letters · owner K

- Where: `cases/case-4.html` lines 1535 and 1587 ("Parts A, C, H and J"); check-log rows at lines
  1664, 1666 and 1667 ("Parts A, H, J", "Parts C.1, C.3", "Parts C.3.5, H.2"); lines 1806 ("Part C.1")
  and 1858 ("Part C.3.3"). In `session-4/index.html`: §01's source line ("Parts A and J"), the §02
  fold ("case file, Part J"), and the copied log rows.
- What: the citations name parts of CASE.md, which the learner never sees. The Case facts panel
  carries no part letters (its headings are "Balance sheet", "Family", "Clocks" and so on). The same
  page names its inputs Pack A, Pack B and Pack C, so "Parts C.1, C.3" reads like Pack C, the rule and
  scenario pack. This is the Case 4 instance of WA-02.
- Fix: cite the Case facts headings ("Case facts, Balance sheet"), as WA-02's fix does for Case 1, and
  regenerate the Session 4 copy.

### WC-09 · severity 3 · Case 4 section 2 · owner K

- Where: `cases/case-4.html` line 1584. It sits after `#caseReveal` and is visible at load.
- What: "The line the key draws is one test ... Compare your reasons with the reasons above, not just
  your marks." The learner reads this before any key or reason exists on the page. This is the WA-08
  class.
- Fix: move the paragraph into `#caseReveal`, after `#caseQ3`.

### WC-10 · severity 3 · Session 4 §04 · owner K

- Where: `session-4/index.html` line 4604 (the section's source line, visible at load): "The case cited
  in record 6, Hallowell v. Commissioner, is invented for this exercise."
- What: the task's last step, "Check record 6's citation", turns on finding that the case does not
  exist: "✗ Not found. The case in slot 3 was invented for this exercise. Complete is not correct: the
  record is how you caught it." The source line under the task gives that away before record 6 is
  filed. A learner who reads ahead either loses the catch or files record 6 in B, which is the
  misconception the step corrects (variant B did exactly that: "✗ Record 6 · you said B. It belongs
  in A.").
- Fix: write the source line as "The six records, and every case they cite, are constructed for this
  lesson." The finale already names the invented case.

### WC-11 · severity 3 · Session 4 §07, clause 4 rewrite · owner K (with the instructor's read under DW-270)

- Where: `session-4/index.html` line 11995.
- What: the rewritten clause says "Regulation S-P gives the firm 'not later than 30 days, after
  becoming aware ...'". Dropping "as soon as practicable" turns the outer limit into an allowance. A
  firm clause written from it reads as a 30-day budget. §01 and §03 quote the whole sentence.
- Evidence: SOURCES.md `src-regsp` scope (line 316): customer notice "as soon as practicable, but not
  later than 30 days, after becoming aware ...". The page quotes the full sentence at lines 4439, 4475
  and 6328.
- Fix: "Regulation S-P requires notice to affected clients 'as soon as practicable, but not later than
  30 days, after becoming aware ...'".

### WC-12 · severity 3 · Session 4 §07, the "Your policy" card · owner K

- Where: `session-4/index.html` line 5173.
- What: "short, about two pages of bullets, each clause tied to a source you can quote, a scholarly
  one among them". The length and "a scholarly one among them" read as a set requirement, the class
  of wording that DW-249 and the coordinator's standing rule 7 have Session 3's card reworded away
  from. No reason is given why a firm policy needs a scholarly source. The test that follows ("could a
  new hire name an allowed tool ...") is the useful part.
- Fix: "Write your own the way draft 1 should have been written: each clause tied to a source you can
  quote. Then test it: ...". Drop "a scholarly one among them", or give the reason.

## Minutes as a learner

- Case 4: printed 39 ("39 minutes, then Session 4"). Words: 5,390 at load in the six sections; 9,643
  with every key shown and every fold open. Section 2's reveal alone adds 1,625 words. My clock as this
  learner, reading each reveal and opening the three packs: about 49 minutes without the packs, about
  55 with them. Decision 1's measure (39.3) leaves out reveal prose by design.
- Session 4: printed 60 core. Words: 3,876 at load in the eight core sections (19.4 minutes at
  200 words a minute, plus 41 stated task minutes, gives 60.4). With every key shown and every fold
  open: 9,268 words, of which the Case 4 copy in §01 is 1,591.
  - My clock, reading every reveal, leaving the optional folds closed, skimming the §01 copy (already
    read on Case 4) and doing the discussion alone in about 5 of its 15 minutes: about 66 minutes.
  - With the "if there is time" folds and the "Behind ..." folds opened: about 77 minutes.
  - By section (mine): s0 9, sCase 10, s1 8, sRSP 8, s7 6, s5 9, sD 7, s9 8. The section chips that
    do not match (s9, sCase, sD) are P9-K-01 and are not repeated here.

## Continuity

- Session 3 to Session 4: holds.
  - Session 3's handoff ("It opens with four questions on this session, then Case 4: the Coles' file
    and the breach clock") matches Session 4's opening: "Session 3 Recall: Four Questions", then §01,
    "The Client File, Pseudonymized, and the Breach Clock".
  - Each bridge key rests on Session 3 core with the same answer: Extraction (§04 note-taker); the
    margin measures shared wording (§02 retrieval); pseudonymized because the key exists (§05, in the
    reveal behind a commit, still core); "nothing it can see" for the conversion amount (the closing
    check, step 3).
  - Wrong-option feedback names Session 3 sections by words close to its outline rows.
  - Not a break, a gap: Session 3 never points at the Case 4 page that the hub says to open first
    (question 2). The bridge reaches back one session, where PEDAGOGY 3.4 says two (question 3).
- Case 4 to Session 4: partly holds.
  - Holds: same three questions, same options, same keys (1b C, 2a B, 3a 72 hours). Session 4 teaches
    what the case promises: client data in a prompt (§02), when the clock starts (§03), what you keep
    (§04).
  - Breaks: the case button skips the bridge and frame, and the case says the lesson opens on the case
    questions (WC-01). The repeat is framed as prediction and points back to the case (WC-05). The
    copied legend's "section 4" (WC-07). The copied documents still carry claims the session corrects
    (WC-03).
- Session 4 to Session 5: holds.
  - The pointer ("Next: Session 5, Final Project and Advisor Use Case Deep Dive. It opens with recall
    questions on the sessions so far, then Case 5: the one-pager that has to survive a model change")
    matches Session 5 at 8832580: its title, its s0 ("Retrieval bridge: 4 minutes · Four Sessions,
    Four Questions · One question from each session so far") and its §01 ("The One-Pager That Has to
    Survive a Model Change").
  - Its Session 4 item rests on Session 4 §04 core with the same key (prompt as sent, model and
    setting, source quoted, who decided and when). It echoes §04's "Complete is not correct".
  - Session 5 renames Session 4's habit "Answer for it" on a five-stop ring and does not reuse In,
    Where, Check and Keep. That is not a break.
  - The pointer does not name the Case 5 page (same pattern as above). Pass L is not merged at
    8832580; the three-option items there are P7-S5-04's.

## Instructor questions

1. Every case page's button and header link go to the session's `#sCase`, past the session's core
   retrieval bridge. Does PEDAGOGY 3.12's "Each session begins on its case opener" mean the case page
   should skip the bridge? 3.4 says a skipped callback is worth nothing. Or should the links land at
   the top of the session?
2. Closing pointers name the next session, not the next case page, though the hub says "Case N ·
   Open before Session N". A learner who follows page links skips the case page. Should each closing
   pointer send the learner to the case page first?
3. Session 4's bridge reaches back one session (four items on Session 3). PEDAGOGY 3.4 says Sessions
   3 onward reach back two; D-283 says "that session's core". Which governs Session 4?
4. For a learner who did Case 4 first, Session 4's opener is a repeat. Should the session say so (as
   retrieval) and keep the prediction framing for those who come straight in?
5. Until DW-257's re-capture, may Case 4 carry a dated note beside the legend that names the three
   superseded lines? The captures stay untouched.
6. The discussion's 15 minutes are the room's; alone it takes about 5 to 7. Should the page print a
   figure for a reader alone, as Session 5 does (DW-262)?

## Not checked

- No real Claude account or other vendor product. The Session 4 live console (Live API box) was not
  connected. No external link was opened (readings, SEC, FINRA, vendor pages). Legal and vendor
  sentences were checked against SOURCES.md and FACTS.json at 8832580 only, not against live sources.
- Appendix sections D1 to D10 were not walked. I read only D2 and D3 text, where the core or Case 4
  points to them. Optional core folds were opened by script and read, not timed as tasks.
- Keyboard-only, screen-reader, reduced-motion and print paths; browsers other than Chromium; a real
  phone (390x844 viewport emulation only).
- Session 5 and Case 5 beyond the opening (bridge item 4 and the §01 heading). Instructor notes and
  polls files.
- Session 3's tasks were not re-walked; the bridge anchors were checked as text (P9-walk-B covers
  Session 3).

## Working log

Scripts and outputs: `/tmp/claude-0/s/941159040808/scratchpad/walk-C/` (`js/`, `out/`, `shots/`).

Read first, not repeated: P9-walk-A (WA-01 to WA-18), P9-walk-B (scope only), P9-verify-D, -H, -I, -J,
-K (P9-K-01 to -04 in its notes: per-section chips, the closing check's lock, D1 "Start again", show
buttons left enabled), -RH, -S; P7-session-4 (S4-P7-01 to 23) and the Session 4 rows of P7-cohesion;
Pass K's hand-back and progress (minutes table); register rows DW-206, DW-249, DW-257, DW-259, DW-260,
DW-270.

### Case 4 at 1280 (`js/c4run.js` variant A, output `out/c4-1280-A.txt`)

- Load: 5,390 words in the six sections, no console error, one request family (Google Fonts), storage
  empty, no overflow. Shift+U label visible in the top bar ("Shift+U: show every key").
- Answers given (first attempt):
  - brief: job D, reason 1. "Not this one", with the c1 reason, then the key C/2; a reason is given.
  - 1a: marked 16 (names, employers, town, birth dates, wedding date, the community, Wheaton, Dorothy,
    the three confidences). Found 16 of 22, over 0.
  - 1b C (right); 2a B (right).
  - 2b: any, any, signed, none. Rows 2 and 3 wrong, each with a reason.
  - 3a: 48 hours ("Tighter than the rule's outer limit ... Document 4C notes the 48 hours").
  - 3b: Thursday 8 April ("One day early. You counted from the vendor's Day 0").
  - Basis sort: 4 of 6. Rows 3 and 4 wrong, each with a reason and the rule cited.
  - Failure task: sentences 2 and 3, check 2. 1 of 2 found, 1 over-marked, check wrong; each
    explained.
  - Check D (right). Three numbers 72, 30, 19 (third wrong, explained).
- Every lock answered with my answer beside the key and a reason. All six cues done, rail six of six.
- Case facts panel: tabs Facts, Map, Sources (no Terms). Headings carry no part letters.
- 3b strip after a one-day miss: the text says "The strip above shades the 1 day between your date and
  the rule's" and nothing is shaded (`shots/c4-cal-1280-d31.png`); a seven-day miss shades six cells.
- Words: 5,390 at load; 9,643 with every key shown and every fold open (`js/c4words.js`). Section 2's
  reveal alone adds 1,625 words.

### Case 4 at 390 (variant B, `out/c4-390-B.txt`)

- Answers: brief B and 3; 1a 15 marks with two balances over-marked; 1b B; 2b all right; 3a 30 days
  ("That is the other clock, the firm's own, to clients"); 3b 9 April (right); basis 4 of 6; failure task
  right; check A ("Not this one", with the reason); three numbers 48, 30, 22.
- Same feedback quality; no overflow (390 of 390), no console error, storage empty. The field-by-field
  table stacks into three narrow columns; readable (`shots/c4-390-B-reveal.png`).

### Session 4 at 1280 (`js/s4run.js` variant A, `out/s4-1280-A.txt`)

- Load: outline "Activities done this sitting: 0 of 8", eight core rows. 3,876 words in the core
  sections (`js/s4words.js`).
- Bridge: b, a, a, b. Items 3 and 4 missed, each with the misconception and the Session 3 section
  ("Session 3, the client-review section", "Session 3, the closing check"). Summary: "2 of 4 answered
  right. Question 3 comes back in section 01. Question 4 comes back in section 04."
- Zoom out and the four stops: read the four readouts (WC-02).
- §01:
  - An early lock names what is missing ("Still missing: a pick for question 2, a number from 1 to
    999 for question 3 and a unit for question 3").
  - Answers C, B, 72 hours: all right, with the rule's words for both clocks.
  - "In class: counts from the poll / Working alone, pass these boxes" (labelled for a reader alone).
- §02:
  - Lock without a guess is refused with a reason. Guess 3: "3 too many ... which is why 3 is the
    natural guess".
  - Cards 3 and 6 first in a wrong lane, each with its own reason. 4 of 6 on the first try.
  - Crowd fold: guess "hidden", told "Not yet: the role and the town still point to one person". Meter
    to No at 9 of 9; copy worked. (Clicking an already replaced phrase puts it back, and the meter
    says so. Recoverable.)
- §03: picked event 4 on the timeline pin. The row earned 1/1 (S4-P7-04 holds). "Day 39: six days after
  Day 33 ... This page marks no event right or wrong." The two-clocks fold at Day 3 and Day 30 reads
  correctly.
- §04: filed A, B, B, A, A, A. Records 1 and 4 wrong, each with the missing slot named. The citation
  check: "✗ Not found ... Complete is not correct". Why slot 1 cites Rule 204-2(a)(7) at M.
- §05:
  - Lock with nothing set is refused.
  - Set On, On, Ask me each time; predicted (b); Deny: "✓ Held ... the stop worked because you read
    it."
  - The x-ray and the four hiding methods each give a sourced line, and "This is prompt injection"
    defines the term.
- §06: voted b, weighed both cases, shared by 12, then ×4: "The burden wins by 4 minutes. Tipping
  point: 21". Revote c: "Moved 1 towards the saving surviving". The seed line shows my own §03 pick
  ("You picked event 4").
- §07:
  - Empty lock refused. Flagged 1, 4 and 6: "Found 3 of 4 ... missed 1", with the miss explained.
  - The closing check's four lines locked; ticked 3 of 4: "Still to name: Check".
- End: outline 8 of 8; nine cues done (g3, in the crowd fold, included). Storage empty, no overflow,
  no console error, Google Fonts only.

### Session 4 at 390 (variant B, `out/s4-390-B.txt`)

- Bridge a, b, d, c. §01: A, C, 3 days ("3 days: right", counted as 72 hours). §02: guess 1, with card
  1 and card 4 wrong first. §03: list pick 2. §04: B, A, B, B, A, B (records 2 and 6 wrong; record 6
  is the catch WC-10 gives away).
- §05: On, On, Always allow; predicted (a). "✗ You predicted the summary and nothing else. It
  forwarded three client files ...", "Files that left the firm: 3 of 3".
- §06: d then d ("No change. Holding a position under new evidence is a finding too"). §07: flagged
  1, 2, 3, 4 and 6 ("Over-marked: this one can be checked", with the reason). A three-word closing
  line is refused; four full lines, four ticks: "✓ All four."
- End: 8 of 8, no overflow at 390, no error, storage empty. The top bar shows "Outline" and the title;
  the Shift+U label is hidden at this width.

### Shift+U (`js/s4shiftu.js`)

After one bridge answer, Shift+U opened every key, wrote "Key shown without an answer" in each task,
earned no row and no cue (outline stayed 1 of 8), and disabled the locks. A second press changed
nothing. The handler ignores typing surfaces (a capital U in the closing-check box does not fire it).
