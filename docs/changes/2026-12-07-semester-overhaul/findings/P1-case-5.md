# P1 findings: cases/case-5.html (Case File 5, retirement-income one-pager and maintenance log)

Audited 2026-12-07, read-only. Severity counts: **S1 0 · S2 3 · S3 8**.
PEDAGOGY 5.6 order holds: brief, your call, deliverable (5A labelled synthetic and AI-assisted with model, date and prompt hash; 5B labelled the advisor's record), how it was built, check, continue. Minutes 3+7+5+6+3+1 = 25, as the header says.
Every figure in Document 5A, the household file and the brief equals `scripts/case-facts.json`; `verify-case.mjs` reports the CASE fence current.
Playwright: no console error, no storage, only Google Fonts requested, no overflow at 390 px. One logic fault: the skip button does not lock the commit.
Worst: the page still speaks of the 30 November 2026 retirement as ahead; a learner can commit after seeing the answer; the filed one-pager ignores an instruction in its own prompt and no check notices.

## Findings

| id | sev | anchor | quoted text | what is wrong | evidence | proposed fix |
|---|---|---|---|---|---|---|
| C5-01 | S2 | `#brief` p2; `#commit` reveal (`STEPS[1].res`, `show()`); `#check` option D feedback; footer `src-anthropic-deprecations`; `#docLog` trigger | "which Anthropic deprecated on 30 September 2026 and lists to retire on 30 November 2026" · "The skill names a model that retires on 30 November 2026" · "a model that stops answering on 30 November 2026" · "The old id retires on 30 November 2026 ... A rollback with an end date is a delay, not a fix." · "is listed to retire on 30 November 2026" | Today is 2026-12-07; the date is a week past. Six sentences still put it in the future. Option D's reason is now wrong in substance: a rollback is no longer a delay, it is impossible. | FACTS `claude-model-ids-and-retirements` (retrieved 2026-11-14, before the date) says "retires 2026-11-30". Known: `docs/deferred-work.md` line 44 and DW-206; `instructor-notes/session-5.md` line 39 tells the instructor to say the date is past, but this page is read before class with nobody to say it. Sentences that already read correctly: "After 30 November 2026 the old id cannot be asked again", "On 2026-10-12 the old id still answered". The log rows are dated records and should stay as written. | Past tense in the brief, the reveal and the footer ("retired on 30 November 2026"); option D: "The old id retired on 30 November 2026 and its requests now fail; there is nothing to go back to." Leave 5B's dated trigger line, or add "as read on 2026-10-12". Re-verify the FACTS entry after the date. |
| C5-02 | S2 | `#c5Skip` handler | `if(skip)skip.onclick=function(){ if(locked)return; show(false);mark('gcommit'); ...}` | Skip opens the reveal without setting `locked`, so the two questions stay live. A learner can read the answer, then pick step 2 and reason a, press "Commit both answers" and be told "Your commitment · Step 2: right. Reason a: right." Cases 3 and 4 lock on skip. | Playwright: after skip, `skip disabled false`, message still "Pick a step and a reason."; after picking, `commit disabled false`; commit prints the "right" readout. | In the skip handler set `locked=true` and call `paint()`; give the message a skipped state, as case-3 does ("Opened without committing."). |
| C5-03 | S2 | `#preTask` vs `#docOnePager` | Task v3: `Write one page to Meg and David Cole ... Address them as "you".` · 5A: "Meg's last planned paycheck is mid-2028", "Meg: earliest claim May 2030" | The filed draft never says "you"; it is written in the third person throughout. None of the five checks tests the form of address, the ten-statement check does not mention it, and the log calls this draft one of "8 of 8" passes. The page teaches that an unwritten rule goes unchecked, and has one of its own. | 5A text read in full: no "you" or "your". Checks 1 to 5 in SKILL.md cover figures, layout, length, limits, dates. | Instructor's call: either add it as a "where the human decides" item (the advisor accepts third person, or sends it back), or make it check 6 and log a row. It is a capture, so the draft itself cannot be edited. |
| C5-04 | S3 | `#deliverable` details note | "The draft runs 194 words against the 300 asked." | Does not reproduce from the page. | Rendered text of 5A, headings and closing sentence included: 190 words (4+16+8+15+7+8+16+16+5+26+24+12+16+17). 194 is probably the raw markdown with heading marks counted. | Restate as 190, or say "194 in the raw reply". |
| C5-05 | S3 | `#built` "The workflow file" | "Two things changed from the five steps you predicted on." | Three steps differ. Step 5 changed too. | Predicted step 5: "Save the draft to the client file." SKILL.md step 5: "Save the draft to the client file, with the model id, the date and the prompt's sha256." | "Three things changed ... and step 5 now files the model id, the date and the prompt's hash." |
| C5-06 | S3 | `#brief` p2 | "a five-step workflow the firm wrote down, with an AI model at step 3" | The model is named and run at step 2 ("Run the prompt on the model the skill file names"), which is the step the reveal says breaks. Step 3 is the draft. | `STEPS` array. | "with an AI model at steps 2 and 3". |
| C5-07 | S3 | `#built` "The model, and why" | "a draft costs a cent or two on any tier" | The table beside it shows a tenth of that or less. | 1,150 x rate_in + 390 x rate_out: Haiku $0.00031, Sonnet $0.0062, Opus $0.0124. The largest is 1.2 cents; Sonnet, the one used, is 0.6 cent. | "about a cent or less on the tiers listed". |
| C5-08 | S3 | `#commit` `.src` vs footer | "Anthropic, Model deprecations, platform.claude.com, opened 12 October 2026" · footer "Retrieved 2026, November 14" | Two retrieval dates for one source on one page. | Both strings on the page. | Keep the footer's date in the source line, or say "first opened 12 October 2026, re-read 14 November 2026". |
| C5-09 | S3 | `facts/FACTS.json` `claude-model-ids-and-retirements` notes | "Every captured model output on a served page that names Sonnet 4.5 must be re-run after 2026-11-30" | The rule cannot be met for this page: the baseline rows ran on the retired id and, as the page and `instructor-notes/session-5.md` line 188 say, "cannot be re-run". The registry note and the page disagree about what is owed. | FACTS note; 5B "row 1 is the only record of what it did". | Amend the FACTS note to except dated baseline records, and log the decision. |
| C5-10 | S3 | `#brief`, `#built` | "SKILL.md", "deprecated" against "retire", "model id", "sha256", "tier", "MODEL block", "tax character" | Undefined at first use; about 7 terms, under the cap of 12. "Deprecated" and "retired" are used as two states and never distinguished. | Read of the page. | One clause each; a sentence on deprecated (still answers, end date set) versus retired (requests fail). |
| C5-11 | S3 | `#caseModal` Map tab at 390 px | flowchart SVG | Text computes to 4.3 to 5.7 px. See P1-case-3 C3-09; same fence. | Playwright. | As C3-09. |

## Captured model outputs on the page

| Capture | Where | Model named | Date named | Tense |
|---|---|---|---|---|
| Document 5A, prompt v3, draft 1 | `#docOnePager` label | claude-sonnet-5-5 | 2026-10-12 | fine |
| Log row 1, baseline, prompt v1, 8 drafts | `#docLog` | claude-sonnet-4-5-20250929 (retired 2026-11-30) | 2026-10-12 | Row is past tense and dated; fine. The trigger line above it, "retiring on 30 November 2026", is the log's own dated voice but reads as future (C5-01). |
| Log row 2, same prompt on the replacement, 8 drafts | `#docLog` | claude-sonnet-5-5 | 2026-10-12 | fine |
| Log row 3, prompt v2, 8 drafts | `#docLog` | claude-sonnet-5-5 | 2026-10-12 | fine |
| Log row 4, prompt v3, 8 + 8 drafts | `#docLog` | claude-sonnet-5-5, and "the old id" | 2026-10-12 | fine |
| "Looser" wording, 8 drafts | `#built` version table and "Also hit" | "the old id" (not written out in that row) | not stated in that row; 5B says "Every run below was made on 2026-10-12" | fine |

Only 5A shows model text; the other rows report counts. Every count on the page that depends on the old id is a record that cannot now be reproduced, which the page says twice.

## Arithmetic recomputed and found correct

Minutes 25. 2026-10-12 to 2026-11-30 = 19 + 30 = 49 days. Log: row 1 6 of 8 with 2 paragraph drafts; row 2 7 nested, 1 passes; row 3 3 nested + 1 indented = 4 fail, 4 pass; row 4 8 of 8. 8 + 8 = "all 16" figures right. Replacement drafts 3 x 8 = 24; 24 x $0.0062 = $0.149, "about $0.15". Tier costs $0.0003 / $0.006 / $0.012. 390 x 5 = 1,950 > 1,150. Input estimate: 143 + 282 + 212 = 637 words / 0.555 = 1,148 tokens. Check log 10 rows, 0 flagged. Tier-table dates equal FACTS: Haiku 5.5 2027-10-07, Sonnet 5.5 2027-09-28, Opus 5.5 2027-09-22. Case figures: wages $145,000 + $185,000 = $330,000; outflow $175,796; $1,488 x 12 = $17,856; shares 70.3 / 8.0 / 18.2 / 2.0 / 1.6 (sum 100.1 by rounding; $48,000 / $2,446,000 = 1.96%, $38,000 / $2,446,000 = 1.55%); windows 2029 to 2042 = 14 and 2030 to 2041 = 12, both ends counted; Social Security $2,037 / $2,910 = 70.0% and $2,436 / $3,480 = 70.0%; mortgage $165,200, 3.10%, November 2037; household income $338,820; payroll savings $89,400.

## To verify (not corrected from memory)

Retirement-income and tax figures on the page, with the year each claims:
- "Required minimum distributions begin at 75: David in 2042; Meg in 2043." (Rule as of the 2026 file; CASE.md F.4 cites IRC 401(a)(9)(C)(v) and T.D. 10001, label [M]. Birth years 1967 and 1968.)
- "earliest claim May 2030" (Meg, born 2 May 1968) and "September 2029" (David, born 9 August 1967): the age-62 month rule. (CASE.md F.1, [M].)
- "full retirement age May 2035" and "August 2034": age 67 for births 1960 and later. ([M].)
- Benefit at 62 equal to 70% of the full-retirement amount: implied by $2,037 against $2,910 and $2,436 against $3,480. Amounts are synthetic and "in 2026 dollars"; the reduction rule is external. ([M].)
- "Years with no wages and no required distributions (the Roth conversion window)": arithmetic on the two clocks above; the framing as a "window" is the course's.
- "The case file also holds the amounts at age 70 and the Medicare figures": no figure is shown on this page; CASE.md F.2 and F.3 hold the 2026 values.
- Mortgage and account figures are synthetic.

Vendor facts, year 2026:
- claude-sonnet-4-5-20250929 "deprecated on 30 September 2026" and retiring or retired "30 November 2026"; claude-sonnet-5-5 named as its replacement; "requests to retired models will fail" (quoted). Confirm the retirement happened on the listed date.
- Earliest retirement dates: claude-haiku-5-5 7 October 2027; claude-sonnet-5-5 28 September 2027; claude-opus-5-5 22 September 2027.
- API prices and the five-to-one ratio, as in P1-case-3.

## Interaction inventory

No `data-tier` attribute on this page.

| Section id | Title | Tier | Task | Component | Produce before reveal | Reveal shows the gap | ICAP |
|---|---|---|---|---|---|---|---|
| `brief` | The Coles, and the Workflow Behind Their One-Pager | none | none (opens the case-facts window) | none | no | no | Passive |
| `commit` | Predict the First Break | none | `t-case`: pick 1 of 5 steps, pick 1 of 4 reasons | prediction-commit, two single-choice votes, commit or skip | yes by design; **no in practice after skip** (C5-02) | yes ("Step n: right / not the first break", "Reason x: right / not why", then a five-row table) | Active |
| `deliverable` | The One-Pager and the Log | none | none (print, open details) | none | no | no | Passive |
| `built` | The Workflow, the Prompts, the Checks and the Failure | none | none (four copy buttons, one details) | none | no | no | Passive |
| `check` | What Goes in the Next Row? | none | `t-check` | commit-first-mcq, one item, four options, one attempt | yes | yes (the picked option's reason, then "The next row is C") | Active |
| `next` | On to Session 5 | none | none | none | no | no | Passive |

Sections with zero commit-then-reveal tasks: `brief`, `deliverable`, `built`, `next`. Two `data-task` roots in total. The correct check option is C here and in case-4 (see P1-case-4 C4-06).

## Not checked

Print layout. Keyboard and screen-reader paths. The CASE fence's content beyond the hash check. The eight-draft counts in the log (no capture files were opened). Whether Anthropic's page changed after 2026-11-14 (no network research in this phase). `session-5#sCase` beyond its opening paragraph, which carries the same stale "lists to retire" sentence.
