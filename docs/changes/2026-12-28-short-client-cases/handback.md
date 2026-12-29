# Handback: a new client in every session
Branch: `claude/project-thread-zlhfm9`. Change: `docs/changes/2026-12-28-short-client-cases/`. Tier: Full. Status: verified.

## Summary
The Cole family is gone from the site. Sessions 2 to 5 each have one invented client, in ten lines, with one question, inside
the lesson after the opening scene: Anita Rao (Roth conversion), Dana Ruiz (which debt first), Luis Ortega (three ways out of a
business) and Ellen and James Park (do we have enough). Session 0.1 and the home page follow, and the case pages, `CASE.md` and
their scripts are removed. Scenes, sections, minutes and word limits did not change. Not merged.

## Going back
The state before this work is commit `c8d9a65`. One file: `git restore --source=c8d9a65 <file>`. After a merge,
`git revert -m 1 <merge commit>` undoes all of it.

## Verification output
- The fast part of the gate: 37 commands, all exit 0.
- `test-clients`: every answer worked out again from `CLIENTS.md`; no served page names the old family.
- `verify-browser` 0 failures; `test-scene` 141 of 141; `test-play` 193 of 193; `test-lesson-scenes` 361 of 361; `test-reset`
  333 of 333 at 1366 px and at 390 px; `test-outline` passes.
- `test-lesson-scenes` plays Session 1 only and is not steady on a busy machine. Of six runs, two failed: 1 of 361 beside three
  other browser suites, and 2 of 361 while the machine was still under load. The last two runs, on a quiet machine, passed
  361 of 361, and so did two runs of the page as it was at `c8d9a65`. The likely cause is its fixed waits; not proven.
- Screenshots at 1366 and 390 px looked at for each client section, the answer folds, the side panel and the home page.

## The fresh reviewer
One reviewer that did not build the pages reported 7 important findings and 22 small ones. All seven are fixed: the fact that
answered Session 2's email, the sentence that answered Session 5's first question, two verdicts on one citation, a reason that was
not true of Dana, Luis's private offer inside a tool's folder, two different sets of "five checks", and a leftover line in a poll.
Twenty of the small ones are fixed. Left, with the reason:
- Dana's ten lines show both card rates before section 02 asks which paper should answer. That line is part of the accepted ten,
  and the section's real question is which paper the search will rank first.
- Session 2 never says why anyone would convert to Roth. One sentence would do it, but it is a tax statement that needs a source
  and the instructor's confirmation.

## Departures from the plan
- **Three client lines changed after the plan was accepted.** Anita's required withdrawals "start in 2040" (was "at 75", which gave
  away the key). Luis's $1.5 million is left invested "in the company". Dana's $4,775 is now labelled as the order car, loan, card:
  with the card second it would be $4,601.
- Files the plan did not name: `scripts/client-panel.html`, `docs/content-bank/`, the generated source lists, and the skipped
  checks inside `verify-migration.mjs`, which only compared pages with the old case file. Session 1's source list was regenerated,
  and one sentence in its live-model box changed (DW-335).
- `verify-migration.mjs` now also reads Session 1, with its six existing `var()` attributes as the starting count. Nothing was added.
- PEDAGOGY 5.3 asks for one domain and at least one confidence per client, where it asked for three of each in one household.
- Session 2's Poll 4 uses $2,400,000 in place of the family's $2,446,000. The right answer is the same.

## What to watch for
- **No real model run about the new clients exists.** Every example written for a page says so (DW-338). Session 5's 160 results
  are real, from 12 October 2026, and were made for an earlier invented client; the page says that too.
- Luis has no keyed answer. The page lays the three exits side by side.
- Session 4's run sheet still adds up to 189 minutes of 180, as before this change.

## Self-review
- Bugs: looked for names, figures and section numbers left from the old family, keys that alternate, and controls that stay off.
- Security: no storage, no new outside request, no real client's details.
- Compliance: tax and legal statements trace to the plan's table or its three sourced statements.

## Not checked
A real phone, a Zoom screen share, a class, and the live boxes with a real key.

## Next session should
1. Merge when the instructor asks.
2. Make the real runs once a model is signed in (DW-334, DW-338).
3. Build the scenes, resets and look of Sessions 2 to 5 (DW-327 to DW-331).

## Joined with the Session 1 marks (2026-12-28, later)
`claude/project-thread-k7btkp` (`docs/changes/2026-12-28-right-wrong-and-why/`) is merged into this branch. The conflicts were in
the four record files, `MAINTAINING.md`'s gate list and the generated changelog page; both sides were kept. On the result: the fast
part of the gate, 37 commands, exit 0; `test-marks` 2470 of 2470 and `test-reset` 333 of 333, each at 1366 and 390 px;
`test-lesson-scenes` 361 of 361; `test-scene` 141 of 141; `test-play` 193 of 193; `verify-browser` and `test-outline` pass.
Merging this one branch into `main` brings both changes.
