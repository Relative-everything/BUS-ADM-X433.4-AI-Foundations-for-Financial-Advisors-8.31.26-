# Handback: teach by analogy
Branch: claude/blissful-hypatia-71y1op. Change: docs/changes/2026-12-25-teach-by-analogy. Tier: Full. Status: complete, with one test red by your own rule (below).

## Summary
The documents that govern lessons now carry one through-line: every AI idea is taught through something the learner already knows, worked by hand. Session 1 is rebuilt to that standard, with nine scenes, each with a lift. It opens with 1,798 words in view, against 3,592 before (50% fewer). A new check fails if a scene leaves a lesson or a page grows back past its word cap.

## What changed
- **Documents:** `LESSON-DESIGN.md` and `ANALOGIES.md` (new), `PEDAGOGY.md` v3.0, `EDITORIAL.md` B10, Meridian `DESIGN.md`, `CLAUDE.md`, `MAINTAINING.md` ("The lesson frames").
- **Session 1:** river (opens the lesson, with the 3D word landscape under it), hotel, car, canoe, exam hall, postcard, desk lamp, curtain, shelf. Seven are true 3D or CSS 3D; the river and canoe are drawn flat.
- **Protection:** `scripts/verify-scenes.mjs` with `scripts/scenes-baseline.json`, for all six lessons. `scripts/test-lesson-scenes.mjs` plays every Session 1 frame by mouse, touch, keyboard and without WebGL.
- **Cut text:** kept word for word in `docs/content-bank/session-1.md`.
- Instructor notes and Poll 1's launch point match the new order.

## What to watch for
- **River:** cold with no plan must read "All 100 agree. All 100 are wrong." With the plan added, heat must not bring the false answer back.
- **Desk lamp:** the four answers go guess (Meg), question, sourced mistake (Dorothy), estate. "His estate, by default" depends on the 2009 form naming no contingent; check you agree with that wording for Illinois and the IRA custodian's agreement.
- **Exam hall:** at a cost of one point, exactly the students under 50% sure go silent. 50 blank, 38 right, 12 wrong.
- **Hotel:** a client's name in any room, file or notebook must be called out.

## How to read the result
The river's five weights and the hall's 100 students are made up, and the page says so for the river; every width and count is computed from them. The hall spreads students evenly from 0% to 100% sure.

## Verification output
- `test-lesson-scenes`: every check passes in all four modes (mouse 92, phone 99, keyboard and no-WebGL clean)
- `verify-scenes`: PASS, every scene is in place
- `test-scene` 141 of 141; `test-play` 193 of 193
- `verify-browser`, `test-outline`, `test_live_console` (137), `checks.mjs`, `test-case-viewer`: no failures
- Every generator `--check`, and verify-case, -migration, -sources, -facts, -editorial, -style, -stamps: exit 0
- `test-editorial-regions`: **8 pass, 1 fail (T7).** Session 1's em dashes fell from 42 to 38 with the cut prose. The baseline moves only on your word, so it was left (DW-323).
- Skill `validate_lesson.py`: 48 lines red, the same count as before, all named in MAINTAINING as red by design.

## Self-review findings
Fixed before this handback:
- Important (Bugs): dropping a box in the car did nothing; a click guard swallowed the drop.
- Important (Bugs): the river could throw on its first frame when the clock stepped back.
- Important (Bugs): without WebGL the desk lamp did not answer and the car's line did not change.
- Nit (Bugs): the account steps ran 5 px off a 320 px screen.

Looked for and did not find: storage or network calls in the new code; learner text reaching `innerHTML`; duplicate ids; a source chip lost from the page; answer keys, minutes or sources changed; text addressed to the instructor on the page.

## Departures from plan
- `docs/design/meridian/assets/three.exports.js` was added: how to rebuild the engine file.
- The lift opens to its natural height with the scene pinned above, not inside a fixed height.
- `docs/case-fact-inventory.md` regenerated.

## Flags
- **Baseline (needs you):** T7, above.
- **Not tested:** a real phone, a projector, a class. Chromium with touch emulation and software drawing only (DW-325).
- **Page size:** Session 1 is 1.18 MB, about 334 KB compressed; the 3D engine is about half.
- **Research settings:** the environment `x433-ai-foundations-sources` keeps the hosts you approved for this work.

## Next session should
1. Read `LESSON-DESIGN.md`, then take the next lesson from `ANALOGIES.md` (DW-322).
2. Re-record A9 if you say so.
