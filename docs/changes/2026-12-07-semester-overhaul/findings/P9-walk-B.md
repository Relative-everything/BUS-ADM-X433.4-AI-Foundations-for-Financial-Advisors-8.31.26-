# P9 walk B: self-paced learner walkthrough (Case 2, Session 2, Case 3, Session 3)

Reviewer: independent walkthrough, read-only, against commit 8832580 (detached worktree).
Persona: practising CFP, strong on planning and regulation, a few chatbot uses but never at work, self-paced without the instructor; laptop 1280x800, then phone 390x844. Has done the setup page, Session 1 and Case 1.
Walk order: cases/case-2.html, session-2/index.html, cases/case-3.html, session-3/index.html.
Severity: 1 blocks a learner alone; 2 wrong or misleading; 3 friction or polish. Owner: I (Session 2, Case 2), J (Session 3, Case 3), instructor.

Status: IN PROGRESS (written as the walk proceeds).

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

