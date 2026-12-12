## Pass RW1: walkthrough fixes for Session 0.1 and Case 1 (head 0c9fafa plus the records commit; full gate green, no red)

Work list: the Session 0.1 and Case 1 findings of the solo learner walkthrough, `findings/P9-walk-A.md` (WA-02, WA-03, WA-05, WA-10 for Session 0.1, WA-13, WA-14, WA-15, WA-16 and WA-17); the two Pass RH residuals in `findings/P9-verify-RH.md` (RH-V01 on the pages, RH-V02 in Pass RH's records); and RD-07 in `findings/P9-verify-RD.md`. Not touched: WA-01, WA-04, WA-08, WA-09, WA-11, WA-12 and Session 1's half of WA-10 (Pass RW2); WA-06, WA-07 and WA-18 (the instructor's; the WA-18 question touches Case 1 and is copied below). Every finding was re-checked against the file at 0237969 before it was acted on, and each reproduced. Session 1 changed only through its generated DELIVERABLE fence.

Where the commits are. `overhaul/pass-RW1` was created at 0237969 in `.claude/worktrees/wf_4aae1d20-061-2`. The editor stopped at the usage limit twice. Each time the in-flight edits were committed as a WIP, and the next editor checked the branch out in a new worktree with `--ignore-other-worktrees`, as the brief allows, without entering the old one, and reviewed the WIP line by line before keeping it: first in `.claude/worktrees/wf_daa0ef0c-b84-1`, then in `.claude/worktrees/wf_d152d3bb-4b0-1`, where this file was written. `git worktree list` shows all three holding the branch.

| Commit | Item |
|---|---|
| 457994d | WA-02: Case 1's check log cites the intake pack's own sections; Session 1's copy and the case-fact inventory regenerated |
| d267ea8 | WA-03 and WA-13: Case 1's readme lead-in and readme lines follow PEDAGOGY 1.13; the plan and the API rate told apart; `SOURCES.md` and its generated files |
| c6520c7 | WIP (WA-05 in flight), reviewed and kept in bb4ac4c |
| bb4ac4c | WA-05 and WA-14: Case 1 section 6 says only what Session 1 does; the Ruth note ends with its verdict |
| 7c4c059 | WA-10 (Session 0.1), WA-15, WA-16, WA-17, RH-V01: legend, project name, incognito note, vocabulary note, section 11 on the short path |
| 74c6a8d | WIP (RH-V01 and RH-V02 corrections in Pass RH's records), reviewed and kept in cb8b0ca |
| cb8b0ca | RH-V02 finished in Pass RH's records |
| 0c9fafa | RD-07; WA-10 legend in the Sources tab's words; WA-16 memory chip |
| (records) | this file, `pass-RW1-progress.md`, and the Session 0.1 notes' measured sum (80.3 to 80.4) |

### Judgment calls

1. **WA-02, what the log cites.** Of the finding's three options (the pack's section, a Case facts heading, or re-lettering the pack to CASE.md's parts), the pack's own letter and a short form of its heading ("D. Balance sheet" for "D. BALANCE SHEET, 31 December 2026"). The pack is on the same page, outside every gate, and the flag task's "Open the intake pack" button opens it; the readme's VERIFICATION STEPS already say "against section E" and "with section F". Case facts headings carry no letters, so "E." could not be looked up there. Re-lettering the pack would change the text the model was given in every capture. Each row's mapping was checked against the pack's text. The source lines of sections 1 and 2 name "the intake pack in section 4" rather than "the Case facts panel" the finding suggested, for the same reason.
2. **WA-03 and WA-13, where the sourced sentences sit.** The readme is authored page prose (Phase 7, ede4e9d; no capture date or hash of its own; its source line labels it synthetic), so it was edited directly. A chip cannot sit inside the copyable `<pre>`, so the regulatory sentences, each chipped to its record, are in the lead-in beside it, and the readme's own lines carry only the frame: the Pro plan is for this synthetic case; real client information goes only into the tool and plan the firm's written policy allows; the firm's policy decides before the vendor's terms; pseudonymized data is still client data while the key exists.
3. **WA-03, the finding's personal-plan sentence not used.** "A personal plan sits outside the firm's oversight of its service providers (Regulation S-P) and outside its books and records (Rule 204-2)" matches no recorded quotation. FACTS `ai-policy-requirement` says that compliance policies, Regulation S-P and Rule 204-2 recordkeeping govern AI use; `src-regsp` that the firm's policies must require oversight of service providers; `src-advisers-204-2` what paragraph (a)(7) keeps. The lead-in says those three things, applies the oversight rule to "an AI vendor under contract" as an M reading (as Session 5 and Session 4's glossary do), and leaves the personal-plan sentence to the instructor (question 1). The Session 1 notes (line 172) hold it as teaching, not as a recorded quotation.
4. **WA-13 (b), the per-token sentence.** The finding's wording ("The captures ran through the developer interface, billed per token at the rates below") states a billing route no record holds: the readme says the captures came from the Claude Code command line, and how that run was billed is not recorded. The lead-in says instead that $2 / $10 per million tokens is the API rate (H, `claude-api-price-sonnet-5-5`), defines the API inline, and says the page uses that rate to estimate what the drafts cost, as the tier table above it in section 4 does ("the two drafts together cost about ten cents or less on any tier"). On Pro you pay the subscription, not by the token, within the plan's usage limits (H, `claude-plans`, whose record states each plan's usage as a multiple of Pro's). Question 4 asks the instructor for the billing route.
5. **WA-05, which side moves.** Of the two options (give Session 1 a step that takes the line, or make Case 1 say only what Session 1 does), the second: Session 1 outside its generated fence is Pass RW2's page, and its closing check does not ask for the line, so the finding's sample "Keep your line for its closing check" would be a new promise of the same kind. The notes say Session 1 does not ask for the line; the Session 1 notes tell the instructor it can be taken up in the room by choice (open item 6).
6. **WA-14, the verdict.** The finding's first reading: the statement passes, because Task A asks for "one short clause on why it changes the plan", the check log marks the row as a match, and section 4's check 4 found nothing that referred to anything the pack does not hold. The other reading, a breach of standing line 3 ("The file draws no conclusion, and neither do you"), is the instructor's to choose (question 3); it would add a second flagged row to the log, and the flag task's scoring reads one.
7. **WA-15, no rename step.** The finding's option was to name the project with the rule, test, then rename it before adding instructions. The name stays: it agrees with the instructions step 5 saves ("Use only public or synthetic information. If a request contains anything that looks like real client information, say so and stop."), no record describes renaming a project, and no later page or note names the course project, so nothing downstream expects the old name. Notes line 36 says why the project carries this name.
8. **WA-16, a note rather than a control chat.** The finding offered a control (the same line in a regular chat with memory and chat search on, then a second regular chat) or saying plainly what the test does and does not show. Took the second, with a check that needs no new step: the chat history lists the regular chat and not the incognito one (H, `src-claude-incognito`, whose scope reads "not saved to chat history or to memory"). A control chat would add steps and minutes to the timed core and would turn on settings section 08 sets later. The note opens only on the learner's own cue click, so it is outside the measured core. Its memory clause carries `src-memory` (H) since 0c9fafa.
9. **WA-17, one pair.** Added only custom instructions and memory. The walkthrough run's two misses were project for custom instructions, which already had a note, and custom instructions for memory. No other run shows a confusable pair.
10. **WA-10, the legend's words.** First a short paraphrase (7c4c059), then the Sources tab's own legend, word for word (0c9fafa), so the two places cannot disagree. The samples are `.lgd` spans in page CSS outside the `STYLE` fence: a `.conf` chip without a source fails validator V4, and a sample is not a citation. The line adds about 53 words to section 00 (below); a fold would hide the legend the finding asks to see in the flow.
11. **RD-07, the wording.** "Every question with a key also has ..." rather than naming the two tasks without one: it stays true if a task is added, and the two (section 00 Task 1, the plan menu; section 09, the baseline) ask for the learner's own facts, which have no key (D-286).
12. **RH-V01 and RH-V02, another pass's records corrected in place.** The brief allows the two Pass RH files for RH-V02. Each corrected sentence keeps a dated note of what it said, in Pass RH's own style, so a reader of the merged history sees both.

### Legal, tax and regulatory sentences changed

All in `cases/case-1.html` section 4, in the lead-in beside the workflow's readme (`#built`, second paragraph). Each matches or cuts back a recorded quotation and carries that record's chip.

1. "The firm's compliance policies, Regulation S-P and Rule 204-2 recordkeeping govern AI use" (M, `src-secpri`, `data-fact="ai-policy-requirement"`). Relied on: FACTS `ai-policy-requirement` (M), "Advisers Act Rule 206(4)-7 compliance policies, Regulation S-P and Rule 204-2 recordkeeping govern AI use". Cut back: "Advisers Act Rule 206(4)-7" to "The firm's".
2. "Under Regulation S-P, the firm's written policies and procedures must be reasonably designed to require oversight of its service providers" (H, `src-regsp`, `data-fact="reg-sp-compliance"`). Relied on: `src-regsp` scope, "written policies and procedures reasonably designed to require oversight of service providers and to ensure they notify the covered institution "as soon as possible, but no later than 72 hours after becoming aware that a breach in security has occurred ..."", 248.30(a)(5)(i); FACTS `reg-sp-compliance` (H), "the firm's policies and procedures must be reasonably designed to ensure its service providers notify it ... (17 CFR 248.30(a)(5)(i))".
3. "and this page treats an AI vendor under contract as one" (M, `src-regsp`, applied). An application, labelled as one, as Session 5 ("this lesson treats an AI vendor under contract as one", `chip('src-regsp','M','applied')`) and Session 4's glossary ("This lesson treats an AI vendor under contract with the firm as one; whether a given vendor is one is a question for the firm's counsel") do.
4. "Rule 204-2 requires the firm to keep copies of the written communications it sends that relate to advice" (M, `src-advisers-204-2`, an authority record at M). Relied on: its scope, "Paragraph (a)(7): originals of written communications received and copies of those sent relating to any recommendation made or proposed or any advice given or proposed".

Records changed for them: `SOURCES.md` gains `used_for.case-1` on `src-regsp`, `src-secpri` and `src-advisers-204-2`, naming section 4; no other field touched; `last_verified` not written.

Course-rule sentences (PEDAGOGY 1.13), not legal claims, in the same paragraph and the readme: "Those are the vendor's terms, and they come second. Your firm's written policy decides first whether real client information goes into a tool at all, and on which plan."; "Pseudonymized data, with names swapped for codes, is still client data while the key that reverses it exists."; readme "Plan: Pro, $20 per month, for this synthetic case. For real client information, use only the tool and the plan your firm's written policy allows."; readme DATA-HANDLING NOTE "Real client information goes into this workflow only where your firm's written policy allows the tool and the plan. The firm's policy decides before the vendor's terms do." and "Pseudonymized data is still client data while the key that reverses it exists." Removed: "Before you paste anything real, check what your plan does with conversations." The retention sentence before them (M, `claude-consumer-retention`) is unchanged.

### Printed minute figures

Measured by the Decision 1 method in headless Chromium at 1280 x 900 (visible words outside closed panels at load, before any lock, at 200 a minute, plus the minutes each task and step list states), at 0237969 and at the head.

| Where | Prints now | Measured |
|---|---|---|
| `session-0.1/index.html`, section 00 chip | 9 min (kept) | 8.9 (8.6 at 0237969; 716 to 773 visible words, plus 5 minutes of stated tasks) |
| `session-0.1/index.html`, section 02 chip | 6 min (kept) | 6.5 (6.4 at 0237969; 289 to 290 words, plus 5 minutes) |
| `session-0.1/index.html`, the page | "This page takes about 80 minutes" (kept); the chips sum to 80 | 80.4 (80.1 at 0237969) |
| `session-0.1/index.html`, the short path | "If you have 56 minutes, not 80" (51 at 0237969, without section 11) | the nine sections' chips sum to 56 (9 + 7 + 6 + 8 + 6 + 4 + 7 + 5 + 4); they measure 56.1 (the eight at 0237969: 50.9) |
| `instructor-notes/session-0.1.md` 26 | "They sum to 80.4" (80.1 at 0237969, 80.3 at 7c4c059) | as the page |
| `instructor-notes/session-0.1.md` 28 | "a 56-minute path ... 9, 7, 6, 8, 6, 4, 7, 5 and 4" (51 and eight chips at 0237969) | as the page |
| `cases/case-1.html`, section 1 chip | 3 min (kept) | 2.5 before and after (369 to 368 words, plus "about 40 seconds") |
| `cases/case-1.html`, section 2 chip | 8 min (kept) | 7.9 before and after (384 to 379 words, plus 6 minutes) |
| `cases/case-1.html`, section 3 chip | 11 min (kept) | 10.6 before and after (1,316 words; the new note and the log's letters sit in the summary's closed panel) |
| `cases/case-1.html`, section 4 chip | 10 min (kept) | 9.3 (8.5 at 0237969; 1,294 to 1,460 visible words, plus 2 minutes) |
| `cases/case-1.html`, section 6 chip | 2 min (kept) | 1.6 before and after (161 to 172 words, plus "about 45 seconds") |
| `cases/case-1.html`, header | "About 36 minutes, then Session 1" (kept); the chips sum to 36 | 32.2 as loaded (31.4 at 0237969) |
| `instructor-notes/session-1.md`, Case 1 | "about 36 minutes (3, 8, 11, 10, 2 and 2 by section)" (kept) | as the page's chips |

Not a minute figure but printed: Case 1's readme summary now reads "1,759 words" (1,686 at 0237969, counted the same way).

### Gate

Full gate (`gate-any.sh` with `verify-browser.mjs`) at 0c9fafa plus this file, the progress file and the notes line: every check green, with no red at all, so no T7 red to report. `test-editorial-regions`: 9 passed; T7 reproduces the recorded baseline exactly (classifier figures: Session 0.1 0 literal and 0 entity, Session 1 1 literal and 41 entity, as at 0237969). `test-outline.mjs`: 95 PASS, 0 FAIL, "outline and earned checks behave as checkpoint 3 asks" (not edited: this pass changed text, notes and one swap note, and no control a step drives). `verify-browser.mjs`: 168 PASS, 0 failures. `docs/next-term/checks.mjs`: 0 failures. `verify-stamps`: 0 stale. `build-changelog.py --check`: the page matches `CHANGELOG.md`. The fast gate was green at 0237969 before the first edit and before each of this session's two page and record commits (cb8b0ca, 0c9fafa); the two WIP commits were not gated when made, and the full gate above covers every commit on the branch.

### Learner run

Headless Chromium (Playwright, `chromium.launch()` with no options), the pages from `file://` in this worktree, at 1280 x 800 and 390 x 844: real pointer clicks and key presses on every button, with the vocabulary menus set by Playwright's `selectOption` and the one-line box by `fill`. Harnesses in the scratch folder: `r3/chk-s01.js` (Session 0.1, 38 runs) and `r3/chk-c1.js` (Case 1 and Session 1's copy, 26 runs). In every run: no console error, page error, storage write (local, session, cookie or IndexedDB), scripted click on a commit control, request beyond Google Fonts, or page-level horizontal overflow.

| Page | Paths | Result |
|---|---|---|
| Session 0.1, section 00 | load | The legend line reads as the Sources tab's legend, and opening Case facts > Sources shows the same words. The three samples look like chips (H 33 x 18, M 36 x 18, L 30 x 18) and are not `.conf`. The opening list and the short path read as changed. |
| Session 0.1, t-project | right, both wrong, show | Right: "Right." with "Correct answer, and yours", outline 1/1. Wrong (A, C): the option's own feedback, the key labelled beside it, 1/1. Show: "Key shown. No answer was locked.", 0/1, and a later click on an option changes nothing. Step 3 reads as changed. At 390 every option and the show button are 40 px or taller. |
| Session 0.1, t-incognito and its cue | right, both wrong, show; both cue buttons | As t-project, 1/1 or 0/1. "The regular chat did not know the code word" opens its note with two chips (`src-memory` and `src-claude-incognito`, both resolving to footer entries); "It knew it" closes it and opens its own note. Either button turns the section's cue green (the reader's own report) and earns no outline check. At 390 the two buttons are 277 x 44 and 81 x 40. |
| Session 0.1, t-vocab | the walkthrough's picks, all right, the ci/mm pair reversed, the pj/ci pair reversed, show, three picks then show, empty, five of twelve | Walkthrough picks: "10 of 12", both notes (project and custom instructions; custom instructions and memory), 1/1. All right: "12 of 12", no note. Each reversed pair opens only its note. Show: "Key shown. No term was chosen.", no note, 0/1. Three then show: "Key shown. 3 of 12 were chosen, and 3 of those match the key.", no note, 0/1. Empty: "Nothing chosen yet. Choose all twelve first, or use the other button to see the key without answering.", 0/1. Five: "5 of 12 chosen. Choose the other 7 first, ...", 0/1. |
| Session 0.1, Shift+U | two presses | "Every key shown"; the second press changes nothing; nothing earned; both predictions marked as shown without an answer; the incognito note and every swap note stay closed. |
| Case 1, flag task | right (statement 3), four wrong (1, 4, 5, 11), Ruth alone, none, the key plus one, show | Right: "You caught it." Wrong: "You passed it.", the subtraction note, statements 1 and 5 "Checked against the intake pack (D. Balance sheet): it matches" and "(A. Household; C. Income; D. Balance sheet)", statement 4 the Ruth note ending "The statement still passes: ... Flag an inference only when it states, as fact, something the pack does not hold.", statement 11 the recompute note. None: "A clean page was a legal answer and the wrong one." Show: "The advisor's check flagged 1 of 12" and no "You" column. The log's header reads "Statement in the draft · Intake pack · Result" (plus "You" after a lock); its note reads as changed; at 390 each cell is labelled "Intake pack: "; the note's link lands on section 4. Sections 4 and 5 open after the lock or the show, and both buttons close. |
| Case 1, the pack | "Open the intake pack" before any lock | The pack opens and takes focus; sections A to H are all there. |
| Case 1, t-next | empty, too short, written with the box ticked and unticked, show | Label "One line to keep · about 45 seconds"; the lead and the line under the panel read as changed. Empty: "Nothing written yet. Write one line first, or use the other button ...". Two letters: "Too short to compare yet. ...". Written: the first note; ticked: the second; unticked: the first again; the tick row is 49 px tall at 390; afterwards the box is read-only and both buttons closed. Show: "Key shown without an answer" with the Cole example; typing and pressing the lock afterwards changes nothing; no cue. |
| Case 1, readme | before and after the flag show; Copy | Hidden before, shown after; the summary reads "1,759 words"; Copy reports "Copied readme.txt." Each of section 4's 11 chips resolves to a footer entry. |
| Case 1, Shift+U | two presses | One-way; the flag task and t-next show their shown-key states; no "You" column; nothing earned. |
| Session 1, the generated copy | load | The note and its link (`../cases/case-1.html#built`) and the "Intake pack" header are there; no overflow at either width (Session 1's copy has no 390 cell label, at 0237969 or now). |

Read again as a solo learner, in page order, every changed sentence on both pages. One wording left as it is: the readme's SETUP step 4 says "Remove what the DATA-HANDLING NOTE says to remove", and the note now says "remove or pseudonymize"; pseudonymizing is a way of removing the identifiers the note lists, and step 4 points to the note.

### Instructor questions

1. **Case 1's readme and a personal plan (WA-03, walkthrough question 3, copied).** "Case 1's model readme: may it describe real, pseudonymized use on a personal Pro plan? Or should it carry the sentence in your Session 1 notes (line 172): that a personal account is untenable for client work because of Reg S-P, Rule 204-2 and firm policy (WA-03)?" Evidence: the readme now says "Plan: Pro, $20 per month, for this synthetic case. For real client information, use only the tool and the plan your firm's written policy allows." and its DATA-HANDLING NOTE opens "Real client information goes into this workflow only where your firm's written policy allows the tool and the plan." The notes line 172 reads "What makes a personal account untenable for client work is the set of rules that follow client information wherever it goes: the Regulation S-P safeguards, Rule 204-2 recordkeeping and the firm's own policy (FACTS:ai-policy-requirement, FACTS:reg-sp-compliance)." Neither FACTS entry says anything about a personal plan, so the page does not either (judgment call 3).
2. **The repeated commitment (WA-18, walkthrough question 5, copied; it touches Case 1).** "The repeated commitment (Case 1 section 2 and Session 1 section 01): may Session 1 add an "answer again from memory, or show the key" line for learners who did Case 1 first (WA-18)?" Evidence: Case 1 section 6 now says "Nothing you enter here is carried over, so your answers to section 2 can change when Session 1 asks again." Session 1 section 01 says nothing to a learner who has seen the key (walkthrough: `session-1` 1662 to 1690). If yes, the line is Session 1's.
3. **The Ruth statement (WA-14).** The page now says statement 4 passes: Task A asked for "one short clause on why it changes the plan", and "Would fall on the household" is that clause. Do you read it instead as a breach of standing line 3, "The file draws no conclusion, and neither do you"? If so, the check log should flag it, the flag task would have two keyed rows, and the Ruth note would change.
4. **How the captures were billed (WA-13).** The readme says "The captures on the case page came from the Claude Code command line with the same model id on 2026-10-12". Were they billed through the API at the per-token rates? If you know, the lead-in can say so; it now says only that the page uses the API rate to estimate what the drafts cost.

### Open items

1. **Session 1's own source line (Pass RW2).** Outside the DELIVERABLE fence, `session-1/index.html` 1785 still reads "Every fact above is in the Cole case file (Parts A, C, F, G and H), synthetic by construction." The fence above it now cites the intake pack's sections and links to it (`../cases/case-1.html#built`); the line should say the same.
2. **CASE.md part citations on other pages.** The check logs of Case 5 and Session 5 cite "Part F.1", "Part F.2", "Part C.1" and "Part C.4" (`cases/case-5.html` 1598 to 1607, `session-5/index.html` 3358 to 3365); `grep -c 'Part [A-L]\.[0-9]'` also finds 6 on Case 2, 2 on Case 4 and 4 on Session 2. Whether each page lets a learner open what it cites (WA-02's question) was not checked here.
3. **Merge with Pass RW2.** Both passes touch `instructor-notes/session-1.md` (this pass one sentence, bb4ac4c) and this pass regenerated Session 1's DELIVERABLE fence (457994d). After the merge, run `scripts/inject-deliverable.mjs --check` and the gate. If Pass RW2 changed which setup section Session 1's bridge sends a wrong pick to, or the reading card's place, re-derive the 56-minute path (notes line 28; Pass RH checklist item 1).
4. **RD-07's register row.** The finding asked for a row; the page sentence is fixed (0c9fafa), so no row is needed unless the integrator wants the history.
5. **Case 1's glossary.** About 24 terms have no glossary (DW-234, registered; the walkthrough did not report it again).
6. **Session 1 and the one line (WA-05's other option).** Session 1 does not take the line Case 1 section 6 asks for. If the instructor wants it taken, Session 1's closing check is the place, and Case 1's two notes would change back.

### Proposed register rows

| id | phase | description | file:line | severity | owner | status |
|---|---|---|---|---|---|---|
| | semester overhaul Pass RW1, 2026-12-12 | **Session 1's source line under the generated check log cites CASE.md parts.** "Every fact above is in the Cole case file (Parts A, C, F, G and H)" sits outside the DELIVERABLE fence; the fence now cites the intake pack's lettered sections and links to the pack in Case 1 section 4. Name the pack there too. | `session-1/index.html` 1785 | low | Claude Code | open |
| | semester overhaul Pass RW1, 2026-12-12 | **Check logs on other pages cite CASE.md part numbers.** Case 5 and Session 5 ("Part F.1", "Part F.2", "Part C.1", "Part C.4"), and Case 2, Case 4 and Session 2, cite parts a learner may not be able to open (WA-02's pattern on Case 1). Check each page; cite what the learner can open. | `cases/case-5.html` 1598 to 1607; `session-5/index.html` 3358 to 3365; Case 2, Case 4, Session 2 by `grep 'Part [A-L]\.[0-9]'` | low | Claude Code | open |
| | semester overhaul Pass RW1, 2026-12-12 | **Case 1's readme and a personal plan.** Whether the model readme should say that a personal account is untenable for client work (Session 1 notes line 172) needs a recorded quotation or the instructor's wording (hand-back question 1). | `cases/case-1.html` `#built` lead-in and `#preReadme` | low | instructor | open |
| | semester overhaul Pass RW1, 2026-12-12 | **The Ruth statement's verdict.** Case 1 now says statement 4 passes (Task A asked for the clause); the instructor may read it as a breach of standing line 3 and want it flagged in the log (hand-back question 3). | `cases/case-1.html` check log row 4 and the flag script's Ruth branch | low | instructor | open |

The WA-18 line on Session 1 (question 2) is Session 1's; if Pass RW2's hand-back does not propose its row, add one with the instructor as owner.

### Proposed term-start checklist items

1. **Week before, in a consumer account: section 02's prediction.** Create a project named "Synthetic data only: stop if anything looks real", leave the instructions empty, and ask in it "What rule applies to this chat?". Claude should state no project rule, as the prediction's key says (`src-claude-projects`). If it states the name's rule, the prediction, its key and the step list change.
2. **Week before, in a consumer account: section 07's history check.** Run section 07's steps 1 to 5, then open the chat history: the regular chat from step 5 should be listed and the incognito chat not, as the note under "The regular chat did not know the code word" says (`src-claude-incognito`).

### Drafted DECISIONS entries (ids to be assigned)

| id | phase | options considered | choice | reason | reversibility |
|---|---|---|---|---|---|
| D-? | Semester overhaul Pass RW1, 2026-12-11 | what Case 1's check log cites (WA-02): (a) the intake pack's letter and a short form of its heading; (b) a Case facts heading; (c) re-letter the pack to CASE.md's parts | (a) | the pack is on the page, ungated, opened by the flag task, and the readme already cites "section E" and "section F"; Case facts headings have no letters; (c) would change the text every capture was given | high |
| D-? | Semester overhaul Pass RW1, 2026-12-11 | where Case 1's PEDAGOGY 1.13 frame goes (WA-03): (a) chipped sentences in the lead-in beside the readme, and unchipped frame lines in the readme; (b) the finding's sentence that a personal plan sits outside the firm's Regulation S-P oversight and Rule 204-2 books | (a), with (b) to the instructor | no recorded quotation says (b); a chip cannot sit in the copyable readme; the readme is authored prose, edited directly | high |
| D-? | Semester overhaul Pass RW1, 2026-12-11 | the per-token sentence (WA-13 b): (a) "the captures ran through the developer interface, billed per token"; (b) the API rate, defined, which the page uses to estimate the drafts' cost, beside the Pro subscription and its usage limits | (b) | the captures came from the Claude Code command line and their billing route is not recorded | high |
| D-? | Semester overhaul Pass RW1, 2026-12-11 | Case 1 section 6 against Session 1 (WA-05): (a) give Session 1 a step that takes the line; (b) make Case 1 say only what Session 1 does | (b) | Session 1 is outside this pass except its generated fence; its closing check does not ask for the line, so "keep it for the closing check" would be a new promise | high |
| D-? | Semester overhaul Pass RW1, 2026-12-11 | the Ruth statement (WA-14): (a) it passes, the note ends with the verdict; (b) a breach of standing line 3, flagged in the log | (a), pending the instructor | Task A asks for the clause; the log marks a match; section 4's check 4 found nothing outside the pack | high |
| D-? | Semester overhaul Pass RW1, 2026-12-11 | Session 0.1 section 02's project (WA-15): (a) name it as in the prediction and keep the name; (b) name it, test, rename; (c) retitle the box "Do it" | (a) | the name agrees with the instructions step 5 saves; no record describes renaming; nothing downstream names the course project | high |
| D-? | Semester overhaul Pass RW1, 2026-12-11 | Session 0.1 section 07's code-word test (WA-16): (a) a note on what it shows, with the history check; (b) a memory-on control chat | (a) | (b) adds steps and minutes to the core and turns on settings section 08 sets later; the note opens after the cue, outside the measured core | high |
| D-? | Semester overhaul Pass RW1, 2026-12-11 | the legend in Session 0.1 section 00 (WA-10): (a) the Sources tab's words, with non-chip samples; (b) a shorter paraphrase; (c) a fold | (a) | the two legends cannot then disagree; a `.conf` sample would fail V4 and read as a citation; a fold hides what the finding asks to show in the flow | high |
| D-? | Semester overhaul Pass RW1, 2026-12-12 | Session 0.1's opening-list promise (RD-07): (a) "Every question with a key also has ..."; (b) name the two tasks without a show control | (a) | stays true as tasks change; the two tasks ask for the learner's own facts, which have no key (D-286) | high |

### Changelog paragraph, for the pass that writes `CHANGELOG.md`

```
### Session 0.1 and Case 1: walkthrough fixes

- **Session 0.1.** Section 00 now says what the H, M and L labels beside a claim mean, in
  the words of the Sources tab, and that every question with a key has a "Show the key
  without answering" button. The short path for a learner short of time is 56 minutes and
  takes in section 11, with the reading for Session 1 and the link to Case 1. Section 02
  names the course project "Synthetic data only: stop if anything looks real", as in its
  prediction, so the first chat in it shows whether Claude reads a project's name. In
  section 07, a note under "The regular chat did not know the code word" says what the
  code-word test shows and what it does not, and sends you to your chat history to see
  what incognito changes. The vocabulary card explains custom instructions and memory
  when you choose one for the other.
- **Case 1.** The check log cites the intake pack's own lettered sections, such as
  "E. Retirement clocks", with a note that links to the pack; Session 1's copy follows.
  Beside the workflow's readme, section 4 says that the twelve headings are this course's
  convention, that the Pro plan is a subscription while $2 / $10 per million tokens is the
  API rate, and that your firm's written policy decides first whether real client
  information goes into a tool at all: Regulation S-P requires oversight of service
  providers, Rule 204-2 requires copies of written communications about advice, and
  pseudonymized data is still client data while the key exists. The readme's plan line
  and data-handling note follow. Section 6, "One line to keep", says only what Session 1
  does. The flag feedback on the Ruth statement now ends with its verdict: it passes.
```

### Checks at the end of the pass

Em dashes: none added. Counts at 0237969 and at the head, literal then entity: `session-0.1/index.html` 1 and 1, 0 and 0; `cases/case-1.html` 1 and 1, 0 and 0; `session-1/index.html` 4 and 4, 45 and 45; `instructor-notes/session-0.1.md` 0 and 0; `instructor-notes/session-1.md` 3 and 3; `SOURCES.md` 21 and 21; `docs/case-fact-inventory.md` 8 and 8; the other generated files unchanged in count. The only added line that holds a dash is the generated Sources fence comment on Case 1, whose hash changed. This file and the progress file have none.

Stamps: `verify-stamps --fix` before each commit that changed a served page: Session 0.1's stamp moved to 2026-12-12 with 0c9fafa; 0 stale since. No generated or versioned fence edited by hand: Case 1's Sources footer, Session 1's DELIVERABLE fence, the bibliography, data pull, verification queue, case-fact inventory and unsourced register were regenerated by their scripts; no live-console fence (`LM`, `LMBOX`, `LMSTYLE`) touched; `scripts/editorial-baseline.json` untouched. No Cole household figure typed; no captured model output or constructed case document hand-edited (the intake pack, the drafts and the standing instruction are unchanged); `last_verified` not written. Worktree clean after the records commit; nothing pushed, no pull request.
