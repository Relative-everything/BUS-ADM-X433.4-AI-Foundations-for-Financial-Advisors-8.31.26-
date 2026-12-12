# P9 verify K: independent verification of Pass K (Session 4 and Case 4)

Verifier, read-only. Pass head `cd09ab6` (branch `overhaul/pass-K`), base `959e338`. Detached checkout
`/tmp/claude-0/s/941159040808/scratchpad/wt/verify-K` (removed at the end). Scratch and harness:
`/tmp/claude-0/s/941159040808/scratchpad/p9-K/`. Started 2026-12-11.

Status: COMPLETE (2026-12-11). A first verifier stopped at a usage
limit after writing only the header of this file; a second run re-created the worktree at `cd09ab6`,
wrote the notes below, and was stopped by a context limit before the residuals. This third run
re-checked each of its notes with fresh probes (`p9-K/js3/`) before writing a row.

## Summary

Pass K's fixes hold. Every severity 2 row handed to it is fixed at `cd09ab6`, and so is every severity 3
row that was a page defect, except S4-P7-15 (an instructor's key) and the stale "§03" inside the
`LMBOX-S4` fence, both of which the editor lists. That covers S4-P7-01 to 08, the cohesion rows V-03,
E-02, S4-01, S4-02 and S4-07, and P6 D1, D2.4, D6 and D7.
Residuals: 0 at severity 1, 0 at severity 2, 8 at severity 3 (P9-K-01 to 08):
- Section chips. `s9` and `sD` run over theirs and `sCase` runs under. The total is honest.
- A cue that ticks before its second step (`g10`).
- Two show paths that still earn. D1's Start again after the on-screen show re-arms the stamps. The
  §02 crowd fold kept its old "Show what is left", and its cue ticks after it.
- Four show buttons left live after a commit.
- Two locks that do not name the gap.
- The teaching aid's "NEVER SKIP" on a fold the other notes drop first.
- One label, "Lock before", where every other lesson and case page says "Commit before".
The learner run is clean: 156 Session 4 runs and 56 Case 4 runs at both widths, with 0 errors, 0 storage
and 0 non-font requests. The gate's one red line, the hub stamp, is already fixed on `main` by the
Pass RS merge.

Cross-pass:
- README row 4 still says "de-identified file" on `main` (DW-283, closing pass).
- The bridge's item 3 wording now matches Session 3 on `main` (Pass J merged).
- Pass L's Session 5 bridge item 4 still rests on §04's title and lede here.
- P9-walk-C's WC-01 to WC-12 are not repeated here. WC-02 (the four-stop frame's map) and WC-11 (clause 4
  drops "as soon as practicable") touch the same §07 lines as P9-K-02.

## Residuals

| id | sev | page | where | what | evidence | fix |
|---|---|---|---|---|---|---|
| P9-K-01 | 3 | session-4 | chips: `s9` "3 min" (line 5121), `sD` "15 min", `sCase` "10 min"; the outline meter prints them | The core total is honest (measured 60.3 here, 60.8 by the editor, printed 60), but three section chips are not: `s9` measures 5.5 to 5.9 against 3, `sD` 16.4 against 15, `sCase` 4.8 at load against 10. `s9`'s stated task minutes alone (2 + 1) already fill its chip, so no prose in it is counted. The editor records this as judgment call 4 (Decision 1: do not raise a core chip). A self-paced learner reads "3 min" in the outline and spends about 6. | Decision 1 table above; `pass-K-handback.md` judgment 4. | Ask the instructor (DECISIONS entry) to let the core chips move without raising the total, e.g. `sCase` 10 to 7 (time the live case discussion first), `s9` 3 to 6. If no chip may move, fold the "Your policy" card (a copyable homework brief, Decision 1 preference 2) and record that `s9` and `sD` run over their chips. |
| P9-K-02 | 3 | session-4 | `s9` cue `g10` (line 5193); `wireLock({... gate:'g10'})` (line 12030) | The work-along cue reads "Flag the draft and lock it, then write your four lines." It ticks on "Lock my flags", before a closing-check line exists. "Lock and compare" (`#closeGo`) earns nothing; that alone matches the reference (Session 5's last step `#e5SayGo` has no `data-commit` either) and the one-task-per-section answer, so only the cue's promise is wrong. | Run log `t-s9` right and wrong: cue `g10` true after the flag lock; `t-s9close` right and wrong: row and cue unchanged by `#closeGo`. | Cue text to what ticks it: "Flag the draft and lock your flags." Or keep the text and tick `g10` from the closing check's lock on a non-empty answer (the row stays on `polStamp`). |
| P9-K-03 | 3 | session-4 | D1 `sAnon`: `restart()` (line 7640), `stR.onclick` (line 7653) | After "Show the key without answering" (`#anonShow`), "Start again" (`#anonReset`) closes the key, re-enables the stamps and the show button. Stamping all eight then earns the D1 row and the cue `ga6`. Decision 2: the show "opens the key for good and earns no outline check and no work-along cue". The code comment calls the reset intended ("Start again clears it"), and the hand-back records only Start again after Shift+U, so the on-screen case is an unrecorded exception. | Run log `t-sAnon` path `showThen` (show, Start again, stamp eight), both widths: row `0/1` to `1/1`, cue `ga6` true. | Keep a `peeked` flag set by `showNoAnswer`. After it, Start again resets the desk for a second run but the stamps carry `data-empty` and `place()` skips `mark('ga6')`, as after Shift+U. Or record the exception in DECISIONS as the room's re-run. |
| P9-K-04 | 3 | session-4 | D1 `#anonShow`, D5 `#mmSkip`, D6 `#staleShow`, `sD` `#voteShow` | After the learner's own commit, these four show buttons stay enabled; every other task disables its show button on the lock. Pressing one then earns nothing, and on D5 nothing changes at all, but it invites a pointless press. On D1 it replaces the feedback on the last stamp with "Key open. Only the teal corner hides her…". | `p9-K/js3/after-commit-show.js`, `out2/after-commit-show.log`: `showDis:false` after the right path on all four; after a press, D1's message changes, and D5's button stays enabled. | Disable the show button where each task completes (D1 `place()` when all eight are stamped, D5 `#mmLock`, D6's last end-point, `sD`'s second vote), as `wireLock` does elsewhere. |
| P9-K-05 | 3 | session-4 | `s5` lock (`Lock my settings`), D3 `s4` lock (`#vCheck`) | Two locks give one fixed sentence whatever is missing. `s5` says "Set all three switches and pick a prediction first, …" when two of the three switches are set. D3 says "Answer all six locks first, …" when one of six is answered. The standard (and every other Session 4 lock, e.g. "Still missing: a pick for question 2 and a unit for question 3") names what is missing. | Run log `t-s5` partial and `t-s4` partial, both widths. | Build the message from the state, e.g. "Still missing: the third switch (send email) and a prediction." and "Still missing: locks 2 to 6.". |
| P9-K-06 | 3 | notes | `instructor-notes/session-4-teaching-aid.md` step 8 (line 16) and its "Never drop" line (line 59) | The teaching aid calls beat 2, Hide Her in the Crowd, "NEVER SKIP" and lists "§02 beat 2" under "Never drop". The page now puts it in a fold marked "Then, if there is time" (outside the core's 60). The run sheet (`session-4.md` line 23: "If behind, cut appendix first, then the two 'if there is time' folds") and the rule key (line 35: "the two 'if there is time' folds first") say to drop it first. A substitute reading the aid and the key gets opposite instructions. | Lines quoted. | Make the aid match the page and the other two notes. Step 8: "If there is time (outside the core's 60): …", without NEVER SKIP. "Never drop" loses "§02 beat 2", and the fold goes first in the aid's drop order. Or, if the instructor wants beat 2 always run, move it back into the core and re-measure. |
| P9-K-07 | 3 | session-4 | `sCase` label (line 3996) | Pass K changed "Commit before the finished file opens" to "Lock before the finished file opens". Every other lesson and case page says "Commit before …": Sessions 1, 2, 3 and 5 and Cases 1, 2, 3 and 5, at `959e338` and on the I, J and L branches. Case 4's own copy of this step says "Commit before the finished set opens". It is the one wording difference in the case-opener family, and no record gives a reason. | `git show 959e338:<page> \| grep 'Commit before'` on each page. | Revert to "Commit before the finished file opens", or list the label for a course-wide change in the closing pass. |
| P9-K-08 | 3 | session-4 | §02 fold "Then, if there is time: Hide Her in the Crowd" (`#s1Crowd`), `#redMiss` (line 4194), handlers at 6768 to 6772 | The crowd task kept its old control, "Show what is left", rather than the standard "Show the key without answering". (The pass gave D1's copy of the same task, `#redShow2`, the standard string and `showing()`.) Pressed at load, `#redMiss` opens the full key: every phrase, why it identifies her, and its replacement. The learner can then guess, replace and press "Copy the clean prompt", and the work-along cue `g3` ticks. Decision 2: the show earns no cue. The fold is optional but still a task, with its own "Optional: 2 minutes" label and cue. | `p9-K/js3/crowd.js`, `out2/crowd.log`: after `#redMiss` the key panel reads "What is left, and why it matters ✗ Meg Cole … Replace with: [the client] ✗ 58 … [in her fifties] …"; after the task, "Copied." and cue `g3` true. | Label it "Show the key without answering" and run it through `showing()`. Set a flag there that stops `#redCopy` from calling `mark('g3')` afterwards. (D1's copy has no cue, so `#redShow2` needs no such flag.) If a mid-task hint is wanted, keep "Show what is left" only after the guess and only for the phrases still in. |

## Notes as checks run

### Gate (check 7), run on the verify checkout at `cd09ab6`

`gate-any.sh` (full, with `verify-browser`): one non-zero exit.

- `RC=1 verify-stamps`: `STALE index.html 2026-11-29, want 2026-12-10 (last commit)`. Every other page `ok`
  (session-4 and case-4 both `2026-12-11 (last commit 2026-12-11)`). Cause as the editor says: the Case 4
  card title on the hub changed in `5e2a0ce`; the hub stamp is outside this pass. Listed, not a pass defect.
- `test-outline`: 101 PASS, 0 FAIL. `verify-browser`: `0 failure(s)`. `test-editorial-regions`: 9 passed.
  `checks.mjs`: 0 failures. Every generator `--check` exits 0. `git status` after the gate: clean (only the
  ignored `.verify-shots/`).
- Re-run at 19:25 (this run, `p9-K/gate2.out`, logs in `gate-logs/verify-K__/`): the same single red line,
  `RC=1 verify-stamps` with `STALE index.html 2026-11-29, want 2026-12-10 (last commit)`; `git status
  --short` empty afterwards. On `main` the hub stamp reads 2026-12-11 after the Pass RS merge (`0fdd345`),
  so this red line is a branch-only state and needs no fix now.

### Line numbers on main

Pass K is merged into `main`. Line numbers in this file are at `cd09ab6`. On `main` (`4e09b15`) both
pages carry the Pass RS case-map regeneration inside the `CASE` fence (about line 3370 on Session 4), so
every line after it is 12 higher: `#polStamp` 5132 is 5144, `#closeGo` 5146 is 5158, cue `g10` 5193 is
5205, `restart()` 7640 is 7652. Nothing else on the two pages changed after `cd09ab6`.

### Check 1: status of every row handed to the pass (re-checked at `cd09ab6`)

| row | sev | status | evidence |
|---|---|---|---|
| S4-P7-01 | 2 | fixed | The 72-hour passage is now the full clause from FACTS `reg-sp-compliance` ("...after becoming aware that a breach in security has occurred resulting in unauthorized access to a customer information system maintained by the service provider") at every quotation: Session 4 lines 4115, 4420, 4470, 4479, 6323, 8098; Case 4 1676, 1851, 2101, 2362; the three notes files. No "aware of a breach in security" is left. |
| S4-P7-02 | 2 | fixed | `test-outline.mjs` fills `#c4N` and a unit before `#c4Commit`; 101 PASS, 0 FAIL. |
| S4-P7-03 | 2 | fixed | `#ovr` in `#topbar`, "Shift+U: show every key", visible at 1280, 1100, 900 and 860; one-way ("Every key shown", second press changes nothing); after it 0 rows and 0 cues, and 109 real clicks earn nothing (`shiftu.js`, `afteru.js`, and the new test-outline steps). |
| S4-P7-04 | 2 | fixed | A mouse click on pin 2 earns `sRSP` 1/1 and ticks `ga5` at 1280 and 390 (`js2/pin.js`, `out2/pin.log`). The pins are not keyboard targets; the list buttons below are, and reach was complete. |
| S4-P7-05 | 2 | fixed | Card 3 feedback "it says the existing rules apply to AI as to any other technology" (line 6440); reveal "Cards 1 and 2 say in their own words that they add nothing; card 3 says the existing rules apply" (6487). |
| S4-P7-06 | 2 | fixed | "All six texts attach" gone; "What Regulation S-P protects" bullet and "One of the six, Regulation S-P, protects a kind of data…" (4184, 4202). |
| S4-P7-07 | 2 | fixed | Case 4 lane-2 feedback opens "Close: the 72 hours do sit in the firm's policies… But the number is the rule's, not the firm's choice" (2417). |
| S4-P7-08 | 2 | fixed | Row 3 reads "The same note before anything is replaced, for this task" (2124), and its key says a signed plan could hold a note that needs the names once D3's six answers are on paper. |
| S4-P7-09 | 3 | fixed | Guess 1, guess 2 and up, and guess 3 branches present and correct against the cards. |
| S4-P7-10 | 3 | fixed | Both quoted sentences chipped `src-regsp` H; `src-regsp-guide` M only on the compliance dates and the negatives (lines 4420, 4425, 4478, 4480). |
| S4-P7-11 | 3 | fixed | The unchipped duties list is cut. |
| S4-P7-12 | 3 | fixed | "it is about AI" (6434). |
| S4-P7-13 | 3 | fixed | Clause 4 "Report any concerns promptly to the appropriate person."; clause 1 cites the 2027 report alone. The rewrite's dropped "as soon as practicable" is WC-11. |
| S4-P7-14 | 3 | fixed | D3 lock 4's miss text: "The addendum is a published clause, like Section B in lock 2, so 'On paper' is a fair first read…" (8719). |
| S4-P7-15 | 3 | left, instructor (key (c)) | As listed by the editor. |
| S4-P7-16 | 3 | fixed | Bar label "The rule: what the firm's policies secure" (Case 4 2189, 2192). |
| S4-P7-17 | 3 | fixed | Card 5 opens "Except as otherwise provided in subsection (2) of this section, …" (6445). |
| S4-P7-18 | 3 | fixed for §02 and §04 | §02 measures 6.5 against 6, §04 4.6 against 5; see P9-K-01 for `s9` and `sD`. |
| S4-P7-19 | 3 | fixed | 390 px sheets: the §02 strip wraps 0 to 3 over 4 to 6 with "0 actual" readable; Case 4 phrases stay inline with the tag after each; `.mini` and phrase buttons 40 px (`taps.js`). |
| S4-P7-20 | 3 | fixed or recorded | D5 declines until the slider moves ("Twenty is a guess too…"); D1 and D9 recorded under rule C3 (judgment 1). |
| S4-P7-21 | 3 | fixed except the fence note | Script comment and the zoom line ("the rules in section 02 apply at all four", 6220) fixed. The served note inside `LMBOX-S4` still says "the clean Prompt D from §03" (3868); the editor lists it (open item 6, needs a fence version bump). |
| S4-P7-22 | 3 | fixed | No "Upload to the course site" and no "assignment" on either page; "The Part 1 handoff package is one .zip file"; "the task". |
| S4-P7-23 | 3 | fixed | Notes carry b, a, d, c; C, B, 72 hours; lanes 1-3, 4-5, 6; vague 1, 2, 4, 6; break 10; appendix 104. Drop-order conflict: P9-K-06. |
| V-03 (S4 side) | 2 | fixed | Glossary "Names and details swapped for codes, with a key kept at the firm"; Pass J's Session 3 (merged) says codes and "kept at the firm, out of anything you paste". |
| V-11 | 3 | fixed | "Approval setting: The product switch behind an approval point (Session 2)…". |
| V-13, S4-06, P6 D7 | 3 | fixed | `id="gloss" data-case-terms` (3921). |
| E-02, S4-02, P6 D2.4 | 2 | fixed | As S4-P7-03; the label wording matches every other lesson and case page on `main`. |
| E-06 | 3 | fixed | Visible at 1280; hidden below 860 (Session 4) and at 860 and below (Case 4, as Case 5). |
| E-07 | 3 | instructor (P6 D1) | Not re-reported. |
| S4-01 | 2 | fixed | Bridge item 3 is now pseudonymizing, on Session 3's core `sOff`. |
| S4-03 | 3 | settled | Instructor answer 2 (four multiple-choice items). |
| S4-04 | 3 | fixed | Closing pointer at 5191, checked against Session 5 at `959e338` and on `overhaul/pass-L`. |
| S4-05 | 3 | fixed on the pages | Title, opener and 4A header say pseudonymized; the captured pack text stays as sent with a note (judgment 8). The hub card changed here; README row 4 still says "de-identified file" on `main` (DW-283, closing pass). |
| S4-07 | 2 | fixed | As S4-P7-02. |
| C-01, C-03, C-08, C-09 | 3 | registered, unchanged except C-03 | C-03 fixed on Case 4 (plans table lists Ultra). C-01 (Fable 5.1 in the fence), C-08 (Magesh 43% H here, M on Session 3; DW-198 closed it at H) and C-09 (captures) are registered by Pass F and outside a page edit. |
| P6 D1 | | fixed | Session 4 stamp: "What changed · Course hub"; Case 4: "What changed" only. |
| P6 D6 | | fixed | `#ladFig{min-width:420px}`, `#imgFig{min-width:380px}`, each inside `.scrollx` with the marked-box cue at 390. |

### Check 5: regressions

- Keys re-derived from the page scripts: bridge b, a, d, c (`to` 04, 04, 01, 04, matching the poll rule's
  "items 1, 2 and 4: section 04; item 3: section 01"); opener C, B, 72 hours; §02 count 0 of six and lanes
  1-3, 4-5, 6; `s9` vague clauses 1, 2, 4 and 6 (the harness's right path flags exactly those and the
  key reads "four of the six are vague"). Notes agree.
- Changed regulatory sentences checked against FACTS `reg-sp-compliance` and SOURCES `src-regsp`: the
  72-hour clause, the 30-day clause in the clause 4 rewrite, "must be reasonably designed to ensure
  service providers take appropriate measures to"; all match the record.
- Em dashes: added lines carry one, inside the regenerated `SOURCES` fence comment (one removed, one
  added); no new em dash in prose. `test-editorial-regions` passes.
- Anchors and links: every `href="#…"` on both pages resolves; every relative link resolves to a file
  and, where it has a fragment, to an id in it.
- Grading, due-date, submission, LMS language, text addressed to the instructor: none in served text
  of either page (matches are code comments and the CFP Board's "before upload", which is about a tool).
- Vocabulary: Shift+U strings, "Show the key without answering", "pseudonymized"/"codes", "Approval
  setting" agree with the other lessons on `main`. One disagreement: P9-K-07 ("Lock before" against
  "Commit before" everywhere else).
- Show paths: `showing()` swallows errors, so each show path was checked for a non-empty key. D2's
  key is the four vendor lines (`#s3Gap`), which open; `#s3Fb` is only the learner's comparison and
  correctly stays empty. `s5`'s comparison is in `#injCmp` ("You predicted (a). It did (a)."). No
  show path left a key empty (`js3/probe-d2-s5.js`).

### Learner run, re-run at 19:27 (`js2/run-s4.js`, `run-c4.js`, output `out2/`)

Session 4: 156 runs, 0 page errors, 0 console errors other than the aborted font request, 0 storage, 0
non-font requests, 0 page overflow. Case 4: 56 runs, same zeros; every empty and partial lock names what
is missing ("Still missing: a lane for rows 2, 3, 4, 5 and 6…"). Same results as the first run.

### Per-task learner run (re-run at `cd09ab6`, `out2/s4-run.log`, `out2/c4-run.log`)

Each task was run at 1280 x 800 and at 390 x 844. Rows are counted from the outline's row for the section; the cue is the task's work-along `.check`. The row figures are identical at both widths. "cue False" on a right path is a multi-step cue that needs more than the lock: `g4` needs the guess, a plan and all six places; `g5` needs the second pass; `ga1` needs all three runs; `gadf` needs (c) to be tried. Those cues behave as designed. Contrast `g10` (P9-K-02), which ticks at the first of its two steps. D7's empty lock writes its gap to `#audRead` ("5 still empty"), so the column shows "".

| page | task | paths run (both widths) | show: row / cue | right and wrong: row / cue | empty or partial lock says | errors, storage, requests, overflow |
|---|---|---|---|---|---|---|
| Session 4 | `t-s0` | right, show, showThen, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | no lock | 0 of 8 |
| Session 4 | `t-sCase` | empty, partial, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | "Still missing: a pick for question 2 and a unit for question 3. Answer…" | 0 of 10 |
| Session 4 | `t-s1` | empty, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | "Pick a number first, or use the other button to see the key without an…" | 0 of 8 |
| Session 4 | `t-sRSP` | right, show, showThen, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | no lock | 0 of 8 |
| Session 4 | `t-s7` | right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | no lock | 0 of 6 |
| Session 4 | `t-s5` | empty, partial, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | "Set all three switches and pick a prediction first, or use the other b…" | 0 of 10 |
| Session 4 | `t-sD` | partial, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | "Your first voteVote first. The cases read differently once you have a …" | 0 of 8 |
| Session 4 | `t-s9` | empty, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | "Flag at least one clause first, or use the other button to see the key…" | 0 of 8 |
| Session 4 | `t-s9close` | empty, partial, right, show, wrong | 0/1→0/1 / cue None | 0/1→0/1 / cue None (no row: last step, as Session 5) | "Write a line for each stop first, or use the other button to see the k…" | 0 of 10 |
| Session 4 | `t-sAnon` | right, show, showThen, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True (showThen: 0/1→1/1, cue true: P9-K-03) | no lock | 0 of 8 |
| Session 4 | `t-s3` | empty, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue False | "Pick a length first, or use the other button to see the key without an…" | 0 of 8 |
| Session 4 | `t-s4` | empty, partial, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue False | "Answer all six locks first, or use the other button to see the key wit…" | 0 of 10 |
| Session 4 | `t-s6` | empty, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | "Your guessMove the slider to your guess first, or use the other button…" | 0 of 8 |
| Session 4 | `t-sWS` | right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | no lock | 0 of 6 |
| Session 4 | `t-sAud` | empty, partial, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | "" | 0 of 10 |
| Session 4 | `t-sW1` | empty, partial, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue False | "Give all three pins a whole number from 0 to 24, or use the other butt…" | 0 of 10 |
| Session 4 | `t-sW2` | right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | no lock | 0 of 6 |
| Session 4 | `t-sDF` | right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue False,True | no lock | 0 of 6 |
| Session 4 | `t-sCR` | empty, right, show, wrong | 0/1→0/1 / cue False | 0/1→1/1 / cue True | "Mark at least one station first, or use the other button to see the ke…" | 0 of 8 |
| Case 4 | `t-brief` | empty, partial, right, show, wrong | key open, lock and show spent | key open, lock and show spent | "Still missing: the reason. Pick it, or use the other button to see the…" | 0 of 10 |
| Case 4 | `t-case` | empty, partial, right, show, wrong | key open, lock and show spent | key open, lock and show spent | "Still missing: a mark on the note (1a), a pick for 2a, a pick for rows…" | 0 of 10 |
| Case 4 | `t-basis` | empty, partial, right, show, wrong | key open, lock and show spent | key open, lock and show spent | "Still missing: a lane for rows 2, 3, 4, 5 and 6. Sort all six, or use …" | 0 of 10 |
| Case 4 | `t-fail` | empty, partial, right, show, wrong | key open, lock and show spent | key open, lock and show spent | "Still missing: a marked sentence. Add it, or use the other button to s…" | 0 of 10 |
| Case 4 | `t-check` | right, show, wrong | key open, lock and show spent | key open, lock and show spent | no lock | 0 of 6 |
| Case 4 | `t-three` | empty, partial, right, show, wrong | key open, lock and show spent | key open, lock and show spent | "Still missing: numbers 2 and 3. Type them, or use the other button to …" | 0 of 10 |

### Decision 1 re-measure (check 2), my harness `p9-K/js/measure.js`

Visible words (text nodes whose element renders, outside closed `details` except their `summary`, SVG text
included) at load, 1280 x 800, divided by 200, plus every visible "N minute(s)" in a `.do` or `.plab` label.
Core at the default depth (Core only); appendix after "+ Advanced".

| Session 4 | words | task min | measured | chip | editor's measured |
|---|---|---|---|---|---|
| s0 | 513 | 3+2 | 7.6 | 7 | 7.7 |
| sCase | 368 | 3 | 4.8 | 10 | 4.9 |
| s1 | 707 | 3 | 6.5 | 6 | 6.7 |
| sRSP | 562 | 5 | 7.8 | 8 | 7.9 |
| s7 | 312 | 3 | 4.6 | 5 | 4.9 |
| s5 | 531 | 4 | 6.7 | 6 | 6.8 |
| sD | 283 | 15 | 16.4 | 15 | 16.5 |
| s9 | 587 | 2+1 | 5.9 | 3 | 5.5 |
| core | 3863 | | 60.3 | 60 | 60.8 |
| D1 sAnon | 513 | 2+8 | 12.6 | 13 | 12.7 |
| D2 s3 | 1078 | 1+2+3 | 11.4 | 12 | 11.6 |
| D3 s4 | 708 | 2+2+1 | 8.5 | 9 | 8.6 |
| D5 s6 | 418 | 3+2 | 7.1 | 7 | 7.1 |
| D6 sWS | 728 | 5+3 | 11.6 | 12 | 11.8 |
| D7 sAud | 522 | 5 | 7.6 | 8 | 7.6 |
| D8 sW1 | 899 | 3+4+2 | 13.5 | 14 | 13.5 |
| D9 sW2 | 553 | 5+3 | 10.8 | 11 | 10.8 |
| D4 sDF | 522 | 1 | 3.6 | 4 | 3.6 |
| D10 sCR | 684 | 8+2 | 13.4 | 14 | 13.5 |
| appendix | | | 100.1 | 104 | 100.9 |

| Case 4 | words | task min | measured | chip | editor |
|---|---|---|---|---|---|
| 1 brief | 457 | 1 | 3.3 | 3 | 3.3 |
| 2 commit | 944 | 5 | 9.7 | 10 | 9.7 |
| 3 deliverable | 1585 | 2 | 9.9 | 10 | 10.1 |
| 4 built | 2078 | 2 | 12.4 | 12 | 12.5 |
| 5 check | 156 | 1 | 1.8 | 2 | 1.8 |
| 6 next | 176 | 1 | 1.9 | 2 | 1.9 |
| total | | | 39.0 | 39 (header) | 39.3 |

My figures reproduce the editor's within 0.4 minute per section. Core total 60.3 against the printed 60;
the appendix chips (104) sit above the measure (100.1) by rounding up; Case 4's header 39 matches.


Per-section honesty (Decision 1 says raise no core chip; move work out until it fits). The core total
is honest (60.3 against 60). By section it is not: `s9` prints 3 and measures 5.9 (the editor's own
figure is 5.5), `sD` prints 15 and measures 16.4, while `sCase` prints 10 and measures 4.8 (its chip
holds the live chat waterfall and the reveal, which the load measure does not count). The editor
records this as a judgment call rather than moving work out of `s9`. See residual P9-K-01.

### Learner run (checks 3 and 4), my harness `p9-K/js/run-s4.js`, `run-c4.js`

Paths per task: show without answering, right, wrong, empty lock, partial lock, show then answer, at
1280 x 800 and 390 x 844, Chromium, `file://` into the verify checkout, every non-file request aborted and
recorded. Outline row read from `#outline a[href="#sec"]`; cue from `.check[data-gate]`.

| page | tasks x paths x widths | page errors | console errors | storage | non-font requests | page overflow |
|---|---|---|---|---|---|---|
| Session 4 | 19 tasks x 3 to 5 paths x 2 widths = 156 runs (`out/s4-run.log`; re-run `out2/s4-run.log`) | 0 | 0 | 0 in every run | 0 (one Google Fonts request, aborted) | 0 |
| Case 4 | 6 tasks x 3 to 5 paths x 2 widths = 56 runs (`out/c4-run.log`; re-run `out2/c4-run.log`) | 0 | 0 | 0 | 0 (one Google Fonts request, aborted) | 0 |

- Show without answering: on every Session 4 task the row stays `0/1`, no cue ticks, the show button
  disables, and the key opens. Right and wrong: row `1/1`, cue ticks, key shown with the learner's answer
  beside it (`#injCmp` "You predicted (a). It did (a).", D2 "Your guess, 18 months, against each line",
  `sRSP` "Your pick · 2 · Day 3, 9:05 am", D1 "(you stamped 1)", Case 4 "Your …" lines).
- Empty and partial locks name what is missing on Case 4 and on most Session 4 tasks ("Still missing: a
  pick for question 2 and a unit for question 3. Answer all three, or use the other button…"). Two
  Session 4 locks give one fixed sentence whatever is missing: `s5` "Set all three switches and pick a
  prediction first…" (with two of three set) and D3 "Answer all six locks first…" (with one of six set).
  D7's decline goes to `#audRead` (aria-live polite), "5 still empty", which names the gap; acceptable.
- No key container leaks before a lock at load (`p9-K/js/leak.js`): visible containers hold only the
  instruction ("Pick 1 to 5 on the timeline…", "Nothing yet: set the three switches…").
- Exceptions found: the closing check's "Lock and compare" (`#closeGo`) earns nothing on the right and
  wrong paths. That matches Session 5's last step, so the only defect is the cue `g10`, which ticks before
  the closing check (residual P9-K-02). D1 "Start again" after an
  on-screen show lets the learner stamp all eight and earn the row and cue `ga6` (residual P9-K-03); the
  show button stays enabled after the learner's own commit on D1, D5 (a no-op there), D6 and `sD`
  (residual P9-K-04).
- Shift+U (`p9-K/js/shiftu.js`): Session 4 label "Shift+U: show every key" at 1280 (12 px, no overlap),
  visible at 1100, 900 and 860, `display:none` at 390; Case 4 label visible at 1280, 1100 and 900, hidden
  at 860 and 390 (the same `max-width:860px` rule as Case 5). One press shows every key and labels "Every key
  shown"; a second press changes nothing. After it, 109 trusted clicks on every enabled control in every
  Session 4 task earned 0 rows and 0 cues; Case 4 leaves 0 enabled task controls.
- Tap targets at 390 with every fold open (`p9-K/js/taps.js`): Session 4, 398 controls at load and 454
  after Shift+U; the only non-inline controls under 40 px are the four D4 SVG rows `g.s5arow` (28.3 px),
  which have 40 px tile buttons beside them (excused, as the editor says). Case 4: 176 controls, none under
  40 px except 2 inline prose links.
- Sideways boxes at 390: every overflowing box carries `.scrolls`, `tabindex=0`, `role=region`, an
  aria-label and the visible cue "Wider than the screen: scroll sideways →" (Session 4 D2 ladder, D8
  image, `sCase` Document 4D after the reveal; Case 4 deliverable table).
- Keyboard (`p9-K/js/kbd.js`): Case 4 176/176 reached at both widths, all with a visible focus; Session 4
  404/404 at 1280 and 407/407 at 390; the 13 SVG targets without a CSS outline (`g.s4-pl`, `rect.cr-hit`)
  have SVG focus-visible styles (stroke and fill, lines 2885 and 3165).

### Screenshots (check 4)

- 390 x 844: every section of both pages after Shift+U with every fold open and the appendix on
  (`p9-K/shots/`, 25 files), tiled into `p9-K/tiles/` (`s4-sheet-01` to `16`, `c4-sheet-01` to `07`).
  Read for the rows in check 1 (S4-P7-19, D6) and for overlap or clipping; none found.
- 1280 x 800: added in this run after the residuals were written, from a second checkout at `cd09ab6`.
  The first viewport of each page at load, every section at load (Core only), and every section after
  Shift+U with every fold open (`p9-K/shots1280/`, 42 files; load-state sheets in `p9-K/tiles1280/`).
  Page overflow 0 in both states; the only console error is the aborted Google Fonts request. Read for
  layout: no overlap, clipping or stray control. The dark band across some section shots is the sticky
  top bar caught by Playwright's element capture, not a page defect. Two things look odd at 1280 and
  are not Pass K's: the depth bar shows "+ Standard" and "Core only" both filled at load (the same on
  Sessions 3 and 5 at this commit), and Case 4's 3a unit choices are full-width stacked cards (the same
  markup at `959e338`). Neither is reported.

### Bridge (check 6)

Four items, four options each, one pick; keys b, a, d, c. Each editor anchor exists in Session 3's core at
`959e338` (`git show 959e338:session-3/index.html`), outside any `details`, and gives the keyed answer:
`s10` "Extraction is the step where a model decides which sentences from ninety minutes become the
record, and it is where the record is made"; `s4` "The gap between first and second is the margin", with
glossary "A wide margin measures shared wording, not correctness" and "Superseded"; `sOff` "That is
pseudonymizing, not anonymizing: the key exists"; `s16` closing check "Hand It Over, or Keep It", step 3
keyed "Nothing it can see" (`KEY=[0,1,2]`). Every wrong option's feedback names the misconception and
points to the Session 3 section that teaches it. The polls file has the bridge poll with its decision rule
(`instructor-notes/session-4-polls.md` lines 34-48: "On any item where 3 or more of 8 chose the same wrong
option…"). Item 3's stem says "codes … kept at the firm, out of the copy", which is Pass J's Session 3
wording; at `959e338` Session 3 says "labels" and "kept in the file". The key holds either way, and
Pass J is now merged on `main`, so the two pages agree there.

Polls file, re-checked in this run: Expected 3 quotes "That is pseudonymizing, not anonymizing: the key
exists, and your firm's policy decides whether even this copy may leave". That sentence is word for word
in Session 3 at `959e338`, on `overhaul/pass-J` and on `main`. Expected 4's "turn 5" matches Session 3's
own feedback ("turn 5, not turn 4"), and its transcript line gives the owner (David) and the date ("this
week"). The rule's section pointers (items 1, 2 and 4 to section 04, item 3 to section 01) match the
page's `to` fields.

Closing pointer (`session-4/index.html:5191`): "Next: Session 5, Final Project and Advisor Use Case Deep
Dive. It opens with recall questions on the sessions so far, then Case 5: the one-pager that has to
survive a model change." At `959e338` Session 5's title is that, its `s0` opens "Retrieval bridge … Four
Sessions, Four Questions … One question from each session so far", and its `sCase` is "The One-Pager That
Has to Survive a Model Change". It matches, and it still matches on `overhaul/pass-L` (`d62a1a8`), whose
item 4 rests on Session 4 section 04 "The Record an Examiner Can Re-Check" (`s7`), which still carries that
title and the lede its feedback quotes.


## What could not be checked

- The captured packs and Document 4C (C-09): they need the API key; the editor lists the re-capture.
- Whether "Hide Her in the Crowd" should run every time (P9-K-06): an instructor's call; the page and
  two of the three notes say it is optional.
- The live chat waterfall in `sCase` was not timed, so the honest `sCase` chip (P9-K-01) is not known
  beyond "more than 4.8 minutes at load".
- Exact eCFR wording of 17 CFR 248.30(a)(5)(i): no network to the source from here; checked against FACTS
  `reg-sp-compliance` and SOURCES `src-regsp`, as the P8 brief directs.
- A screen reader pass: keyboard reach and visible focus were checked, not announcements beyond the
  `aria-live` regions named.
- The `.pdf` and `.htm` exports of the rule key and teaching aid: the editor lists their re-export.
