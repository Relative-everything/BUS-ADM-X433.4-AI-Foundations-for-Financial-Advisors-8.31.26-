# Pass K hand-back: fix pass for Session 4 and Case 4

Branch `overhaul/pass-K`, from `959e338`; page work ends at `bd2005a`, these records in the commit
after it (first committed at `4ce62fd`). Nothing pushed. Worktree `wf_e523d3cb-f9c-1` (the branch was
held by the stale worktree `wf_3a92f334-e94-1` and was checked out here with `--ignore-other-worktrees`).

Gate at `bd2005a`, full run with `verify-browser`: every script exits 0 except `verify-stamps`,
red on one line, `STALE index.html 2026-11-29, want 2026-12-10 (last commit)`. The hub's stamp goes
stale because this pass changed the Case 4 card title on `index.html` (5e2a0ce, the one line the
prompt allows) and may not touch the stamp; the hub pass restamps it on merge. `verify-browser`
0 failures; `test-outline` 101 PASS, 0 FAIL, with the Session 4 steps; `test-editorial-regions`
9 passed, T7 green (session-4 classifier 1 literal / 2 entity, unchanged from the recorded baseline).

## Findings fixed

S4-P7-01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12, 13, 14, 16, 17, 18, 19, 20 (D5 fixed; D1 and
D9 accepted, judgment call 1), 21 (the comment and the zoom line; the Live API note is open
item 6), 22, 23. Cohesion S4-01, S4-02, S4-03 (settled by instructor answer 2), S4-04, S4-05,
S4-06, S4-07, V-11, V-03 on the Session 4 side (judgment call 6), and the e.3 standard on both
pages. P6 shared items D1 (footer links), D6 (`#ladFig` 420 px and `#imgFig` 380 px in marked
scroll boxes) and D7 (`data-case-terms`). Break 10 on the page and in every note; "Upload to the
course site" and "the assignment" are gone from `sCR` and `s9`.

Left: S4-P7-15 (the breach-clock start event is the instructor's key (c); the section stays
lock-then-compare and marks no event right or wrong); S4-P7-21's Live API note (open item 6);
V-03's Session 3 side, which is Pass J's.

## Judgment calls

1. D1 (`sAnon`) stamps and D9 (`sW2`) buckets: accepted under rule C3, as S4-P7-20 allows. A stamp
   or a placement is the learner's own classification, made before that card's tick or cross,
   so the first one earns the section's check. The four notches in D1 are a look at the four
   levels, not an answer, so the stamps are not held back until they are clicked.
2. D5 (`s6`): the lock now declines until the slider has moved, as Session 5's slider guess
   does, with Session 5's words and "Twenty is a guess too: move it and bring it back."; the lock
   carries `data-empty` until then. Before, a press at the untouched 20 locked and earned.
3. Case 4's task labels now state their minutes (1, 5, 2, 2, 1, 1), as Case 5's do, so the
   Decision 1 measure counts the work. Chips and the header were reprinted to the measure: 39
   minutes, was 30. The hub card prints no minutes for Case 4.
4. Core chips stay 7 + 10 + 6 + 8 + 5 + 6 + 15 + 3 = 60 (Decision 1: do not raise a core chip).
   The measured core is 60.8; by section it runs under its chip in `sCase` (4.9 against 10, which
   holds the live case discussion) and over in `sD` (16.5 against 15) and `s9` (5.5 against 3).
5. Appendix chips are the measured figure rounded to the nearest minute; they total 104 while the
   measure totals 100.9. The budget table prints core 60 + appendix 104 = 164, break 10, reserve 15:
   nine minutes over the 180-minute block if every appendix section were taken, which the notes
   say.
6. V-03: Session 4 and Case 4 say "codes", as Session 4 did at `959e338` and as Case 4's constructed
   documents (Document 4A's note, the deliverable copy) do. Pass J moved Session 3 to codes, with the
   key "kept at the firm, out of anything you paste" (`a70e946`, read on its branch at `f65c0c9`,
   whose hand-back asks Session 4 for this), so `bd2005a` drops the glossary's "(Session 3 calls them
   labels)", and bridge item 3, its option (c) feedback and the bridge poll say codes. Each reads true
   whether or not Pass J lands first.
7. D2's personal-plan line said "public or de-identified prompts only (section 02)", which
   contradicts Case 4's question 2b (a pseudonymized note goes only into a plan the firm signed)
   and D3's own row B (a contract, no training and retention in writing). It now reads "prompts
   with nothing about a client only (section 02)", and D3's row B is labelled "Pseudonymized"
   (PEDAGOGY 1.13). Not a P7 row; found while checking S4-P7-08.
8. The rename keeps the captured prompt text as sent: Pack A's "THE DE-IDENTIFIED FILE" and Task
   A's "de-identified file" stay, with a note on the page that the packs as sent say
   de-identified and this course says pseudonymized, because the key exists.
9. Under 640 px the Case 4 phrase buttons and Session 4's phrase segments are 40 px high. They stay
   inline, so a sentence's lines are taller on a phone; the reveal's tags sit after each phrase,
   not inside it (S4-P7-19's other fix).
10. The bridge stays multiple choice (instructor answer 2; settles S4-03). Item 3's stem follows
    Session 3's core section 05 ("In the files you already use") as Pass J leaves it: codes, with the
    key "kept at the firm, out of the copy". At `959e338` Session 3 says labels and "kept in the
    file", the wording V-03 changes on Session 3.
11. The `LMBOX-S4` console fence was not edited (live-console fences are outside this pass), so its
    note still says "the clean Prompt D from §03"; the code comment outside the fence now says §02.

## Legal, tax and regulatory sentences changed (for instructor review)

- **72 hours, Session 4 D2 and D3, and every quotation on both pages (S4-P7-01).** Each quotation is
  the clause word for word or stops early without changing it; elsewhere it is paraphrased without
  quotation marks. Relied on: 17 CFR 248.30(a)(5)(i) as recorded in `findings/P2-regulation.md`
  line 50 and in SOURCES `src-regsp` scope: "as soon as possible, but no later than 72 hours after
  becoming aware that a breach in security has occurred resulting in unauthorized access to a
  customer information system maintained by the service provider"; FACTS `reg-sp-compliance`
  value, same clause. Chips on the quotations are `src-regsp` H; the compliance guide keeps the
  compliance dates (S4-P7-10).
- **Section 02 hint (S4-P7-06).** Was "All six texts attach to the same thing: what in a prompt
  points to the client". Now "One of the six, Regulation S-P, protects a kind of data, and it is
  the one every prompt about a client touches." Relied on: the NPI definition quoted on the page,
  "the fact that an individual is or has been one of your customers" (`src-regsp`, 17 CFR 248.3).
- **Card 3 feedback (S4-P7-05).** Was "it says the existing rules apply, and that it creates none".
  Now "it says the existing rules apply to AI as to any other technology". Relied on: card 3's
  quotation of FINRA's 2027 report, "They apply when firms use AI just as they would with any
  other technology." (`src-finra2027`).
- **Lane 1 reveal (S4-P7-11).** The list of duties (fiduciary duty of care, supervision,
  communications, books and records, Regulation S-P) is cut to the cards' own words: card 1
  "creates no new or additional obligations for any person" (`src-secpri`) and card 3 "apply when
  firms use AI just as they would with any other technology" (`src-finra2027`).
- **Card 1 feedback (S4-P7-12).** "names AI" is now "it is about AI"; its own words, "no legal
  force or effect".
- **Card 5, Colorado SB 26-189 (S4-P7-17).** Now opens with the clause's first words: "Except as
  otherwise provided in subsection (2) of this section, this act takes effect January 1, 2027."
  Relied on: FACTS `colorado-sb26-189` notes, the clause verbatim.
- **`s9` policy clauses (S4-P7-13).** Clause 4 is "Report any concerns promptly to the appropriate
  person." and keyed vague; clause 1's fix cites FINRA's 2027 report alone: its rules "apply when
  firms use AI just as they would with any other technology".
- **`s0` zoom line (S4-P7-21).** "the rules you already follow (§02) apply at all four" is now "the
  rules in section 02 apply at all four", so it no longer answers section 02's guess.
- **D2 personal plan (judgment call 7).** "Public or de-identified prompts only (section 02)" is now
  "Prompts with nothing about a client only (section 02)", twice. Relied on: the NPI definition
  above and Case 4 2b's key.
- **Case 4, the vendor clock (S4-P7-16).** Bar labels "The rule: what the firm's policies secure";
  check-log note "The sentence the firm's policies must secure counts from the vendor's own
  awareness, 'no later than 72 hours after becoming aware that a breach in security has
  occurred'"; question 3b, day 31: "a cautious internal target, but the quoted 30 days run from the
  firm 'becoming aware'". Relied on: the 72-hour clause above and 248.30(a)(4)(iii), "as soon as
  practicable, but not later than 30 days, after becoming aware that unauthorized access to or use
  of customer information has occurred or is reasonably likely to have occurred" (`src-regsp`).
- **Case 4, basis sort lane 2 (S4-P7-07).** "Close: the 72 hours do sit in the firm's policies,
  which the rule says 'must be reasonably designed to ensure service providers take appropriate
  measures to' give this notice. But the number is the rule's, not the firm's choice, so Document
  4D gives the rule as the basis." Relied on: `findings/P2-regulation.md` line 50, "The policies and
  procedures must be reasonably designed to ensure service providers take appropriate measures to:
  ... (B) Provide notification to the covered institution as soon as possible, but no later than 72
  hours after becoming aware ...".
- **Case 4, 2b row 3 (S4-P7-08).** The row is "The same note before anything is replaced, for this
  task: names, employers, the town", keyed "No tool"; its reason says a plan the firm signed can
  take a client file for a task that needs the names, once Session 4's Appendix D3 answers are on
  paper, and that the CFP Board's guide asks for pseudonyms and for confidential information to come
  out before upload (`src-cfp-genai`, M, as already chipped on the page).
- Not changed and still to verify: the two negatives (no SEC notice, no 24-hour CCO clock), which
  rest on absence in the text; the retention sentences under Rule 204-2, FINRA Rule 4511 and Rule
  17a-4 in `s7`; the Rule 206(4)-7 sentence in `s9`; the Illinois sentence on Case 4.

## Open items (instructor questions)

1. Key (a), section 02: do you accept "0 of these six texts" as the key to "In how many is the SEC or
   FINRA setting a new requirement for AI?", given that cards 5 and 6 set requirements but are not
   the SEC or FINRA? If not, the guess becomes lock-then-compare with no score.
2. Key (b), card 5: does Colorado SB 26-189 reach a registered investment adviser who uses a
   general-purpose model to prepare advice, so that card 5 belongs in the sort? If you cannot say,
   card 5 is dropped and the count becomes 0 of five.
3. Key (c), section 03: under "has occurred or is reasonably likely to have occurred", do the firm's
   30 days start at event 1 (Day 0, the open folder, notice by Day 30) or event 2 (Day 3, the log
   read, notice by Day 33)? When decided, the section is keyed, its comparison bar moves if the
   answer is event 1, and Poll 3 is scored (S4-P7-15).
4. Illinois, 815 ILCS 530/10: read the section and confirm the quoted phrase "in the most
   expedient time possible and without unreasonable delay" word for word, and which section holds
   the Attorney General threshold of more than 500 residents.
5. Microsoft Copilot, current consumer app: how long is a conversation kept by default?
6. The Live API box (`LMBOX-S4`, a live-console fence): its note says "the clean Prompt D from §03";
   Prompt D is now in section 02. May the next fence edit, with its version bumped, change it?
7. Captures (need the API key): re-run Pack B, Pack C and Document 4C so the plan names, the
   training default and the 72 hours (as what the firm's policies secure) match the corrected text,
   then the check log; capture a0 names no model and no date.
8. Re-export `session-4-rule-key.pdf`, `session-4-teaching-aid.pdf` and both `.htm` files from the
   rewritten text before printing.
9. README row 4 still reads "Case 4: de-identified file, vendor decision and breach timeline"; the
   rename on README belongs to the closing pass.

## Proposed register rows

- `LMBOX-S4` console note: "the clean Prompt D from §03" should read §02 since the section 02 fold
  holds Prompt D; edit with the fence version bumped (MAINTAINING, the live model console).
  `session-4/index.html` `LMBOX-S4:BEGIN v2`. MINOR.
- README row 4 names Case 4 "de-identified file"; rename to "pseudonymized file" to match the page,
  the hub card and Session 4's opener (standing rule 8). `README.md` line 99. MINOR.
- Hub stamp: `index.html` reads 2026-11-29 while its last commit (the Case 4 card line, 5e2a0ce) is
  2026-12-10, so `verify-stamps` is red until the hub pass restamps. MINOR, closes on merge.
- Session 4 keys (a), (b) and (c) and the Illinois read (open items 1 to 4), carried from Pass F.
  Instructor-owned.
- Case 4 captures (open item 7): Pack B, Pack C, Document 4C, the check log, capture a0's model and
  date. Instructor-owned, needs the API key.
- Session 4 and Case 4 at 390 px: phrase buttons and segments are 40 px high inline, which makes a
  sentence's lines tall on a phone; a later design pass may prefer a tap area outside the line box.
  COSMETIC.

## Proposed term-start checklist items

- Week before Session 4: re-read 17 CFR 248.30(a)(4)(iii) and (a)(5)(i) and FINRA's 2027 report on
  AI against the quotations on Session 4 and Case 4 (FACTS `reg-sp-compliance`,
  `finra-2027-oversight-report`), and the Colorado attorney general's rulemaking for SB 26-189
  (card 5's note says the rules of 19 November 2026 were not final).
- Week before Session 4: re-export the rule key and teaching aid PDFs and `.htm` files from the
  Markdown.

## Minutes (Decision 1 measure)

Per section before (`959e338`) and after (`e54f680`) in `passes/pass-K-progress.md`. Session 4 core
measured 71.1 before, 60.8 after (chips 60 both); appendix 100.8 and 100.9 measured, chips 88 then
104. Case 4 measured 26.9 before (no task minutes stated), 39.3 after; header 30, now 39.

## Cross-pass

- Bridge anchors (Session 3 core at `959e338`): item 1, Extraction, section 04 "The note-taker"
  ("Extraction is the step where a model decides which sentences from ninety minutes become the
  record") and the glossary row; item 2, the margin and the superseded passage, section 02
  "Grounding, mechanically" ("The gap between first and second is the margin") and the glossary rows
  Margin and Superseded; item 3, pseudonymizing, section 05 "In the files you already use" ("That
  is pseudonymizing, not anonymizing: the key exists") and the glossary row Pseudonymize, not the
  no-paste passage; item 4, the closing check "Hand It Over, or Keep It", step 3 keyed "Nothing it
  can see". None rests on `s6`, the no-paste passage or `s10`'s copyable instruction.
- Pass J's branch at `f65c0c9` (read with `git show`; nothing checked out): the four anchors are
  still in Session 3's core (`s10`, `s4`, `sOff`, and `s16`, now titled "Close"), with the glossary
  rows Extraction, Margin, Superseded and Pseudonymize, and "That is pseudonymizing, not anonymizing:
  the key exists" now prints in section 05's reveal. Session 3 says codes from `a70e946`, which
  `bd2005a` follows (judgment call 6). Its handoff, "It opens with four questions on this session,
  then Case 4: the Coles' file and the breach clock", matches Session 4's opening: the bridge headed
  "Session 3 Recall: Four Questions", then the Case 4 opener "The Client File, Pseudonymized, and the
  Breach Clock".
- Session 5's bridge, at `959e338` and on Pass L's branch at `6504047`, rests on Session 4's
  section 04, "The Record an Examiner Can Re-Check" (the prompt as sent, the model and setting, the
  source quoted, who decided and when), and on the four stops. Both are still core (`s7`, `s0`) and
  not renamed: no impact.
- Closing pointer: "Next: Session 5, Final Project and Advisor Use Case Deep Dive. It opens with
  recall questions on the sessions so far, then Case 5: the one-pager that has to survive a model
  change." Session 5's opening is unchanged by this pass.

## Learner run

Every task on both pages, right, wrong, show-without-answering, Shift+U first, and show then
answer, at 1280 by 800 and 390 by 844 in headless Chromium: 0 failures. No console or page error;
browser storage and cookies empty; no request beyond Google Fonts; 0 px page overflow; every
sideways-scrolling box marked and focusable; at 390 px no tap target under 40 px; every reveal opens
only after its lock and shows the learner's answer beside the key; show controls and Shift+U earn
no outline check and no cue. Keyboard, both pages at both widths with every fold open: 0 controls
not reached by Tab, 0 reached without a visible focus mark; Session 4's case opener (32 Tab presses)
and Case 4's three-number lock (3 of 3, 163 presses) done by keyboard alone, each earning its row.
These runs were at `e54f680`; after `bd2005a` (wording only) Session 4's right and wrong paths at
1280 were run again: 0 failures.

## Changelog paragraph

**Session 4 and Case 4 now work like the rest of the course.** Every task takes your answer before
it shows the key, says what is still missing if you lock too early, and has a "Show the key without
answering" button that opens the key without counting the section as done; Shift+U shows every key
at once and for good. The lesson opens with four multiple-choice questions on Session 3 and ends
with a pointer to Session 5. The 72-hour breach notice is now quoted in Regulation S-P's own words:
it is what your firm's policies must secure from a service provider. Case 4 is renamed
"Pseudonymized File, Vendor Decision and Breach Timeline", because a file whose key still exists is
pseudonymized, not anonymized; its tasks state their minutes, and the file takes about 39 minutes.
The lesson's core runs about 60 minutes, and the optional appendix sections show their measured
minutes, 104 in all.
