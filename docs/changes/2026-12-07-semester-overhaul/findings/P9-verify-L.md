# P9 verify: Pass L (fix pass for Session 5 and Case 5)

Read-only verifier, 2026-12-12, run started 15:32 UTC. This run replaces the two earlier partial
runs of this file (06:05 UTC, header only; 10:23 UTC, gate and minutes only). Nothing below is
carried from them unless re-measured in this run.

Detached worktree of the pass head `8e1f5b4` at `/tmp/claude-0/s/941159040808/scratchpad/wt/verify-L` (VT);
base `959e338`. Scratch: `/tmp/claude-0/s/941159040808/scratchpad/p9-L/v3/`. Pages: `session-5/index.html`,
`cases/case-5.html`, `instructor-notes/session-5*.md` and the teaching aid. Method: agent-brief-P7 checks 1 to 7;
agent-brief-P8 decisions, standing rules and instructor answers; review rows from the MAIN checkout's
`findings/P7-session-5.md`; P7-cohesion rows naming these pages; P6-hub-and-shared Part D items.

Status: in progress (written early; appended as the checks run).

## Summary

(pending)

## Residuals

| id | sev | page | where | what | evidence | fix |
|---|---|---|---|---|---|---|

## Notes as the checks run

### Check 7, the gate (run 15:33 to about 15:50 UTC from VT with `gate-any.sh`)

Every check exits 0: the script printed only `gate-done` (logs `/tmp/claude-0/s/941159040808/scratchpad/gate-logs/verify-L__/`).
`test-outline` 97 PASS, 0 FAIL ("summary: outline and earned checks behave as checkpoint 3 asks"); `test-editorial-regions`
"summary: 9 passed, 0 failed", T7 "session-5 1 literal / 2 entity"; `checks.mjs` "summary: 0 failure(s)", with the four new
Session 5 lines (AS_OF against both FACTS records, "LIFE rows (21) match ... Mythos rows left off", "OAI groups (3) match");
`verify-browser` "summary: 0 failure(s)"; `verify-stamps` "ok session-5/index.html 2026-12-11 (last commit 2026-12-11)",
"ok cases/case-5.html 2026-12-12 (last commit 2026-12-12)", "0 stale". `git status --short` in VT after the gate: empty.
Editor's claim "gate all green" holds.


### Check 4 and 3, Session 5 learner run at 1280 by 800 (scripts in `p9-L/v3/run/`, outputs `*-1280.txt`)

Every task driven with real (trusted) Playwright clicks on fresh loads, appendix opened with "+ Advanced". Paths:
right, wrong, empty lock, show without answering, partial answer then show, post-show clicks, Shift+U then
clicks. What held:

- Bridge: four items of four options; one pick settles an item (all options disabled, "(your pick)" beside the
  key). Keys a, c, b, c. Every distractor's feedback opens "Not quite: the key is (x)", names the mistaken idea
  and ends with "Session N, section NN (Title)"; titles and numbers match the earlier cores at `959e338`. Show
  path: "4 of 4 settled · none answered · 4 shown by the key", no cue, outline 0/1. Two answered then show: outline
  done (earned at the first pick), cue g1 not earned, gap line counts only the two answered.
- sCase: empty lock "Pick a step and a reason first, or use the other button..."; step-only lock names the
  missing reason; call 1 shown then call 2 locked earns no gCase (P7-S5-02 fixed); call 1 locked then call 2
  shown earns outline 1/1 and no cue; exact count prints "Exactly." (P7-S5-12 fixed).
- s1: lock "Lock my ticks" with "None of them"; empty lock names both ways out; show draws the key with no
  ticks locked, ticks frozen. Gate builder fold: Advance always live, declines "Both slots are empty" / "The
  quality rule slot is empty ..."; show draws the six-pair table only ("Key shown without a pair chosen." /
  "Key shown before your pair ran all four steps."), slots left as the learner left them (P7-S5-03, -11 fixed).
- E3, s7 sorters: bucket press with nothing in hand earns nothing; partial then show "2 placed by you · 1 right ·
  8 shown by the key"; show then bucket press earns nothing.
- E4: keys c, a, b, c, a; option (a) now reads "Understood: they read it right, or improved it" and sentence 5's
  evidence label "Their change" (P7-S5-07 fixed). One called then show: "You called 1 yourself · 1 right".
- E7: slot press with nothing in hand earns nothing; show then press earns nothing; g3 needs beat 1 and the file
  sort, not after a show of either. E8: lock "Lock my prediction", empty lock writes a decline in the result
  panel, Run enabled only after lock, g4 after the run; show "3 of 6 broke. Key shown without a prediction."
  E9: g5 not on a show; options aria-disabled after show; "Run it again" earns nothing after show.
- E2: "Tick exactly three inputs first, ..."; show hides Ship and Hold. E6: lock names the missing fields
  ("Pick an entry for Date, Model id, ..."); row shown then memory placed earns no ga6 (P7-S5-37 fixed).
  E1: Next is `disabled aria-disabled="true"` at load, both cleared on Start; show before a run then a full run
  earns nothing.
- s5/s8: "Move the slider to your guess first, ..."; "Pick one of the six first, ..."; s5 locked + s8 shown:
  outline part 1/2, no g6. E10: port press with nothing in hand earns nothing; show then wiring earns nothing.
  E11: gl after lock, a second question, a push and four proposals; show disables the lock; post-show send and
  push earn nothing. Discussion: vote 1 after the key does nothing (holder `data-empty`); second vote after the
  key prints "After the key: a. No first vote was cast, so there is no change to read."; ga5 on the full path.
- Shift+U: label "Shift+U: show every key" visible at 1280, 861 and 860 px, hidden at 859 and 390 px, "Every key
  shown" after the press; second press keeps it on (one-way); ignored in a text field and a textarea. Controls
  still live afterwards: s1Reset, s2Copy, s4Again, e2Fix, e2Copy, e6Copy, e1Copy, libSend, libPush; pressing each
  (and Start, Next) earned no cue and no outline check. No console error, no page error, no storage, no cookie,
  0 px page overflow on any run; the only requests are four Google Fonts files.

What did not hold is in the residuals table (show controls left live after a finished task and the status line
they write; the outline row for 00 after one of four picks).
