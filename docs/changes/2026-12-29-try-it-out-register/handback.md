# Handback: TRY-IT-OUT.md, the register of why each Try it out is there
Branch: `claude/project-thread-g1redk`, from `2b5b813`. Change: `docs/changes/2026-12-29-try-it-out-register/`. Tier: Lite. Status: verified.

## Summary
The repository has a new root file, `TRY-IT-OUT.md`, with one row for each Try it out in all six lessons: 38 rows, of which 8 are built (Session 1), 26 are drafts and 4 are proposals. Each row says what the prompt tests, the question before and after it, why it was chosen, which `SOURCES.md` records the reason rests on and how well each was read. Eight source records and one gate check were added. No lesson page changed. Decisions D-605 to D-611; open rows DW-364 and DW-365. No pull request, no merge.

## What changed
- `TRY-IT-OUT.md` exists, beside `ANALOGIES.md`. It holds no prompt; the page keeps the only copy.
- Every row has a "Last run" cell for a run on a signed-in Claude. All 38 say "never".
- `scripts/verify-tryit-register.mjs` is in the gate. It fails when a strip has no row, a row names a strip that is not on the page or sits in another section, the two questions differ from the strip's by a word, a source does not exist, a reason passes 40 words, or a sentence of a prompt is copied in.
- `SOURCES.md` has eight new records of kind `background`, each with an empty `last_verified`. No footer changed.
- `CLAUDE.md`, `MAINTAINING.md`, `LESSON-DESIGN.md` section 4 and `PEDAGOGY.md` 3.18 each point to the register.

## What to watch for
- Open `TRY-IT-OUT.md`, Session 1. Each "Predict" and "Check for" should read exactly as on the page. If one does not, the check should already be red.
- The Confidence column should not flatter. 14 rows read "M, read for this register": I read the page on 2026-12-29, and the `SOURCES.md` record does not yet state the point. Only rows whose record states the point are H.
- The `desk` row is INF. If a saved instruction does not apply in an incognito chat, that strip's two answers match and it teaches nothing (DW-364).
- No row should state a tax or regulatory rule as fact. Figures appear only inside a "Check for" copied from the page.

## How to read the result
The Built rows describe what is on Session 1 today. Draft and Proposed rows are recommendations from the research page, not decisions; each is settled at its lesson's rebuild. A reason is my reading of a source, never a result: nothing was run on a real Claude.

## Verification output
Full gate, 2026-12-29, before the reviewer's fixes: 54 of 54 commands passed (the 53 of the trunk-scene handback, same summary lines, plus the new check). The fixes changed no lesson page, so only the checks that read the changed files were run again:

```
scripts/verify-tryit-register.mjs :: PASS  347 of 347 register checks: 38 rows, 8 built, 8 strips on the pages
scripts/build-sources.mjs --check :: exit 0 (33 records with no chip, 8 of them new and background)
scripts/build-bibliography.mjs --check :: all three generated files are current
scripts/inject-sources.mjs --check :: every lesson carries the current SOURCES.md block
scripts/verify-sources.mjs --check :: summary: 6 of 6 lessons carry the current SOURCES.md block
scripts/test-source-links.mjs :: PASS  222 of 222 source-link checks
scripts/verify-editorial.mjs :: summary: 16 rule(s) clean, 0 hard failure(s), 3 advisory
scripts/build-unsourced.mjs --check :: current
scripts/verify-facts.mjs :: summary: clean; 24 high-volatility record(s) past their window, advisory
docs/next-term/checks.mjs :: summary: 0 failure(s)
scripts/build-changelog.py --check :: OK    changelog/index.html matches CHANGELOG.md
```

The new check was made to fail on purpose six ways (a misspelt strip name, a source key that does not exist, a Predict cell changed by a word, a Predict cell cut to one word, a wrong section, a prompt sentence pasted in) and failed each time.

Figures in the new records, re-fetched after the review: the index page holds 9,830, 2.67, 1.33, 5.6, 3.7, 3.1 and 5.2; the METR page holds 19%, 18%, 38%, 9% and "unreliable"; the arXiv abstract holds 199; the CHI paper says "10 participants".

## Self-review findings
Important, from the fresh reviewer, all fixed: a wrong title on the METR record; H letters wider than the records behind them; two reasons the sources did not support; one Draft row whose run sheet differs; a regulatory statement in a Tests cell; a check that an empty cell could pass.
Nits (2 of 2): two vendor pages were marked as not moving; fixed.
Looked for and did not find: a client name or a confidence in the register; an em dash; a promise of what Claude will answer; a changed served page, scene, baseline or fence; a populated `last_verified`.

## Rejected options
- Copying each prompt into the register: two copies drift (D-606).
- Records for the two papers that could not be opened: a record asserts a read (D-608).
- Extending three existing records' scope from this session's reading: a scope is written from a dated read with the page open (D-611).

## Flags
### Blocking
None.

### Non-blocking
- Four files changed that the plan did not name: `BIBLIOGRAPHY.md`, `DATA-PULL.md`, `docs/source-verification-queue.md`, `scripts/sources-verified.lock.json`. All are written by the sources scripts from `SOURCES.md`, and the gate fails without them (D-609).
- `docs/deferred-work.md`, "Waits for": DW-341 is in no group. It was so before this change and is left.
- The Session 1 `postcard` prediction is nearly closed (INF 85 to 95% that the answer is no). A four-way version was suggested to the building thread and is not on the page.

## Next session should
1. Read `TRY-IT-OUT.md` before rebuilding any lesson's strips, and turn that lesson's rows to Built in the same commit.
2. After the instructor runs a prompt, write the date and plan under "Last run" (DW-360, DW-364).
3. Read the three wider sources in a browser and extend their scopes (DW-365).
