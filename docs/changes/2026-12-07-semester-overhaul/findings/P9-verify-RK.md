# P9 verify RK: independent verification of Pass RK (Session 4 and Case 4)

Verifier: independent, read-only. Worktree: detached at c12b3fe (pass head), base 0fdd345.
This run started 2026-12-12 15:30 UTC. Status: COMPLETE (verdict and residuals at the end).
An earlier run (started 10:23 UTC, committed in d020550 as partial) left a static read. It is kept
verbatim in the next section. That run's complete file is now `P9-verify-RK-run1.md` (restored by the
coordinator, ee964b6): PASS with RK-V01 to RK-V05 at severity 3. This run re-checks every item
independently and does not rely on it. Ids: a residual this run confirms keeps the run 1 id; a new one
takes the next free id, RK-V06 onward. No id is reused for a different finding.

## Scope

`git diff --stat 0fdd345..c12b3fe`: 12 files, 344 insertions, 74 deletions. Pages: session-4/index.html,
cases/case-4.html. Records: SOURCES.md (src-il-pipa), BIBLIOGRAPHY.md, docs/source-verification-queue.md,
docs/case-fact-inventory.md, docs/unsourced-claims.md, instructor-notes/session-4.md,
instructor-notes/session-4-teaching-aid.md, docs/design/meridian/test-outline.mjs, the two pass-RK records.

## Earlier partial run (10:23 UTC), kept verbatim

#### Static read of the changed lines (Session 4, `p9-RK/js/s4-static.js`, both widths)

- WC-06 holds: "Case facts holds the twelve terms this session adds (Terms tab) and every source (Sources
  tab)." sits directly under `#bridge4` once `#gloss` has moved into the modal. The Terms tab shows exactly
  the twelve core terms at the default depth (21 `dt` in the panel, 9 of them `.apxonly`). Tabs: Facts, Map,
  Terms, Sources.
- But the Sources tab the new line advertises carries `#src-hallowell`, visible: "Not a real source.
  Hallowell v. Commissioner, T.C. Memo. 2023-217 was invented for the §04 exercise, where it is the case
  cited in record 6 and the answer key names it as invented." That is the giveaway WC-10 removed from §04's
  source line, now one click from §00. See residual RK-V02.
- WC-02 holds as text: the four readouts at 1280 and 390 read "Answered in: §01 Case 4, question 1 · §02
  Rules and client data"; "§01 Case 4, question 2: the plan · §03 If it leaks: the 30-day clock"; "§04 The
  record, slot 3: the source · §05 Hidden instructions"; "§04 The record · §07 Firm policy, clause 5". Every
  link target exists and is a core section; appendix links unchanged. Clause 5 of the §07 draft is the
  four-part record clause; slot 3 of the record is the quoted source. The closing-check key (`CK`, 12097)
  agrees: Where "a plan the firm signed", Check "every sentence ... traced to its source", Keep "prompt,
  model and date, quoted sources, the decision". Pills empty at load.
- P9-K-07: label reads "Commit before the finished file opens · guessing wrong is the design". WC-12: card
  reads the walkthrough's wording verbatim. WC-10: §04 source line ends "The six records, and every case they
  cite, are constructed for this lesson L." (only record 6 cites a case: `Hallowell` at 11053). P9-K-02 cue:
  "Flag the draft and lock your flags, then write your four lines and lock them."
- Load at both widths: 0 page errors, 0 console errors once the font request is answered (an aborted font
  request logs one `net::ERR_FAILED`, a harness artefact), storage 0/0/no cookie/0 IndexedDB, no request
  beyond fonts.googleapis.com, no page overflow. Case facts button 86x25 at (1180, 14) at 1280 and 84x40 at
  (296, 792) at 390, as the editor says.


## Log (this run)

### Gate on the verify checkout (check 4)

`gate-any.sh` (full, with `verify-browser`), run from the detached checkout at c12b3fe: **no non-zero exit**
(output is the single line `gate-done`, 2 min 36 s). `test-outline` 133 PASS, 0 FAIL, including the eight new
Pass RK steps (crowd fold show spent, D1 practice run, D5/D6/§06 shows spent, the §05 and D3 declines, §07's two
steps, Shift+U and the crowd copy). `verify-browser` 0 failures; `test-editorial-regions` 9 passed (T7 reproduces
the A9 baseline); `checks.mjs` 0 failures; `verify-stamps` 0 stale (session-4 and case-4 2026-12-12). `git status`
after the gate: clean (the gate's `build-case` run without `--check` rewrote nothing). The editor's "gate all green"
holds.

### Em dashes and served-page language (check 2)

- Literal and entity em-dash counts at 0fdd345 and c12b3fe are equal in all 12 changed files (session-4 2 and 4,
  case-4 1 and 1, SOURCES 21, BIBLIOGRAPHY 177, queue 19, inventory 8, run sheet 3, the rest 0). The one added line
  holding a dash is the regenerated Sources fence comment. No new em dash.
- Added lines on the two served pages carry no grading, due-date, submission, LMS, storage or instructor-addressed
  text and no new request; the only URL added is the regenerated footer's ilga.gov link (an anchor, not a request).
- Every new anchor resolves: `#built` (case-4 1694), `#hsDoc` (1559, the review prep note in section 2),
  `../cases/case-4.html#built` and `#hsDoc` from Session 4's copy, and every stop link (`sCase`, `s1`, `sRSP`, `s7`,
  `s5`, `s9`). CASE.md part letters survive only in four JS comments (session-4 5918, 6313, 6545, 6824), not in
  rendered text.


### Session 4 learner check, both widths (check 3)

Harness: `/tmp/claude-0/s/941159040808/scratchpad/p9-RK/v3/js/` (`lib.js`, `s4-rk.js`, `s4-probe.js`,
`s4-v2.js`). Output: `../out/s4-rk-1280.txt`, `../out/s4-rk-390.txt`. 22 fresh loads per width plus the
probes. Every load: 0 page errors, 0 console errors, no request beyond Google Fonts (fonts answered empty),
localStorage, sessionStorage, cookie and IndexedDB all 0 at load and at the end, page overflow 0 (also with
every fold open).

- §00: the Case facts line is visible, below `#bridgeQuiz`, above `.s0-frame`. Pills `····` at load; In
  ticks after §02 (`gcase`+`g2`), Where after §03 (`ga5`), Check after §05 (`g6`; still `✓✓··` after §04),
  Keep only after the closing lines (`g10`). Readouts as STOPS (6061 to 6069); every link gains "✓ " when its
  gate is on.
- §01: after the lock, "The finished file is below: compare its vendor paragraph (Document 4C) and its
  timeline (Document 4D) with these three answers." The `.dlv` copy sits under `#c4Out` (672 px tall at
  390, 451 at 1280), Documents 4A to 4D and the check log in folds. The copied legend link is
  `../cases/case-4.html#built` ("section 4 of the Case 4 page, How it was built"); the copied log cites
  `../cases/case-4.html#hsDoc`. On the show: "The finished file is below, with the vendor paragraph
  (Document 4C) and the timeline (Document 4D).", row 0/1, `gcase` false.
- Crowd fold (P9-K-08): `#redMiss` reads "Show the key without answering"; pressed, it is disabled, the key
  opens, "Key shown without an answer."; replacing then copying gives "Copied." and `g3` false; Start again
  keeps the show spent and a second run still gives `g3` false. An own run gives `g3` true and spends the
  show. Shift+U, then copy: `g3` false, no cue, 0 earned.
- D1 (P9-K-03): show, then Start again: stamps carry `data-empty`, the show stays disabled, and the line
  "The key was shown first, so this run is practice and earns nothing." shows; eight stamps: row 0/1, `ga6`
  false. Own run: row 1/1, `ga6` true, show disabled; Start again after an own run re-enables the show.
  Three stamps, then show, then Start again, then eight: row 1/1 (earned by the trusted stamp before the
  show: the outline's first-commit rule, older than the pass), `ga6` false.
- Shows spent on commit (P9-K-04): `#mmSkip` disabled after the D5 lock; `#staleShow` enabled after one D6
  call and disabled after both; `#voteShow` disabled after the first vote.
- Declines (P9-K-05): §05 lists "switch 1 (read today’s email), switch 2 (open the Cole client folder),
  switch 3 (send email as you) and a prediction", shrinking as each is set; after a show, an own run reads
  "Run with your switches. The key was shown first, so this run earns nothing.", row 0/1, `g6` false. D3:
  "locks 1 to 6", "locks 2 to 6", "locks 2, 3, 5 and 6", "locks 3 and 6", "lock 6"; all six: row 1/1.
- §07 (P9-K-02): `g10` turns on after flags then lines, and after lines then flags; never after a show on
  either step, and never after the short-lines refusal. The cue reads "Flag the draft and lock your flags,
  then write your four lines and lock them."
- Texts (P9-K-07, WC-10, WC-12, WC-11): as claimed; clause 4 in the key carries chip H.
- Shift+U: label "Every key shown"; 102 (1280) and 100 (390) trusted presses after it: 0 earned, no cue,
  storage 0; a second press changes nothing.
- Tap targets at 390: every touched control is 40 px tall (`#s0Zoom` 125x40, the four `#s0Doors` buttons
  71x40, `#redMiss` 222x40, `#redCopy`, `#redReset`, `#anonShow`, `#anonReset`, `#injLock`, `#injSkip`,
  `#vCheck`, `#vcShow`, `#mmSkip`, `#staleShow`, `#voteShow`, `#polStamp`, `#polShow`, `#closeGo`,
  `#closeShow`; `#caseBtn` 84x40). The stop-map links are inline links in a sentence (17 px line), as at base.

### Run 1's five residuals, re-checked independently

- RK-V01 confirmed. Session 4 `#s0` holds `#bridge4`, then `.s0-frame` ("Session 4's one thing", "Do this
  now: 2 minutes", "Zoom Out: Four Stops Around the Model", 3966 to 3969), then `#sCase` (4002). Case 4
  1903 says "opens with four recall questions on Session 3, then asks these same three questions"; 1917
  names only the recall questions as above `#sCase`. WC-01's own What names both ("lands below both").
- RK-V02 confirmed in the browser (`s4-v2.js`, both widths): after Case facts, Sources, `#src-hallowell` is
  in `#casePanelSources`, shown, and reads "Not a real source. Hallowell v. Commissioner, T.C. Memo.
  2023-217 was invented for the §04 exercise, where it is the case cited in record 6 and the answer key
  names it as invented." The same text is at base (0fdd345 line 5389), so the leak is older; the pass's new
  §00 line now points to that tab ("and every source (Sources tab)"), which WC-06's fix did not ask for.
- RK-V03 confirmed. The three questions are "Can it still point to one household?", "What does the business
  plan add?" and the vendor's notice time; the after-lock line names 4C and 4D only, so answer 1's documents
  (4A, the pseudonymized file, and 4B, the key) are not named.
- RK-V04 confirmed (`s4-v2.js`, both widths): §04 done, then the §07 flags locked: `g8` true, `g10` false,
  outline row "Firm policy 1/1", and the Keep readout "Answered in: ✓ §04 The record · §07 Firm policy,
  clause 5". The outline calls §07 done while the stop map leaves its clause-5 link unticked.
- RK-V05 confirmed, older than the pass: the decline join is the same line at base (0fdd345 6783) and head
  (6797); both widths print "...may be sold in 2027.; daughter Emma; ... doesn’t want her brother told..".
- Run 1's form point on the src-il-pipa audit entry: "Audit YYYY-MM-DD: (" occurs 77 times in SOURCES.md
  (and "Audit 2026-12-10:" 11 times), so the pass's "Audit 2026-12-12: (" is an established form. No residual.

### Case 4 learner check, both widths (check 3)

Harness: `c4-rk.js`, `c4-links.js`, `c4-outline.js` in the same folder; output `../out/c4-rk-1280.txt` and
`../out/c4-rk-390.txt`. 16 loads per width plus the probes: 0 page errors, 0 console errors, no request beyond
Google Fonts, storage 0 at load and after every path, overflow 0 (also with every fold open).

- WC-09: `#caseReveal` is `panel hidden` (display none) at load; the paragraph "The line the key draws is one
  test ..." is inside it (1590), hidden at load, shown after the lock and after the show.
- Section 2: a partial lock reads "Still missing: a mark on the note (1a), a pick for 2a, a pick for rows 1,
  2, 3 and 4 of 2b, a number from 1 to 999 for 3a, a unit for 3a and a day for 3b. Add them, or use the other
  button ...", `gcommit` false. The lock gives "Locked. Your calls cannot change now. The reveal is open
  below." and `gcommit` true. The show gives "Key shown without an answer. The reveal is open below.",
  `gcommit` false, the lock disabled, no `.btw` cell. Case 4 carries no outline, so the cue is what is earned.
- WC-04, 3b at days 0, 3, 4, 20, 25, 30, 31, 32, 33, 34, 39: the count in "The strip above shades the N days
  between ..." equals the shaded `.btw` cells every time (31/31, 28/28, 27/27, 11/11, 6/6, "day"/1, none/0,
  none/0, none/0, "day"/1, 6/6), at both widths.
- WC-07 and WC-08: the legend reads "the failures are in section 4 of the Case 4 page, How it was built"
  (`#built`); the log cites "Key (4B); the original note" (`#hsDoc`), "Case facts: Balance sheet" and "Case
  facts: Balance sheet; The stale designation"; section 4 says "(case facts, Balance sheet)" twice. The page
  scrolls smoothly (`scroll-behavior: smooth`): one click lands `#built` at 56 px and `#hsDoc` at 0 px within
  1.5 s, both widths; a fresh load of `case-4.html#built` and `#hsDoc` (the Session 4 copy's links) lands on
  each. The Balance sheet row (1105) holds $420,000, "$1,150,000 ($60,000 of it Roth)", $210,000, "Investable
  $2,446,000, 70.3% of it pre-tax"; $1,090,000 is that figure less its Roth, and 420,000 + 1,090,000 + 210,000
  = 1,720,000 = 70.3% of 2,446,000. The stale designation (1111) names Dorothy Cole, died 2021, form dated 11
  May 2009. Both source lines (1543, 1594) are true to the window and to `#hsDoc` in section 2.
- DW-245: the Illinois sentence (1874) reads "For Illinois residents the statute requires notice “in the most
  expedient time possible and without unreasonable delay”, and notice to the Attorney General when a single
  breach requires notice to more than 500 Illinois residents" with chip `conf h` for `src-il-pipa`; the
  quoted words are B31's 10(a) verbatim and the trigger restates B31's (e)(2). The footer entry now reads
  "Retrieved 2026, December 8." It is the record's only chip on any page (M at base). The record's `kind` is
  `authority`, so the footer entry carries no letter; all twelve `authority` records are chipped in text the
  same way, so that is the course's pattern, not this pass's.
- Section 6 (WC-01): "The lesson opens with four recall questions on Session 3, then asks these same three
  questions ..." and "The button opens the lesson at those three questions; its four recall questions are
  above them, at the top of the page."; both links stay `../session-4/index.html#sCase` (see RK-V01).
- Shift+U: no cue, nothing earned, storage 0.
- Tap targets at 390: `#caseCommit` and `#caseSkip` 40 px tall, the 40 day buttons 40x52, the units 45,
  1b's options 74, the 30 note phrases 40, `#caseBtn` 40, the Continue button 56; no visible control under
  40 px.

### Decision 1 minutes, re-measured (run 1 did not)

`words.js` (innerText of each section at load, 1280x800, at c12b3fe and at 0fdd345). Case 4: brief 462 (457),
section 2 895 (941), deliverable 1597 (1584), built 2082 (2076), check 156 (156), section 6 205 (176). The editor
measured section 2 at 898 (944) and section 6 at 205 (176): within 3 words. Section 2 is 895/200 + 5 = 9.48, so
it is under 9.5 on either count; the six measures sum to 39.0. Session 4: `s0` 542 (526), `sCase` 375 (368),
`s7` 303 (312), `s9` 580 (587); the editor's figures are the same except `s0` (529 and 513, 13 words fewer at
both commits, a counting difference that leaves 7.6 to 7.7 against the chip of 7). The pass moves no core
section by more than 0.1 minute; the core stays about 60.3.

The chip call (hand-back judgment 8, drafted row "D-?" at hand-back line 106): section 2 stays 10 by
largest-remainder rounding so the chips keep summing to the measured 39. Case 1's rule is D-300 (DECISIONS 307):
"each chip is its measure rounded, so the total reads 36" against a measured 34.6. Under D-300 the chip would be
9 and the header 38. The drafted row does not name D-300, so two case pages would follow two rounding rules
without a record saying so. See RK-V06.

### Records (check 2)

- Commits: each progress row's commit carries what the row says (`git show --stat` on all eight). The last row
  names "(records commit)", which is c12b3fe itself. The editor flagged it.
- Ids: no DECISIONS or register id written; 13 drafted rows are all "D-?", which matches the hand-back's own
  count; register rows left blank for the records pass. No reuse possible.
- `src-il-pipa` (SOURCES.md): `last_retrieved` 2026-12-08, `confidence` H, `last_verified` empty, scope cites
  (e)(2), retrieval note keeps its "NOT RETRIEVED" history and appends the dated B31 entry; the regenerated
  footer and BIBLIOGRAPHY match: the gate's `build-sources --check` ("11 of 11 lessons carry the current
  SOURCES.md block") and `verify-sources --check`, and, outside the gate, `build-bibliography.mjs --check`
  ("all three generated files are current", exit 0; tree still clean).
- Run sheet, teaching aid and rule key agree on the drop order (the two "if there is time" folds first, then
  appendix, then the `s7` record-block copy and the `s0` tour); the page labels the folds "Optional: 2 minutes"
  (4195) and "Optional: 3 minutes" (4469), as the aid's "(2)" and "(3)" say. No note, check or script outside
  `docs/changes/` still quotes "Lock before the finished", "Show what is left", "two pages of bullets" or "a
  scholarly one".

## Verdict

PASS. The gate on c12b3fe exits 0 throughout. Every residual the pass lists as fixed is fixed as asked or
equally well at 1280x800 and 390x844, and each item it leaves has a real reason: instructor questions 1, 4, 5 and
7, and `docs/next-term/checks.mjs` line 33 (``../session-${n}/index.html#sCase`` on every case page). The
show path earns nothing on either page. No regression at severity 1 or 2. This run confirms run 1's five
residuals independently, refutes run 1's audit-form remark, and adds RK-V06 (records). Six residuals, all at
severity 3.

| ID | Sev | Page | Where | What | Evidence | Fix |
|---|---|---|---|---|---|---|
| RK-V01 | 3 | case-4 | section 6, 1903 and 1917 (WC-01, Case 4 half) | The hand-off says "The lesson opens with four recall questions on Session 3, then asks these same three questions", and that "its four recall questions are above them". Between `#bridge4` and `#sCase`, Session 4 also holds the core four-stop frame ("Session 4's one thing", "Do this now: 2 minutes"), which the closing check reuses and which WC-01 names as the second thing the button skips. | `session-4/index.html` 3966 to 3969 (`.s0-frame`), 4002 (`#sCase`); both Case 4 links `../session-4/index.html#sCase` (c4-rk, both widths). | 1903: "The lesson opens with four recall questions on Session 3 and a two-minute picture of the four stops, then asks these same three questions ...". 1917: "... its four recall questions and the four-stop picture are above them, at the top of the page." |
| RK-V02 | 3 | session-4 (SOURCES.md) | `#src-hallowell` (5390, generated from SOURCES.md 828 to 846); the new §00 line (3964) | WC-10 took the record 6 giveaway out of §04's source line, but the Sources tab still reads "Not a real source. Hallowell v. Commissioner, T.C. Memo. 2023-217 was invented for the §04 exercise, where it is the case cited in record 6 and the answer key names it as invented." The new §00 line sends the learner to that tab before §04 ("and every source (Sources tab)"), which WC-06 did not ask for. The record's `scope` still says the citation is "labelled in the answer key and the section's source line"; the source line no longer names it. | `s4-v2.js`, both widths: the entry is in `#casePanelSources`, shown, text as quoted. Same entry at base (0fdd345 5389). | In `src-hallowell`: `used_for.session-4` "the §04 record exercise; its answer key names it as invented" (drop "it is the case cited in record 6"); `scope` "labelled in the answer key and in the footer". Regenerate (`inject-sources`, `build-bibliography`), then `verify-sources --check`. Or record in DECISIONS that the footer label outranks the catch. |
| RK-V03 | 3 | session-4 | `sCase` after-lock line and show line, 6411 (WC-05) | "The finished file is below: compare its vendor paragraph (Document 4C) and its timeline (Document 4D) with these three answers." names two documents for three answers. Answer 1 (can the coded file still point to one household?) is checked against Document 4A and its key, 4B, which the line drops; the show line drops them too. | s4-rk A and A2, both widths: both lines as quoted. Questions at 4011 to 4015. | After the lock: "The finished file is below: compare Document 4A and its key (4B) with answer 1, the vendor paragraph (4C) with answer 2 and the timeline (4D) with answer 3." On the show: "The finished file is below: the file and its key (Documents 4A and 4B), the vendor paragraph (4C) and the timeline (4D)." |
| RK-V04 | 3 | session-4 | `STOPS` Keep (6069), link `['s9','§07 Firm policy, clause 5','g10']`; `tickG10()` (P9-K-02) | WC-02 ties the Keep link to `g10`; P9-K-02 makes `g10` wait for the closing lines as well as the flags. A learner who judges clause 5 and locks the flags sees the outline call §07 done while the link that names clause 5 stays unticked. | `s4-v2.js`, both widths: §04 done, flags locked: `g8` true, `g10` false, row "Firm policy 1/1", readout "Answered in: ✓ §04 The record · §07 Firm policy, clause 5". | Tick the link from the flags lock: set a page gate in `polStamp`'s lock (e.g. `g10f`, no cue) and use it in Keep's link and `core`, keeping `g10` for the cue. Or label the link "§07 Firm policy, clause 5, and the closing check". |
| RK-V05 | 3 | session-4 | §02 crowd fold, `#redCopy` decline, 6797 (older than the pass, same line at 0fdd345 6783; the pass rewrote the handler around it) | The decline joins whole phrases that end in a period, so it prints ".;" mid-list and ".." at the end. | s4-rk B2, both widths: "Not yet. Still in the prompt: ...; Her husband was told in confidence that his division may be sold in 2027.; daughter Emma; Emma has about $14,000 of card debt and doesn’t want her brother told..". | `lf2.push((s.f||s.t).replace(/\.$/,''))` before the join. |
| RK-V06 | 3 | records | `passes/pass-RK-handback.md` 38 (judgment 8) and 106 (drafted "D-?" row) | The drafted row keeps Case 4 section 2 at 10 by largest remainder (measured 9.48) so the chips sum to the measured 39. D-300 (DECISIONS 307) set Case 1 the other way: "each chip is its measure rounded, so the total reads 36" against a measured 34.6. The drafted row does not name D-300, so two case pages would follow two rounding rules without a record saying which holds. | `words.js`: section 2 895 words, 895/200 + 5 = 9.48 (the editor's 898 gives 9.49); the six measures sum to 39.0. DECISIONS.md 307 as quoted. | Name D-300 in the drafted row and state one rule for case pages. Either keep largest remainder and note that Case 1's header would read 35 under it, or follow D-300 (section 2 chip 9, header and run sheet line 15 "38 minutes"). Put the choice in the instructor questions. |

## Cross-pass

- Session 2 has the same pointer on `overhaul/pass-RI` (and `pass-RI2`) line 1634: "... holds the twelve terms
  this session adds (Terms tab) and every source (Sources tab)." Its Sources tab carries `src-kessler`, whose
  `used_for.session-2` reads "the §05 citation triage ..., where it is one of the four citations to check and
  the page labels it as fabricated". This is RK-V02's pattern; one SOURCES.md rule for fabricated `used_for`
  clauses would cover both records.
- WC-01's link on Cases 1, 2, 3 and 5 (each links `#sCase` and says the lesson opens on the same questions)
  stays with instructor question 1; `checks.mjs` line 33 pins it on all five.
- RK-V06 is one rule for all five case pages (D-300 on Case 1 and the Case 4 drafted row), for the records pass.
- WC-11's "the firm’s notice to clients" (the walkthrough proposed "affected clients") follows the page's own
  "Your firm to clients" (4484); the instructor's read under DW-270 still covers the clause.
- Pass RK2 (`overhaul/pass-RK2`) already edits Session 4 and Case 4 on top of c12b3fe; check these residuals
  against its tip, not c12b3fe.

## Not checked

- ilga.gov and the eCFR were not re-read (no egress). I relied on browser read B31 and SOURCES.md.
- The live console was not exercised. Print view, screen-reader announcements and browsers other than Chromium
  were not checked.
- Appendix tasks the pass did not touch (D2, D4, D7 to D10) were not run end to end.
- The teaching-aid and rule-key .htm and .pdf exports (known stale) were not checked, nor was
  `verify-wolfram-quotes.py`.
- The editor's "156 and 56 runs" figure was not re-run; my own runs are listed above.
