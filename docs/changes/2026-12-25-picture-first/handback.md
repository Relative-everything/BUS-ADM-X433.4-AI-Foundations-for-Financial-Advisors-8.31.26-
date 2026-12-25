# Handback: picture-first sections
Branch: claude/relaxed-hopper-44mmze. Change: docs/changes/2026-12-25-picture-first. Tier: Lite. Status: complete.

## Summary
You asked for creative interactivity in every module that leans less on text, then accepted twelve pictures. All twelve are built, two in each lesson. The twelve sections open with 40% fewer visible words (4,528 to 2,716). Nine of the twelve lose a third or more; three fall short and are listed below. Answer keys, sources and section minutes are unchanged. A new test drives every picture by mouse, by keyboard and with reduced motion: 210 of 210 checks pass.

## What changed
- **0.1 Connectors:** tap the drawers a login opens, then turn the key. Four of six open.
- **0.1 Memory:** four chats roll through two trays. The deleted chat's memory copy stays.
- **1 Same question:** turn a dial for the point where "I don't know" beats a guess. Under right-or-wrong scoring there is none; with half credit it appears at 50%.
- **1 What never enters a tool:** black out lines on the intake page. The picture shows what would have leaked.
- **2 Seven steps:** set seven signals, run the train. It runs 3 and 7, waits at 1 and 5, never touches 2, 4 or 6.
- **2 Citations:** four citations fall through four sieves in order.
- **3 Grounding:** pull a line across 100 answers. 17 are unsupported at best, 33 at worst.
- **3 Note-taker:** fit three of five filters. No three stop all seven faults.
- **4 The record:** a machine loads four parts and stops at the first it cannot use. Records 1 to 4 stop at parts 1 to 4; 5 and 6 run.
- **4 Firm policy:** tug six clauses. Clauses 3 and 5 hold.
- **5 Case 5:** pull the retired model out, then fit the replacement. Step 2 stops loudly; steps 3 and 4 are the quiet break.
- **5 Felt faster:** set a finish line, run the race. 100 minutes without AI, 119 with it, and it felt like 80.
- Instructor notes, polls and the printed handouts describe the new tasks.

### Visible words in each section, at load
| Lesson | Section | Before | After | Cut | Words before the first touch |
|---|---|---|---|---|---|
| 0.1 | `s5` | 342 | 229 | 33% | 30 |
| 0.1 | `s8` | 313 | 218 | 30% | 33 |
| 1 | `s9` | 505 | 336 | 33% | 37 |
| 1 | `s13` | 395 | 270 | 32% | 0 |
| 2 | `s9` | 312 | 195 | 38% | 22 |
| 2 | `s10` | 600 | 245 | 59% | 66 |
| 3 | `s6` | 126 | 76 | 40% | 31 |
| 3 | `s10` | 578 | 254 | 56% | 87 |
| 4 | `s7` | 253 | 159 | 37% | 40 |
| 4 | `s9` | 509 | 401 | 21% | 31 |
| 5 | `sCase` | 329 | 160 | 51% | 28 |
| 5 | `s5` | 266 | 173 | 35% | 38 |

Screen-reader-only words are not counted.

## What to watch for
- **Session 2, set step 6 to "Waits for me".** It should read "arguable" in amber, not wrong. A red cross there would teach a rule the key does not hold.
- **Session 4, record 6.** It runs, then its citation turns out invented. If the class reads "it runs" as "it is right", stop on that line.
- **Session 5, fit the replacement.** All five gears must turn. A stopped gear would say the model change announced itself.
- **Session 3, filters 2, 3 and 4.** One fault should get through, the promise to the plan administrator. The panel says why that one turns on a reading.

## How to read the result
The race turns percentages into minutes on a task that takes 100 minutes without AI; it is an illustration of the study's averages, not a recording of one developer. The dial computes expected scores. Everything else shows the lesson's existing key. Word counts come from the page as it opens, folds closed, at 1280 px.

## Verification output
- `node scripts/test-play.mjs`: PASS 210 of 210 picture checks (new)
- `node scripts/test-scene.mjs`: PASS 141 of 141 scene checks
- `node scripts/verify-browser.mjs`: 0 failures
- `node docs/design/meridian/test-outline.mjs`: behaves as checkpoint 3 asks
- `node scripts/verify-migration.mjs`: 16 passed, 0 failed
- `node scripts/verify-editorial.mjs`: 16 rules clean, 0 hard failures, 2 advisory
- Every other in-repo check exits 0.
- Scripted learner over the 11 pages at 390 and 1280 px: 0 page errors, 0 sideways scroll.
- `validate_lesson.py`: red by design, the same counts as before (30, 48, 49, 34, 87, 34).

## Self-review findings
Important, all fixed before commit:
1. The runner's style name matched one Session 5 already used, which pushed another figure off phones after Shift+U. Renamed, and all new names checked against the old pages.
2. With reduced motion on, the race caption stuck on "Running.".
3. Session 4 showed a cross beside "Not found" even after a right answer.

Nits (0 of 0).

Looked for and did not find: an outcome readable before the commit; a picture that moves unprompted; browser storage; a new outside request; grading or due-date language; a changed key.

## Rejected options
- All 38 other sections, and sound, points or badges: see plan.md.
- Placing a record's four parts by hand: 24 moves for one idea.
- Cutting further in the three short sections: what is left is live instructions, the facts being judged and a generated reading list.

## Flags
### Blocking
None.

### Non-blocking
- **Not tried with people or on a real phone.** Every check is scripted in Chromium. Safari on an iPhone is the one most likely to differ.
- **Breach clock, still open from the last change (D-431).** Session 4 accepts either the first or the second event as the start of the clock. Recommend keeping both unless you want event 2 only.

## Next session should
1. Read this file, then act on whatever the instructor reports from a phone.
2. Settle D-431 if it has been answered.
3. Take `docs/deferred-work.md` from the top.
