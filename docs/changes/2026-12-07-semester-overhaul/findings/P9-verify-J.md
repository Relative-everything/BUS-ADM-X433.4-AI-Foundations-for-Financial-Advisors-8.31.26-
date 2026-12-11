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
