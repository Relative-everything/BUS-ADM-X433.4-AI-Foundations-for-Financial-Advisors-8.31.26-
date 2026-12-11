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
| Session 4 | 19 x 3-6 x 2 = 150 runs (`out/s4-run.log`) | 0 | 0 | 0 in every run | 0 (one Google Fonts request, aborted) | 0 |
| Case 4 | 6 x 5-6 x 2 (`out/c4-run.log`) | 0 | 0 | 0 | 0 (one Google Fonts request, aborted) | 0 |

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
  wrong paths (row `s9` stays at what the flag task gave it: residual P9-K-02); D1 "Start again" after an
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
wording; at `959e338` Session 3 says "labels" and "kept in the file". The key holds either way.

Closing pointer (`session-4/index.html:5191`): "Next: Session 5, Final Project and Advisor Use Case Deep
Dive. It opens with recall questions on the sessions so far, then Case 5: the one-pager that has to
survive a model change." At `959e338` Session 5's title is that, its `s0` opens "Retrieval bridge … Four
Sessions, Four Questions … One question from each session so far", and its `sCase` is "The One-Pager That
Has to Survive a Model Change". It matches, and it still matches on `overhaul/pass-L` (`d62a1a8`), whose
item 4 rests on Session 4 section 04 "The Record an Examiner Can Re-Check" (`s7`), which still carries that
title and the lede its feedback quotes.
