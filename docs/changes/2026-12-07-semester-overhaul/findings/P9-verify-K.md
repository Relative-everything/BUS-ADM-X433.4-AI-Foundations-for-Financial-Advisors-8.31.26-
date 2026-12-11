# P9 verify K: independent verification of Pass K (Session 4 and Case 4)

Verifier, read-only. Pass head `cd09ab6` (branch `overhaul/pass-K`), base `959e338`. Detached checkout
`/tmp/claude-0/s/941159040808/scratchpad/wt/verify-K` (removed at the end). Scratch and harness:
`/tmp/claude-0/s/941159040808/scratchpad/p9-K/`. Started 2026-12-11.

Status: IN PROGRESS (written early; appended as checks complete). A first verifier stopped at a usage
limit after writing only the header of this file; this run re-created the worktree at `cd09ab6` and
does every check from the start.

## Summary

(to be filled in)

## Residuals

| id | sev | page | where | what | evidence | fix |
|---|---|---|---|---|---|---|

## Notes as checks run

### Gate (check 7), run on the verify checkout at `cd09ab6`

`gate-any.sh` (full, with `verify-browser`): one non-zero exit.

- `RC=1 verify-stamps`: `STALE index.html 2026-11-29, want 2026-12-10 (last commit)`. Every other page `ok`
  (session-4 and case-4 both `2026-12-11 (last commit 2026-12-11)`). Cause as the editor says: the Case 4
  card title on the hub changed in `5e2a0ce`; the hub stamp is outside this pass. Listed, not a pass defect.
- `test-outline`: 101 PASS, 0 FAIL. `verify-browser`: `0 failure(s)`. `test-editorial-regions`: 9 passed.
  `checks.mjs`: 0 failures. Every generator `--check` exits 0. `git status` after the gate: clean (only the
  ignored `.verify-shots/`).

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

