# P9 verifier: Pass RR1 (the records for Passes I, J, K, RH and RS, and walkthroughs A and C)

Status: in progress (the verifier is still writing). An earlier, unfinished copy of this file
was replaced; nothing in it is relied on unless re-checked below.

Verified at 13ad67e (branch overhaul/pass-RR1), read in a detached worktree (VT). The pass's
range is 0fdd345..13ad67e. The brief is the RR1 task text (items a to f, "Never edit" list,
next ids D-320, DW-290, checklist item 32).

Severity: 1 blocks class; 2 wrong or misleading; 3 polish.

## Log

### Gate (check 4), run 2026-12-12 on VT at 13ad67e
- `gate-any.sh` (full, with verify-browser) from VT: the script printed only `gate-done` and exited 0, so no check exited non-zero. Summary lines: test-editorial-regions "summary: 9 passed, 0 failed"; verify-editorial "16 rule(s) clean, 0 hard failure(s), 2 advisory" (A12 session-1, A15 session-5: both present at 0fdd345, no served page in this diff); verify-browser "summary: 0 failure(s)"; checks.mjs "summary: 0 failure(s)"; test-outline "outline and earned checks behave as checkpoint 3 asks"; verify-facts "clean; 2 high-volatility record(s) past their window, advisory" with "OK (d)"; verify-stamps "0 stale (today 2026-12-12)"; build-changelog "OK changelog/index.html matches CHANGELOG.md"; test_live_console "137 passed, 0 failed"; test-case-viewer "summary: 0 failure(s)".
- `git status --short` in VT after the gate: 0 lines (build-case.mjs, the one generator the gate runs without --check, rewrote identical bytes).
- The editor's gateAllGreen true and gateReds [] hold.

### Diff scope, dashes, commits cited
- `git diff --name-only 0fdd345..HEAD`: 7 files, all records (DECISIONS.md, deferred-work.md, term-start-checklist.md, and the overhaul folder's handback-draft.md, changelog-draft.md, progress.md, pass-handbacks.md). No served page, script, generated fence, findings file or passes/ file changed, so part 3 (learner check of touched tasks) has no task to run: n/a, and the editor's learnerRun "n/a" holds.
- Em dashes: 0 added and 0 removed lines carry U+2014; 0 added lines carry `&mdash;`, `&#8212;` or `&#x2014;`; 0 en dashes either way. Whole-file U+2014 counts unchanged (DECISIONS 2 and 2, register 118 and 118, the other five 0). The editor's emDashFigures hold.
- Ids: D-320 to D-383 each occur once as a row id and none existed at 0fdd345; DW-290 to DW-306 each occur once and none existed at 0fdd345; DW-307 and D-384 are unused, as the "next id" sentence and the openItems say. No reuse, no gap.
- 61 commit ids appear in added lines. 58 resolve to ancestors of 13ad67e. Three are not ancestors, and the text says so for each: 74c6a8d and cb8b0ca (Pass RW1, not merged here) and d62a1a8 (`overhaul/pass-L`, cited in DW-303 as a branch tip). None is missing.
