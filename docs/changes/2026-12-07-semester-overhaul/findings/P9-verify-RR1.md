# P9 verifier: Pass RR1 (the records for Passes I, J, K, RH and RS, and walkthroughs A and C)

Status: in progress (the verifier is still writing).

Verified at 13ad67e (branch overhaul/pass-RR1), read in a detached worktree. The pass's
range is 0fdd345..13ad67e: ten commits, seven record files, no served page.

Severity: 1 blocks class; 2 wrong or misleading; 3 polish.

## Method

- The diff 0fdd345..13ad67e, file by file, against the records each new line cites.
- Every new DECISIONS entry, register row, checklist item, hand-back question and changelog
  paragraph read against the passes/ record and the verifier file it transcribes.
- Id sequences (D-, DW-, checklist items, question numbers) checked for gaps and reuse.
- The gate run from the worktree.

## Log

### Gate, run 2026-12-12 on VT at 13ad67e
- `gate-any.sh` (full, with verify-browser) from VT: every check exits 0; the script printed only `gate-done`. verify-browser "summary: 0 failure(s)"; checks.mjs "summary: 0 failure(s)"; test-outline "outline and earned checks behave as checkpoint 3 asks"; test-editorial-regions "9 passed, 0 failed"; verify-editorial "16 rule(s) clean, 0 hard failure(s), 2 advisory" (A12 session-1/index.html:2154, A15 session-5/index.html, both present at 0fdd345); verify-facts clean with 2 ADVISE (b) records outside this pass (aa-frontier-scatter-2026-07, aa-cost-frontier-2026-08); verify-stamps 0 stale; build-changelog "changelog/index.html matches CHANGELOG.md".
- `git status --short` in VT after the gate: 0 lines (build-case.mjs, run without --check by the gate, rewrote identical bytes; `.verify-shots/` is ignored).
- The editor's gateAllGreen and gateReds [] hold.

### Diff scope and dashes
- `git diff --stat 0fdd345..HEAD`: 7 files, all records (DECISIONS.md, deferred-work.md, term-start-checklist.md, handback-draft.md, changelog-draft.md, progress.md, pass-handbacks.md). No served page, script, generated fence or passes/ file changed, so there is no learner check to run (part 3 n/a).
- Em dashes in the diff: 0 added, 0 removed (U+2014, `&mdash;`, `&#8212;`, `&#x2014;`); 0 en dashes added. The editor's emDashFigures hold.
- Every commit the new text cites as a merge or head resolves: d8f609b, e2b53a4, 8832580, 93732e2, 806da99, 0fdd345 (merges of I, J, K, RH, RD, RS) and 299ae02, f65c0c9, cd09ab6, 0237969, e813a96, 482ac2c (heads) are ancestors of 13ad67e; 74c6a8d, cb8b0ca, 168f77e, 0c9fafa and 054bade exist but are not in this branch (RW1 and the integrator's later work), as the text says.


### DECISIONS: mapping of the new entries to the records (read so far)
- Pass I calls 1 to 13 are D-320 to D-332; call 14 is D-284 (existing). Pass J calls 1 to 26 are D-333 to D-358. Pass K's eleven calls are D-359 to D-368, with calls 6 and 10 in one row (D-364, "Record: Pass K, calls 6 and 10"). Pass RH's eight calls and four drafted entries are D-369 to D-375, with calls 3 and 4 in one row (D-371). Pass RS's ten calls and four drafted entries are D-376 to D-383. Ids D-320 to D-383 run without a gap or a reuse; the brief's "next id D-320" holds.
- D-345's "applied in the WIP commit 0031f13 and in a70e946": "No pick given." is added in 0031f13, present in a70e946 and absent in 34f731f. Holds.
- D-362 carries Pass K's own figures (60.8, 4.9, 16.5, 5.5). `grep -c "P9-K\|P9-verify-K" DECISIONS.md` = 0, so the editor's "left" item "D-362 already carries both the editor's and the verifier's measures" is not true (the verifier's 60.3, 5.5 to 5.9, 16.4 and 4.8 are nowhere in D-362). Report-only: nothing in the brief asked RR1 to put them there (P9-K-01 goes to Pass RK).
- RS-V01's figures and RS-V02's band wording appear verbatim in hand-back 6.8, checklist item 28 and the changelog's hub sentence (main-checkout P9-verify-RS.md read for the exact text).
