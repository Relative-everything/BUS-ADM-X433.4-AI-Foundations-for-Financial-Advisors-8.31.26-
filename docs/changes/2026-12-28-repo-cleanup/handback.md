# Handback: repository cleanup before the 2027 build
Branch: `claude/project-thread-9kt7y4`. Change: `docs/changes/2026-12-28-repo-cleanup/`. Tier: Lite. Status: verified.

## Summary
The records now match the pages. The register's Open table holds 36 open rows and nothing else, three stale source reports are current, and the check that would have caught them is in the gate. No lesson, case or hub page changed. Nothing was deleted from the history: all 60 branches stay, and the state before this work is commit `d7ec04a`.

## What changed
- **Source reports:** `BIBLIOGRAPHY.md`, `DATA-PULL.md` and `docs/source-verification-queue.md` regenerated (184 works, was 174).
- **Register:** nine closed rows moved to Closed; DW-219 to DW-223 given an owner and status; nine rows closed on evidence (DW-208, 223, 326 and the six upstream rows DW-029, 030, 051, 065, 112, 116); DW-295 merged into DW-321; DW-333 opened; twelve narrowed or annotated, and DW-332 put on hold. A table at the top says what each open row waits for.
- **History:** the old status blocks are in `docs/deferred-work-history.md`, word for word.
- **MAINTAINING:** nothing is red by design any more, so a validator FAIL is a real fault. Session 3 is 130 minutes.
- **Term-start checklist:** items 10, 32, 34 and 35 marked done, with what is still yours.
- **Changelog, decisions:** one entry, D-489 to D-492. The entry also records D-431.

## Going back
- Whole repository: `git checkout d7ec04a` shows it as it was. To undo this work after a merge, revert the merge commit.
- One file: `git restore --source=d7ec04a <file>`.

## What to watch for
- After merging, the changelog page's first entry should be dated 28 December 2026. No other page should look different.
- DW-206 used to say Case 4 needed no re-run. It does: DW-257 owns it, and it needs the class key.

## Verification output
- 46 of 46 commands exit 0 on a clean clone: the whole in-repo gate, `validate_lesson.py` on six lessons, and `validate_dom.js` on six lessons with jsdom.
- `verify-editorial`: 16 rules clean, 0 hard failures, 2 advisory, the same as before this work.
- Register: 333 ids, none duplicated, none missing. Every old row keeps its whole description. Every other old line is in the register or the history file, except four that were edited: two in "Start here", the `status` line of "How to read a row", and the "Open upstream" note.
- `git diff d7ec04a` is empty for the lessons, cases, hub, `CASE.md`, `SOURCES.md`, `facts/` and `scripts/`.

## Self-review findings
Fixed before this handback:
- Important (Compliance): DW-112 was first closed on a run without jsdom, which does not test that line. It was re-run with jsdom and passes.

Looked for and did not find: a lost row or paragraph, an edit to an old changelog entry, a new em dash in the hand-written text, secrets or client data, a page changed other than `changelog/index.html`.

Not re-measured: the counts inside DW-212 and DW-214 (dimmed text, off-token colours) date from November.

## Flags
- **Not checked:** the live site, which this environment cannot reach, and a real phone.
- **Two scripts still name the style override** (DW-209). The skill's style sheets now match this repository's, so it could go. Keeping it protects the site from a later skill change.
- **24 fast-moving facts** are past their 14-day window as of 2026-12-28. That is expected between terms, and the hold list covers it.

## Next session should
1. Plan Session 2 (DW-327), after DW-325, the try-out of Session 1 on a phone and a projector.
