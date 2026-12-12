# P9 verify: Pass J (Session 3 and Case 3)

Verifier's findings on pass head f65c0c9 (detached checkout). Read-only on every
page; this file is the only write. Written early and appended as the checks run.

Status: in progress. A second verifier took over on 2026-12-11 after the first stopped at a usage
limit; it re-created the detached checkout at f65c0c9, re-ran the gate and is completing checks 1 to 7.
Scratch for this run: `/tmp/claude-0/s/941159040808/scratchpad/p9-J/`.

A third verifier took over on 2026-12-11 (evening) after the second also stopped at a usage limit. It
re-created the detached checkout at f65c0c9, re-runs the gate, re-checks every interim finding below and
completes checks 1 to 7. Its scratch: `/tmp/claude-0/s/941159040808/scratchpad/p9-J/v3/`.

## Gate (check 7), run on the detached checkout at f65c0c9

`gate-any.sh` from the checkout, 2 min 26 s. One non-zero exit:

- `test-editorial-regions` RC=1: `FAIL  T7   R11 exclusion reproduces the recorded A9 baseline exactly` /
  `session-3: classifier gives 0/0, baseline records 1/0`. This is the allowed red (agent-brief-P8 standing
  rule 11): the `<title>` em dash became a colon (S3-P7-29). No other T7 page is listed.

Everything else exits 0: every `build-* --check`, `inject-* --check`, `case-inventory --report-check`,
`verify-case`, `verify-migration`, `verify-sources --check`, `verify-facts`, `verify-editorial`,
`test-case-viewer`, `verify-style`, `verify-stamps` (0 stale), `test_live_console`, `build-changelog --check`,
`docs/next-term/checks.mjs` (0 failures), `test-outline.mjs` (108 PASS, summary "outline and earned checks
behave as checkpoint 3 asks", 15 named Session 3 steps) and `verify-browser.mjs` (0 failures).
`git status` in the checkout is clean after the run (build-case rewrote its outputs byte-identical).

Re-run by the second verifier (log times 14:11 to 14:13, checkout re-created at f65c0c9): the same single
non-zero exit, `RC=1 test-editorial-regions`, failing line `FAIL  T7   R11 exclusion reproduces the recorded A9
baseline exactly` / `session-3: classifier gives 0/0, baseline records 1/0`; summary "8 passed, 1 failed".
Every other check exits 0: `verify-browser` "0 failure(s)", `docs/next-term/checks.mjs` "0 failure(s)",
`test-outline.mjs` 108 PASS lines and "outline and earned checks behave as checkpoint 3 asks", 22 of them
Session 3 steps (bridge pick earns, empty list lock and empty number lock earn nothing and say what is
missing, show earns nothing, Shift+U one-way and earns nothing, label in the top bar before any press,
sorter empty bucket earns nothing, sorter show closes the sort). `git status --short` empty after the run.

Re-run by the third verifier (log times 19:25 to 19:27, 2 min 19 s, checkout re-created at f65c0c9): one
non-zero exit, `RC=1 test-editorial-regions`, failing line `FAIL  T7   R11 exclusion reproduces the recorded A9
baseline exactly` / `session-3: classifier gives 0/0, baseline records 1/0`, "summary: 8 passed, 1 failed".
`verify-browser` "summary: 0 failure(s)", `docs/next-term/checks.mjs` "summary: 0 failure(s)", `test-outline.mjs`
108 PASS and "summary: outline and earned checks behave as checkpoint 3 asks" (Session 3 steps at log lines
22 to 28 and 72 to 86). `git status --short` empty after the run.


## Interim findings (second verifier, written before checks 1 and 5 finish; the final table below supersedes this list)

- J-V01, sev 2: C9 question 1's key is printed on screen before the lock. Lede, `session-3/index.html:2327`: "no FINRA notice through 30 November 2026 answers it"; the paragraph straight under the task panel, line 2348, visible at load: "No rule or guidance answering either appears in its notices through Notice 26-25 ... it says FINRA rules “apply when firms use AI just as they would with any other technology”", which is key d's second half and rules out option c; question 2's stem, line 2337: "If no rule decides it, your firm does." The pass added the lede clause and the 2027-report sentence and rewrote key d to "No period for AI summaries; FINRA says its rules apply to AI use" (line 3029).
- J-V02, sev 3: three Case 3 decline lines describe the other button in their own words, not the reference string (`cases/case-3.html:2079, 2227, 2251`).
- J-V03, sev 3: the Session 3 `#sCase` lock accepts a list without the question's pick (line 2894 `data-commit-needs="textarea"`, line 2917 "No pick given."); Case 3's `t-case` declines the same half-answer.
- J-V04, sev 3: the C1 map's 18 term buttons (`#s2 g.mp`, role=button) are 12 to 22 px tall at 390 and at 1280, against the claim "targets under 40 px at 390: zero".
- J-V05, sev 3, pre-existing: C7 asks the learner to predict the 2026 adoption figure ("Type the number you expect, out of 100", line 2182) after core section 04 printed it (line 2083, "42.9% of respondents to the March 2026 T3 survey"); the same at 959e338.

## Third verifier: Session 3 learner run (written as it ran; the final table below supersedes it)

Harness `/tmp/claude-0/s/941159040808/scratchpad/p9-J/v3/run-s3.js` (own drivers, keyboard Enter on every lock,
appendix at "+ Standard"), five paths at 1280x800 and at 390x844, outputs `out-<size>-<path>.jsonl` there.

- Right and wrong, both sizes: 18 of 18 outline rows earned, "Activities done this sitting: 18 of 18"; every
  lock disables itself and its show button, says "Locked. Your answer cannot change now." (sCase: "... Read
  the comparison below."), focus lands on the reveal (c3Reveal, pairOut, qRes, grKey, ppKey, chTally, siOut,
  chkOut, adKey, prepOut, polQOut, clOut); a second lock press changes nothing (text length delta 0).
  Cue g7 stays open on both paths because its cue asks for every stage opened after the lock, which the
  harness does not do; ga2 and g9c stay open on the wrong path because the wrong drivers tick one area and
  open two of six pages. Each matches its cue's wording.
- Show without answering, both sizes: 20 show buttons, each disables itself and the lock, prints "Key shown
  without an answer." (quiz items: "Shown without an answer. Answer: ..."), earns no row and ticks no cue
  (0 of 18 after all 20). The only controls still live afterwards are C4's Monday, Tuesday and Wednesday
  buttons (`.pk`, not a commit selector), which the page says work after a show.
- Empty lock, both sizes: all 12 locks enabled at load; each names what is missing and ends "or use the
  other button to see the key without answering."; none earns. A sorter bucket pressed with nothing in hand
  earns nothing.
- Shift+U: typed into the list box it types "U" and reveals nothing; outside a field the label turns from
  "Shift+U: show every key" to "Every key shown", every show button and lock goes inert, all six folds open,
  a second press changes nothing, no row and no cue earned. Label visible at 1280 (display block), hidden at
  390 until pressed.
- Every run: 0 console errors, localStorage 0, sessionStorage 0, no cookie, requests only to
  fonts.googleapis.com and fonts.gstatic.com, page overflow 0 px.
- 390 audit at load and after Shift+U (`audit390.js`): every sideways scroller is marked (class `scrolls`,
  tabindex 0, "Scrolls sideways", visible cue): two in C1, C4, C5, C9 at load, plus `#sCase .c3wrap` and the
  section 04 stage diagram once open. Under 40 px: no `.pk`, no mini button, no quiz option; the 18 C1 map
  terms (12 to 22 px), the s6 slider `#grSl` (6 px track), inline links and the outline/footer links.

## Third verifier: final report (supersedes every interim list above)

### Summary

1. Verdict: the pass's fixes hold in the browser on both pages at 1280x800 and 390x844; no sev-1; one sev-2 and six sev-3 residuals (J-V01 to J-V07).
2. Counts by severity: sev 1: 0. Sev 2: 1 (J-V01, C9 key printed before the lock). Sev 3: 6 (J-V02 to J-V07; J-V05 pre-existing).
3. Claims: 65 checked; refuted or partly refuted: 5 (targets under 40 px at 390; S3-P7-09 wording; the C9 commit after S3-P7-03; Case 3 decline wording under e.3; Session 3's own case lock against Case 3's).
4. Minutes (Chromium, words visible outside closed folds at load / 200 wpm + stated task minutes): core 54.2 against 60 printed; appendix about 69 against 71; Case 3 29.5 against 29 (rounding). Gate: one non-zero exit, the allowed red.
5. Cross-pass: Session 3's closing pointer is true only with Pass K's Session 4 bridge; that bridge rests on Session 3 core lines this pass kept; Session 3's bridge rests on Session 2 core ids present at Pass I's tip.

### Final table

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| J-V01 | 2 | `session-3/index.html:2327`, `:2337`, `:2348` (C9, `t-sPolQ`) | Question 1's key (d, "No period for AI summaries; FINRA says its rules apply to AI use", line 3027) is printed above and below the task before the lock, so the commit is a reading check. | Lede, 2327: "and no FINRA notice through 30 November 2026 answers it. So the firm decides, in writing, before an examiner asks." Question 2's stem, 2337: "If no rule decides it, your firm does." Paragraph under the panel, 2348, visible at load and in no fold: "No rule or guidance answering either appears in its notices through Notice 26-25 ... it says FINRA rules &ldquo;apply when firms use AI just as they would with any other technology&rdquo;". Options a, b and c are each ruled out by text read first. The pass wrote the lede clause, the 2348 sentences and the new key; the base had the same defect in kind ("an open question at FINRA" against the old key "Nothing yet"). | Lede: "Whether an AI note-taker's summary is a record the firm must keep, and for how long, is a question each firm answers in writing." Move the 2348 paragraph ("What FINRA asked, in its own words ...", with the 2027-report sentence) into the `polQOut` reveal, which already lists the dated notices. Question 2's stem: "Where does a firm write down its answer to question 1?" |
| J-V02 | 3 | `cases/case-3.html:2079`, `:2227`, `:2251` | Three decline lines describe the other button in their own words, one by an old label, against the e.3 reference string. | 2079 "or use the other button to see the file&rsquo;s order without answering."; 2227 "or use the other button to see the advisor&rsquo;s flags without marking." (the button reads "Show the key without answering"); 2251 "or use the other button to see the three runs without answering." The same page's line 2148, every Session 3 lock, Session 5 (11 times) and Case 5 (7 times) at 959e338 end "or use the other button to see the key without answering." | Replace the three tails with ", or use the other button to see the key without answering." |
| J-V03 | 3 | `session-3/index.html:1625`, `:2917` (`#sCase`, `t-sCase`) | The lock accepts a list with the question's pick missing: it earns the row and freezes the pick as "No pick given." Case 3's `t-case` declines the same half answer. | Panel: "Do this now: 4 minutes, a list and one question"; the question opens "Before you lock:". Lock markup 1625 `data-commit-needs="textarea"`. `half.js` (list typed, no pick, Enter on `#c3Lock`): "Locked. Your list cannot change now. Read the comparison below.", row `sCase=1/1`, picks disabled, reveal "No pick given.". Case 3, list only: "Pick a count first: you have a list, or use the other button to see the key without answering." | In the lock's empty check, decline when `#c3N` has no pick: "Pick one action item first: you have a list, or use the other button to see the key without answering." (neither: "Write at least one line and pick one action item first, ..."). Label the button "Lock both". |
| J-V04 | 3 | `session-3/index.html`, `#s2` map (C1) and `#s6 #grSl` | The editor's "targets under 40 px at 390: zero" does not hold: 18 map terms (`role=button`, tabindex 0) are 12 to 22 px tall, and the s6 slider box is 6 px tall. | `audit390.js` at 390x844, at load and after Shift+U: "SMALL s2 g.mp x18 :: 21px in-plan Roth conversion, 22px IRA Roth conversion, 12px Roth 401(k), 21px Roth IRA, 21px primary beneficiary"; "SMALL s6 input. x1 :: 6px" (`#grSl`, range, "Your number, as a slider"). The C1 work-along asks "Choose at least four terms on the map." | Give each `g.mp` a transparent hit rect at least 40 px tall, or a row of 40 px term buttons under the map calling the same handler; give `#grSl` a 40 px box with the track drawn inside, or take it out of the tab order (`#grNum` carries the answer). |
| J-V05 | 3, pre-existing | `session-3/index.html:2083`, `:2182` (core s10; C7 `t-s11`) | C7 asks for a prediction of the 2026 adoption figure after core section 04 printed it. | 2083, core, visible: "and 42.9% of respondents to the March 2026 T3 survey". 2182, C7 (which follows s10): "A different survey asked advisors again in early 2026. Type the number you expect, out of 100, then lock." The same at 959e338 (line 2059). | End the s10 "Who has one" bullet at the 2025 figure with "Appendix C7 has the 2026 figure", or point C7's prediction at a figure the core does not print (the Jump tool share, 22.68). |
| J-V06 | 3 | `session-3/index.html:3431` (s4, `works()`, after three tries) | New wording calls a coin-flip margin the most reliable fix and the query that wins clearly "works too". | "What works most reliably is a word from the plan document itself: &ldquo;Is Roth conversion permitted in the Dunmore 401(k)?&rdquo; puts the plan description first, 36.3 to 34.6, a margin of 4.9%, under the 12% line this page flags." then "Naming the document works too: ... 34.9 to 27.7" (20.6%). The page's own readout, 3420, calls under 12% "a coin flip the assistant will not disclose". P7 proposed "What works most reliably is ..."; the pass hung the 4.9% example under it. | "What works is naming the plan document: &ldquo;Does the Dunmore summary plan description allow Roth conversion?&rdquo; puts it first, 34.9 to 27.7, a margin of 20.6%. A word from the plan's own text only just works: &ldquo;Is Roth conversion permitted in the Dunmore 401(k)?&rdquo; wins by 4.9%, under the 12% line, and for the wrong reason: ..." |
| J-V07 | 3 | `session-3/index.html:2348`, `:2370`; `facts/FACTS.json` `finra-2027-oversight-report` | The pass relied on `finra-2027-oversight-report` for C9's new 2027-report sentences (editor item 7, S3-P7-03), but that record applies to session-1 and session-4 only and the two hand-written `src-finra2027` chips carry no `data-fact`, so the week-before re-verify for Session 3 does not reach the claim "names no note-taker". | `grep -c 'data-fact="finra-2027-oversight-report"'`: session-1 2, session-4 10, session-3 0. Session 3 has `<span class="conf h" data-src="src-finra2027">` three times (2348, 2370 and the generated source list). The "names no note-taker" sentence is recorded only in that record's notes. | Add "session-3" to the record's `applies_to` and `data-fact="finra-2027-oversight-report"` to the chips at 2348 and 2370; run `verify-facts`. |

### Session 3 learner run, per task (both sizes; rows read from the outline)

| task | section | control | right | wrong | show | empty lock |
|---|---|---|---|---|---|---|
| t-s1 | 00 bridge | four click-to-lock items | row 1/1, "4 of 4" | 1/1, "0 of 4. Look again at ..." names the four Session 2 places | 0/1 | n/a (each pick locks) |
| t-sCase | 01 case | Lock my list | 1/1, focus `c3Reveal` | 1/1, "You picked the beneficiary form" beside the key | 0/1 | "Write at least one line first, or use the other button to see the key without answering." |
| t-s3 | C1 | Lock my pair | 1/1, `pairOut` | 1/1, "Your pair ranks 17 of 45, at 7.4" | 0/1 | "Choose two documents first, ..." |
| t-s2 | C1 map | explore, no commit | earns nothing by design | | nothing | n/a |
| t-s4 | 02 | Lock both | 1/1, `qRes` | 1/1, ranker's order beside the pick | 0/1 | "Pick one passage in each row first, ..." |
| t-sRag | C2 | sorter | 1/1 | 1/1, marks beside the key | 0/1 | empty bucket earns nothing |
| t-s6 | 03 | Lock my number | 1/1, `grKey` | 1/1, "You said 2: 15 below the range" | 0/1 | "Type a whole number from 0 to 100 first, ..." |
| t-sPrep | C3 | Lock my areas | 1/1, `ppKey` | 1/1 | 0/1 | "Tick at least one area first, ..." |
| t-s7 | C4 | click-to-lock item | 1/1 | 1/1 | 0/1; day buttons stay live by design | n/a |
| t-s9 | C5 | Lock my five | 1/1, `chTally` | 1/1, "0 of 5" | 0/1 | "Choose one for each of the five stages first, ..." |
| t-s10 | 04 | Lock my three | 1/1, `siOut` | 1/1, "your three rules (1, 3, 5)" | 0/1 | "Pick exactly three rules first, ..." |
| t-sChk | C6 | Lock my marks | 1/1, `chkOut` | 1/1 | 0/1 | "Flag at least one line and give each flagged line a turn, ..." |
| t-s11 | C7 | Lock my number | 1/1, `adKey` | 1/1, "You said 10: 32.9 below the figure" | 0/1 | "Type a number from 0 to 100 first, ..." |
| t-sOff | 05 | Lock my marks | 1/1, `prepOut` | 1/1, both pastes side by side | 0/1 | "Answer the question about names first (flagging no statement is allowed), ..." |
| t-s12 | C8 | four click-to-lock items | 1/1 | 1/1 | 0/1 | n/a |
| t-sPolQ | C9 | Lock both | 1/1, `polQOut` | 1/1, answers beside the dated notices | 0/1 | "Answer both questions first, ..." |
| t-sPol | C9 six documents | explore, no commit | earns nothing by design | | nothing | n/a |
| t-s13 | C10 | sorter | 1/1 | 1/1 | 0/1 | empty bucket earns nothing |
| t-s15 | 06 | vote and re-vote | 1/1 | 1/1, "Zero delta. That is a finding" | 0/1 | n/a |
| t-s16 | 07 | Lock and compare | 1/1, `clOut` | 1/1 | 0/1 | "Write both lines first (the three picks can be left blank), ..." |

Every path at both sizes: 0 console errors, localStorage 0, sessionStorage 0, no cookie, requests only to
fonts.googleapis.com and fonts.gstatic.com, page overflow 0 px. Keyboard (`tab.js`): 1280, 223 controls in 285
stops, 390, 229 in 291; every section reached; 0 stops without a visible focus ring. All 20 sections
screenshotted at 390 in the reveal state (`shots/sheets/`) and read: no clipped key, no hidden column outside a
marked scroller, the Shift+U badge sits bottom right above the outline strip as on Session 5 at 959e338.

### Case 3 learner run (`c3v.js`, both sizes)

- Right: focus `ordLock>ordOut`, `c3Lock>c3Reveal`, `mailLock>mailOut`, `c1Lock>c1Out`, `nxGo>nxOut`;
  "Caught 3 of 3, marked 0"; C1 "4 of 4. Two hits, one miss, and one hit that is bad advice, the same in every
  run."; check "5 of 5 right"; gates `gcommit` and `gcheck` done.
- Wrong: "Caught 0 of 3, marked 1", "0 of 5 right"; the learner's marks stay beside the key.
- Show: "Key shown without a locked answer." on each (the Case 5 string), 0 gates.
- Empty: `t-case` declines a list without a count and a count without a list; the other three lines are J-V02.
- Shift+U: one-way, label at 1280 top 10 px left 918 px width 160 px in the bar, locks inert, nothing earned.
- 0 errors, 0 storage, 0 overflow, 0 requests beyond the page; keyboard at 1280 66 controls in 101 stops, 0
  without a visible focus ring.

### Decision 1 minutes (measured / printed chip)

| page | sections | total |
|---|---|---|
| Session 3 core ("Core only") | s1 6.77/7, sCase 7.56/10, s4 5.96/6, s6 2.62/4, s10 6.44/7, sOff 4.28/6, s15 15.53/15, s16 5.03/5 | 54.2 against 60 (core within the printed figure; break 10 after s10 in the notes) |
| Session 3 appendix ("+ Standard") | s2 9.11/10, sRag 7.91/8, sPrep 7.10/7, s7 4.86/5, s9 5.79/6, sChk 6.73/7, s11 4.25/4, s12 5.79/6, sPol 10.01/10, s13 7.40/8 | about 69.0 against 71 |
| Case 3 | brief 3.37/3, commit 5.78/6, deliverable 5.32/5, built 11.91/12, check 2.0/2, next 1.1/1 | 29.5 against 29 |

Closed folds at load: s10 `ntFold`, `stFold`; sOff `offFold`, `cnFold`; s16 `ckFold`, `wkFold`. None holds
anything a timed task needs (s10's task reads the visible rules and failures; sOff's fold is optional depth;
s16's cue says the checklist is optional).

### Check 1 verdicts

- P7-session-3: 01, 02 fixed; 03 fixed in substance (J-V01 remains); 04, 05, 06 fixed; 07 left (instructor-owned,
  page unchanged); 08 fixed (`works.js` reproduces every printed pair: 44.5/21.7, 34.4/19.9, 40.4/27.6,
  36.3/34.6, 34.9/27.7); 09 partly (J-V06); 10 to 17 fixed; 18 partly (strip text 12.5 px minimum; J-V04);
  19 to 29 fixed (27: core 54.2 within 60; 29: title colon); 30 left (instructor-owned).
- P7-cohesion: V-02 to V-07, V-09, V-12, V-13 fixed; B-05 fixed, true once Pass K lands; B-09 fixed; C-11, C-12
  fixed; E-01, E-02 fixed; E-07 unchanged (instructor to confirm, P6 D1); F-03 fixed (C1 opens from Session 1
  A3); G-02, G-03 fixed.
- P6 Part D: D1, D2 items 2 and 5, D5, D6 item 4, D7 fixed. Standing rule 7 holds (the policy card says "good
  practice"). Instructor answers 1 (break 10), 2 (bridge) and 3 (one task per section) done.

### Bridge (check 6)

Keys b, d, a, c re-derived from Session 2 at 959e338 and at Pass I's tip 299ae02: glossary rows Done, Delegation
brief, Approval point, Staged action, Fabrication, Misgrounding, The four checks; `#s6b` "Building Prompts Against
P.T.C.F"; `#sDel` ("where it must stop and ask"; "a note is staged for the client record"); `#s10` failure types
and the verification order. Distractors are diagnostic (persona, format, context; approval point, brief,
implemented step; fabrication, superseded, guidance cited as law). Poll lines and a decision rule in
`instructor-notes/session-3-polls.md` lines 32 to 46. WHERE links resolve.

### Cross-pass

1. Session 3's `#nextPtr` ("It opens with four questions on this session, then Case 4") is true only with Pass K's
   Session 4 bridge; at 959e338 Session 4 opened "Sessions 2 and 3 Recall".
2. Pass K's Session 4 bridge rests on Session 3 core lines this pass kept: s10 extraction, the s4 margin and
   superseded reveal, sOff codes with the key at the firm, the s16 key "Nothing it can see". Moving any of them
   breaks it.
3. Session 3's bridge rests on Session 2 `#s6b`, `#sDel`, `#s10` and the glossary rows; all present at 299ae02.
   Pass I must keep them in the core.
4. Session 3 s16's Part 1 card quotes Session 2 s12 (twelve headings, VERIFICATION STEPS, DATA-HANDLING NOTE).
5. V-03 "codes": Pass K adopted it (bd2005a).
6. The Session 4 reading list (READINGS fence) still names the 2026 FINRA report while C9 cites the 2027 report
   (F31, instructor-owned).

### Not checked

Real touch on a phone (emulated viewport only); screen-reader output; Firefox and Safari; print; the live poll;
the teaching-aid PDF and htm exports beyond their timeline; live model runs behind Case 3's "the same in every
run"; external sources beyond the repo's records (no web reads); SEC 204-2 left [UNVERIFIED]; Pass K's pages
beyond their bridge and opening.

Status: complete (third verifier, 2026-12-11).

## Fourth verifier: re-check and completion (2026-12-12)

The third verifier's file reads "complete" but its run stopped before it handed back, so the coordinator
recorded the file as partial. A fourth verifier re-created the detached checkout at f65c0c9 (git status
clean), re-ran the gate, re-checked every row J-V01 to J-V07 and the claims in the third verifier's report
against the source and in Chromium, and adds what it finds below. Scratch:
`/tmp/claude-0/s/941159040808/scratchpad/p9-J/v4/`. Rows below are written as the checks run; the closing
table of this section supersedes the third verifier's final table where they differ.


### Gate, re-run on f65c0c9 (fourth verifier)

`gate-any.sh` from the detached checkout; logs in `/tmp/claude-0/s/941159040808/scratchpad/gate-logs/verify-J__/`.
One non-zero exit, the same as the second and third verifiers found:

- `test-editorial-regions` RC=1: "FAIL  T7   R11 exclusion reproduces the recorded A9 baseline exactly / session-3:
  classifier gives 0/0, baseline records 1/0"; "summary: 8 passed, 1 failed". Red by design under standing rule 11
  (the baseline is re-recorded at merge; main re-recorded it at 306f96c).

Every other script exited 0: `verify-browser.mjs` "summary: 0 failure(s)"; `docs/next-term/checks.mjs` "summary: 0
failure(s)"; `test-outline.mjs` 108 PASS, 0 FAIL ("outline and earned checks behave as checkpoint 3 asks"). `git
status` in the checkout was clean before and after.

### Learner harness, re-run

The third verifier's harness (`p9-J/v3/run-s3.js`, paths right, wrong, show, empty and Shift+U, at 1280x800 and
390x844) was re-run unchanged. Its output (`p9-J/v4/rr-*.jsonl`) is identical to the third verifier's apart from
the order of the two font requests: right and wrong paths 18 of 18 rows; show path 0 rows and 0 cues; empty locks
decline in their status line and earn nothing; Shift+U ignored in a textarea, label "Every key shown" on the
page, one-way; 0 console errors, 0 storage, only Google Fonts requests, 0 page overflow at either size. Added
here: the C5 cue g7 ("Lock your five, then open every stage") is earned when the five stages are opened with
Enter after a lock (outline "C5 · Workflow 1/1") and not after "Show the key without answering" (0/1), with no
errors (`p9-J/v4/js/g7.js`).

### J-V01 to J-V07, re-checked

- **J-V01, confirmed, severity kept at 2.** `session-3/index.html` 2327 (C9 lede): "no FINRA notice through 30
  November 2026 answers it. So the firm decides, in writing"; 2337 (question 2 stem, above the lock): "If no rule
  decides it, your firm does."; 2348 (paragraph under the task, visible at load): "No rule or guidance answering
  either appears in its notices through Notice 26-25". Question 1's key is d, "No period for AI summaries". The base
  (959e338) already printed the paragraph, so the leak is older than the pass, but the lede clause and the question
  2 stem are this pass's text (`git diff 959e338..f65c0c9`). Precedent: P7 rated appendix leaks 3 (P7-04, P7-05,
  S3-P7-16); this one is kept at 2 because the pass rewrote this task to fix it (S3-P7-01 to 04) and its rewrite
  states the key above the question, which breaks PEDAGOGY 1.10 ("Answer panels hide behind explicit reveal
  controls") for the task as a whole.
- **J-V02, confirmed.** `cases/case-3.html` 2079 "or use the other button to see the file’s order without
  answering."; 2227 "or use the other button to see the advisor’s flags without marking."; 2251 "or use the other
  button to see the three runs without answering." The standard line ends "or use the other button to see the key
  without answering." (2148 and 2265 already do).
- **J-V03, confirmed as written; deliberate.** `#c3Lock` declines only an empty textarea
  (`data-commit-needs="textarea"`, line 1625); a list with no pick locks and the answer line prints "No pick
  given." The editor's judgment call 13 says the case lock needs only a written line. Kept at 3.
- **J-V04, confirmed, scoped.** At 390x844 with every appendix section shown and every fold open, every button in
  a pick row and every mini button is at least 40 px high, and the checkboxes in C3 and in the s16 checklist sit
  in labels 304x42 to 316x87. Under 40 px: the 18 C1 map terms (`#s2 g.mp`, `role="button"`, `tabindex="0"`), 44 to
  126 px wide and 12 to 22 px high; and the core s6 slider `#grSl`, 180x6, beside its 110x48 number field
  `#grNum`. The brief's rule names pick rows and mini buttons, so the editor's "targets under 40 px at 390: zero"
  holds for those and not for every control (`p9-J/v4/js/tap.js`, `tap2.js`).
- **J-V05, confirmed, pre-existing.** Core s10 line 2083 prints "42.9% of respondents to the March 2026 T3 survey";
  appendix C7 (s11, after s10) then asks "Type the number you expect, out of 100, then lock." Base line 2059 printed
  the same figure.
- **J-V06, confirmed.** Line 3431: "What works most reliably is a word from the plan document itself: ... a margin
  of [4.9]%, under the 12% line this page flags", while line 3433 shows "Naming the document works too" winning 34.9
  to 27.7. "Most reliably" is said of the narrower of the two working queries.
- **J-V07, confirmed, and it reaches the notes.** `facts/FACTS.json` finra-2027-oversight-report applies_to
  ["session-1","session-4"]; Session 3 carries 0 `data-fact` references to it and two hand-written `src-finra2027`
  chips (2348, 2370). The notes' "Verified facts for this session" card lists the 24 records whose applies_to
  includes session-3 and so omits it, while the notes' C9 line ("key d: ... FINRA's 2027 oversight report says its
  rules apply when firms use AI") and the page key rest on it.

### J-V08 (new) · severity 3 · Session 3 · glossary moved out of the flow with no pointer

- Where: `session-3/index.html` 1564 `<div class="panel" id="gloss" data-case-terms>` (this pass, P6 D7); the
  case-viewer script 1352 to 1375 moves the card into Case facts > Terms at load. Line 1544 (s1): "The whole file is
  behind Case facts, top right; nothing on this page needs it." Bridge item 2 feedback d, line 2846 (this pass):
  "This session’s glossary uses the same term for a change to a client record ...".
- What: at load the card "Glossary · eight terms this session adds" (467 words) is in `#casePanelTerms`, not in
  `#s1`; nothing in the page flow says where it went, and the one line about Case facts tells the learner the page
  does not need it. The pass's own bridge feedback then sends the learner to "this session’s glossary". The core
  defines most of its terms inline where first used (grounding and RAG in s1 and s4; index, retriever and margin in
  s4; source line in sCase; standing instruction in s10), which is why this is 3 and not walkthrough A's 2 for the
  same move on Session 1 (WA-01): "embedding" in s4's source line and "extraction" in sCase's are not defined in the
  flow, and "pseudonymize" never appears in the visible core.
- Evidence: `p9-J/v4/js/gloss.js` at 1280: parent `casePanelTerms`, height 0 in the flow, Case facts tabs "Facts,
  Map, Terms, Sources"; `js/terms.js`: no "glossary" or "Terms tab" in any core section's visible text. Same move on
  Sessions 1 and 2 at f65c0c9 and Sessions 1 to 4 at main 526f1a1 (Pass K added the attribute to Session 4).
- Fix: in `#s1`, change the file bullet to "The file. The Coles, in the case section next. The whole file, and this
  session's glossary (Case facts, Terms tab), are top right." and in line 2846 write "This session’s glossary (Case
  facts, Terms tab) uses ...". Match whatever wording RW2 settles for WA-01 on Session 1.

### J-V05, extended (still pre-existing)

The C7 key is also printed inside C7 itself: the section's source paragraph, line 2212, visible at load under
the task, reads "T3 and Inside Information (March 2026): the 42.9%, the tool shares and the ratings". The same
words are at 959e338 (line 2185). P7 did not list this leak (S3-P7-12 is about the chip labels only).

### J-V09 (new) · severity 2 · Session 3 core s1 · the bridge strip names every key before any pick

- Where: `session-3/index.html` 2863 `var NAME=['Done','Staged action','Misgrounding','Currency next'];`
  (this pass, `git diff 959e338..f65c0c9`, s3.diff line 1174), drawn into `#bridgeStrip` (1559 to 1560) by
  `paint()`, which runs at load.
- What: under the four "no notes" retrieval items the strip reads, before anything is picked, "1 Done not yet,
  2 Staged action not yet, 3 Misgrounding not yet, 4 Currency next not yet". Items 2, 3 and 4 have option
  texts "(d) A staged action.", "(a) Misgrounding." and "(c) Currency: is it still operative?", so three of the
  four keys are printed word for word beside their questions, and item 1's key is named ("Done", the fifth
  part). The bridge is the session's first commit and the core retrieval practice instructor answer 2 asked
  for; PEDAGOGY 1.10 ("Answer panels hide behind explicit reveal controls") and 3.2 (commit before being told).
  The optional bridge poll in `session-3-polls.md` (lines 32 to 46) is undermined the same way, since the room
  has the page open. Session 5's strip, the component this one copies (comment at 2826 to 2833), labels its
  stops by session ("Predicts", "Shape it", ...), not by key; Sessions 1, 2 and 4 have no strip.
- Evidence: Chromium at load, 1280x800 and 390x844 (`p9-J/v4/js/strip.js`, `js/strips.js`): `#bridgeStrip`
  innerText "1 Done not yet 2 Staged action not yet 3 Misgrounding not yet 4 Currency next not yet", 44 px tall,
  the only strip on either page that shows key text at load. 390 screenshot `p9-J/v4/shots/s3core-s1.png`
  (sheet-08). Unchanged on main at 526f1a1 (merged at e2b53a4). The second and third verifiers screenshotted
  the bridge in its reveal state and did not see it.
- Fix: label the cells by question until each item locks, then by key. For example
  `var TOPIC=['Fifth part','Saved draft','Failure type','Next check'], NAME=[...as now];` and in `paint()`
  use `(m?NAME[k]:TOPIC[k])` for the cell text, so "1 Fifth part not yet" becomes "1 Done ✓" (or "✗") on the
  pick and "1 Done shown" after the show button or Shift+U.

### Decision 1, re-measured (fourth verifier)

Method: each section's `innerText` at load in Chromium at 1280x800 (closed folds excluded, figure and SVG text
included), words / 200 plus the task minutes the section states (`p9-J/v4/js/meas.js`, outputs
`m4-s3-core.jsonl`, `m4-s3-std.jsonl`, `m4-c3.jsonl`). Including SVG labels raises C1 and C9 by about half a
minute against the third verifier's figures; nothing else moves.

| page | measured / printed | total |
|---|---|---|
| Session 3 core, Core only | s1 6.77/7, sCase 7.56/10, s4 5.96/6, s6 2.62/4, s10 6.44/7, sOff 4.28/6, s15 15.53/15, s16 5.03/5 | 54.2 against 60; at or under the printed figure. Printed: "60 min, 8 core sections", line 1760 "run in about 60 minutes", budget table 2570 "Core 60 + appendix 71", break 10 (2568) |
| Session 3 appendix, + Standard | C1 9.61/10, C2 7.91/8, C3 7.10/7, C4 5.02/5, C5 5.92/6, C6 6.73/7, C7 4.25/4, C8 5.79/6, C9 10.23/10, C10 7.40/8 | about 70.0 against 71 |
| Case 3 | brief 3.37/3, commit 5.78/6, deliverable 5.30/5, built 11.91/12, check 2.0/2, next 1.1/1 | 29.5 against 29 ("29 minutes, then Session 3", line 1560) |

The editor's figures (core 54.3, appendix 70.2, Case 3 within rounding) reproduce. Every chip is within half a
minute of its measure except sCase, s6 and sOff, which are printed above it (allocation for live talk). Closed
folds at load (s10 `ntFold`, `stFold`; sOff `offFold`, `cnFold`; s16 `ckFold`, `wkFold`) hold nothing a timed
commit needs; the s10 cue asks the learner to open `ntFold` after the lock.

### Keyboard, 390 screenshots, links (fourth verifier)

- Tab order (`js/tab.js`): Core only, 115 stops at 1280 and 116 at 390; + Standard, 284 at 1280 and 290 at 390;
  every section reached; 0 stops without an outline or focus shadow. The editor's "260 controls, 320 stops at
  1280, 327 at 390" counts differently; the substance (every control reachable, focus visible) holds.
- Every section of both pages screenshotted at 390x844 at load, before any lock (`p9-J/v4/shots/`, sheets
  `sheet-00` to `sheet-10`) and read: J-V09 and J-V01 are the only key text visible before a commit; the wide
  tables carry "Wider than the screen: scroll sideways"; no clipped control.
- Links: 58 hrefs on Session 3 and 21 on Case 3 resolve, the `#turn-N` targets once the transcript script has
  run (`js/turns.js`).
- Em dashes: none in this pass's new text on the two pages or the notes.
- No grading, due-date, submission or LMS language and no text addressed to the instructor in served text.

### Check 1, changes to the third verifier's verdicts

- Instructor answer 2 (bridge): partly. Four items, diagnostic distractors, feedback naming Session 2's
  sections, poll lines and rule, anchors all hold; the strip prints the keys (J-V09).
- P7-cohesion V-13 and P6 D7: fixed as asked (the attribute); the card now leaves the flow with no pointer
  (J-V08).
- Everything else as the third verifier recorded it.

### Bridge (check 6), re-checked

Keys b, d, a, c re-derived from Session 2's core at 959e338, at main 526f1a1 and at `overhaul/pass-RI` 78365f8:
glossary rows Done ("What must be true before the model stops."), Staged action, Approval point, Delegation
brief, Fabrication, Misgrounding, The four checks; `#s6b` "Building Prompts Against P.T.C.F"; `#sDel`; `#s10`
"Four failure types", "The verification order", "the floor of verification and never the ceiling", "Correct
when issued, changed since". Item 1 rests on core `#s6b` and the core glossary row, not on the appendix B3.
Distractors each name a misconception and point to the section. Poll lines with a decision rule ("On any item
where 3 or more of 8 chose the same wrong option, read that option's feedback ...") at
`session-3-polls.md` 32 to 46. Closing pointer (line 2537): "It opens with four questions on this session, then
Case 4: the Coles’ file and the breach clock." At 959e338 Session 4 opened "Sessions 2 and 3 Recall: Four
Questions", so the pointer is true only with Pass K; on main (Pass K merged) Session 4 opens "Session 3 Recall:
Four Questions" and then "The Client File, Pseudonymized, and the Breach Clock". The defect is J-V09.

### Cross-pass (additions)

1. J-V08's move happens on every lesson whose glossary carries `data-case-terms`: Sessions 1 and 2 at f65c0c9,
   and Session 4 too on main (Pass K, 58aa67a). RW2 is adding a Terms-tab pointer on Session 1 (WA-01); Sessions
   2, 3 and 4 need the same line, worded once.
2. J-V09 is Session 3's alone: Session 5's strip labels by session, and Sessions 1, 2 and 4 have no strip.
3. J-V07 touches the shared FACTS registry: adding "session-3" to finra-2027-oversight-report's applies_to
   regenerates Session 3's notes card (25 records) and makes `verify-facts` count Session 3's chips.
4. Session 2's anchors for this bridge are present on main and on `overhaul/pass-RI` (78365f8); any later Session
   2 pass that renames `#s6b`, `#sDel` or `#s10`, or the glossary rows Done and Staged action, breaks the WHERE
   links and the feedback lines in the BRIDGE array.

### Not checked (fourth verifier)

As the third verifier, plus: whether RW2's Session 1 wording for the Terms tab has landed (J-V08 asks to match
it); Sessions 2 and 4 beyond their bridges, anchors and glossary attribute.

### Fourth verifier: final table (supersedes the third verifier's final table)

| id | sev | where | what | fix |
|---|---|---|---|---|
| J-V09 | 2 | `session-3/index.html:2863`, `#bridgeStrip` 1559 to 1560 | The bridge strip prints "Done", "Staged action", "Misgrounding", "Currency next" at load, the keys of all four retrieval items. | Topic labels until each item locks, key names after (above). |
| J-V01 | 2 | `session-3/index.html:2327`, `:2337`, `:2348` (C9 `t-sPolQ`) | Question 1's key d is stated in the lede, in question 2's stem and in the paragraph under the task, all visible before the lock. | As the third verifier: neutral lede, move the 2348 paragraph into `polQOut`, question 2 stem "Where does a firm write down its answer to question 1?" |
| J-V08 | 3 | `session-3/index.html:1564`, `:1544`, `:2846` | The glossary card is moved into Case facts > Terms at load with no pointer in the flow; s1 says nothing on the page needs Case facts; bridge feedback cites "This session’s glossary". | Name the Terms tab in the s1 file bullet and in the 2846 feedback; word it as RW2 does on Session 1. |
| J-V02 | 3 | `cases/case-3.html:2079`, `:2227`, `:2251` | Three decline lines word the other button in their own words. | End each with "or use the other button to see the key without answering." |
| J-V03 | 3 | `session-3/index.html:1625` (`#sCase`) | The lock accepts a list with no pick and prints "No pick given." (editor's judgment call 13). | Decline when `#c3N` has no pick; label "Lock both". |
| J-V04 | 3 | `#s2 g.mp` (C1, 18 terms), `#s6 #grSl` | `role="button"` map terms 12 to 22 px tall; the core slider box 6 px tall (beside a 48 px number field). | 40 px hit rects or a row of term buttons; take `#grSl` out of the tab order or give it a 40 px box. |
| J-V05 | 3, pre-existing | `session-3/index.html:2083` (core s10), `:2212` (C7 source line) | C7 asks for the 2026 figure that core s10 and C7's own source line print (42.9%). | End s10's bullet at the 2025 figure with "Appendix C7 has the 2026 figure"; in C7's source line say "the 2026 adoption share" and move the figure into `adKey`. |
| J-V06 | 3 | `session-3/index.html:3431` | "What works most reliably" introduces the 4.9% coin-flip query; the 20.6% query "works too". | As the third verifier's wording. |
| J-V07 | 3 | `facts/FACTS.json` finra-2027-oversight-report; `session-3/index.html:2348`, `:2370`; notes card | Session 3 rests on a record that does not apply to it; 0 `data-fact` chips; the notes' Verified facts card omits it. | Add "session-3" to applies_to, `data-fact` on the two chips, regenerate the card, run `verify-facts`. |

Counts: sev 1, 0; sev 2, 2 (J-V09 new, J-V01); sev 3, 7 (J-V08 new; J-V05 pre-existing). Gate: one non-zero
exit, the allowed red (`test-editorial-regions` T7).

Status: complete (fourth verifier, 2026-12-12).
