# Plan: one clean merge of everything finished
Branch `claude/project-thread-7xrdbo` = main (0c4c15b) + the Try it out register (32bb814) + 13 new deferred-work rows. Tier: Lite. Status: accepted 2026-12-29 ("accept and merge").

## What the check found
| Item | In main | Result |
|---|---|---|
| Session 1 rebuild, resets, Class view | Yes | Passes. One fault: hotel labels overlap in some narrow windows (DW-371) |
| Five short clients | Yes | Passes. Every answer recomputed. No real AI sample answers yet (DW-334, DW-338) |
| Right, wrong and why | Yes | 2,476 of 2,476 checks at both widths |
| Version picker | Yes | 730 of 730 |
| Client steps, Sessions 1 and 2 | Yes | Passes. Sessions 3, 5 and 4 not built (DW-346) |
| Try it out steps, Session 1 | Yes | Passes. Never run on a real Claude (DW-360) |
| Source links on every tag | Yes | 222 of 222. Whether each source supports its sentence is unchecked (DW-369) |
| Trunk click | Yes | Passes |
| Try it out register | **No** | 347 of 347. Merges with no conflict |

Full gate on main plus the register: 53 of 54 commands passed the first time. The 54th, the phone run of `test-lesson-scenes`, failed 1 check of 100 while I had other browsers open, then passed 102 of 102 three times alone (DW-377).

Branches: 70 beside main when checked. 69 are fully merged; the register's was the only open one. None deleted.

## What would change: records only, no lesson page
1. **`ANALOGIES.md`**: replace the 35 old proposals for Sessions 0.1 and 2 to 5 with your 30 final choices, marked Accepted, including the sections you chose to run with no comparison. The five "opening scene, to choose" rows say that the opener is settled at the rebuild (DW-367).
2. **`docs/deferred-work.md`**, *Start here*: stop telling the next thread to ask you for three choices; point to the chosen scenes. Close DW-366. Update the branch count and the date.
3. **`README.md`**: drop the clause saying a tag may point to "a source named in the same section". None does now.
4. **Records**: `CHANGELOG.md` and its page, `docs/next-term/DECISIONS.md` from D-612, and `docs/changes/2026-12-29-merge-readiness/` with this plan and a handback.

## Order and proof
Edit, run every check that reads these files, compare the 30 rows with your recorded choices by script, push. No lesson page changes, so the browser results above still stand. If you choose to merge: merge into main with a merge commit, then check that the live site's changelog page updated.

## Questions you may have
- **What could break?** Little: students see one new changelog entry. Undo with `git revert -m 1 <merge commit>`.
- **Riskiest step?** Copying a choice wrongly into `ANALOGIES.md`. The comparison with your recorded choices catches that.
- **What did I leave out?** Every fault on a page, including the hotel labels. They are rows, as you asked.

## New deferred-work rows
DW-366 old proposals in `ANALOGIES.md` · DW-367 the 30 build specs, 95 choices and the facts to confirm · DW-368 six Try it out improvements · DW-369 sources against sentences · DW-370 Session 4 at 189 of 180 minutes · DW-371 hotel labels · DW-372 student correspondence in public records · DW-373 home and changelog pages still in the old look · DW-374 Session 5's new claim and its chart · DW-375 why convert to a Roth · DW-376 two unconfirmed poll options · DW-377 a test that fails on a busy machine · DW-378 GitHub protection against deletions

## Not checked
A real phone, a Zoom share, a live class, a signed-in Claude, a screen reader, and the live site itself.
