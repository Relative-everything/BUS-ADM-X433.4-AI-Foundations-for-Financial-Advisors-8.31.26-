# Handback: Sessions 1 and 2 answer the client through the core lesson
Branch: claude/project-thread-fhmtm0, from claude/project-thread-pbhbr0 at 574bd0f. Tier: Full. Status: verified, partial (Sessions 3, 5 and 4 remain).

## Summary
Session 2 now answers Anita's Roth question in four steps across sections 01, 02, 04 and 05. Session 1's closing check asks for
Frances's answer. Every check in the gate passes. Nothing is merged.

## What changed
- Session 2, section 02: one prompt in five parts. Each part changes what comes back. The finished prompt gives $38,025 of room,
  $4,563 of tax, and a table that shows the saving stops growing there.
- Section 04 hands over the table and the draft email. Section 05 checks the citations and three IRS figures, then answers her.
- Section 01 no longer gives the answer away. A strip in each of the four sections shows the steps done.
- Session 1, section 07: three parts to the answer instead of two.
- PEDAGOGY 5.8 holds the rule. `test-clients.mjs` checks the amounts and the order of the steps.

## What to watch for
- Section 02: set Task and Context to the top, and leave the rest low. You should see $38,025 and no table until Format is at the top.
- Set Context to "Specified" with Done low. You should see $21,425, the slip of forgetting the standard deduction.
- Section 02 with a tool: paste the finished prompt. The table's second row should read $38,025, $4,563 and $3,802.50.
- Section 05 has one more job in its 6 minutes: finding three figures in the IRS release. Time it in class.

## Verification output
- Validators: all six lessons 0 fail. `validate_dom.js` in DOM mode passes on Sessions 1 and 2.
- `test-clients` passes. `verify-scenes`: Session 1 has 1,784 words of 1,800, Session 2 has 3,252 of 3,350.
- `test-reset` 333 of 333 and `test-marks` 2470 of 2470, each at 1366 and 390 px. `test-picker` 608 of 608.
- `test-lesson-scenes` 361 of 361. `test-scene` 141 of 141. `test-play` 193 of 193. `verify-browser` 0 failures.
- `test-outline`, `docs/next-term/checks.mjs`, `test_live_console` and every `--check` script pass.
- After the review fixes, these ran again: validators, `--check` scripts, `test-clients`, `verify-*`, `test-outline`, `test-play`,
  `test-lesson-scenes`, `docs/next-term/checks.mjs`, and `test-reset` and `test-marks` at 1366 px. The phone runs of those two,
  `test-picker` and `test-scene` ran before the fixes, which changed two sentences in Session 1.
- All 1,024 settings of the prompt builder give a result that fits, with no page error.

## Self-review findings
A fresh reviewer that did not build the pages found sixteen things. All were fixed. The ones that mattered:
- The prompt's tax column could be read as her whole tax bill. It now asks for the extra tax the conversion causes.
- The page said the table was checked when nothing had checked it. Section 05 now opens the IRS release.
- Some builder settings gave feedback that did not fit the prompt on screen.
- Her IRA was not said to be all pre-tax, which the sum needs. It is now.
- Copying the prompt had no word on real clients. It has one now.

Looked for and did not find: a real client's detail, new em dashes, wording for the instructor on a page, a result called a model's output.

## Flags
- The finished prompt has never been run on a real model (DW-345).
- Added after acceptance, from the review: "all pre-tax" in Anita's file, and her Social Security and health insurance lines in the prompt.

## Next session should
Wait for the instructor to play Sessions 1 and 2, then build Sessions 3, 5 and 4 from `plan.md` (DW-346).
