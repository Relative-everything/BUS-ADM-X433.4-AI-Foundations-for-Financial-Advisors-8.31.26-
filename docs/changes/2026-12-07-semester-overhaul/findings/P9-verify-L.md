# P9 verify: Pass L (fix pass for Session 5 and Case 5)

Read-only verifier, 2026-12-12, run started 15:32 UTC. This run replaces the two earlier partial
runs of this file (06:05 UTC, header only; 10:23 UTC, gate and minutes only). Nothing below is
carried from them unless re-measured in this run.

Detached worktree of the pass head `8e1f5b4` at `/tmp/claude-0/s/941159040808/scratchpad/wt/verify-L` (VT);
base `959e338`. Scratch: `/tmp/claude-0/s/941159040808/scratchpad/p9-L/v3/`. Pages: `session-5/index.html`,
`cases/case-5.html`, `instructor-notes/session-5*.md` and the teaching aid. Method: agent-brief-P7 checks 1 to 7;
agent-brief-P8 decisions, standing rules and instructor answers; review rows from the MAIN checkout's
`findings/P7-session-5.md`; P7-cohesion rows naming these pages; P6-hub-and-shared Part D items.

Status: in progress (written early; appended as the checks run). Residual rows P9-L-01 to P9-L-05 are final as written; more rows may follow below them.

## Summary

(pending)

## Residuals

| id | sev | page | where | what | evidence | fix |
|---|---|---|---|---|---|---|
| P9-L-01 | 2 | cases/case-5.html | t-built cost reveal, lines 2116 to 2119 (pre-existing: same three branches at `959e338` lines 2164 to 2168) | A pick below the fee is told it is right. The fallthrough branch serves g = 0, 1 and 2, so 1 cent and 5 cents get "Right." although the fee was fifteen cents. | Trusted clicks, fresh loads, 1280 and 390: "You said 1 cent: about one fifteenth of the fee. Right. So fees are never the reason to read one draft and call it tested." and "You said 5 cents: about a third of the fee. Right. ..." (`run/c5-1280.txt`, `run/c5-390.txt`). Code: `g>=5?'A fair guess ...': g>=3?'Right order of thinking, still high. ...': 'Right. So fees are never the reason ...'`. | Give g < TRUE its own branch, e.g. "Low: the fee was fifteen cents, so still nothing to stop you testing. Fees are never the reason to read one draft and call it tested.", and keep "Right." for g === TRUE only. |
| P9-L-02 | 2 | cases/case-5.html | t-brief reveal, lines 1950 to 1952 (the ternary this pass edited for P7-S5-23; the fallthrough is pre-existing) | Every guess from 0 to 61 days gets "About right." A learner who guessed a week is told "54 away. About right." | Slider moved to 7 by keyboard, locked: "You said 7 days. It was 61: 54 away. About right. Now look at day 12 ..." (`run/c5-1280.txt`). Branches: `g>120` "You expected more than two months", `g>NOTICE` "Close, and still generous.", else "About right." | Add a low band: for example g >= 45 "About right."; g < 45 "Shorter than the real notice: it was 61 days, the floor the vendor promises. Now look at day 12 ..."; keep the g > 61 branches. |
| P9-L-03 | 3 | session-5/index.html | Show controls after a finished task: E3 `#e3Show`, section 07 `#s7KeyShow`, E7 beat 1 and `#s2PkShow`, E9 show, E11 `#libGovShow`; partial-then-show lines on E6 memory and E7 beat 1 | The show control stays enabled after the learner has placed or picked everything, and pressing it writes "Key shown without an answer." beside a complete answer. Earns nothing (no cue, no outline change), but the status line misstates what the learner did. Session 4 disabled its show controls on commit for the same reason (P9-K-04). | 1280 and 390: E3 after "10 of 10 placed · 10 right", show enabled (`"show":"e"`), press writes `e3ShowMsg: Key shown without an answer.`; section 07 after "8 of 8 placed · 8 right", `#s7KeyMsg` "Key shown without an answer."; E7 beat 1 complete then show: "KEY SHOWN · 8 OF 8 PLACED BY YOU BEFORE IT" with "Key shown without an answer."; E7 files complete then show: "8 OF 8 PLACED BY YOU · 0 SHOWN BY THE KEY Key shown for the files you had not placed." with "Key shown without an answer."; E9 all three picked then show: "Key shown for the rows you had not picked; your picks stay as you left them."; E11 four of four placed, `#libGovShow` still enabled; E11 one placed then shown: "4 OF 4 PLACED Key shown for the proposals you had not placed." (does not split placed from shown, unlike the sorters' "2 placed by you · 1 right · 8 shown by the key"); E6 memory two placed then show: "Key shown without an answer." (E6 memory itself disables its show on completion, `"mshow":"D"`). Outputs `run/s1e3e4-*.txt`, `run/rest-*.txt`, `run/e7to1-*.txt`, `run/probe2-1280.txt`, `run/probe3.txt`. | Disable each show control (and set `data-empty` on it) when its task completes, as E6 memory and Session 4 do; on the partial path write the sorters' form, "N placed by you · M shown by the key", in place of "Key shown without an answer." (E6 memory, E7 beat 1, E11 proposals). |
| P9-L-04 | 3 | SOURCES.md (src-anthropic-deprecations), so the Case 5 footer | `used_for.case-5` and `figures.case-5` of `src-anthropic-deprecations` (SOURCES.md lines 2189 and 2191 in VT) | The pass added a Fable 5.2 row to the Case 5 tier table whose date, "9 November 2027", carries an H chip to `src-anthropic-deprecations` (`cases/case-5.html` line 1734), and widened `src-pricing`'s case-5 line to name Fable 5.2, but left this record's case-5 lines at three models. The footer the generator writes from it still says it is used for "the earliest retirement dates of claude-haiku-5-5, claude-sonnet-5-5 and claude-opus-5-5 in the tier table". | SOURCES.md: `used_for.case-5: ... the earliest retirement dates of claude-haiku-5-5, claude-sonnet-5-5 and claude-opus-5-5 in the tier table ...`; `figures.case-5: ... not-sooner-than dates 7 October, 28 September and 22 September 2027`. FACTS `claude-model-ids-and-retirements` holds "claude-fable-5-2 (not before 2027-11-09)", so the page figure is right; only the record and the footer lag. | Add claude-fable-5-2 to `used_for.case-5` and "9 November 2027" to `figures.case-5`, then regenerate the SOURCES fences (`inject-sources`), as was done for `src-pricing`. |
| P9-L-05 | 3 | session-5/index.html | Appendix E7 (`#s2`): the design board `#s2Fig` and the loose-file list `#s2Files` (pre-existing: the text at line 5994 and the rule at line 2657 are in `959e338`) | Two text spills in E7's figures, at 1280 and at 390: (a) the slot hint "is it in the package? click to ask" runs out of the Model tier and Data handling slots and over the right-hand note "written when every phrase is placed and both empty slots are checked"; (b) every loose file's type tag breaks over two lines ("PD" above the icon, "F" inside it), because `#s2 .s2-file{overflow-wrap:anywhere}` reaches the 22 px icon's `::after` label. | Screenshots `p9-L/v3/shots/fig-e7board-cmp.png` (1280 left, 390 middle and right) and `fig-e7files-cmp.png` (1280 left, 390 right). | (a) Shorten the hint to "click to ask" on its own line, or widen the slot or move the right-hand note down; (b) add `overflow-wrap:normal;white-space:nowrap` to `#s2 .s2-fi::after` (or widen the icon). |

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

What did not hold is in the residuals table (P9-L-03: show controls left live after a finished task and the
status line they write). Not a residual: the outline row for 00 ticks at the first of four bridge picks while the
cue waits for all four. That is the outline's design on every multi-commit task (E3 reads "done 1/1" after one
of ten placed), so the bridge behaves like the rest of the page.
