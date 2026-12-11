# P9 verification of Pass RH (residual fixes for Session 0.1, Session 1 and Case 1), head 0237969

Read-only verification in a detached worktree of 0237969 (`/tmp/claude-0/s/941159040808/scratchpad/wt/verify-RH`). Started 2026-12-11. Scope: `git diff --stat 4476b2e..HEAD` (11 files). Work list: the residuals H-V01 to H-V08 in `findings/P9-verify-H.md`. Scratch: `/tmp/claude-0/s/941159040808/scratchpad/p9-RH/`.

Status: IN PROGRESS.

Resumed 2026-12-11 by a second verifier. The first verifier stopped after writing only the header above; it left no findings and no scratch results (`p9-RH/` was empty). The worktree was removed and re-created at 0237969, the gate re-run, and every check below was made with this verifier's own scripts (in `p9-RH/`). The editor's report (`cached/RH.json`) and the pass's own harnesses in `scratchpad/rh/` were read, not trusted.

## Progress log

- Worktree re-created at 0237969; diff stat 4476b2e..0237969 confirmed at 11 files, 159 insertions and 22 deletions; seven commits (658ac23, c39e6ae, edf181b, 3a289e4, 78e67fa, 9db2c80, 0237969). Full gate started.
- Gate (`gate-any.sh`, full, with `verify-browser`) on the worktree at 0237969: 2 min 2 s, no non-zero exit, `git status` empty afterwards. `test-editorial-regions` 9 passed (T7: session-0.1 0/0, session-1 1/41); `test-outline` 95 PASS, including the three new Session 0.1 steps; `verify-browser` 0 failures; `checks.mjs` 0 failures; `verify-stamps` 0 stale. Logs: `scratchpad/gate-logs/verify-RH__/`.
- H-V02 and H-V08 confirmed as handled elsewhere: `overhaul/pass-RS` 620bbfe prints "Self-paced &middot; about 80 minutes" (index.html 1353) and "(self-paced, about 80 minutes)" (README.md 98); `overhaul/pass-RD` DW-275 drops "Project coordinator" (pass-RD-progress.md 27).
- H-V01 lead: section 11, which the new path drops, holds the only learner-facing "Reading for Session 1" card (READINGS fence s1, session-0.1 2307 to 2319, inside `#s11`) and the "Open Case 1 first" hand-off. Being checked.
- Learner run, Session 0.1 (`p9-RH/s01.js`, results `p9-RH/out/s01.json`): eight paths (empty, one, N-1, wrong, right, show, show after two answers, empty lock then show) on t-newchat, t-instructions, t-memory, t-vocab, t-ready and t-privacy, plus Shift+U, at 1280x800 and 390x844. All five changed declines read as the editor says; right and wrong earn exactly 1 each; every other path earns 0; 0 console or page errors, storage writes or scripted commit clicks; only Google Fonts requests; overflow 0.
- H-V03 measured (`p9-RH/taps.js`): at 390 `#privRange` 304x6 at 4476b2e and 304x40 at head; footer summary 350x25.6 and 350x41.6. A pointer click 2 px inside the top edge and 2 px inside the bottom edge of the 40 px box both set the value; ArrowLeft moves it; the fold opens on a tap near its bottom edge. 1280 unchanged (560x6). Outline drawer links 30.9 px x 12 at 390 (pre-existing, shared sheet).
- Case 1 t-next (`p9-RH/c1.js`): ten paths at each width as the editor says; markup in the line is escaped (no script ran); label row 48.6 px at 390; Session 1 footer `#src-regsp` carries the new used_for wording and the page loads clean at both widths.
- H-V04, H-V06 confirmed against the page: Session 1 2652 "Closing check &middot; in writing, then compare &middot; about 3 minutes"; NPI named at 1644 (glossary card in `#s1`) and at 2468 and 2473 (section 04's sort, `#s13`), nowhere in section 01.
