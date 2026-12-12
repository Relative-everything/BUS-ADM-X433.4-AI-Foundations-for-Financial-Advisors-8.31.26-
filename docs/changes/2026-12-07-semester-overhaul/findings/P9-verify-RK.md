# P9 verify RK: independent verification of Pass RK (Session 4 and Case 4)

Verifier: independent, read-only. Worktree: detached at c12b3fe (pass head), base 0fdd345.
This run started 2026-12-12 15:30 UTC. Status: IN PROGRESS (this file is appended as checks complete).
An earlier run (started 10:23 UTC, committed in d020550 as partial) left a static read. It is kept
verbatim in the next section. This run re-checks every item in it independently and does not rely on it.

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

