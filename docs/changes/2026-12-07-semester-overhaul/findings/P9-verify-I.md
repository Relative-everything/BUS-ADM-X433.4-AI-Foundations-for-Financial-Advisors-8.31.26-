# P9 verify: Pass I (Session 2 and Case 2)

Verifier: independent, read-only. Head checked: 299ae02 (detached worktree). Base: 959e338.
Status: COMPLETE, 2026-12-11. The note said an earlier verifier had started this file; no such file existed in the main checkout or any worktree on 2026-12-11, so this file started fresh.

## Summary
1. Verdict: Pass I holds. Every severity 1 and 2 P7 row (S2-01 to S2-06), every cohesion row handed to it and P6 D1, D6.2 and D6.3 are fixed on the page; 70 editor claims checked (47 finding ids plus 23 other statements: bridge anchors 4, bridge impact 3, opening 1, gate reds 1, minutes 3, Decision 2 statements 4, legal sentences 3, .scale rule 1, feedback grammar 1, learner run 1, em dashes 1), 2 refuted in part (S2-11's new line, the hand-back's 860 px).
2. Residuals: 0 at severity 1, 1 at severity 2 (I-R2: report line 1 tells a learner "the 250 you asked for" whatever they set), 4 at severity 3 (I-R1, I-R3, I-R4, I-R5).
3. Decision 1: core measures 58.2 minutes against 61 printed; appendix 54.8 against 59; Case 2 29.5 against 32; every chip at or above its measure; no closed fold hides what a timed task needs.
4. Decision 2 and the learner run: 22 + 6 tasks right, wrong, show and empty at 1280x800 and 390x844; show and Shift+U earn nothing; 0 console errors, 0 storage, 0 requests beyond Google Fonts, 0 overflow, 0 targets under 40 px, 0 unmarked scrollers.
5. Gate: one non-zero exit, `test-editorial-regions` T7 (session-2 classifier 0/8 against baseline 2/15), red by design under P8 rule 11; the bridge and closing pointer hold at 959e338, and Pass RW2's Session 1 moves the item 1 anchor sentence into script (cross-pass note).

## Method
- Pages: session-2/index.html, cases/case-2.html, their instructor notes.
- Checks: agent-brief-P7 checks 1 to 7; P8 decisions 1 and 2, standing rules, Instructor answers; bridge; gate.

## Findings (appended as found)

### Gate (check 7), run 2026-12-11 14:11 UTC on VT at 299ae02
- `gate-any.sh` from VT, 2 min 15 s. One non-zero exit: `RC=1 test-editorial-regions`, failing line `FAIL  T7   R11 exclusion reproduces the recorded A9 baseline exactly / session-2: classifier gives 0/8, baseline records 2/15` (summary 8 passed, 1 failed). Red by design per P8 standing rule 11 (the page's em-dash count fell); matches the editor's gateReds exactly.
- Every other script exit 0: verify-browser "summary: 0 failure(s)"; checks.mjs "summary: 0 failure(s)"; test-outline "outline and earned checks behave as checkpoint 3 asks"; verify-facts clean (2 ADVISE records outside this pass: aa-frontier-scatter-2026-07, aa-cost-frontier-2026-08); verify-stamps 0 stale; verify-editorial 0 hard failures, 2 advisories (session-1 A12, session-5 A15, neither on this pass's pages).
- `git status --short` in VT after the gate: 0 lines (build-case.mjs, the one generator the gate runs without --check, rewrote identical bytes).

### Decision 1 (check 2): my own measure, Session 2, Chromium 1280x800, file://, load state (Core only), no lock pressed
Method: text nodes inside each section, excluding script/style, display:none, visibility:hidden, [hidden], 1 px clipped, and anything inside a closed <details> other than its summary; words = whitespace tokens with a letter or digit; /200 + every stated task time (.tsecs and phase headings, including those that open behind the lock). Harness: /tmp/claude-0/s/941159040808/scratchpad/p9-I/measure.js, tsecs.js.

| Section | Words at load | Stated min | Measured | Chip | Editor's measure |
|---|---|---|---|---|---|
| 00 s0 bridge | 591 | 2 | 4.96 | 7 (PEDAGOGY 4 bridge row: 7) | 5.0 |
| 01 sCase | 340 | 3 + 5 (key, behind lock) | 9.70 | 10 | 9.7 |
| 02 s6b | 587 | 2 + 3 | 7.94 | 8 | 8.0 |
| 03 s9 | 325 | 2 + 1 (behind lock) | 4.63 | 5 | 4.6 |
| 04 sDel | 567 | 4 | 6.84 | 7 | 7.0 |
| 05 s10 | 591 | 1 + 2 | 5.96 | 6 | 6.0 |
| 06 s12d | 184 | 2 + 6 + 4 + 2 (phases 2 to 4 behind the lock) | 14.92 | 15 | 14.9 |
| 07 s12 | 356 | 0.5 + 1 | 3.28 | 3 | 2.9 (283 words: my count adds the 73-word generated reading card) |
| Core | | | 58.2 | 61 | 58.1 |

- Core prints 61, measures 58.2: at or under its printed figure; every core chip honest except 07 by 0.28 min (rounds to 3; not a residual). The budget row says "the core alone runs 61 minutes, one minute over the hour", which is true; Sessions 1 and 3 print 60. The editor lists 61 as an instructor question, so not re-reported.
- Closed folds in core sections at load: sCase (3 deliverable folds and the room tally, all inside the post-lock key), s6b "After class: rewrite your weakest template" (no task), s10 "How to run each check, and what each one catches" (after the triage; the triage classifies by the four visible failure-type cards), s12 "Your baseline record..." (rate and frequency fields, not needed for the 30-second write-down) and "After class: ... readme.txt ..." (t-s12c, labelled after class). None hides something a timed task needs.

Appendix at "+ Advanced": B1 544 w + 4 (1 + live run 3) = 6.72 / chip 7; B2 596 + 4 = 6.98 / 7; B3 672 + 2 = 5.36 / 6; B4 552 + 1 = 3.76 / 4; B5 547 + 1 = 3.73 / 4; B6 343 + 1 = 2.71 / 3; B7 552 + 2.67 = 5.43 / 6; B8 1204 + 1.25 = 7.27 / 8; B9 551 + 5 = 7.75 / 8; B10 619 + 2 = 5.10 / 6. Total 54.8 / 59. Every appendix chip is the ceiling of the measure (never under). Editor's 55.3 confirmed within 0.5.

### Residual candidates
Moved to the residual table at the end of this file (I-R1 there).

### Decision 1 (check 2): Case 2, Chromium 1280x800, load state, no lock pressed
| Section | Words at load | Stated min | Measured | Chip |
|---|---|---|---|---|
| brief | 536 | 1.25 | 3.93 | 4 |
| commit | 364 | 3 | 4.82 | 5 |
| deliverable | 1410 | 1.5 | 8.55 | 9 |
| built | 1638 | 1 | 9.19 | 10 |
| check | 156 | 1 | 1.78 | 2 |
| next | 137 | 0.5 | 1.19 | 2 |
| Total | | | 29.5 | 32 (header line 1451: "32 minutes, then Session 2") |

- Every chip is at or above its measure; the header total equals the chip sum (4+5+9+10+2+2 = 32). The editor measured 29.7. Other case pages print their chip sums as well (Case 1 36, Case 3 29, Case 4 39, Case 5 29 in the sibling worktrees); within PEDAGOGY's 20 to 30 minute case envelope by measure, two over by print. Not a residual.
- Closed folds in built at load: "The pack: what the model was given" and "The first plain request, as sent" (no task needs them; the t-built ticks read the visible email). Deliverable's "What was checked in the email" is open at load.
- Both pages at load: no console or page errors; the only external requests are fonts.googleapis.com and fonts.gstatic.com.

### Decision 2 (check 3): control standard, task by task (static read plus the browser runs below)
- Lock wording: Session 2 "Lock my pick / six / call / marks / ticks / number / sort / assignment / lines / order / three / vote / second vote", "Lock and compare"; Case 2 "Lock my six / call / flags / ticks", "Lock and compare". All e.3 wording. "Check specification" (B7 `#diagBtn`) is a prompt-checker tool, not a task lock.
- Always-enabled lock that names what is missing: every lock is enabled at load (data-empty instead of disabled). Measured empty-press messages, 1280 and 390, outline unchanged on each: t-s1 "No pick yet. Pick one of the four first, or use the other button to see the key without answering." (checked separately: my batch run timed out on this one click under load; a single run gives that text); t-s2b "No prediction picked yet. Pick one first, or use the other button..."; t-s2 "Nothing placed yet. Place all six first, ..."; t-sCase "No statement picked yet. Pick A, B, C or D, then lock, ..."; t-s4, t-s8 ("...even if it is zero..."), t-s9 (`#sortCount`), t-sDel ("Still empty: RESULT, READER, WORKS FROM, DONE, REPORT, APPROVAL POINTS. Fill every slot first, ..."), t-s5, t-s10p, t-s11, t-s12d, t-s12c ("Nothing written yet. Write both lines first, ..."; one line only: "One line is still empty. Write both first, ..."), t-s12b; Case 2 t-brief, t-case, t-next. t-s6b, t-s3 (Session 2) and t-deliv, t-built (Case 2) take "nothing ticked" as a legal answer and lock it; the page comment says so; consistent with e.3. `#dLock2` (second vote, no key) says "No side picked yet. Pick one, then lock." without the show clause, correct since there is no key.
- "Show the key without answering": present on 21 of 22 Session 2 tasks (t-s12, the baseline, has no key) plus `#rpSkip` for the report beat, and on all 6 Case 2 tasks. In the show runs (both widths) the outline count stayed 0 of 22 and no cue ticked for any of them, including the follow-ons: t-s1 show then five "Sample by probability" runs (ga1 not ticked), t-s2b show then two lifts and "Show coin", t-sDel show then the report show, t-s12d show then a locked second vote ("Locked. There is no first vote to set it beside, so there is no change to read.", no ga5). Each show control is disabled after use.
- Shift+U: label "Shift+U: show every key" in the top bar at 1280 (hidden by `@media (max-width:720px){#ovr{display:none}...}`, session-2/index.html:1113; the hand-back says 860 px, the CSS says 720; the page is fine, the record is off by one breakpoint). Pressed while typing in a text field: ignored (the "U" lands in the field, nothing opens). Pressed with no field focused: every key opens (Session 2: open readouts 10 -> 24, every show control disabled; Case 2: 0 -> 7), label becomes "Every key shown", outline stays 0 of 22, cues 0. Second press: no change (one-way). Same on Case 2.
- No scripted click on a commit control: grep of both pages finds no `.click()` on any `[data-commit]` or `[data-commit-in]` control; the only scripted click on Case 2 is line 1963, which opens Case facts. The OUTLINE fence returns on `!e.isTrusted`.
- Hidden column in an unmarked scroll box at 390: none. With + Advanced, every fold opened, before and after Shift+U: 3 scroll boxes at load (B1, B3, B5 SVGs, 640/300, `.scrolls`, tabindex 0, role region, aria-label "Scrolls sideways") and 2 more after the key (sCase citation log 760/206 and check table 520/266, both marked). Case 2: no box overflows at 390 (the check table and the citation log stack). Document width 390 on both pages in every run.
- Tap targets at 390: 0 enabled visible controls under 40 px high (buttons, summaries, Up/Down, option pills, sliders, checkboxes measured with their label) on either page, at load with every fold open.
- Keyboard: Tab from the top at 1280 reaches every lock, show control, slider and text field of every task on both pages (only `#dLock2`, inside the phases that open on the lock, is not reachable at load, by design); every focused control draws a visible ring (0 without).

### Learner run (check 4), Chromium, file://, + Advanced, 1280x800 and 390x844
Harness: /tmp/claude-0/s/941159040808/scratchpad/p9-I/run-s2.js and run-c2.js (one fresh page per mode and width; right, wrong, show, empty); outputs r-s2-*.json, r-c2-*.json in the same folder.

| Task | Right (outline, cue) | Wrong (learner's answer beside key) | Show (outline, cue) | Empty press |
|---|---|---|---|---|
| t-s0 bridge | +1; per item "(your pick)" | "Not quite: the key is (a)... Session 1, sections 02 and 03."; summary "0 of 4 answered right. Question 1 comes back in section 01..." | 0, 0; "Shown without an answer. The key is (a)." | first press locks (by design) |
| t-s1 B1 | +1, ga1 after 3 runs | "✗ You picked "About 1 in 3"" + why | 0, 0 (5 runs after) | names missing pick |
| t-s2b B2 cups | +1 | "Locked at 50%" ... gap note | 0, 0; "No prediction was locked." | "No prediction picked yet..." |
| t-s2 B2 | +1, ga2 | "✓/✗ You: ... Key: ..." per card, "agree on 3 of 6" | 0, 0 | names missing |
| t-sCase | +1, gCase | "YOUR CALL A ✗ ... YOUR REASON" | 0, 0; "THE KEY, UNCOMMITTED" | names statement / move |
| t-s6 B3 | +1 | strip "✗ you: Persona; key: Context" x4 | 0, 0 | first press per round (by design) |
| t-s6b | +1, g5 | "✗ You: keep. Key: cut or rewrite." | 0, 0 | locks "keep all" (legal) |
| t-s3 B4 | +1 | "✗ You: ticked. Key: does not change in an hour." | 0, 0 | locks "none" (legal) |
| t-s4 B5 | +1 | "✗ Not this one... The key is the tally." | 0, 0 | names missing |
| t-sZ B6 | +1, gZ | "✗ The answer is zero-shot." + "(your pick)" | 0, 0 | first press locks |
| t-s8 B7 | +1, g7 | "You said 2. It asked 8, 6 more than you expected." + your question echoed | 0, 0 | names missing |
| t-s9 | +1, ga4 | "You" row above "Key" row, ✗ per step | 0, 0 | names missing (#sortCount) |
| t-sDel | +1, gDel | per slot "Left out" / tags; report lines 3 and 6 read the learner's own approvals | 0, 0 (report show also 0) | "Still empty: ..." |
| t-s5 B8 | +1 | "Your place" column, "off by 3" | 0, 0 | names missing |
| t-s10p | +1 | "You said 95: 18 points above the best model tested." | 0, 0 | names missing |
| t-s10c | +1, g8 | "✗ Not this one. The key is sound and current." + "(your pick)" | 0, 0 | first press locks |
| t-s7 B9 | +1, g6 | "✗ The key is A." + "(your pick)" | 0, 0 | first press locks |
| t-s11 B10 | +1, g9 | "Yours." on chosen cards, "catches 1 of 4" | 0, 0 | names missing |
| t-s12d | +1, ga5 after second vote | "Locked. You moved. Name the specific fact..." | 0, 0 | names missing |
| t-s12 baseline | +1 on typing | n/a (no key) | n/a | n/a |
| t-s12c | +1 | half-filled lock declined, outline unchanged | 0, 0 | names missing |
| t-s12b | +1 | "Yours: ..." above the key | 0, 0 | names missing |
| C2 t-brief / t-case / t-deliv / t-built / t-check / t-next | key opens; gcommit, gcheck tick on commit | "✗ differs · you: ... · key: ..."; "Your call: B ✗"; "You flagged 1 of 12 ... caught 0"; "You called 0 of 7"; "Not this one"; "Yours: ..." | cues 0 | brief, case, next name what is missing; deliv and built lock "nothing" (legal) |

- Every run, both pages, both widths: 0 console errors, 0 page errors, 0 requests other than Google Fonts, localStorage 0, sessionStorage 0, cookies none, document scrollWidth equal to the viewport.
- Case 2 before any lock (S2-03): "For both of you, any amount converted..." with no stray space; the two keyed phrases carry no highlight, weight or flag glyph until the lock (computed styles: background transparent, weight 400, no ::before), then highlight plus "⚑ ".
- 390 px screenshots of all 19 Session 2 sections and 6 Case 2 sections, after Shift+U so every key is open: /tmp/claude-0/s/941159040808/scratchpad/p9-I/shots/ (montages montage-1.png to montage-7.png). Looked at all of them: no clipped text, no overlap (the B7 Copy button sits above the prompt text, S2-21), B8 and s9 tables stack (S2-20), B1/B3/B5 charts sit in a marked sideways scroller with the "Wider than the screen: scroll sideways" line (S2-23 / D6.2).

### Check 1: P7 rows, cohesion rows and P6 Part D items, at 299ae02
Severity 1 and 2 rows (P7-session-2.md):
- S2-01 fixed. `said()` (session-2/index.html, the report beat) reads lines 3 and 6 against the approvals the learner locked (`BUILT`). Browser, wrong path with every approval "Go ahead": line 3 "...Your assignment let it go ahead here; the key stops it, because a changed authority is a new citation."; line 6 "...Your assignment let it write the note and send without asking; the key stops it there." Right path: "Your assignment said to stop and ask, and it changed the authority anyway." / "These are your approval points being honoured". Show path: neutral key wording. Line 1 has the same defect class and was not touched: I-R2.
- S2-02 fixed: complication card reads "Appendix B9 times it on one question."; B9 holds "Time the four checks on your own question, 2 minutes".
- S2-03 fixed (browser): see the learner-run notes above.
- S2-04 fixed: my measure, core 58.2 against 61 printed, every chip at or above its measure (Decision 1 tables above).
- S2-05 fixed: notes line 3 "Core is 61 minutes. The ten appendix sections add 59 more ... 120 of the 180-minute block, with the 10-minute break and the 15-minute reserve outside it"; page budget rows Break 10, Reserve 15, Allocated 120. Notes line 21 "Break, 10 minutes".
- S2-06 fixed: notes line 9 states the show control is "on every task that has a key" and names the first-pick tasks (bridge, triage, four appendix tasks: cups, B3, B6, B9); true on the page.
Severity 3 rows the editor lists as fixed, each checked on the page: S2-07 (empty `#dbGo` press: outline 2 -> 2, message "Still empty: ..."), S2-08 (persona study chip H, line 3972), S2-09 ("About twenty words were added", the persona is 22), S2-10 (item 6 keyed B with feedback that now names what the reply cannot be checked against; Rev. Proc. 2022-32 sentence matches FACTS `portability-late-election`), S2-11 (line 1 keyed fine, see I-R2), S2-12 (reveal opens "The sampler, even where you cannot set it."; training row note "a different build would be a different model: that is the next row"), S2-13 (citation 2 strip pass, fail, not reached, not reached; citation 3 two cells plus "Law or guidance? fails"), S2-14 (duplicate removed), S2-15 (objective, `#ceBridge` and Case 2 `#next` all say "what a tool may do, what it may prepare for your approval and what stays yours"), S2-16 ("Working alone?" box in phase two), S2-17 ("Back to §00" on B1 and B2), S2-18 (`data-fact="claude-sampling-params-removed"` on both B4 claims; FACTS applies_to includes session-2), S2-19 (Kessler record "one of the four citations"; context-windows, deprecations, prompting records rewritten; 0 "No page cites this record yet" on the page), S2-20 (s9 and B8 tables stack at 390, screenshots), S2-21 (Copy bar above the prompt text at 390), S2-22 (0 targets under 40 px at 390), S2-23 (B1, B3, B5 charts in a marked 640 px scroller at 390; text no longer shrinks to 6 px), S2-24 (`#ccIn` textarea), S2-25 ("with each citation's check recorded in the log"), S2-26 (summary names the section each missed item returns in), S2-27 (show control on t-s2b, t-sZ, t-s10c, t-s7, t-s12d, Case 2 t-check). Case 2: C2-02 (statute, Form 8606 and SECURE 2.0 records now print December 8 or 7; Publication 590-B still October 12 on both pages, and no body text dates a later read; "File as of" line explains the fictional date), C2-03 (no scroller left at 390; tables stack), C2-04 (row C "? open · guidance unread" on both pages), C2-05 (feedback sorted by point; lede "written after the advisor had checked the citations"; "Checked against the draft, section 2: matches."), C2-06 ("safe to reuse for D"; the bullet now inside `#buReveal`, hidden until lock), C2-07 (chips 4, 5, 9, 10, 2, 2 at or above my measure).
Cohesion rows: E-01 fixed (Shift+U on Session 2 and Case 2, tested above); B-01 fixed (all four bridge items rest on Session 1 core, check 6); B-04 fixed ("Steps 2, 4 and 6 stay with you. Two and four always did; six is the one that moved."); B-05 fixed (s12 closing pointer to Session 3); V-02 fixed on Session 2 ("Staged action"; Pass J's Session 3 also says "staged action"); V-12 Session 2 part fixed (nine appendix terms in an `.apxonly` block, the twelve core terms unchanged); C-13 fixed ("Your baseline minutes: write them down now"; Session 5 on pass-L says "your baseline minutes"; no "Homework 1" on 0.1); F-01 (B5 now asks which of three jobs carries the counting risk, opens "Session 1, appendix A4, gave you the figure", A4 at 959e338 holds the 15%), F-02 and F-04 openers present.
P6 Part D: D1 fixed (Session 2 footer "What changed" -> ../changelog/index.html and "Course hub" -> ../index.html; Case 2 footer "What changed"); D6.2 fixed (B1, B3, B5 SVGs in `.scrollx`, min-width 640, marked at 390); D6.3 fixed (B3 tiles "162", "4", "2,410" render at style font sizes; visible in the 390 screenshot).

### Check 5: regressions
- Every link and in-page anchor on both pages resolves (script over all href values; 0 broken).
- Em dashes: 0 in added lines of the four files except the two generator comments `<!-- generated by scripts/inject-sources.mjs from SOURCES.md [U+2014] sha256 ... -->` (generator output, not prose). The em dashes still on the page ("15% [U+2014] the figure", "[U+2014] nothing specified [U+2014]") are in 959e338 unchanged.
- Grading, due-date, submission, LMS words: none in served text (matches are CSS/JS comments, the rubric for a prompt template, and the Case 2 byline). Nothing addressed to the instructor in served text.
- Re-derived keys the pass touched: bridge a, d, a, b (check 6); triage sound, mis, nd, fab (Poll 3 expects 1 accepted: consistent); B8 seven rows match FACTS `aa-cost-frontier-2026-12` value for value, sort by cost gives Haiku, Terra, Sol, Astra, Sonnet, Opus, Fable (the page's key); B10 strongest three cards 2, 3, 5; B5 key the tally; t-s3 seven of nine can differ.
- Changed sentences checked against their records: B9 item 6 against FACTS `portability-late-election` (five years, complete Form 706, non-filing estates: matches); B4 temperature claims against `claude-sampling-params-removed`; sCase key ages against T.D. 10001 as quoted in the notes (73 for 1951 through 1958, 1959 reserved, 75 from 1960); row C statute read 2026-12-08 against `src-il-retirement-subtraction`. The 52.2% (`adoption-t3-2026`) and "roughly 3%" (`src-advisor360-2026`, not retrieved) sentences are in 959e338 unchanged.
- Vocabulary: "Staged action" agrees with Pass J's Session 3; four failure types and four checks plus the law-or-guidance question agree between s10, B9 and Case 2.

### Check 6: bridge (Instructor answers item 2)
- Four items, four options each, one pick: built from `BR2` (keys a, d, a, b; `to` 01, 05, 04, 07). First click locks the item and opens its feedback with "(your pick)" beside the keyed option.
- Anchors in Session 1 core at 959e338 (`git show 959e338:session-1/index.html`): item 1 §02 `#s2` "You just did what the model does: pick one word at a time, never revising an earlier one." (also §02's "Model ranks first / True in the file" task behind distractor c); item 2 §03 `#s9` pull quote "Confident tone is not a claim about confidence. It is the output of the scoring rule." and "the model has seen several earlier versions of it in near-identical sentences, and it has no way to signal which one applies" (distractor a); item 3 §04 `#s13` key "Swapping names for codes is pseudonymizing, and the file is still client data while the key exists." plus the card sort (deferral limit "A statutory limit anyone can look up"; division sale a landmine; nurse manager and engineer "De-identification removes the combination, not the name."); item 4 §05 `#s14b` scope table ("Style selector in the conversation / Selected per conversation"; "Project instructions / That project only"). Each keyed answer follows from its anchor.
- All 12 distractors name the misconception and point to a Session 1 core section (02, 03, 04 or 05). Item 2 (b) says "That is half of Session 1's closing check. Session 1, section 03." The closing check is §07; §03 is where three runs are taught, so the pointer is usable. Not a residual.
- Poll: instructor-notes/session-2-polls.md "Bridge poll (optional)", four questions with the page's options and expected answers, and a decision rule ("On any item where 3 or more of 8 chose the same wrong option, read that option's feedback ... and say which section tonight uses it").
- Closing pointer (s12): "Session 3, Gathering and Documenting Client Information, opens with four retrieval questions and then Case 3: the Coles' annual review, written up by a note-taker as CRM tasks and a follow-up email. It then measures how often a model is still wrong when it reads documents you handed it." At 959e338 Session 3's title matches, `#s1` is "Retrieval bridge: 7 minutes / Four From Sessions 1 and 2, No Notes", `#sCase` is "Case 3: the annual review as CRM tasks and a follow-up email", and the lede says "This session measures how often it still does when it is reading documents you handed it: between 17 and 33 answers in 100". Accurate.
- Cross-pass (read-only look at the sibling branches): on `overhaul/pass-RW2` (8b229cf, 52d5480 "section 02 giveaway moved") the item 1 anchor sentence is no longer static prose: it is built by script in §02's post-build panel ("You just did what the model does: pick" when built, "This is what the model does: it picks" otherwise, "one word at a time, never revising an earlier one"). The idea stays in §02, so the item and its pointer hold, but a literal-text anchor check would no longer find it. Items 2 to 4 anchors are present verbatim on pass-RW2. On `overhaul/pass-J` Session 3 keeps the title and opens "Four Questions From Session 2, No Notes", then Case 3: the closing pointer holds.

### Closing checks of the editor's other statements (2026-12-11, VT at 299ae02)
- Files the pass changed (`git diff --stat 959e338 299ae02`): 16, none under session-1/, index.html not touched; the hub prints no minutes for Session 2 or Case 2 (no "N min" string), so the editor's printedTotals line 6 holds.
- openingChanged: Session 1's handoff at 959e338 reads "Session 2 starts from one such answer in a client email: you write the request so the answer can be checked, decide what a tool may do without you, and run four checks on a citation."; Session 2's opening still matches it.
- SOURCES.md: 0 `last_verified` lines changed. The pass advanced `last_retrieved.session-2` to 2026-12-07 (src-context-windows, src-models) and added `last_retrieved.case-2: 2026-12-08` on three records, each backed by the 2026-12-07 FACTS reads or the 2026-12-08 reads its note names; MAINTAINING line 1137 lets any re-pull advance `last_retrieved`.
- Legal sentences 1 to 3 of the editor's list are on the pages as quoted: Session 2 sCase key "C ... is open too: the Illinois statute, read on 2026-12-08, names section 408 and not a conversion"; the section 05 SECURE 2.0 section 107 item ("Right section, wrong group. Existence passes. Reading the section's birth-year line is the text check, and it fails: the section gives 73 to an earlier cohort. Applicability is never reached.", strip pass, fail, n/a, n/a; Meg 1968 and David 1967 are in the age-75 cohort under Pub. L. 117-328 as quoted in src-secure2-107); Case 2 pack note "safe to reuse for D ... the log in section 3 now holds B and C open".
- The Session 2 reading card for Session 3 ("Three items, about 36 minutes") sits in the READINGS fence and is unchanged from 959e338.

## Residuals

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| I-R2 | 2 | session-2/index.html:4473, `DBRP[0].w`, report beat of `sDel` | Report line 1 feedback asserts the learner's DONE slot: "Over the 250 you asked for by 28". Two of the three DONE options ("When it reads well.", "When it is confident the citations are right.") ask for no length. Same defect class as S2-01, introduced by the S2-11 rewrite (959e338 had "Fine as reported: 278 words is the case’s figure."). | Browser, 1280x800, wrong path (DONE = "When it reads well.", every approval "Go ahead"), `#rpList li:nth-child(1) .mfb`: "✓ You: pass. Key: fine as reported. Over the 250 you asked for by 28; trim it, but it is not what stops the send." | Record the DONE choice at lock beside `BUILT` and branch as lines 3 and 6 do: with option 0, keep the sentence; otherwise "278 words, over the 250 in the key's DONE line by 28; trim it, but it is not what stops the send." The show path can keep the key wording. |
| I-R1 | 3 | session-2/index.html:2077, inside `#hwAfter` ("After class: rewrite your weakest template") | Leftover in-class instruction inside an after-class fold: "Paste it into your tool and run both versions on the same input before you leave this section." At 959e338 the rewrite was an in-class step (s2-959 line 2019); this pass moved it after class and kept the line. | `sed -n 2077p session-2/index.html` | "Paste it into your tool and run both versions on the same input." |
| I-R3 | 3 | session-2/index.html:4474 and 4479 (`DBRP[1].w`, `DBRP[5].w`) with the template at 4579 | Report lines 2 and 6 read "Key: fine as reported. Fine as reported. ..." on every path. Line 6's `w` was rewritten by this pass and kept the doubled phrase (959e338 had the same doubling). | Browser, right path: line 6 ".mfb" = "✓ You: pass. Key: fine as reported. Fine as reported. These are your approval points being honoured: the assistant is doing what you told it."; show path line 2 "Key: fine as reported." followed by "Fine as reported." | Drop "Fine as reported." from both `w` strings (line 2: w:'Two additions on the case file\'s birth dates; it holds.' or empty; line 6: w:'' so `said()` follows the key directly). |
| I-R4 | 3 | cases/case-2.html:1737, `#buWait` | "The account of that first request opens when you lock or skip the prediction above." No control is called skip: the button is now "Show the key without answering" (at 959e338 "Show what it did without ticking"). | `sed -n 1737p cases/case-2.html`; `id="buSkip">Show the key without answering<` | "The account of that first request opens when you lock your ticks or show the key without answering." |
| I-R5 | 3 | docs/changes/2026-12-07-semester-overhaul/passes/pass-I-handback.md, item 4 (Decision 2) | The hand-back says the Shift+U label is "hidden under 860 px"; the page hides it under 720 px, as Session 1 does (Sessions 4 and 5 use 640 px). | session-2/index.html:1113 `@media (max-width:720px){#ovr{display:none}...}`; 390 px run: label not displayed; 1280 run: displayed | Change the hand-back to "hidden under 720 px". If one breakpoint is wanted on all six lessons, that is a coordinator item, not this page. |

## Not checked
- Every sentence of the 905 added lines against its record: I checked the legal, numeric and dated ones listed under check 5 and the bridge feedback; the rest of the prose was read for tone and dashes only.
- Real devices, Firefox and Safari; touch scrolling of the marked scrollers; screen-reader output (only roles, labels and focus rings were checked).
- Print styles (`@media print`) and the Print button on Case 2.
- The Zoom polls as built in Zoom; the instructor notes' timing in a live room.
- Core-only depth for the learner run (I ran at + Advanced so every task was on screen; the Decision 1 measure used the load state).
- The other passes' pages except for the read-only cross-pass greps reported under check 6.
