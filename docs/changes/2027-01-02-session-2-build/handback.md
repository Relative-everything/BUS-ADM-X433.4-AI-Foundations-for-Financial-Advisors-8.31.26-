# Handback: Session 2 rebuilt, with small Session 1 changes
Branch: claude/project-thread-18wmb5 (from main 5ce2b20). Change: docs/changes/2027-01-02-session-2-build. Tier: Full (plan accepted 2027-01-02). Status: refuted on one line of the gate, which reads the same on main: `restyle_sweep --check` exits 1 because two files that are not pages have no style fence. Every other check passed.

## Summary
Session 2 is rebuilt from version 4 of the accepted plan: eight core sections, six scenes worked by hand, and ten advanced sections in the new look. Anita's Roth question is answered in four pieces across the core. Session 1 gained its closing question, and the reading cards of Sessions 1 to 3 match the locked list, with one question for each reading. One reviewer who did not build the page checked it, and the findings are fixed. Nothing is merged and there is no pull request.

## What changed
- **Six scenes:** four pharmacy bottles, one not yours; a stranger walking by your directions; a vacation somebody else booked; a child's store errand with a note; four checks at a boarding gate; two flat packs with two manuals.
- **Scenes and pictures removed** (each one named in the accepted plan): `picture:tr`, the train, and `picture:sv`, the sieves. The six frames above joined the baseline, and the words-in-view cap fell from 3,350 to 2,050.
- **Anita, step by step:** the rules, the number ($38,025, for $4,563 of tax), the assignment and the check. The whole answer opens only at the end.
- **The seven steps** are recalled from memory at the start of section 03 and again at the close.
- **Citations get a fourth check:** does it fit this client?
- **Right and wrong** show on every answer that can be wrong, in the core and the advanced sections, with the reason behind an *i*. Opinions are not marked. Three defensible answers show as partly right.
- **Every scene and activity resets.** Session 2 has Class view and the version picker: 80, 132 or 139 minutes.
- **Session 1:** the closing question, and its run sheet now hands over to the bottles.
- **Text taken off the page** is kept in `docs/content-bank/session-2.md`.

## The statements that print
All seven were confirmed by the instructor on 2027-01-02: the seven step names; what Code section 401(a)(9)(C)(v) says; the final regulation's ages, with 1959 reserved and April 1, 2041 for Anita; the 2027 figures; Publication 590-B gives only 73; the three-way sort of authorities; a Roth conversion and the marketplace credit.

## What to watch for
- **Anita's number.** $30,600 less $16,600 is $14,000. The 12% bracket ends at $52,025, so $38,025 fits and the tax is $4,563. Any larger conversion saves the same $3,802.50, because the extra dollars pay 22% now to avoid 22% later.
- **The 1959 birth year.** The gate reading says the final rule leaves it open and a proposed rule addresses it. The advanced section on citations has an older 1959 card that names the 2024 proposed rule. It was already on the live page.
- **The bottles.** The neat bottle is the wrong one. If the room spots it at once from the label alone, the scene is giving itself away.
- **Section 05 is the fullest section** and has never been timed. Cut there first if the clock runs over.

## How to read the result
Minutes are estimates, rounded. The advanced sections' minutes were carried over. Saved answers on the page are labeled with the model and date; they came from an assistant tool, not the Claude app.

## Verification output
Run 2027-01-02 on the finished files.

| Check | Result |
|---|---|
| `validate_lesson`, six pages | 0 failures each (1 or 2 standing warnings) |
| `validate_dom` with jsdom, six pages | all pass |
| `restyle_sweep --check` | **exit 1**: 8 current, 0 stale, 2 without fence (`section-starter.html`, `client-panel.html`; neither is a page, neither changed here) |
| All `build-* --check`, `inject-sources`, `facts/build-facts-md` | current |
| `verify-scenes`, `verify-style`, `verify-stamps`, `verify-sources`, `verify-facts`, `verify-migration`, `verify-tryit-register` | pass (24 facts are past their window, an advisory until the week-before check) |
| `verify-editorial` / `test-editorial-regions` | 0 hard failures, 3 advisories / 9 of 9 |
| `test-marks`, Sessions 1 and 2, desktop and phone | 2476 and 2376 at each width, all pass |
| `test-reset`, desktop and phone | 741 of 741 at each width |
| `test-lesson-scenes` | Session 1, 373 of 373; Session 2, 297 of 297 |
| `test-reference`, seven widths | Session 1, 160 of 160; Session 2, 98 of 98 |
| `test-class-view` (new) | 10,571 of 10,571 |
| `test-picker`, `test-tryit`, `test-source-links` | 1448 of 1448; pass; 228 of 228 |
| `test-scene`, `test-play`, `test-frame-scroll`, `test-outline`, `verify-browser`, `test-clients`, `checks.mjs` | pass |
| `test_live_console` | 167 passed, 0 failed |

Screenshots were read at desktop and phone width for every core section and scene, the ten advanced sections, answered states and Class view.

## Self-review findings
The fresh reviewer found no error in Anita's figures, the run sheet's clock, the answer keys or the step names. Fixed from that review:
- Two closing choices named their own answer; reworded.
- Class view hid three things the run sheet uses live (her full answer, the full prompt, the saved runs); they stay now.
- Step 3's sample job was not a step 3 job; replaced.
- The authority wording in two advanced places did not match the confirmed three-way sort; aligned.
- Section 05 now says the instructor drives the prompt and the room calls each turn, as the plan does.
- Session 1's handoff, three defensible answers, and nine small wordings.

The reviewer also saw the gate picture blank in a capture. In a normal window it paints; the capture had not scrolled it on screen.

Left alone: Class view leaves a space before a period where it hides a source tag, on every lesson that has it (DW-395).

Looked for and did not find: browser storage, outside requests beyond the allowed ones, grading or due-date language, class dates, student or client data, retired client names.

## Rejected options
Judgment calls are D-652 to D-667 in `docs/next-term/DECISIONS.md`, each with how to reverse it. One file went beyond the plan's list: `scripts/test-class-view.mjs` (D-662), added because words had vanished on dark panels and no check saw it.

## Flags
### Blocking
None.

### Non-blocking
- **Not checked, and only the instructor can:** a real phone, a Zoom screen share, a live class.
- **Prompts** have not been run in the signed-in Claude app (DW-392).
- **Timing:** no part of the evening has been timed (DW-393, DW-394).
- **Two sources were read through a summarizing tool:** the CFP Board's step names and the IRS premium tax credit page. The instructor confirmed both statements.
- **The plan's Session 3 statements are still unconfirmed.**

## Next session should
1. Read this file, then `plan.md` beside it. Build Session 3 in its own thread, once Session 2 is merged or the instructor says to start from this branch.
2. Get the Session 3 statements confirmed before any goes on the page.
3. Add Session 3 to the tests named in `docs/design/meridian/REFERENCE.md`, *Starting the next lesson*.
