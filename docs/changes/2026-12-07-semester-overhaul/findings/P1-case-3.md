# P1 findings: cases/case-3.html (Case File 3, CRM tasks and follow-up email)

Audited 2026-12-07, read-only. Severity counts: **S1 0 · S2 1 · S3 10**.
PEDAGOGY 5.6 order holds: brief, your call, deliverable (labelled synthetic and AI-assisted, model and date), how it was built, check, continue. Minutes 3+7+5+6+3+1 = 25, as the header says.
Every household figure in the page body equals `scripts/case-facts.json`; `verify-case.mjs` reports the CASE fence current (sha 2f9125a5).
Playwright: no console error, no storage, only Google Fonts requested, every control works, score reaches 5 of 5, no overflow at 390 px.
Worst: the filed email's stated length (153) does not match the page (151). Nothing here is a broken interaction or a wrong case fact.

## Findings

| id | sev | anchor | quoted text | what is wrong | evidence | proposed fix |
|---|---|---|---|---|---|---|
| C3-01 | S2 | `#deliverable` details, `.cf-pre-note` | "the email draft runs 157 words against the 150 asked, and the filed email runs 153" | The filed count does not reproduce. | Same counting method (subject line to signature, flag reasons excluded) gives 157 for the draft, matching the page, and 151 for `#docMail`. Arithmetic on the rendered text: draft 157; the purpose clause "so the current form will let us bring the file up to date." (13 words) becomes "and we need the current one." (6), so minus 7; "Meg's question about Ryan's 529 is not yet settled. You asked" (11) becomes "Meg, you asked" (3), minus 8; plus "into Ryan's 529" (3); plus "We have not answered that yet." (6). 157 - 7 - 8 + 3 + 6 = 151. | Recount and restate (151), or say what is counted. |
| C3-02 | S3 | `#built` check 5 | "the 29 words that appear in the withheld passages and nowhere else in the transcript or the instructions" | Not reproducible from the page. | Distinct lower-cased words in the three withheld passages that are absent from `preStanding` + `preTr`: 36 (ryan excluded, it is in turn 6); absent from all four prompt blocks: 35. No stop-word or length rule on the page gives 29. | State the rule (for example words of five letters or more) or restate the count. |
| C3-03 | S3 | `#brief` p2 | "Two of the six turns hold confidences" | Three turns carry withheld text: turn 2, turn 3 and three words of turn 5 (section 4 says so: "the last three sentences of turn 2, all of turn 3, and three words of turn 5"). | Reveal boxes three passages in turns 2, 3, 5. | "Two of the six turns hold confidences, and a third refers to one." |
| C3-04 | S3 | `#built` "What never reached the tool" | "the second scenario in row 5 is where that cost lands" | "Row 5" is the comparison table's row 5. In the task list the same item is row 4 ("Task list, row 4: 'and not just the 2029 plan'" in the check log), and task-list row 5 is the beneficiary form. | Section 3 check log rows 6 and 7. | "in the re-run task (row 4 of the draft list)". |
| C3-05 | S3 | `#built` "Would the model have caught it?" | "I put that to a fresh run" | Only first-person sentence on the page; everywhere else the actor is "the advisor". | Read of sections 1 to 6. | "The advisor put that to a fresh run". |
| C3-06 | S3 | `#built` tier paragraph | "the two drafts together cost about two cents or less on any tier" | The table's own top figure is above two cents, and the table lists three tiers while the registry's current lineup has a fourth model (claude-fable-5-2, `claude-api-price-fable-5-2`), not priced here. | 1,900 x $4/M + 740 x $20/M = $0.0076 + $0.0148 = $0.0224. Haiku $0.00056, Sonnet $0.0112: both match the table. | "about two cents on the three tiers listed". |
| C3-07 | S3 | `#commit` comparison vs `session-3/index.html#sCase` | case row 3 source "turn 4, 5"; lesson row 3 "4" | The two six-row tables differ in turn citation, and the lesson's row 5 prints the withheld words ("with the sale scenario in it") that the case page takes care not to print before the reveal. The case page warns that verdicts can differ; the turn numbers still should not. | Stripped text of `#sCase`. Register row DW-171 already notes nothing checks the pair. | Align the turn column; decide whether the lesson may print the withheld words. |
| C3-08 | S3 | `facts/FACTS.json` | `claude-api-price-*`: `"applies_to":["session-0.1","session-1","session-2","session-5"]`, `reverify_before: each-session` | The three price facts are chipped on this page (and case-4) but sessions 3 and 4 are not in `applies_to`, so the week-before re-read for Session 3 would not pick them up. | FACTS entries read 2026-12-07. | Add session-3 and session-4 to `applies_to`. |
| C3-09 | S3 | `#caseModal` Map tab at 390 px (CASE fence, generated) | flowchart SVG, viewBox 720 wide | SVG renders 294 px wide; its text computes to 4.3 to 5.7 px. "Show detail" gives the same content as text, so nothing is lost, but the drawing is unreadable. | Playwright at 390 x 800: `minFont 4.3, maxFont 5.7`. Same on case-4 and case-5; the source is `scripts/case-flowchart.html`. | Let the SVG scroll sideways at a legible scale, or open detail by default under 480 px. Change the source, not the fence. |
| C3-10 | S3 | `#brief`, `#built` | "CRM", "hashes to", "tokens", "Project instructions", "Claude Code command line", "markdown marks" | Used without a definition at first use. About 6 technical terms; under the cap of 12. Finance terms (rollover IRA, in-plan Roth conversion, summary plan description, 529) are left undefined for an advisor audience. | Read of the page; no glossary card on case pages. | One clause each at first use, or a link to the lesson's glossary card. |
| C3-11 | S3 | footer stamp | "file as of 31 December 2026 · captures dated 2026-10-12" | Captures are eight weeks old against a registry rule to re-run the week before each session (checklist item 13, DW-180 closed). Not stale in tense; listed so the re-run is not missed. | Stamp; FACTS `claude-model-ids-and-retirements` retrieved 2026-11-14. | Re-run at the week-before ritual. |

## Captured model outputs on the page

| Capture | Where | Model named | Date named |
|---|---|---|---|
| a2, task list draft (3A) | `#docTaskModel`, `#docTasks` labels | claude-sonnet-5-5 | 2026-10-12 |
| b2, email draft (3B) | `#docMailModel`, `#docMail` labels | claude-sonnet-5-5 | 2026-10-12 |
| c1, second-look, three runs | `#built` | claude-sonnet-5-5 | 2026-10-12 |
| a3, re-run with changed Task A, three runs | `#built` | claude-sonnet-5-5 | 2026-10-12 |
| a1, plain task-list request | `#built` "Also hit" | claude-sonnet-5-5 | 2026-10-12 |
| b1, plain email request | `#built` "Also hit" | claude-sonnet-5-5 | 2026-10-12 |

All six name a model and a date. Quoted fragments of a1 and b1 ("Fri 10/16", "October 23") are consistent with a 2026-10-12 (Monday) capture.

## Arithmetic recomputed and found correct

Minutes 25. Check log 17 rows, 6 flagged. Task-list marks: 3 flags + 1 gap; email 2 flags. Draft 7 rows, filed 4. Quoted fragments in the task table 4, 3 traced. Figures and years: 6 in the task list, 4 in the email. Draft email 157 words. Tier costs $0.0006 / $0.011 / $0.022. 740 x 5 = 3,700 > 1,900. Input estimate: prompts a2 + b2 are 451 + 604 = 1,055 words; 1,055 / 0.555 = 1,901 tokens. "About three thousand more a month": $7,900 - $4,650 = $3,250.

## To verify (not corrected from memory)

- "the Illinois deduction" for 529 contributions (turn 6, tasks, email): the page states no figure and answers nothing. CASE.md E.2 gives $20,000 MFJ for 2026, label [M].
- "your new summary plan description allows in-plan Roth conversion as of January": synthetic plan feature (CASE.md B.2), not a rule; nothing to verify externally.
- Model and price claims, all chipped to FACTS entries retrieved 2026-11-14: claude-sonnet-5-5 "earliest retirement date of 2027-09-28"; Haiku 5.5 $0.10/$0.50, Sonnet 5.5 $2/$10, Opus 5.5 $4/$20 per million tokens; "Output costs five times input on every listed model"; "roughly 555,000 [words] to the million tokens". Year claimed: 2026 (November retrieval).
- CASE fence (case-facts window): carries the 2026 tax, Social Security and Medicare parameters of CASE.md Parts E and F, every one labelled [M] or [L] there. I did not re-audit the fence line by line; `verify-case.mjs` confirms it is the generated block.

## Interaction inventory

Case pages carry no `data-tier` attribute; "core or appendix" is not marked on this page.

| Section id | Title | Tier | Task | Component | Produce before reveal | Reveal shows the gap | ICAP |
|---|---|---|---|---|---|---|---|
| `brief` | The Coles at Their Annual Review | none | none (button opens the case-facts window) | none | no | no | Passive |
| `commit` | List the Action Items You Would Log | none | `t-case` | prediction-commit: free-text list, lock, then a six-row comparison with self-tick boxes and a tally | yes (lock disabled until text is entered; a skip button opens the comparison without a list) | partly: the learner ticks rows by hand; the page does not compare the text | Constructive |
| `deliverable` | The Task List and the Email | none | none (print button, open details) | none | no | no | Passive |
| `built` | The Prompts, the Model, the Checks and the Failure | none | none (four copy buttons) | none | no | no | Passive |
| `check` | Does a Turn Say It? | none | `t-check` | commit-first-mcq, five two-way items, one attempt each | yes | yes (right or wrong, reason, link to the turn; score "n of 5 right") | Active |
| `next` | On to Session 3 | none | none | none | no | no | Passive |

Sections with zero commit-then-reveal tasks: `brief`, `deliverable`, `built`, `next`. Two `data-task` roots in total.

## Not checked

Print layout (only that `window.print` is called). Keyboard and screen-reader paths. The CASE fence's own content beyond the hash check. The claim that drafts are verbatim captures (no capture files were compared). Fable 5.2 pricing against the "any tier" sentence.
