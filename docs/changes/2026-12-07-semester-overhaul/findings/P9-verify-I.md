# P9 verify: Pass I (Session 2 and Case 2)

Verifier: independent, read-only. Head checked: 299ae02 (detached worktree). Base: 959e338.
Status: IN PROGRESS. The note said an earlier verifier had started this file; no such file existed in the main checkout or any worktree on 2026-12-11, so this file starts fresh.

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

### Residual candidates (being verified; final table at the end)
- I-R1 (sev 3, prose leftover): session-2/index.html:2077, inside `<details class="tfold" id="hwAfter">` whose summary is "After class: rewrite your weakest template" (added by this pass; at 959e338 the rewrite was an in-class step under "Rewrite the weakest of the three", s2-959 line 2019). The kept line reads "Paste it into your tool and run both versions on the same input before you leave this section." Fix: "Paste it into your tool and run both versions on the same input." (the run sheet already says the rewrite is after class).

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
