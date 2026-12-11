# P9 verify: Pass J (Session 3 and Case 3)

Verifier's findings on pass head f65c0c9 (detached checkout). Read-only on every
page; this file is the only write. Written early and appended as the checks run.

Status: in progress. A second verifier took over on 2026-12-11 after the first stopped at a usage
limit; it re-created the detached checkout at f65c0c9, re-ran the gate and is completing checks 1 to 7.
Scratch for this run: `/tmp/claude-0/s/941159040808/scratchpad/p9-J/`.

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

