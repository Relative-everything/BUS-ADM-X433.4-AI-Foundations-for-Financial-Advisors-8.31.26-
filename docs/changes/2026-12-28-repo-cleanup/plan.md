# Plan: repository cleanup before the 2027 build
From: direct request. Date: 2026-12-28. Tier: Lite. Status: implemented 2026-12-28; accepted the same day (first option, the full plan), with one limit in the instructor's words: "dont delete anything that would lose history, i want toi make sure i can revert this repo to a prior state".
Measured on `main` at `d7ec04a`. No lesson, case or hub page changes. Only `changelog/index.html` is rebuilt, and students can see that page.

## What I found
| Area | Finding | How checked |
|---|---|---|
| Branches | 60 besides `main`. All 60 are fully merged; none holds a commit `main` lacks. That includes `claude/browser-read-results`, which row DW-332 calls unmerged. No open pull requests or issues. | git ancestry on full history |
| Gate | Every repository check in the gate passes. | run today on a copy |
| Drift the gate misses | `BIBLIOGRAPHY.md`, `DATA-PULL.md` and `docs/source-verification-queue.md` are stale (for example 174 works listed, 184 actual). `build-bibliography --check` is not in the documented gate, so nothing reported it. | the script's own `--check` |
| Lesson-builder validator | Session 3 fails one timing line because MAINTAINING says 131 minutes and the page says 130. The other five pass. MAINTAINING still lists most of these lines as "red by design", which is no longer so. | validator, 6 lessons |
| DOM validator | Session 4 fails one line: leftover code looks for `#mfLine`, which no longer exists. The code guards for that, so I expect no visible fault. | validator, and the code read |
| Register | 332 ids, none missing or duplicated. The Open table holds 48 rows: 34 open, 9 closed, and 5 (DW-219 to DW-223) with no proper owner or status. About 41 KB of the file is superseded status history above the table. | parsed |
| Changelog | Every merge since 14 November has an entry except today's D-431, which touched two record files and changed no page. | merge list against entries |
| Facts | 24 fast-moving facts are past their 14-day window as of today. Expected between terms; the hold list already covers the refresh. | `verify-facts --as-of 2026-12-28` |

## Order of work
Branch `claude/project-thread-9kt7y4`. One commit per step.
1. **Commit this plan** as `docs/changes/2026-12-28-repo-cleanup/plan.md`.
2. **Regenerate the three stale source reports** with `build-bibliography.mjs`. Add its `--check` to the gate list.
3. **Register, structure.** Move the 9 closed rows to Closed. Give DW-219 to DW-223 an owner and status. Move the superseded status history, word for word, to `docs/deferred-work-history.md` with a link. Keep the hold list and the documents list. Replace the old counts with one current summary.
4. **Register, rows.** Re-read each open row against the tree and add a dated note. Expected results:
   - Close DW-223: the METR caveat is on Session 5 (D-274).
   - Narrow DW-205 and DW-208 to what is still unread, and DW-219 and DW-221 to the parts still true. DW-221's glossary point is done: Sessions 2 to 5 have one.
   - Reconcile DW-206 with DW-257: Case 4 needs a re-run with the class key.
   - Merge DW-295 into DW-321 (chart label size), and correct DW-332.
   - Open one row for the `#mfLine` leftover.
   - A row closes only on evidence in the tree. Anything resting on your judgment stays open.
5. **Term-start checklist.** Mark done the parts of items 32, 34 and 35 whose rows closed on 25 December, and correct stale names (`LM v2` is now `v3`).
6. **MAINTAINING.** Correct Session 3's minutes to 130, the "red by design" table, and the line saying the Open table is empty.
7. **Changelog.** One entry for this cleanup, which also records D-431. Rebuild the changelog page. Old entries stay as written.
8. **Decisions, handback, full gate, push.** No pull request and no merge until you say so.

## Files that change
Modified: `docs/deferred-work.md`, `BIBLIOGRAPHY.md`, `DATA-PULL.md`, `docs/source-verification-queue.md`, `MAINTAINING.md`, `instructor-notes/term-start-checklist.md`, `CHANGELOG.md`, `changelog/index.html`, `docs/next-term/DECISIONS.md`.
New: `docs/deferred-work-history.md`, `docs/changes/2026-12-28-repo-cleanup/plan.md` and `handback.md`.

## Yours to do: delete the 60 branches
GitHub refuses branch deletion from here (DW-332). The command under "Clearing finished branches" in the register is correct: its selection step lists exactly these 60 today. Run it from a clone on your computer before any new branch is pushed that you want to keep, then turn on "Automatically delete head branches".

## Risks
- Riskiest step: 4. A row closed wrongly hides real work, so each closure names its evidence.
- Step 3 moves text. I will compare before and after so that no row or paragraph is lost.
- Everything is reversible in git.

## Rejected options
- **Deleting the 48 before-and-after Meridian screenshots.** The Meridian folder is 43 MB, but git history keeps the files, so the repository would not shrink, and its audit records would lose their evidence.
- **Rewriting git history to shrink the repository.** It would break the commit ids cited throughout the records.
- **Compacting the 221 closed rows (177 KB).** They are searchable history, and they are not in the way once the Open table is clean.
- **Refreshing facts or model names now.** You chose one sweep just before the term.
- **Fixing `#mfLine` here.** Session 4 is due for a rebuild (DW-329).

## Proof
- The full gate passes, now with `build-bibliography --check`, and no page but the changelog differs from `main`.
- The validator passes all six lessons at the corrected minutes.
- A count shows 332 ids plus the new row, no duplicates, and only open rows in the Open table.

## Not checked
The live site (this environment cannot reach it), a real phone, and branch deletion itself.

## Strongest case against this plan
It improves records, not lessons. If your time before the term is short, steps 2, 3 and 6 carry most of the value and the row re-read could wait for each lesson's rebuild. The assumption most likely to be wrong is that every closure can be proved from the repository alone; those that cannot will stay open.

## Limit added at acceptance
- No branch or tag is deleted and no history is rewritten. The branch-deletion section above is on hold; the instructor decides later.
- Text moved out of a file is moved whole, never dropped.
- Restore point: `d7ec04a7288655ee6abeaa7abc455a71348cac05`, `main` as it stood before this work.

## Departures from plan
All inside the files the plan names.
- The six upstream rows were closed too. The plan did not expect it: the installed lesson-builder skill turned out to have fixed all six.
- DW-208 and DW-326 closed rather than narrowed, and DW-209 narrowed, on the same kind of evidence.
- MAINTAINING's "red by design" table was replaced, not corrected line by line, because every failure it listed is fixed. The gate list also gained three checks that already existed and were not listed: `inject-sources --check` and the two changelog-page checks.
- The hold list and the documents list in the register were brought up to date. Their earlier wording is in `docs/deferred-work-history.md`.
- The finding that Session 4 fails the DOM validator holds only without jsdom. With jsdom all six lessons pass.
