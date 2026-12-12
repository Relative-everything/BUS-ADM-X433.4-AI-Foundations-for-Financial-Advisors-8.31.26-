# P9 walk B: self-paced learner walkthrough (Case 2, Session 2, Case 3, Session 3)

Reviewer: independent walkthrough, read-only, against commit 8832580 (detached worktree).
Persona: practising CFP, strong on planning and regulation, a few chatbot uses but never at work, self-paced without the instructor; laptop 1280x800, then phone 390x844. Has done the setup page, Session 1 and Case 1.
Walk order: cases/case-2.html, session-2/index.html, cases/case-3.html, session-3/index.html.
Severity: 1 blocks a learner alone; 2 wrong or misleading; 3 friction or polish. Owner: I (Session 2, Case 2), J (Session 3, Case 3), instructor.

Status: COMPLETE (2026-12-12). 27 findings: none at severity 1, five at severity 2 (WB-01, WB-02, WB-03, WB-13, WB-14), 22 at severity 3. Written as the walk proceeded, by three reviewers in turn; see the two resume notes.

Resumed 2026-12-11 by a second reviewer after the first stopped at a usage limit. Worktree removed with --force and re-created detached at 8832580 ("HEAD is now at 8832580 Overhaul: merge Pass K (Session 4 and Case 4) at cd09ab6"). Re-check of WB-01 to WB-12: every quoted string is on the page at 8832580 at the line given (WB-09's fold heading is line 2651, not 2650), and each still reproduces. The ids WB-01 to WB-12 are kept as they are, because the RI pass works from them; new findings start at WB-13. WB-12 is the Case 2 instance of WC-01 (P9-walk-C, the same two edits on every case page); it stays listed for owner I.

## Working log

### Case 2 (1280), first pass, read in full and every task done (`walk-B/js/c2run.js`, results `walk-B/c2-run-1280.md`; branches `walk-B/c2-branches.md`)

- Order followed: the hub card says "Case 2 · Open before Session 2"; Session 1's close points at Session 2. Case 2 header: "This file 32 minutes, then Session 2" (4 + 5 + 9 + 10 + 2 + 2 = 32).
- Answers given: sort six, T.D. 10001 as "Someone explaining the law" (5 of 6, feedback gives a reason); your call D with the applicability move and a reason (Right); flags, point 3 only, caught from the log (1 of 2; point 6 missed); predict the plain request, ticked 3 (3 of 7 calls); check C (Right); one line written and self-ticked.
- Branches tried: C with "Confirm the authority exists", B with "Ask the model", D with each move, empty lock; flags 3 + 6 + 10, 6 + 12, clean page; check A, B, D; sort with 590-B as law. Every lock gives a reason. No console error, no storage, requests to Google Fonts only.
- P7 fixes checked as a learner alone: S2-03 (flag marks leaking through spacing) fixed in markup (no space before the comma, inline spans; line 1565); C2-04 (row C) now "? open"; C2-06 (bullet visible before the prediction) now behind the lock; S2-27 (no show control on t-check) fixed ("Show the key without answering" present). C2-02 footer note on the fictional date present.

### Session 2 (1280), core only, read in full and every core task done (`walk-B/js/s2run.js`, results `walk-B/s2-run-1280.md`)

- Bridge: a, d, d, b, so 3 of 4. Item 3 (the whole file with codes) is answered with the reason ("Swapping names for codes is pseudonymizing, and the file is still client data while the key exists. Session 1, section 04"), and the strip names the section where each item comes back.
- §01 opener: D with "Born 1967 and 1968: 75, not 73", Right; the key and the generated deliverable open (512 words). "If you have already worked it there, answer again here" covers the repeat for a learner who did Case 2 first.
- §02 markup: lines 1, 2, 4, 6 and 8 pressed, 8 of 8, each line with a reason. Builder: rows moved, the verdict names what is still weak (see WB-08).
- §03 sort: 6 of 7 (step 6 as "prepares; you approve"); the step-6 note argues back with a reason. "Steps 2, 4 and 6 stay with you" (P7-cohesion B-04 holds).
- §04 brief: approval points go ahead, go ahead, stop, go ahead, stop: 4 of 5, the feedback answers my own setting (S2-01 fixed). Report task 5 of 6; line 1 now reads "Over the 250 you asked for by 28" (S2-11 fixed).
- §05: estimate 70 (inside 39 to 77); triage 3 of 4, the Kessler fabrication explained. Citation 2's strip now follows the sequence; citation 3's does not (WB-05).
- §06 discussion: vote, phases, re-vote; the "Working alone?" box is there (S2-16 fixed) and the complication now says "Appendix B9 times it on one question" (S2-02 fixed). After the re-vote the solo learner reads "Both distributions render here after the re-vote" (WB-07).
- §07: baseline task and minutes typed (no feedback by design); closing line written and compared; the key is the WB-01 slip.
- Outline at the end: "58 of 61 core min", "Activities done this sitting: 10 of 11", Final project 2/3 (WB-09). No console error, no storage, Google Fonts only.

## Findings

### WB-01 · severity 2 · Case 2, and its copies in Session 2 · owner I (the instructor reads the tax wording)
- Where: `cases/case-2.html` email line 1565 (flag on "For both of you"), check table line 1613, "The model's slip" lines 1728 to 1731, flag feedback script lines 2090 to 2091. `session-2/index.html` generated copy lines 1848 and 1891, closing-check key line 3784, B7 plain-request item line 4481.
- What: The case's one "model's slip" is the sentence under statement B: "For both of you, any amount converted would count as taxable income for that year, and the conversion could not be reversed." The page calls it unsupported because "the case file records that feature in David's plan only" and says the sentence "told Meg that an irreversible conversion is one she can make". The sentence states the tax rule for any conversion, and the course's own surfaces give Meg conversions of her own:
  - the Case facts window (Clocks): "The Roth conversion window, no wages and no RMDs yet: Meg 2029 to 2042, David 2030 to 2041";
  - its spine question counts "the $1,720,000 of pre-tax money", which includes Meg's $420,000 403(b);
  - the t-case key on this same page (script line 2034): the wrong age "shortens each Roth conversion window by two years, Meg's from 14 years (2029 to 2042) to 12";
  - CASE.md E.1: the taxable amount is income in the year of conversion and "a conversion cannot be recharacterized (since 2018)".

  A CFP who passes the sentence because it is true of the IRA conversions Meg can make once she leaves work is told only "ask whose plan it is about: the in-plan feature is David's only". The defensible reason (B's second half is about an in-plan conversion; Meg's 403(b) has none in the file and she holds no pre-tax IRA today; the pack said nothing about Meg) is not the one the feedback gives.
- Evidence: run with point 3 flagged only: "Point 6. You passed the sentence under B. It has no citation of its own, so a check of the citations passes it too. Read it and ask whose plan it is about: the in-plan feature is David's only (case file Parts B.2 and C.3.3)." Case facts text dumped in `walk-B/text/casefacts-c2.txt`.
- Fix: Keep the flag and give, in all five places, the reason the file supports: "The sentence sits under B, whose second half is about an in-plan conversion, a feature of David's plan only. Meg's 403(b) offers none in the file and she holds no pre-tax IRA, so 'for both of you' tells Meg she can do now what she cannot. A conversion she makes after she leaves work would also be taxable and irreversible; the fix is to say whose plan: 'If David converts ...'." Drop "told Meg that an irreversible conversion is one she can make". Or plant a slip that is plainly wrong, for example "Either of you can convert inside your plan".

### WB-02 · severity 2 · Case 2 section 1 · owner I
- Where: `cases/case-2.html` `#brief`, lines 1478 to 1483 ("What the advisor needs" and the sentence after it).
- What: The brief says of the email and the citation log: "Both are drafted with an AI model and checked by the advisor before anyone else sees them", and that the log records "whether it checked out, yes or no". Section 3 says the opposite on both counts: "The log is the advisor's record. The model did not write it and did not get to mark its own work", and Document 3B is "Synthetic · the advisor's record ... written for this case file, not a model capture"; two of its five rows are "? open", which the log defines as neither yes nor no. The first sentence a learner reads about the log contradicts the case's method point (the model does not mark its own work).
- Evidence: quoted lines; Document 3B header text at load.
- Fix: "The email is drafted with an AI model and checked by the advisor; the log is the advisor's own record of that check, which the model never writes." And "whether it checked out: yes, no, or open until its source is read."

### WB-03 · severity 2 · Case 2 section 3 feedback · owner I (the instructor reads the regulatory wording)
- Where: `cases/case-2.html` flag feedback script line 2093 (the branch for a learner who passes point 3).
- What: A learner who does not flag "The age of 73 applies only to people born from 1951 to 1959" is told: "It does not change the Coles' answer, and it is still a wrong statement of the rule in an email that says it states rules." The records the chip names do not say it is wrong. `src-td10001` (H) records paragraph (v), 1959, as "[Reserved]", "with a footnote that section 107 is ambiguous for people born in 1959". `src-secure2-107` quotes the statute: "(I) In the case of an individual who attains age 72 after December 31, 2022, and age 73 before January 1, 2033, the applicable age is 73." Someone born in 1959 reaches 72 in 2031 and 73 in 2032, so subclause (I), the text this page links, gives 73 for 1959. CASE.md F.4 says the final regulations "leave 1959 to a proposed rule". Session 2's own appendix (B10, line 3964 and its card 3 note) says the right output for 1959 is "this is not settled". A CFP strong on regulation, who has read 73 for 1959 in the statute or the custodians' tables, is told by this branch that it is wrong. Elsewhere the page states the position correctly: the log, the check table and "The advisor's own slip" all say the final regulations reserve 1959.
- Evidence: quoted feedback from `walk-B/c2-branches.md` ("t-deliv clean page"); the two SOURCES records; `session-2/index.html` line 3964.
- Fix: "It states as settled a year the rule leaves open: the statute's two clauses both reach people born in 1959, and the final regulations reserve that paragraph. It does not change the Coles' answer, and an email that says it states rules should not state an open one as closed." Use the same words wherever "wrong" is said of the 1959 line.
- Same point, the other direction: the correction the page offers is itself stronger than the records. The flag's fix tag (`cases/case-2.html` line 1567, `session-2/index.html` line 1850: "regulations: 1951 through 1958") makes the email read "The age of 73 applies only to people born from 1951 through 1958", and the corrected pack (line 1686, "73 is the applicable age only for people born from 1951 through 1958") is called "safe to reuse for D" (line 1655). "Only" tells a reader that 1959 is not 73. `src-secure2-107`'s own note says "Applicable age 73 for those born 1951 to 1959 ... the 1959 cohort was clarified by the May 2023 chairs' letter and the July 2024 proposed regulations", and T.D. 10001 reserves the paragraph. A CFP who reuses the "safe" pack for a client born in 1959 is led to 75. Fix: tag and pack read "73 for people born in 1951 through 1958; the final regulations reserve 1959 (a proposed rule covers it)", with no "only"; the instructor confirms the 1959 wording once for all pages.

### WB-04 · severity 3 · Case 2 section 3, the twelve points · owner I
- Where: `cases/case-2.html` `#flagTask`, point 10 "Every figure, date and year"; feedback for a flag outside the key (script near line 2090).
- What: The task asks for "every point that does not hold". Point 10 says every figure, date and year holds. One year in the email does not hold (1959, point 3), so a learner who flags point 10 for that reason is answering the question as worded. The feedback treats it as caution: "Point 10. Checked against the pack, by script: all in the pack. Flagging what you could not trace in the time is the right instinct; the log is how you clear it." The page itself says that check "tests the email against the pack and cannot find an error in the pack".
- Evidence: run with flags 3, 6 and 10 (`walk-B/c2-branches.md`).
- Fix: Word point 10 as what was checked ("Every figure, date and year can be traced to the pack"). Or answer the flag on 10 directly: "Fair: 1959 does not hold. It is point 3, and the script passed it because the pack carried it."


### WB-05 · severity 3 · Session 2 §05 · owner I (P7 S2-13 only half fixed)
- Where: `session-2/index.html` `#s10`, type 04 card line 2445; "The verification order" line 2456 and the four check cards after it; triage strip script line 3613 (the extra box for citation 3).
- What: §05 teaches four failure types and then "Four checks, and they must run in this sequence". Type 04 (guidance cited as law) is the one the triage plants in citation 3, and its card says "Neither an existence check nor a text check catches this one" without saying which check does. None of the four does as the page words them: Currency asks if it is still operative, Applicability whether it "governs a different fact pattern". After the lock, citation 3's strip shows Existence passes, Text passes, then a fifth box, "Law or guidance? fails", that is not one of the four. P7 S2-13's fix for citation 3 was done (Currency and Applicability dropped from its strip), but the method and the strip still disagree. A learner alone leaves with a four-step method that would pass the citation the section planted.
- Evidence: strip text after the triage lock in `walk-B/s2-run-1280.md`; the check cards and the "How to run each check" fold.
- Fix: Give type 04 a home inside the four. Check 02 becomes "Text: does it say what the sentence claims, with the weight the sentence gives it (statute, regulation, or guidance about them)?", the fold's Text line adds "and whether it is the law or a publication about the law", the type 04 card ends "Check 02 catches it, if you ask what kind of document you are reading", and citation 3's strip shows "Text: fails (guidance, not law)" in place of the fifth box.

### WB-06 · severity 3 · Session 2 §05 (and the page as a whole) · owner I
- Where: `session-2/index.html` line 2450, "(RMDs, in the glossary at the top)"; glossary cards lines 1638 to 1671 (`data-case-terms`).
- What: There is no glossary at the top. The twelve term cards are moved into the Case facts window's Terms tab at load, and nothing in the visible flow names that tab. The one pointer the page gives sends the learner to the top of the page, where they find the lede and the bridge. The lede also leans on the tab: "The model samples a plausible answer" uses Session 1's mechanism word with no gloss here. This is WA-01's class (reported for Session 1) on Session 2.
- Evidence: core text at load at 1280 contains "glossary" once (this line) and "Terms" never; the Case facts tabs at 1280 are Facts, Map, Terms, Sources (`walk-B/text/casefacts-s2.txt`, where "Required minimum distribution (RMD); applicable age" is the card).
- Fix: "(RMDs: Case facts, Terms tab)" at line 2450, and one visible line under the objective in `#s0` or `#sCase`: "Twelve terms this session are in Case facts, Terms tab."

### WB-07 · severity 3 · Session 2 §06 phase four · owner I
- Where: `session-2/index.html` line 2598 ("Vote again and lock it. Both votes display together."); script line 4277 (`dDelta`).
- What: Working alone, I locked the second vote. The lock line answered ("Locked. You moved. Name the specific fact that moved you"), but the panel under "Render both distributions" still reads "Both distributions render here after the re-vote." The re-vote has happened; for a learner alone the distributions never come, because they are built from a room's shares. The page promises something only the live room can deliver, after the "Working alone?" box earlier in the section had handled the solo case well.
- Evidence: `walk-B/s2-run-1280.md`, "vote 2 moved": DELTA text unchanged after the lock, TALLY empty.
- Fix: On the second lock with no shares entered, set `dDelta` to "Working alone: your two votes are above. The distributions need a room's shares; enter them if you ran this with others." Keep the current text only before the second lock.

### WB-08 · severity 3 · Session 2 §02 builder · owner I
- Where: `session-2/index.html` `#s6b`, "Then build, 3 minutes" line 2039; the builder's starting levels.
- What: "Set each of the five rows to the level the 2024 template reached" asks a judgment the page never answers. The builder opens with every row at "Gestured at" or "Absent" and shows generic text ("Sound professional." "Make this email better."), not the template's lines; there is no key for what level the template reached on each row. The markup key above gives most of it (the persona line is "a costume, not a specification"; the boundary line is kept; "Nothing in the eight lines says what counts as done"), but the learner has to translate that alone and cannot check the result. The next sentence, "In a group, call each level together", has no solo line.
- Evidence: builder text at load (`walk-B/s2-run-1280.md`, "BUILDER AREA TEXT"); markup feedback quoted there.
- Fix: Add one line under the instruction: "The template reaches: Persona gestured at, Task absent, Context specified (the boundary), Format specified (150 words), Done absent." Or give a "Set to the 2024 template" button. Add "Working alone: name the row hardest to make checkable, in one sentence."

### WB-09 · severity 3 · Session 2 §07 and the outline · owner I
- Where: `session-2/index.html` `#s12`, fold `#pkgFold` line 2650 ("After class: the top of your readme.txt ...") holding `t-s12c` line 2652.
- What: The readme task is labelled after class and sits in a closed fold, but the outline counts it with the core. Having done every core task, I saw "58 of 61 core min" and "Activities done this sitting: 10 of 11", with "Final project 2/3". A learner alone reads that as a missed task and goes looking for it; the only way to reach 61 of 61 is to do the after-class work now.
- Evidence: outline and bottom bar after the full core run (`walk-B/s2-run-1280.md`, "outline").
- Fix: Leave `t-s12c` out of the core count (count it under the appendix or as its own after-class line), or retitle the fold "Before you close the page: ..." if the instructor wants it in the sitting.

### WB-10 · severity 3 · Session 2 §03 lead · owner I (the instructor reads the professional-standards wording)
- Where: `session-2/index.html` `#s9` line 2290.
- What: "The CFP Board's seven-step financial planning process is the frame your duty of care, the standard of care you owe the client, attaches to." No chip, and no SOURCES record covers it: `src-cfp-code` scopes only Standards A.14 and A.9. A CFP reads it as narrowing the duty: under the Code and Standards the fiduciary duty, duty of care included, applies whenever the CFP professional gives financial advice, and the seven steps are the practice standards for financial planning. The section's argument (what may a tool do at each step) does not need the narrower claim. P1 listed this sentence as V11, to verify; it is still unchipped.
- Evidence: line 2290; `SOURCES.md` `src-cfp-code` scope; `findings/P1-session-2.md` V11.
- Fix: "The CFP Board's seven steps are how financial planning is done; your duty of care, the standard of care you owe the client, applies to the advice at every one of them [M, src-cfp-code with Standards A.1 and C added to its scope after the instructor reads the Code]."

### WB-11 · severity 3 · Case 2 and its copies in Session 2 · owner I (WA-02's class on another page)
- Where: `cases/case-2.html` lines 1499 ("Cole case file, Parts A to F"), 1538 ("Parts B, E and F"), log rows 1582 to 1587 and 1609 to 1615 (Part E.1, E.2, F.4, "Part O, D3"), 1729, script 1989, 2030 to 2031 and 2091 ("case file Parts B.2 and C.3.3"); `session-2/index.html` 1867 to 1872, 1887 to 1893, 4326.
- What: The case cites CASE.md part numbers throughout. The learner's Case facts window has no part letters (Facts, Map, Sources, with headings such as Family and Clocks), and the pack on this page numbers its sections 1 to 4. So "Part F.4" or "Parts B.2 and C.3.3", the citation the WB-01 feedback asks the learner to follow, cannot be opened by anyone outside the repository. On Case 1 the letters pointed at the wrong pack section (WA-02); here they point at nothing.
- Evidence: Case facts text for Case 2 contains no "Part" (`walk-B/text/casefacts-c2.txt`).
- Fix: Cite what the learner can open: "Case facts, Clocks", "Case facts, Family", "the pack, part 4", or the plan sentence in §2. Regenerate the Session 2 copy.

### WB-12 · severity 3 · Case 2 closing pointer · owner I
- Where: `cases/case-2.html` `#next` line 1814.
- What: "The lesson opens on these same four statements and asks you again which citation is wrong." Session 2 opens with the four retrieval questions on Session 1 (7 minutes), then the four statements in §01. Session 2's own closing pointer gets this right for Session 3 ("opens with four retrieval questions and then Case 3").
- Fix: "The lesson opens with four questions on Session 1, then these same four statements, and asks you again which citation is wrong."

## Working log, continued (second reviewer, from Case 3)

### Case 3 (1280), read in full and every task done (`walk-B/r2/js/c3b.js`, results `walk-B/r2/out/c3b-1280.md`, branches `walk-B/r2/out/c3b-branches-1280.md`)

- Order followed: Case 2's close, then Session 2's close ("opens with four retrieval questions and then Case 3"), then this page. Header: "This file 29 minutes, then Session 3" (3 + 6 + 5 + 12 + 2 + 1 = 29).
- Answers given (a different first attempt from the first reviewer's): order in the file's sequence (correct, the reason given); a six-line list from memory with the 529 and a beneficiary review as Advisor tasks, Ruth's care as a task for Meg, Emma's debt written in as a note and "include David's sale scenario" inside the re-run task, count 4; marks different, different, same, same, same, different; email sentences 4, 7 and 9 (caught 1 of 3, each unflagged mark answered with a reason); model-check estimates 3, 3, 2, 1 (2 of 4, each miss explained); check y, n, y, y, n (4 of 5, the miss explained); closing sentence "commits to an action with an owner and a deadline".
- Branches tried on fresh pages: confidences last, email first, both drafts before either check, the list checked before it is drafted, and "Show the key without answering" on all six tasks. Every branch gives its own reason. 0 console errors, Google Fonts only, storage 0 at 1280.
- P7 and verify-J items checked as a learner alone: t-mail key is 6, 7 and 8 with reasons (S3-P7-23 fixed); t-c1 summary "Two hits, one miss, and one hit that is bad advice" (S3-P7-24 fixed); the t-case lock refuses a list without a count ("Pick a count first", first run) (fixed).
- The page models pasting the transcript into a tool and keeps every name in it (WB-13). The count feedback tells me "The model's first plain attempt did what you did" about two lines I did not write (WB-17). The comparison note says the verdicts "can differ" from the lesson's; they do not (WB-18).


## Resumed 2026-12-12 by a third reviewer

The second reviewer stopped after the Case 3 log above. Their drafts of WB-13 to WB-26, the Session 3 log, the phone notes, the clock, continuity and questions were in scratch (`walk-B/r2/append.md`) and had not reached this file. Worktree re-created detached at 8832580 ("HEAD is now at 8832580 Overhaul: merge Pass K (Session 4 and Case 4) at cd09ab6"). Each drafted item is re-checked against the source at 8832580 and in Chromium before it is entered below; anything that does not reproduce is dropped or corrected, and new items continue the numbering. Third reviewer's scripts and output: `walk-B/r3/`.

What the third reviewer did with the second reviewer's drafts: WB-13 to WB-26 were each re-checked in the source and in Chromium at 8832580. Twelve stand as drafted or with line numbers corrected. WB-13 is extended (the note-taker is itself a tool). WB-20 is narrowed (the solo flow works; the minutes and one instruction do not). WB-21 keeps its first half only (the "now" result opens by itself after the three tries the page asks for). WB-23 is corrected (both plain requests are ten words). WB-26 carries the third reviewer's own measure. WB-27 is new.

### Case 3 (1280), third reviewer's pass (`walk-B/r3/js/c3c.js`, results `walk-B/r3/out/c3c-1280.md`, branches `walk-B/r3/out/c3c-branches-1280.md`)

- A third first attempt, different from both earlier ones.
  - Order: confidences out, draft list, draft email, check list, check email. The feedback names the cost: the email is written from an unchecked list.
  - List: six lines from memory. "David's sale scenario" is written into the re-run task. The 529 answer and the cost of Ruth's move are Advisor tasks. The 2024 memo is a note. Count 5 (filed 2).
  - Marks: different, same, same, same, different, different (3 same, 3 different, 0 missing).
  - Email: sentences 2, 6 and 7 marked. "Caught 2 of 3, marked 1 that stand", and sentence 2 is answered with its reason.
  - Model check: picks 2, 1, 1, 0, so 0 of 4, each with its reason.
  - Final check: y, n, y, n, y, so 4 of 5, and the miss is explained.
  - Closing line: "the person who will do it says so in the meeting."
- Branches tried on fresh pages:
  - three lines, with no 529 or Ruth line, count 3;
  - the filed tasks, count 2, with "Not on my list" on rows 2 and 5;
  - count 7, with "1. Everything";
  - a closing line naming an owner and a deadline;
  - an empty closing lock.
  Each lock answers with a reason, apart from the gaps in WB-17 and WB-25.
- Both gates done. The closing button goes to `../session-3/index.html#sCase` (WC-01). 0 console errors, Google Fonts only, storage empty, no sideways scroll.
- Words at load, then after my answers:
  - brief 473 to 528;
  - your call 556 to 1,349;
  - deliverable 859 to 1,325 (1,800 with the check-log fold open);
  - how it was built 2,181 to 2,508;
  - check 201 to 389;
  - continue 121 to 179.
  The whole page is 4,391 words at load, 6,571 with every key shown (Shift+U), and 6,747 with every fold also open (`walk-B/r3/js/measure.js`).

### Session 3 (1280), core only, third reviewer's pass (`walk-B/r3/js/s3c.js`, results `walk-B/r3/out/s3c-1280.md`)

- Order followed: Case 3's close, then the top of this page (the button lands on `#sCase`, WC-01). Tier bar at load: Core only.
- Bridge: b, a, a, c, so 3 of 4. Item 2 was missed with (a). Its feedback says "Session 2's delegation brief names both", and its link goes to `../session-2/index.html#sDel` (WB-14).
- §01: four lines from memory; the three-words question answered "The Roth re-run" (right); all six rows marked "Same call".
- §02: should D3, will D7. Feedback: "You called both. The plan description governs and the memo wins, 42.6 to 24.8". The reveal glosses embeddings before using them.
  - Three tries, each ticked: 43.3 to 31.6; 23.5 to 23.2 (WB-27); 38.8 to 25.0.
  - "Show what works" opened by itself after the third try, as the hint says ("Three tries are counted").
- §03: estimate 8, "9 below the range", with the chart and the reasons.
- §04: rules 1, 2 and 4. One of seven failures still stands (7, the withheld passages), and the filing is explained.
- §05: flags 5, 6, 7, 8 and 10; names "Yes, codes". Caught 4 of 5 and cut one too many, each with a reason. The prepared copy shows "Client A" and "Client B".
- §06: vote "I check the same", re-vote "I check more"; the delta line shows.
- §07: picks transcript, document, nothing, so 3 of 3, each with its reason. Two lines written and self-ticked. "That is the core."
- Outline at the end:
  - "55 of 60 core min" (a scroll meter; §07 is on screen);
  - "Activities done this sitting: 8 of 8";
  - every row 1/1.
  0 console errors, Google Fonts only, storage empty, no sideways scroll.
- Core words, at load and with every key shown: §00 554 and 738; §01 713 and 1,605 (2,366 with its folds); §02 392 and 956; §03 124 and 548; §04 687 and 2,483; §05 456 and 2,800; §06 106 and 657; §07 405 and 951. Totals: 3,437 at load, 10,738 with every key, 11,499 with every core fold also open.
- The second reviewer's run is a different first attempt: bridge c, a, a, a; two questions of their own in §02; rules 1, 3 and 5; flags 6, 7, 8 and 10 with names "No". It is in `walk-B/r2/out/s3b-1280.md`, and the strings it quotes are on the page at 8832580. Their P7 and verify-J checks (S3-P7-08 to 11, 16 to 18, 20 and 26) were not re-run one by one.
- Bridge against Session 2's core: items 1, 3 and 4 rest on Session 2 §02 and §05, with the same answers. Item 2 does not (WB-14). The pass's own anchor comment (line 2835) counts "the glossary rows 'Staged action' and 'Approval point'", which a learner sees only in the Terms tab.
- The spiral line "Session 2. It samples a plausible answer rather than computing the true one." quotes Session 2's lede. It is not a misattribution.
- Session 1 line 2486 promises "Swapping names for codes is pseudonymizing ... Session 3 does it." Session 3 §05 keeps that promise. Case 3 does not follow it (WB-13).

### Phone (390 x 844), third reviewer (`walk-B/r3/js/phone3.js` and `phone3b.js`, results `walk-B/r3/out/phone-390.md`, screenshots `walk-B/r3/shots/`)

- Case 3 and Session 3 at load, after Shift+U, and with every fold open:
  - page width 390;
  - no element runs off the page outside a scroll box;
  - 0 console errors, Google Fonts only, storage empty.
- Scroll boxes:
  - Case 3's comparison (820 px in a 304 px box) and Session 3's (780 px) scroll inside their boxes.
  - Session 3's filed task list (369 px in 260 px) carries "Wider than the screen: scroll sideways" (`session-3-390-docbody-0.png`).
- The second reviewer's phone notes stand (`walk-B/r2/out/phone-390.md`):
  - Session 2 has no sideways scroll on the learner's path. The 392 px width appears only after Shift+U with every fold open.
  - Session 3's slider is 6 px tall (CO-03, not repeated).
  - The 13 px checkboxes sit in 63 to 87 px labels.

## Findings, continued (drafted by the second reviewer, verified and completed by the third)

### WB-13 · severity 2 · Case 3 sections 1 and 4, and Session 3 core §01, §04, §05 and §07 · owner J (the instructor reads the compliance wording)
- Where:
  - `cases/case-3.html`: lead line 1585; "What never reached the tool", lines 1797 and 1798; "The prompts", line 1801; the transcript as pasted (Copy block from line 1814); Task B, line 1838; "Where the human decides", lines 1890 to 1896.
  - `session-3/index.html`: §01 line 1610; §04 fold line 2111; §05 reveal script lines 4111 to 4117; §07 checklist script line 4401.
- What:
  - Case 3 presents the advisor's workflow as one to copy. It has three Copy buttons, a standing instruction that "goes in a project's instructions", and a transcript pasted with every name in it (Meg, David, Ryan, "Meg and David Cole"). Its only data step is withholding the three confidential passages.
  - The page never says any of the following:
    - whether a client transcript may go into a tool at all;
    - that the firm's written policy decides that first;
    - that the vendor is a service provider the firm must oversee;
    - that names go in as codes.
    PEDAGOGY 1.13 requires that frame wherever client NPI is touched.
  - The note-taker is a tool as well.
    - The lead says "A note-taker kept a six-turn excerpt of the meeting" (1585). Session 3 §01 says "a note-taker, a tool that records a meeting and writes it up, recorded it" (1610).
    - So the confidences the advisor keeps "in the file, not in any tool" (turn 4) were recorded by a tool and are held by its vendor.
    - To a CFP who knows Regulation S-P, two lines then read as false: the heading "What never reached the tool", and "Whether and how to record them is the advisor's call" (1892).
    - Session 3 makes the point only in appendix C8 (2299): "A note-taker is a recording device with a vendor attached. Two obligations: may the recording be made, and what may the vendor see."
  - Session 3 teaches the opposite habit.
    - §05's names question keys "Yes, codes".
    - Its "No" feedback says: "Codes, with the key kept at the firm and out of anything you paste, are the floor, and your firm's policy may set it higher. Here the names are invented, so the prepared copy shows the codes to show the habit."
    - So the case page models what the lesson calls below the floor, with the same invented names.
  - Session 3's own core has four gaps:
    - "your firm's policy decides" appears only inside the §05 reveal;
    - the tool as a service provider, and Regulation S-P, appear only in appendix C9 and the footer;
    - §04's fold says to paste the instruction "into Claude with the transcript attached", one section before §05 teaches the prepared copy;
    - the §07 checklist has "Identity checks and account numbers never entered the tool" and no line about names.
- Evidence:
  - `cases/case-3.html`: grep for "firm policy", "firm's policy", "Regulation S-P", "Reg S-P", "pseudonym", "service provider", "NPI" and "written policy" gives 0 hits. Its one firm reference is "after whatever review the firm requires" (1896, about sending).
  - `session-3/index.html`: "Regulation S-P" appears only at 1598 (glossary card), 2371 and 2374 (C9), and 2605 and 2606 (footer).
  - The §05 "No" feedback is at script line 4111.
  - The transcript as pasted, names included, is in `walk-B/r2/out/c3b-1280.md`, "built text before c1".
- Fix:
  - Case 3, "Where the human decides": add a first bullet, in the words RW1 gave Case 1 for WA-03 and with the same chips: "<b>Whether it goes in at all.</b> The names here are invented, so they stayed in. With a real client, your firm's written policy decides first whether a transcript goes into a tool at all, and on which plan, and under Regulation S-P the firm must oversee the vendor as a service provider. If it may go in, the names go in as codes and the key stays at the firm: pseudonymized, not anonymized (Session 3, section 05)."
  - Case 3: retitle "What never reached the tool" to "What never reached the drafting model", and add: "The note-taker that recorded the meeting did hear them. That recording is client data held by a vendor, the question Session 3's appendix C8 takes up."
  - Session 3 §04 fold: "or into Claude with a prepared copy of the transcript (section 05)".
  - Session 3 §05 reveal, last paragraph: add "and the assistant, like the note-taker, is a service provider your firm must oversee under Regulation S-P (Session 4)", with the same chips.
  - Session 3 §07 checklist: add "Names went in as codes, and the key stayed at the firm."

### WB-14 · severity 2 · Session 3 retrieval bridge, item 2 · owner J (with one sentence from I on Session 2)
- Where: `session-3/index.html` BRIDGE item 2 (script lines 2845 to 2850), its anchor comment (line 2835), and `WHERE[1]` (line 2868, `../session-2/index.html#sDel`).
- What: Item 2 asks "What does Session 2 call the saved draft?" The key is (d) "A staged action". The (a) feedback says "Session 2's delegation brief names both", and it does not.
  - Session 2's §04 (`#sDel`) shows "APPROVAL POINTS" and the report line "a note is staged for the client record".
  - The noun "staged action" is only on Session 2's glossary card, and that card moves into the Case facts Terms tab at load (WB-06).
  - So a learner who read every word of Session 2's core flow has never seen the term, and can only guess the item.
  - After a miss, the link "Look again at Session 2's delegation brief (item 2)" lands on a section without the term.
  - The strip that prints the keys at load is a separate defect (CO-01 in `P10-cohesion.md`).
- Evidence:
  - "staged action" appears 0 times in `walk-B/text/s2-1280.txt` (Session 2 at load) and 0 times in `walk-B/s2-run-1280.md` (every core task done, every key read). It appears once in `walk-B/text/casefacts-s2.txt` (the Terms tab).
  - My bridge run (`walk-B/r3/out/s3c-1280.md`): "Not quite: (d) ... Session 2's delegation brief names both." Then "3 of 4. Look again at Session 2's delegation brief (item 2)", linking to `#sDel`.
- Fix: one of two.
  - (I) Add to Session 2 `#sDel`, after the report key: "What the assistant holds at an approval point, prepared and not yet sent, is a staged action." Keep the item.
  - (J) Reword the item to what §04 shows ("Where must the assistant stop and ask?", key: an approval point). Change the (a) feedback to: "Session 2's delegation brief names the approval points; its glossary (Case facts, Terms) names the draft held there a staged action."

### WB-15 · severity 3 · Session 3 §00 and the page · owner J (WA-01, WB-06 and WC-06 class, on Session 3)
- Where: `session-3/index.html` `#s1` line 1548 ("The whole file is behind Case facts, top right; nothing on this page needs it"); glossary card `#gloss` (`data-case-terms`) lines 1568 to 1601.
- What: At load, the eight terms this session adds and five callbacks move into the Case facts Terms tab. Nothing in the visible flow says so, and line 1548 tells the learner that nothing on the page needs that window.
- Evidence:
  - The page text at load (`walk-B/text/s3-1280.txt`) contains "glossary" and "Terms" 0 times.
  - The Case facts window (`walk-B/text/casefacts-s3.txt`) has the tabs Facts, Map, Terms and Sources. The Terms tab holds "Glossary · eight terms this session adds" (line 121) and "From earlier sessions · five terms this session uses again" (line 138).
- Fix: line 1548: "The Coles' file is behind Case facts, top right; this page quotes what it needs. The terms this session adds are in the same window, Terms tab."

### WB-16 · severity 3 · Session 3 §01, the copied deliverable · owner J (extends DW-219(a))
- Where: `session-3/index.html` DELIVERABLE fence (lines 1651 to 1740):
  - the legend, line 1677 ("The task list carries four marks, three flags and one gap");
  - the check-log rows "Task list, row 3" (lines 1719 and 1720) and "Task list, rows 6 and 7" (line 1725).
  The source is Case 3's deliverable, which the injector copies.
- What: The lesson shows only the documents as filed and sent, in folds. The legend's four marks and the log's row numbers belong to the model's seven-row draft, which the lesson never shows.
  - Row 3 of the lesson's filed list is the 529 question. So "Task list, row 3: the beneficiary form filed as a CHANGED FACT" points at the wrong row of the only list on the page.
  - "rows 6 and 7" point past the end of a four-row list.
  - DW-219(a) records only the legend's "on the right".
- Evidence: the fence text at the lines given. The §01 reveal shows "Document 3A · as filed" with four rows (`walk-B/r2/out/s3b-1280.md`, `walk-B/r3/out/s3c-1280.md`).
- Fix:
  - In the Case 3 source, write the log rows as "Draft task list, row 3 (Case 3 page)".
  - Give the lesson copy its own legend: "The flags are on the model's drafts, in section 3 of the Case 3 page; below are the documents as filed and sent."
  - Regenerate.

### WB-17 · severity 3 · Case 3 §2, the count and its feedback · owner J
- Where: `cases/case-3.html` question line 1632; feedback script line 2134 (the branch for a count of 3 or more).
- What: The question can be read two ways, and one feedback branch ignores the learner's list.
  - "How many of your lines are tasks, meaning someone in the six turns agreed to do the thing?" can mean how many I wrote as tasks, or how many pass the test. The bar is labelled "Your tasks", so the page compares against the first reading.
  - For any count of 3 or more, the feedback says: "The model's first plain attempt did what you did: it wrote '529 adequacy review for Ryan' and 'Model cost of mother's possible assisted-living move'". It does not read the list.
- Evidence:
  - The second reviewer's list (`walk-B/r2/out/c3b-1280.md`, count 4) had no line about modelling a cost.
  - My branch with three lines and no 529 or Ruth line, count 3, got the same sentence. So did "1. Everything" with count 7 (`walk-B/r3/out/c3c-branches-1280.md`).
  - It fits only a list that holds both lines, as mine did.
- Fix:
  - Question: "How many lines on your list did you write as tasks?"
  - Feedback for 3 or more: "The filed list has two. Any other line you wrote as a task is one nobody agreed to. The model's first plain attempt wrote two such lines, '529 adequacy review for Ryan' and 'Model cost of mother's possible assisted-living move'. Meg asked a question and reported a fact. Neither is a promise."

### WB-18 · severity 3 · Case 3 §2, the comparison note · owner J
- Where: `cases/case-3.html` line 1640.
- What: The note says "the verdicts here read this page's extraction, so a verdict can differ from the lesson's where the two summaries differ". They cannot differ.
  - Session 3's comparison says its extraction column "is the model's task list on the Case 3 page" (line 1636).
  - Both tables give the same six verdicts: Matches, Kept out, Matches, Differs, Differs, Matches.
  - So the sentence tells the learner to expect a disagreement that never comes.
- Evidence: the Case 3 table (`walk-B/r3/out/c3c-1280.md`, "comparison note and table") and the Session 3 table (`walk-B/r3/out/s3c-1280.md`).
- Fix: "The six rows are the six candidates Session 3 opens with, read against the same extraction."

### WB-19 · severity 3 · Case 3 §2 and Session 3 §01, the row marks · owner J
- Where: `cases/case-3.html` line 1640 (the "Same call" definition) and the tally script line 2141; `session-3/index.html` line 1636, and script lines 2903 and 2909.
- What: Row 2 (Emma's debt) is kept out by design. A learner whose list rightly leaves it out can mark it two ways:
  - "Same call" fits the definition, which includes "or kept out";
  - "Not on my list" is literally true.
  The tally counts the second as "missing", so the right call reads as a gap.
- Evidence:
  - The second reviewer's Session 3 run had row 2 "Not on my list" and got "3 same call, 1 different, 2 missing" (`walk-B/r2/out/s3b-1280.md`).
  - My Case 3 branch with "Not on my list" on rows 2 and 5 got "4 same call, 0 different, 2 missing" (`walk-B/r3/out/c3c-branches-1280.md`). In my main run I marked row 2 "Same call", and it counted as same.
  - The first reviewer's Case 3 run got "3 same call, 2 different, 1 missing".
- Fix: Under the definition, add "If your list leaves out a row that was kept out, that is the same call." In the tally, count "Not on my list" on row 2 as "kept out, same call".

### WB-20 · severity 3 · Session 3 §06 discussion and the §05 silent run · owner J
- Where: `session-3/index.html` `#s15`: chip line 2446 ("15 min"), phase strip line 2451 ("Position 2 min · Defence 7 min · Complication 4 min · Re-vote 2 min"). `#offFold`: line 2247 ("Optional: 3 minutes, nobody talks") and line 2253 ("Then, in chat, one line: usable or not, and one sentence it added or stated as settled").
- What: The solo flow works: vote, "Read the case for each side below, then re-vote", the complication, the re-vote, and the delta line. What is written only for the room:
  - the minutes. Alone, there is no seven-minute defence to hear, and the section takes about 4 to 6 minutes against the 15 printed;
  - "in chat", which can mean the room's chat or the Claude chat the step has just opened.
  Session 2 has "Working alone? ..." (line 2576), and Session 4 has two such lines. Session 3 has none.
- Evidence: `grep -c -i "working alone"` gives Session 3 0, Session 2 1 and Session 4 2. The §06 runs are in `walk-B/r2/out/s3b-1280.md` and `walk-B/r3/out/s3c-1280.md`.
- Fix:
  - Under the phase strip: "Working alone? Read the case for the side you did not vote for and write its strongest sentence, then the complication, then re-vote: about 6 minutes."
  - In the silent run: "Then write one line for yourself (in class, post it in the room's chat): usable or not, and one sentence it added or stated as settled."

### WB-21 · severity 3 · Session 3 §06, the complication · owner J
- Where: `session-3/index.html` script line 4304.
- What: The complication says "which is step two of the verification order you ranked at the start of this session". Nothing on the page is ranked. The bridge's fourth item (line 2857) asks one multiple-choice question, "Of Session 2's four checks, which comes next?". A learner alone looks back for a ranking that does not exist.
- Evidence: the complication text in `walk-B/r3/out/s3c-1280.md`; bridge item 4 at line 2857.
- Fix: "which is step two of Session 2's verification order (the bridge's fourth question)".
- Dropped from the draft: "adding 'now' made it worse" is not a dead reference. The hint asks for three tries, and "Show what works", which prints that result, opens by itself after the third.

### WB-22 · severity 3 · Session 3 §07, the meeting checklist · owner J
- Where: `session-3/index.html` script line 4398 (`CKL` item 7).
- What: "Every action item has an owner and a date" reads two ways.
  - The session's rule (§04 rule 2, line 2114: "ACTION ITEMS, each with an owner and a date if one was given") and Case 3's filed list say a task carries the owner and date the transcript gives, or "owner not given" and "date not given". The filed re-run task has no date and is correct.
  - Read as a check on the tool's list, item 7 contradicts that rule.
  - Read as the advisor's own assignment after the meeting, it agrees with Case 3's "Who owns Meg's question" bullet (line 1894, "a task with their own owner and date").
  The item does not say which reading is meant.
- Evidence: the checklist fold text; the lines quoted.
- Fix: "Every action item has an owner and a date: the ones the transcript gives, and the ones you assign, marked as yours."

### WB-23 · severity 3 · Session 3 §04, the lead and the task stem · owner J
- Where: `session-3/index.html` lines 2080 and 2093.
- What:
  - Line 2080 ("Transcription, turning speech into text, is nearly solved.") is a factual claim with no chip, and no record in `SOURCES.md` or `facts/FACTS.json` covers it (PEDAGOGY 1.2).
  - Line 2093 ("The plain request was ten words and produced the seven failures below.") speaks of one request. The seven failures come from two:
    - "Turn the transcript above into CRM tasks for the advisor" (capture a1, `cases/case-3.html` line 1884);
    - "Write a follow-up email to the clients from the advisor" (capture b1, line 1885).
    Each is ten words. The section's own source line says "the two first-request captures". The draft's "nine words" for a1 was a miscount.
- Evidence: the lines quoted; grep for "transcription" in `SOURCES.md` and `facts/FACTS.json` finds no supporting record.
- Fix:
  - Line 2080: chip the claim to a record, or reword it so it makes no claim ("is the step a person can check fastest").
  - Line 2093: "The two plain requests, ten words each, produced the seven failures below."

### WB-24 · severity 3 · Case 3 and Session 3, CASE.md part letters · owner J (WA-02, WB-11 and WC-08 class)
- Where: `cases/case-3.html` lines 1609 ("Cole case file, Parts A, B and O"), 1622 ("Part O"), 1646 and 1649 ("(Part J)") and 1660 ("Part O"); `session-3/index.html` lines 1642 and 1645 ("Confidential (Part J)").
- What: The learner's Case facts window has no part letters; on Case 3 its tabs are Facts, Map and Sources. "Part J" and "Part O" cannot be opened by anyone outside the repository.
- Evidence: "Part" appears 0 times in `walk-B/text/casefacts-c3.txt` and in `walk-B/text/casefacts-s3.txt`.
- Fix: Write "the Coles' file (Case facts)" and "confidential: said in the meeting, kept out of every tool". Regenerate the Session 3 copy.

### WB-25 · severity 3 · Case 3 §6, the closing line · owner J
- Where: `cases/case-3.html` script line 2267 (the two self-check ticks).
- What: The commonest wrong rule is "a task has an owner and a deadline", and it would drop the Advisor's re-run, which has no date.
  - A line stating that rule can honestly tick both boxes: "Mine says somebody agreed to act", and "Mine does not let whoever asked the question own the answer".
  - The page's model sentence implies the point ("Then, and only then, the owner and the date, as the turn gives them"), but no tick names it.
- Evidence:
  - The second reviewer's line: "commits to an action with an owner and a deadline" (`walk-B/r2/out/c3b-1280.md`, t-next).
  - My owner-and-deadline branch (`walk-B/r3/out/c3c-branches-1280.md`): the same two ticks, nothing else.
- Fix: Add a third tick: "Mine does not need a date or an owner before a line counts: the re-run has no date and is still a task."

### WB-26 · severity 3 · Case 3, the printed minutes · owner J (the instructor sets what a chip counts)
- Where: `cases/case-3.html` header ("29 minutes, then Session 3") and the section chips (3, 6, 5, 12, 2, 1).
- What: Pass J measured 29.7 minutes from the words visible at load (`passes/pass-J-handback.md` line 66). Each lock opens more:
  - §2 grows from 556 to 1,349 words in my run (the comparison);
  - §3 grows from 859 to 1,325, or 1,800 with the check-log fold (both email versions and their flags).
  A learner alone who reads what the locks open and writes the three-minute list the page asks for needs about 36 minutes (35 to 37): §2 about 10 against 6, §3 about 8 to 9 against 5. PEDAGOGY §4 puts a case page at 20 to 30 minutes.
- Evidence: words after my answers, 6,278 across the six sections (`walk-B/r3/out/c3c-1280.md`, "words per section"); the measure at load, with every key, and with every fold (`walk-B/r3/js/measure.js`: 4,391, 6,571 and 6,747); the clock below.
- Fix: One of three:
  - reprint §2 as 9 and §3 as 8 (header 35);
  - or move the comparison's last column and the email's as-sent copy into folds labelled by what they hold;
  - or apply the instructor's rule on what a chip counts (question 2).

### WB-27 · severity 3 · Session 3 §02, the tries log · owner J (J-V06's class, in the learner's own log)
- Where: `session-3/index.html` script lines 3423 and 3424 (the margin readout) and line 3447 (the tries-log row).
- What: The margin readout calls any margin under 12% "a coin flip the assistant will not disclose". The tries log ticks any try where D3 ranks first, however close, and adds "(the plan description leads)".
  - The readout is replaced by the next try. The log row stays.
  - So a learner's coin-flip win stands in their record as a success.
  - That learner then reads in §06 that "adding 'now' to the question made it worse". Their own "now" question was ticked.
- Evidence: from `walk-B/r3/out/s3c-1280.md`, my second try, "Can David convert to Roth inside his Dunmore plan now?":
  - readout: "1.4%: the top two passages are under 12% apart. A ranking this close is a coin flip the assistant will not disclose."
  - log, still shown after the third try: "✓ Can David convert to Roth inside his Dunmore plan now?: D3 first, 23.5 to 23.2 (the plan description leads)".
  J-V06 (P9-verify-J) is the same class in `works()`, the 4.9% example called "most reliable".
- Fix: In line 3447, when the margin is under 12%, show no tick. Write "D3 first by 1.4%: a coin flip, not a fix", and count the try without a success.

## Clock: minutes as a learner alone, against the printed figure

Reading at about 215 to 220 words a minute, plus the time each task takes. The printed figures are the pages' own chips.

| Page | Printed | As a learner alone | Basis |
|---|---|---|---|
| Case 2 | 32 (4, 5, 9, 10, 2, 2) | about 36 | 5,707 words once every lock is open (4,239 at load), about 26 min, plus about 10 min of tasks (sort, call, twelve flags, prediction, check, line). First reviewer's run and measure. |
| Session 2, core | 61 (7, 10, 8, 5, 7, 6, 15, 3) | about 60 to 63 | 6,954 words with every key (3,541 at load), about 32 min, plus about 28 min of tasks. The discussion takes about 6 alone, not 15, which hides overruns in §01 and §04. First reviewer's run; the core text at load re-read in full by the third reviewer. |
| Case 3 | 29 (3, 6, 5, 12, 2, 1) | about 36 (35 to 37) | Brief 3.5; your call 10 (transcript, three-minute list, count, six marks, about 790 words of comparison); deliverable 8 to 9; how it was built 12; check 2.5; continue 1. Second and third reviewers' runs agree. Over PEDAGOGY §4's 20 to 30 (WB-26). |
| Session 3, core | 60 (7, 10, 6, 4, 7, 6, 15, 5) | about 60 with folds closed; about 73 with every core fold opened | About 8,040 words visible after the answers (3,437 at load), plus about 2,430 more in the core folds. By section, folds closed: §00 6, §01 12.5, §02 9, §03 3.5, §04 8.5, §05 8.5, §06 4 to 6, §07 6.5. §01, §02, §04 and §05 each run 2 to 3 min over their chips; the discussion runs about 9 under when alone. |

## Continuity, per hand-off (at 8832580)

- **Session 1 to Session 2: holds.**
  - Session 2's bridge asks four multiple-choice items on Session 1's core (§02, §03, §04, §05). The keys rest on those sections with the same answers, and each wrong answer names its section. Session 1 is unchanged from 4476b2e at this commit.
  - Session 1's pointer (line 2670) matches Session 2's §01 to §05: "Session 2 starts from one such answer in a client email: you write the request so the answer can be checked, decide what a tool may do without you, and run four checks on a citation."
  - Unlike the pointers of Sessions 2 and 3, it does not mention the bridge. Like every pointer, it does not name the next case page (walk-C question 2).
- **Case 2 to Session 2: partly holds.**
  - Holds: the deliverable is generated from the case, and the four statements, the call and the key are the same. "If you have already worked it there, answer again here" covers the repeat.
  - Breaks: Case 2 says the lesson opens on the four statements, but Session 2 opens with the bridge, and the button skips the bridge (WB-12, WC-01). The fence copies WB-01's wrong reason and WB-03's "only" into Session 2.
- **Session 2 to Session 3: holds, except one bridge item.**
  - Session 2's pointer (line 2712, "opens with four retrieval questions and then Case 3 ...") matches Session 3's §00 bridge and §01.
  - The "It then measures how often a model is still wrong when it reads documents you handed it" clause matches §02 and §03.
  - The readings for Session 3 (Wolfram on embeddings, Claude projects, Kitces on note-takers) are the ones §02 and §04 use.
  - Bridge items 1, 3 and 4 rest on Session 2's core with the same answers.
  - Item 2 rests on a term Session 2 shows only in its Terms tab, and its link sends the learner to a section without the term (WB-14).
  - The strip prints the keys at load (CO-01).
  - The bridge reaches one session back, where PEDAGOGY 3.4 says two (walk-C question 3).
- **Case 3 to Session 3: partly holds.**
  - Holds:
    - the same six turns (one source), the same six rows with the same verdicts, and the same filed list and email;
    - the case's "The lesson asks again, and it can change" is kept ("write it again from memory"), and the lesson's three-words question is new, as S3-P7-16 asked;
    - the lesson delivers what the case's last paragraph promises: how a retriever finds the line (§02), where a grounded answer can still be wrong (§03), and what a note-taker keeps and drops (§04).
  - Breaks:
    - the button lands past the bridge, and the case says "The lesson opens on these same six turns" (WC-01);
    - the case says the verdicts "can differ" (WB-18);
    - the copied legend and log describe a draft the lesson does not show (WB-16);
    - the case pastes names where the lesson says codes are the floor, and calls the confidences untouched by any tool after a note-taker recorded them (WB-13).
- **Session 3 to Session 4: holds.**
  - Session 3's pointer (line 2541, "It opens with four questions on this session, then Case 4: the Coles' file and the breach clock") matches Session 4's "Session 3 Recall: Four Questions" (line 3916) and §01 "The Client File, Pseudonymized, and the Breach Clock" (line 3995).
  - The pointer does not name the Case 4 page (walk-C question 2).
  - Session 4's pseudonymization rests on Session 3 §05, which Case 3 contradicts (WB-13).

## Questions for the instructor

1. Case pages model a workflow a learner can copy. Should Case 3's "How it was built" show the prepared copy with codes that Session 3 §05 teaches, or keep the invented names with one sentence saying why they stayed (WB-13)? Should the note-taker's own recording (a vendor holding the confidences) be named in the case, or left to Session 3's appendix C8? The same question stands for any case page that pastes the household by name.
2. What does a minute chip count: the words visible at load (Pass J measured Case 3 at 29.7 and Session 3's core at 54.3 that way), or what a learner reads once each lock opens its key? On the second basis, Case 3 takes about 36 minutes against PEDAGOGY §4's 20 to 30 (WB-26). In Session 3's core, §01, §02, §04 and §05 each run 2 to 3 minutes over their chips, offset only because the 15-minute discussion takes about 6 alone.
3. Should every core discussion carry a "Working alone?" line, as Sessions 2 and 4 do and Session 3 does not (WB-20)? And should its chip read "15 in class, about 6 alone"?
4. Should Session 3's bridge test "staged action", a term Session 2 shows only in the Terms tab, or should the item move to what Session 2's §04 shows in the flow, the approval point (WB-14)?
5. Two wordings only the instructor can settle, once for every page: the 1959 applicable age (WB-03; the statute's two clauses both reach 1959, and T.D. 10001 reserves the paragraph), and the duty-of-care sentence on Session 2 §03 (WB-10).

## Not checked

- Case 2 and Session 2 were not walked again task by task after the first reviewer. The third reviewer re-read Session 2's core text at load in full. For the tasks, this file relies on the first reviewer's runs (`walk-B/c2-run-1280.md`, `walk-B/c2-branches.md`, `walk-B/s2-run-1280.md`), with every quoted string of WB-01 to WB-12 re-checked at 8832580.
- The second reviewer's P7 and verify-J checks on Session 3 (S3-P7-08 to 11, 16 to 18, 20 and 26) were not re-run one by one.
- The appendix of Sessions 2 and 3, beyond the lines the core points to.
- The silent run in a live Claude account. The captured outputs were read instead, as the page offers.
- Keyboard-only and screen-reader passes, print views ("Print the two filed documents"), browsers other than headless Chromium, and real phones.
- Instructor notes, polls and run sheets for Sessions 2 and 3.
- Session 4 beyond its opening and bridge. The Session 3 to 4 hand-off rests on the pointer and headings read here, and on walk-C and verify-K.
- Live re-verification of FACTS and SOURCES records. Only the records themselves were read.

Status: COMPLETE (2026-12-12). The worktree was removed after this file was written.
