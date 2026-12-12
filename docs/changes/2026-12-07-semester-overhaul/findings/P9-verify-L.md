# P9 verify: Pass L (fix pass for Session 5 and Case 5)

Read-only verifier, 2026-12-12 (run started 10:23 UTC; an earlier verifier run of this pass stopped at
about 06:05 UTC after writing only a header, and this file replaces that header). Detached worktree of the
pass head `8e1f5b4` at `/tmp/claude-0/s/941159040808/scratchpad/wt/verify-L` (VT); base `959e338`.
Scratch: `/tmp/claude-0/s/941159040808/scratchpad/p9-L/`. Pages: `session-5/index.html`,
`cases/case-5.html`, `instructor-notes/session-5*.md`. Method: agent-brief-P7 checks 1 to 7,
agent-brief-P8 decisions, standing rules and instructor answers; review rows from the main checkout's
`findings/P7-session-5.md`.

Status: in progress (written early; appended as the checks run).

## Summary

(pending)

## Residuals

| id | sev | page | where | what | evidence | fix |
|---|---|---|---|---|---|---|

## Notes as the checks run

### Gate (check 7), run 10:24 to 10:27 UTC from VT with `gate-any.sh`

Every check exits 0: the script printed only `gate-done` (logs `/tmp/claude-0/s/941159040808/scratchpad/gate-logs/verify-L__/`).
`verify-browser` "summary: 0 failure(s)"; `test-outline` 97 PASS, 0 FAIL ("outline and earned checks behave as checkpoint 3
asks"); `test-editorial-regions` "9 passed, 0 failed", T7 session-5 "1 literal / 2 entity"; `checks.mjs` "0 failure(s)" with
the three new Session 5 calendar checks; `verify-stamps` "0 stale" (session-5 2026-12-11 = its last commit ea06101;
case-5 2026-12-12 = 1ce99ca). `git status --short` in VT after the gate: empty (the gate's `build-case.mjs`, run without
`--check`, rewrote its outputs byte for byte).

### Minutes (check 2), own script `p9-L/m9.js` (rendered text nodes outside closed details, closed-fold summaries counted, sr-only and SVG apart, plus visible `.do` / gold `.plab` task minutes)

Session 5 head, 1280 as loaded = 390 = every fold forced closed: s0 594 w + 4 = 6.97 / chip 7; sCase 358 + 4 = 5.79 / 7;
s1 366 + 2 = 3.83 / 4; s5 387 + 4 = 5.94 / 6; s7 327 (+47 SVG) + 3 = 4.63 (4.87) / 5; sE5 294 (+13) + 14 = 15.47 (15.54) / 16.
Core 42.66 (42.96 with SVG) against the printed 45. Base 959e338: 6.65, 5.79, 3.83, 6.10, 4.63, 16.30 = 43.33 (43.64).
The editor's before and after figures reproduce to 0.01 min.
Appendix (Core only off, + Advanced): E3 8.20 (8.34) / 8, E4 6.55 (6.67) / 7, E7 10.28 (10.72) / 11, E8 4.51 (4.94) / 5,
E9 6.23 (6.70) / 7, E2 7.27 / 7, E6 9.65 / 10, E1 10.70 (10.93) / 11, E10 6.48 (6.81) / 7, E11 9.62 (10.04) / 10.
Case 5 head (1280 = 390): brief 3.30 / 3, commit 5.74 / 6, deliverable 4.93 / 5, built 11.46 / 11, check 1.71 / 2,
next 1.71 / 2; total 28.85 against the header's 29. Base: deliverable 7.63 / 8, built 11.37 / 12, total 31.45 / 33.
With every fold closed the deliverable is 3.77 (its "advisor checked" fold is open at load).

