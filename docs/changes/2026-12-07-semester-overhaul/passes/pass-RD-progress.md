## Pass RD: documentation residuals and the records for Passes H and S

Branch `overhaul/pass-RD`, from 4476b2e (the documentation pass, Pass H and Pass S merged). The branch existed with no commits beyond 4476b2e and was held by the stale worktree `wf_cbd802b6-29c-1`; it is checked out in `.claude/worktrees/wf_890c33f5-9e3-1` with `--ignore-other-worktrees`. Work lists: `findings/P9-verify-D.md` (residuals P9-D-01 to P9-D-11), then the records for Passes H and S with the corrections of `findings/P9-verify-H.md` and `findings/P9-verify-S.md`. Records only: no served page, script, `SOURCES.md`, FACTS record or instructor note other than the term-start checklist is edited. Passes I to L, RH and RS were still running and get no rows, entries or questions here.

### The residuals, re-checked at 4476b2e

| Residual | Reproduced | What changed |
|---|---|---|
| P9-D-01 | Yes: `cases/case-1.html` carries "Shift+U: show every key" and a one-way handler ending "Every key shown" (from 5e2cc3f); `cases/case-2.html` has no handler. | DW-238: the Shift+U clause names Case 2 only and records Case 1's gain in 5e2cc3f; the `#ptrack` and `#rail` half stays for both pages. |
| P9-D-02 | Yes: DW-048 is closed (accepted as-is, 2026-08-27) and MAINTAINING's "Standing purge list" says "Do not re-open it". | DW-230 lists only the default model id under `LMBOX` and says why "Nothing is graded on it and nothing breaks without it." is not on the list. |
| P9-D-03 | Yes: B31 ("Record H confirmed", committed in 8c67f6a, an ancestor of 2bbbc0f); `src-il-pipa` is at M in `SOURCES.md`. | DW-245 holds the integrator's step after Pass K merges (restore H with B31's retrieval note; Case 4's chip moves with it); a dated note on D-251; DW-270 and question 4.7 no longer ask about the chip; the draft's "Already answered" points to DW-245. `SOURCES.md`, FACTS and the pages untouched. |
| P9-D-04 | Yes. | `d294b9a` cited wherever the item number, quote or clause is that version's: DW-237, DW-238, DW-240, DW-242, DW-243, DW-245, DW-266, DW-268, questions 2.3 and 2.4. DW-239 and DW-241 cite items 1 and 3, numbered and worded the same in both versions, and are unchanged. |
| P9-D-05 | Yes (the lines have moved: Argon at `session-1/index.html` 2343 and 2346, footers 2748 and 2757; the chart data plots Gemini 4 Hydrogen). | Checklist item 16 names the source records `src-arena-board` and `src-gemini-models` and the three FACTS snapshot records, and says the chart plots no Argon point. |
| P9-D-06 | Yes. | DW-235's F45 no longer holds "watch before class" (DW-250's); DW-250 names DW-183 beside checklist item 10. |
| P9-D-07 | Yes. | A dated note on D-242: the page keys 0 on its exact question; the shorthand is false as written (S4-P7-09, DW-254). |
| P9-D-08 | Yes, and wider: the Session 3 run sheet and teaching aid also budget 15 and ask for a choice, and the Session 4 teaching aid prints 15 twice; every session page has printed 10 since 8b03e1f. | Hand-back draft Part 2 A: the notes move to 10 now under answer 1 (D-282), in the passes that hold them; only the reserve figures wait on the adopted draft. |
| P9-D-09 | Yes. | Checklist section F's header: items 15, 16 and 20 week-before; 17 to 19 when a key or a capture allows; 21 to 24 one sitting before Session 1. |
| P9-D-10 | Yes. | Checklist item 11 carries `attest-verified.mjs`'s real form, as item 23 does. |
| P9-D-11 | The draft half, yes; the register half was already fixed at 4476b2e by the integrator's merge (line 17 reads "have no rows here beyond DW-227"). | Question 1.2's record reads "Pass C call 4 and open item 3". |

### Commits

| What | Where | Commit |
|---|---|---|
| The eleven residuals, as above. Fast gate as green as at 4476b2e. | `docs/deferred-work.md`, `docs/next-term/DECISIONS.md`, `instructor-notes/term-start-checklist.md`, `handback-draft.md`, this file | 529072a |
| DECISIONS D-286 to D-319: one entry per judgment call in Pass H's hand-back (calls 1 to 9 and 11 to 18; call 10, the break, is D-282) and per judgment call or drafted entry in Pass S's (calls and drafted entries on one choice merged into one entry: 17 entries). Each cites its call and the commits that applied it; verifier findings that bear on a call are named beside it. Nothing is attributed to the instructor beyond what the records say (D-261, D-283, D-284). | `docs/next-term/DECISIONS.md`, this file | b5b631a |
| Register DW-272 to DW-287: Pass H open items 1, 7, 8 and 10 and proposed rows 1 to 4 and 6 (five rows; row 4 corrected as H-V08 asks, without "Project coordinator"); Pass S open items 1 to 6, 8 to 10, 12, 14 and 15 and proposed rows 1 to 7 (eleven rows; the CLAUDE.md half of open item 8 is DW-229's, which gained a progress note). Left out as already rows or done: Pass H open items 2 to 6 (DW-231, DW-233, DW-267, DW-232, DW-218), 9 (DW-224, browser read A07), 11 (DW-250; DW-048, closed) and 12 (DW-271), proposed row 5 (`verify-style` skip list, done in the merge 4476b2e); Pass S open items 7 (done in 4476b2e), 11 (off-site: checklist) and 13 (informational). The paragraph above the table and its next id (DW-288) updated. | `docs/deferred-work.md`, this file | this commit |
