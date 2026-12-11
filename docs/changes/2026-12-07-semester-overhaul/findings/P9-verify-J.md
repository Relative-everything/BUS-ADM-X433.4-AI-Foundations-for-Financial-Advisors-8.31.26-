# P9 verify: Pass J (Session 3 and Case 3)

Verifier's findings on pass head f65c0c9 (detached checkout). Read-only on every
page; this file is the only write. Written early and appended as the checks run.

Status: in progress.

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

