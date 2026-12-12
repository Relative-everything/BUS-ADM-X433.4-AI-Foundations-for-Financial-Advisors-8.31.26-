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

### Item a (DECISIONS), read entry by entry against the records
- Mapping: Pass I calls 1 to 13 are D-320 to D-332 (call 14, the task count, is D-284 at 0fdd345: holds). Pass J calls 1 to 26 are D-333 to D-358. Pass K's eleven calls are D-359 to D-368, calls 6 and 10 in D-364. Pass RH's eight calls and four drafted entries are D-369 to D-375 (calls 3 and 4 with drafted entry 4 in D-371). Pass RS's ten calls and four drafted entries are D-376 to D-383 (calls 1, 2 and 4 in D-376). Every call has an entry; none is attributed to the instructor except where a record says so (answer 2, D-283; "pending the instructor" in D-372).
- Figures re-read against the hand-backs and match: D-320 (61 = 7+10+8+5+7+6+15+3; 58.1; 45.7; about 75), D-322 (84 to 59, allocation 120), D-327 (32; 3, 7, 5, 6, 3, 1 = 25), D-334 (61 to 60 = 7+10+6+4+7+6+15+5; 4.8; 54.3; 70.5), D-341 (3+6+5+12+2+1 = 29; 27.7 to 29.7), D-349 (8.5 to 10 px; 10.8 to 13.2), D-361 (1, 5, 2, 2, 1, 1; 39 from 30; 39.3, 26.9), D-362 (60.8, 71.1, 4.9, 16.5, 5.5), D-363 (104 against 100.9; 164; nine over), D-369 (9+7+6+8+6+4+7+4 = 51; 51.0), D-376 (134, 148, 0 of 189; 5, 6, 0 of 13; 104 of 162; 22 of 155), D-377 (30 of 155 against 22; 0 of 154).
- Verifier corrections applied as the brief asked: I-R5 in D-323 ("hides it under 720 px", session-2/index.html:1113 `@media (max-width:720px){#ovr{display:none}`); RH-V02 (a) in D-374, (b) in D-375, (c) in D-371, each in the verifier's words; RH-V01 beside D-369's call, not in place of it.
- Commits named in "applied in" traced with `git log -G` over 959e338..0fdd345 (sample of 17): "one minute over the hour" first in 9ca90cd (D-320); "guidance unread" in 6100e9a (D-326); "Appendix terms", "write them down now" and "These are your approval points" in c1830c8 (D-328, D-329, D-331); "Your assignment said to stop and ask." in b51ca1d (D-324); "No pick given" in 0031f13 and a70e946 (D-345); "Bridge poll (optional)" in c83128f (D-346); "placed words in a space" in a70e946 (D-355); "flags open once its draft has been marked" in 75ea3d4 (D-339); "Twenty is a guess too" and "prompts with nothing about a client only" in e54f680 (D-360, D-365); "If you have 51 minutes" in 658ac23 (D-369); "Nothing placed yet" and "No cell filled yet" in 9db2c80 (D-374). All hold. Two lists are short of a WIP commit that also carried the change: the 720 px rule of D-323 is first in 17b0073 (not listed), and the D-340 hand-off sentence is first in 0031f13 (D-340 lists a70e946 only). Not a residual: "applied in" names where the change landed, and both later commits do carry it.
