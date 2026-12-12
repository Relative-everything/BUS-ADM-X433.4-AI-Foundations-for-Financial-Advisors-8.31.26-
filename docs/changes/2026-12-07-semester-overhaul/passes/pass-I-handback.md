# Pass I handback: Session 2 and Case 2

Branch `overhaul/pass-I`, from 959e338. Four editors worked it in turn: the first two in `.claude/worktrees/wf_bf64b24f-714-1` and in a scratch copy the coordinator recovered into b51ca1d, the last in `.claude/worktrees/wf_80c49797-9ee-1`; each time the branch was held by the stale worktree wf_75ac64d2-002-1 and was checked out with `--ignore-other-worktrees`, as the coordinator instructed. Commits: 17b0073 and b51ca1d (WIP), 9ca90cd (Session 2), 6100e9a (Case 2), 6101aa3 (notes and polls), 858811d (WIP, one CSS line, reviewed and kept), c1830c8 (appendix terms, baseline minutes, source records), and the commit that adds this file. Nothing was pushed.

Gate at the end: every script exits 0 except `test-editorial-regions` T7, red by design: Session 2's classifier gives 0 literal / 8 entity em dashes against the recorded baseline 2 / 15, because the page's count fell. The baseline file was not edited.

## Judgment calls

1. **Decision 1, Session 2 core.** No core chip was raised above its 959e338 figure and two came down (§02 9 to 8, §04 8 to 7), so the core prints 61 (7, 10, 8, 5, 7, 6, 15, 3). That is one minute over PEDAGOGY's hour, and the budget table says so ("the core alone runs 61 minutes, one minute over the hour"). Measured the reviewers' way it is 58.1. Work was moved, not deleted: the failure-type lede into the estimate reveal, the citation-2 hint into its key, how to run each check into a closed fold, the baseline record and its two rate fields into a closed fold, and the readme comparison, the handoff package text and its self-check into the after-class fold. Every core task now states its time on the page; at 959e338 several did not, which is why the page-stated measure rose (45.7 to 58.1) while the reviewers' measure, which added the notes' times, fell from about 75. The table is under "Minutes" below.
2. **Bridge (instructor answer 2).** Four one-pick items on Session 1's core, keys (a), (d), (a), (b), resting on Session 1 §02, §03, §04 and §05 as they stand at 959e338 (anchors below). Item 2 asks the transfer question (three runs that agree) rather than restating Session 1's three different dates. Each wrong option names a misconception, and its feedback names the Session 1 section that teaches it; the summary line names the section of tonight's page where each missed item comes back. The poll line with its decision rule is in `instructor-notes/session-2-polls.md`.
3. **Appendix chips** reprinted at the measured figure (appendix sections are not cut): B1 16 to 7, B2 15 to 7, B3 6, B4 5 to 4, B5 16 to 4, B6 5 to 3, B7 5 to 6, B8 6 to 8, B9 5 to 8, B10 5 to 6; 84 to 59. Allocation 120 (core 61 plus appendix 59), with the 10-minute break and the 15-minute reserve outside it in the 180-minute block.
4. **Decision 2 on Session 2.** "Show the key without answering" on 21 of 22 tasks; the baseline (`t-s12`) has no key, so it has none. Shift+U is one-way, labelled in the top bar ("Shift+U: show every key", then "Every key shown"), ignored while typing, hidden under 720 px (corrected 2026-12-11 by Pass RI, residual I-R5 of P9-verify-I: this line first said 860 px; the page hides `#ovr` in `@media (max-width:720px)` (session-2/index.html line 1113), as Session 1 does, and the breakpoint is unchanged). Every lock is live from the start and an incomplete press declines in words naming what is missing and the other button (`#dbGo` included, S2-07). Targets are 40 px under 640 px, including the §02 builder's "Absent" and "Gestured at" buttons (858811d, kept: the learner run had measured them at 33 px). Reveal tables stack under 600 px (S2-20); the copy buttons no longer sit on the prompt text (S2-21); the closing check takes a textarea (S2-24); the three older SVG charts keep their natural size in a marked sideways-scroll box (S2-23, P6 D6 item 2).
5. **S2-01.** The report's lines 3 and 6 are read against the assignment the learner locked (go-ahead or stop-and-ask wording); on the show path, where the builder's key stands in, the wording is neutral.
6. **S2-13.** The section 107 strip reads pass, fail, not reached, not reached: the text check fails, so applicability is never reached. The Pub. 590-B strip stops after existence and text, because what fails is the sentence's claim about what kind of authority it is.
7. **Log row C (C2-04)** is "? open · guidance unread" on Case 2 and in Session 2's copy, with the legend, the key label and the pick feedback to match. D stays the planted error; the feedback says open is not wrong.
8. **Case 2 minutes (C2-07).** Chips reprinted at the measured figures 4, 5, 9, 10, 2, 2 (32; was 3, 7, 5, 6, 3, 1 = 25), header 32 minutes. Measured 29.7. Each task now states its time.
9. **Appendix terms (V-12), this editor.** Session 2 had none. Nine rows, each tagged with its section, now sit under "Appendix terms" in the glossary card, in the `.apxonly` block Session 3 uses: hidden at "core only" (the load state), shown in the Case facts panel's Terms tab once an appendix depth is chosen. Each row paraphrases the appendix's own sentence: greedy and sampling (B1), probability as a measure of ignorance (B2), temperature (B4), forward pass (B5), zero-, one- and few-shot (B6), the interview rewrite (B7), cost per task (B8), underspecified and specified but unverifiable (B9), template (B10). B3's Persona-Task-Context-Format is already a core term. The rows carry no chips, as on Session 3; the claims they paraphrase keep their chips in the sections. The heading still says "the twelve terms this session adds".
10. **Baseline minutes (C-13), this editor.** The sub-heading reads "Your baseline minutes: write them down now", the name Session 0.1 uses ("your baseline minutes from section 09"); the run sheet quotes it. The section title "Final Project Part 1 and Your Baseline" is unchanged: it is printed in the budget table, the outline and the notes.
11. **Source records after the bridge rebuild (S2-19 continued), this editor.** Three records still described the retired bridge: `src-pricing` (a blended price, the five-to-one ratio and three rates "in the retrieval bridge"), `src-models` ("§00, the 1M-token window and the size of a token") and `src-context-windows` (`recheck_before: every teaching of session-2 s0, the retrieval bridge`, and "the 1M-token ceiling"). Each now names what Session 2 prints: the three rates in the B8 estimator, the B4 pinned-snapshot line, the B4 "rest of the window" line. `src-kalai` now says what bridge item 2 restates (a confident tone is the output of the scoring rule), not "the two scoring rules". No date moved. Footers, DATA-PULL.md, the unsourced list and the case inventory regenerated.
12. **One feedback string, this editor:** "This is your approval points being honoured" now reads "These are your approval points being honoured".
13. **Left as is, this editor.** Case 2 section 4's account of the model's slip names the "For both of you" flag. A learner reaches it after section 3's flag task, so it is a later section discussing an earlier key, not a reveal before a commit; P7 checked reveal order and did not flag it. `claude-output-input-ratio` and `claude-context-window` keep session-2 in `applies_to` though the page no longer prints them: the run sheet's facts card (19 records) and its corrections register still use them.
14. **Task count.** Session 2 keeps 22 task roots against PEDAGOGY 4's 13 to 15, under instructor answer 3.

## Legal, tax and regulatory sentences changed

1. **Case 2, log row C and everything that reads it** (Case 2 and Session 2's copy of the deliverable). Mark "✓ Y" became "? open · guidance unread". Legend: "'? open' means the row rests on a text nobody has read yet (for B the two sections, for C the Illinois Department of Revenue guidance), so the row is neither." "How much to open": "Rows B and C are open: B's two sections have not been read, and C waits on the Illinois Department of Revenue guidance. The email does not go until both are read." Commit key, label "Matches the file" became "Open", ending "it names Internal Revenue Code section 408 without naming a conversion, so the log holds C open." Pick feedback for C, both pages: "the statute it cites names section 408, not a conversion, so C stays open until the Department of Revenue guidance is read. Open is not wrong: the planted error is D." Session 2 `sCase` key: "C matches the case file and is open too: the Illinois statute, read on 2026-12-08, names section 408 and not a conversion, so the last step rests on Department of Revenue guidance nobody has read yet." Relied on: `browser-read-results.md` B13 (2026-12-08), 35 ILCS 5/203(a)(2)(F): "(F) An amount equal to all amounts included in such total pursuant to the provisions of Sections 402(a), 402(c), 403(a), 403(b), 406(a), 407(a), and 408 of the Internal Revenue Code, or included in such total as distributions under the provisions of any retirement or disability plan for employees of any governmental agency or unit, or retirement payments to retired partners ...", and its caveat: "the subparagraph names IRC 408 but not 408A; the Roth-conversion subtraction rests on Illinois Department of Revenue guidance treating conversion income as IRC 408 income (tax.illinois.gov not read here)."
2. **Case 2, the pack note:** "...is safe to reuse for D. Its line 'A holds. B holds. C holds.' is the check as the advisor first recorded it; the log in section 3 now holds B and C open." Relied on: `SOURCES.md` `src-td10001`, audit 2026-11-14 (govinfo text read): "(iv) Employees born in 1951 through 1958 ... the applicable age is age 73; (v) [Reserved] (vi) Employees born after 1959 ... the applicable age is age 75", and B13 as in 1.
3. **Session 2 §05, the SECURE 2.0 §107 triage item:** "The age belongs to an earlier birth cohort, which makes this the nearest of the four to type 03: the age is right for people born in earlier years." and "Reading the section's birth-year line is the text check, and it fails: the section gives 73 to an earlier cohort. Applicability is never reached." (was "Only reading the birth-year line catches it."). Relied on: `SOURCES.md` `src-secure2-107`, audit 2026-12-08 (govinfo text of Pub. L. 117-328): "(I) In the case of an individual who attains age 72 after December 31, 2022, and age 73 before January 1, 2033, the applicable age is 73. (II) In the case of an individual who attains age 74 after December 31, 2032, the applicable age is 75."; and T.D. 10001 as in 2.
4. **Session 2 §05, the Pub. 590-B triage item:** added "and that is the question to settle for a publication or a form instruction"; "It is an IRS instruction, not law." is unchanged. No new legal proposition: it rests on the page's own glossary row ("An IRS publication or form instruction is guidance about the law, not the law").
5. **Session 2 §05 prose (S2-14):** "Retirement planning adds a third and a fourth: an age the Code has since amended, so that an older answer fits an earlier birth cohort, and guidance that is cited as if it were law." A repeated phrase was removed; nothing of substance changed.
6. **Session 2 B9 item 6, key B feedback (S2-10):** reworded to argue from verifiability. The Rev. Proc. 2022-32 sentence is unchanged ("Rev. Proc. 2022-32 lets an estate that was not required to file elect portability late, on a complete Form 706 filed on or before the fifth anniversary of death"), resting on FACTS `portability-late-election`: "An estate not required to file under IRC 6018(a) may elect portability on a complete Form 706 filed on or before the fifth anniversary of death (superseding Rev. Proc. 2017-34's second anniversary)".
7. **Session 2 §04 report, the line where the model rewrote B's authority:** the fixed sentence "Your assignment said to stop and ask." was dropped (S2-01 now says it only when the learner's assignment did). The authority string "IRC §402A(c)(4) and §408A(d)(6)(B)(iii)" is the capture's, unchanged.
8. This editor changed no legal, tax or regulatory sentence. The appendix-term rows and the baseline sub-heading carry no legal content. Statements B and C stay open and are not resolved here.

## Minutes (Decision 1)

Measured in headless Chromium at 1280 x 800 from `file://` URLs: visible words outside closed details at load, at 200 words a minute, plus each task's stated time on the page. Before is 959e338; at 959e338 many tasks stated no time on the page, so the before column undercounts (the P7 reviewer, adding the notes' task times, had the core at about 75).

| Section | Words before | Words after | Stated task minutes after | Measured before | Measured after | Chip before | Chip after |
|---|---|---|---|---|---|---|---|
| §00 `s0` bridge | 532 | 598 | 2 | 2.7 | 5.0 | 7 | 7 |
| §01 `sCase` | 342 | 342 | 8 | 1.7 | 9.7 | 10 | 10 |
| §02 `s6b` | 847 | 599 | 5 | 9.2 | 8.0 | 9 | 8 |
| §03 `s9` | 357 | 327 | 3 | 2.8 | 4.6 | 5 | 5 |
| §04 `sDel` | 702 | 598 | 4 | 3.5 | 7.0 | 8 | 7 |
| §05 `s10` | 801 | 597 | 3 | 5.0 | 6.0 | 6 | 6 |
| §06 `s12d` | 468 | 186 | 14 | 17.3 | 14.9 | 15 | 15 |
| §07 `s12` | 699 | 283 | 1.5 | 3.5 | 2.9 | 3 | 3 |
| **Core** | | | | **45.7** | **58.1** | **63** | **61** |
| B1 `s1` | 528 | 548 | 4 | 5.6 | 6.7 | 16 | 7 |
| B2 `s2` | 578 | 598 | 4 | 2.9 | 7.0 | 15 | 7 |
| B3 `s6` | 682 | 684 | 2 | 3.4 | 5.4 | 6 | 6 |
| B4 `s3` | 517 | 558 | 1 | 2.6 | 3.8 | 5 | 4 |
| B5 `s4` | 504 | 553 | 1 | 2.5 | 3.8 | 16 | 4 |
| B6 `sZ` | 334 | 345 | 1 | 1.7 | 2.7 | 5 | 3 |
| B7 `s8` | 558 | 554 | 2.7 | 5.5 | 5.4 | 5 | 6 |
| B8 `s5` | 1190 | 1230 | 1.25 | 7.2 | 7.4 | 6 | 8 |
| B9 `s7` | 562 | 574 | 5 | 4.8 | 7.9 | 5 | 8 |
| B10 `s11` | 628 | 630 | 2 | 3.1 | 5.2 | 5 | 6 |
| **Appendix** | | | | **39.3** | **55.3** | **84** | **59** |
| Case 2 brief | 538 | 538 | 1.25 | 3.9 | 3.9 | 3 | 4 |
| Case 2 commit | 368 | 367 | 3 | 1.8 | 4.8 | 7 | 5 |
| Case 2 deliverable | 1421 | 1432 | 1.5 | 8.6 | 8.7 | 5 | 9 |
| Case 2 built | 1696 | 1654 | 1 | 9.5 | 9.3 | 6 | 10 |
| Case 2 check | 149 | 160 | 1 | 0.7 | 1.8 | 3 | 2 |
| Case 2 next | 131 | 140 | 0.5 | 1.2 | 1.2 | 1 | 2 |
| **Case 2** | | | | **25.8** | **29.7** | **25** | **32** |

Printed totals now: Session 2 core 61, appendix 59, allocation 120, break 10, reserve 15 (budget table, outline meter, run sheet); the reading card for Session 3 "three items, about 36 minutes"; Case 2 header 32 and the run sheet's "the page prints 32". The hub prints no minutes for Session 2 or Case 2, so nothing there changes.

## Cross-pass

- Bridge anchors (Session 1 core at 959e338): item 1 on `#s2` (§02), "You just did what the model does: pick one word at a time, never revising an earlier one."; item 2 on `#s9` (§03), "Confident tone is not a claim about confidence. It is the output of the scoring rule."; item 3 on `#s13` (§04), "Swapping names for codes is pseudonymizing, and the file is still client data while the key exists."; item 4 on `#s14b` (§05), the scope table's rows "Every new conversation on your account" (custom instructions) and "That project only" (project instructions).
- Session 3's bridge (at 959e338) rests on Session 2's `#s10` four checks in order and `#s9` steps 2, 4 and 6 under "Yours", and refers to Session 2's section 07. All three are still in Session 2's core, unchanged in substance. Nothing it rests on was removed.
- Closing pointer: "Next: Session 3, Gathering and Documenting Client Information, opens with four retrieval questions and then Case 3: the Coles' annual review, written up by a note-taker as CRM tasks and a follow-up email. It then measures how often a model is still wrong when it reads documents you handed it." That is Session 3's title, its `#s1` bridge and its `#sCase` at 959e338.
- Opening: Session 2's first section title and the case section title are unchanged ("Retrieval bridge: Session 1"; "The Roth Conversion Email and Its Four Citations"). The bridge is now multiple choice and the objective's §03 wording changed (S2-15).

## Open items

1. **Statement B.** "Will you, or someone at a terminal, read IRC §408A(d)(3) and §402A(c)(4) against statement B, so that log row B can move from '? open' to Y or N? Until then both pages show B as [UNVERIFIED, needs source]."
2. **Statement C.** "Will you read the Illinois Department of Revenue guidance that applies 35 ILCS 5/203(a)(2)(F) to Roth conversion income, and add it as a SOURCES record, so that log row C can close?"
3. **Captures e2 and e3.** "Can the two captures be re-run with the class API key on the corrected pack (1951 through 1958) before the term, or should Case 2 keep showing them as recorded with its note that they await a re-run?"
4. **T7 baseline.** "May the coordinator re-record Session 2's editorial baseline (classifier 0 / 8 against the recorded 2 / 15) under your standing instruction?"
5. **Core 61.** "Session 2's core prints 61 minutes, one over PEDAGOGY's hour, and measures 58.1. Accept 61, or take one minute off a chip (for example §00 from 7 to 6, which measures 5.0)?"
6. **C2-14 (P1, still open).** "Case 2's footer note says the email was captured 'through the Claude Code command line', and the tier paragraph names Haiku 5.5 and Opus 5.5 with no chip of their own. Accept as is (the tier table carries the chips), or chip the product names?"
7. **E-07.** "Session 2's top-bar label reads 'BUS ADM X433.4 · Session 2' and is not a link; the hub link is in the footer (P6 D1). Is the footer link enough, or should the top-bar label link to the hub on every lesson?"
8. **One device for appendix terms (V-12).** "Session 2 and Session 3 now carry an 'Appendix terms' block, each row tagged with its section; Session 1 still lists its thirty appendix terms in section lines. Should Session 1 move to the block too?" (Session 1 is outside this pass.)
9. **For the closing pass:** F-03 (Session 3 C1 against Session 1 A3) is not on these pages.

## Proposed register rows

| id | phase | description | file:line | severity | owner | status |
|---|---|---|---|---|---|---|
| | overhaul Pass I | **Case 2 statement B unread.** Log row B rests on IRC §408A(d)(3) and §402A(c)(4), which nobody has read against the statement; Case 2 and Session 2's copy show it "? open" and `[UNVERIFIED, needs source]`. What would close it: read both sections at a terminal, record the quotation in SOURCES.md, then set the row. | `cases/case-2.html` log row B; `session-2/index.html` `sCase` key | 2 | instructor | open |
| | overhaul Pass I | **Case 2 statement C waits on Illinois guidance.** 35 ILCS 5/203(a)(2)(F) names IRC 408 and not 408A (browser-read-results B13); the conversion subtraction rests on Illinois Department of Revenue guidance nobody has read. What would close it: read the IDOR publication, add a SOURCES record, then decide whether row C becomes Y. | `cases/case-2.html` log row C | 2 | instructor | open |
| | overhaul Pass I | **Captures e2 and e3 carry the pack's old cohort wording.** They ran on "1951 to 1959"; the pack now reads "1951 through 1958". What would close it: re-run both with `scripts/recapture.mjs` and relabel. Needs the class API key. | `cases/case-2.html` `#built` | 3 | instructor | open |
| | overhaul Pass I | **Session 2 editorial baseline.** `test-editorial-regions` T7 reads the classifier at 0 / 8 against the recorded 2 / 15 after the page's em dashes fell. What would close it: re-record the baseline under the standing instruction. | `scripts/editorial-baseline.json` (session-2) | 3 | coordinator | open |
| | overhaul Pass I | **Session 2 core prints 61, one over the hour.** Measured 58.1. What would close it: the instructor accepts 61 or names the chip to lower. | `session-2/index.html` budget table | 3 | instructor | open |
| | overhaul Pass I | **C2-14 (P1): product and model names without chips in Case 2's footer note and tier paragraph.** What would close it: accept, or chip "Claude Code" and the model names. | `cases/case-2.html` footer note, `#built` tier paragraph | 3 | instructor | open |

## Proposed term-start checklist items

1. **Session 2 and Case 2, statements B and C (section D, one sitting at a browser and a terminal).** Read IRC §408A(d)(3) and §402A(c)(4) against statement B, and the Illinois Department of Revenue guidance on conversion income under 35 ILCS 5/203(a)(2)(F) against statement C; record each quotation in SOURCES.md and set log rows B and C on Case 2 (Session 2's copy regenerates from it).
2. **Case 2 captures (week before Session 2).** Re-run e2 and e3 on the corrected pack with `scripts/recapture.mjs`, relabel the model id and date, and drop the "await a re-run" lines on Case 2 once both are current.
3. **Session 2 rates (week before Session 2).** `node scripts/verify-facts.mjs --as-of <session date> --session 2`; if a Claude price moved, the B8 estimator's three rates (`ROUTINE`, `FRONT`, `TOP`) and `src-pricing`'s session-2 figures move with it.

## Checks at the end of the pass

Gate: as above (T7 the only red). Learner run in headless Chromium at 1280 x 800 and 390 x 844, every task on the right, wrong and show paths: Session 2 1,126 checks and Case 2 109 checks, 0 failures; no console or page error, nothing in browser storage or cookies, no request beyond Google Fonts, no page overflow, no unmarked sideways scroller, targets of 40 px or more under 640 px, keys only after the lock with the learner's answer beside them, no outline check or cue from a show path or Shift+U, every control reachable by keyboard with a visible focus ring. The appendix-terms block was checked on its own at both widths: hidden at load, nine rows shown in the Terms tab once a depth is chosen, no overflow, no error.
