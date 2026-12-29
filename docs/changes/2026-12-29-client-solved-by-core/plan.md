# Plan: each client is solved by the core lesson
From: the instructor's message of 2026-12-28 ("each module or 2-4 modules in that session are skills that are used to solve the client problem"). Tier: Full, with intent and design folded in. Status: accepted 28 December 2026 ("YES BUILD 1=-2 FIRST"): Sessions 1 and 2 first, then 3, 5 and 4 once the instructor has played them.

## Intent
In the 60-minute core, two to four sections each produce one piece of the client's answer, and the last piece is the answer or a model that gives it. The client is as short as that allows. Session 2 is the pattern: the prompt is built in steps, and the finished prompt answers the Roth question.

## What is wrong today
- In Sessions 2 to 5 the client's whole answer opens from a fold in section 01, before any skill is taught. Nothing after it is needed to solve the case.
- Session 2 builds a prompt that polishes an email. Its section 04 marks "how much to convert" as a wrong thing to ask for. No section produces her number.
- Session 4's one prompt about Luis, and Session 5's rebuild of the workflow, sit in "if there is time" folds.

## The rule (new PEDAGOGY 5.8)
1. Two to four core sections each end with a named piece of the client's answer.
2. The next piece needs the one before it. A section that does not help says nothing about the client's answer.
3. Section 01 asks the question and gives the facts. The full answer opens only at the last piece.
4. The tool does the arithmetic. The planner makes the recommendation.
5. Every client line is used by a step, by the answer, or by the confidentiality lesson. Otherwise it goes.
6. The scene still comes first in its section. The client task sits under it. No familiar thing is chosen or changed here.

## The five chains
### Session 1, Frances: "What will the tax bill be, and can we shrink it?"
Opening river: the exemption, $15,480,000. 01 car: $40,000,000 at 40% gives $9,808,000. 03 exam hall: gifts of $20,000 a year to each child for ten years save $160,000 (can be worked out); how much to give is hers. 07 close: she gets both halves in two sentences.
Change: the closing check asks for her answer. Client lines do not change.

### Session 2, Anita: "Should I move some to Roth this year?"
01: three rules hold, one is not hers (75, not 73). 02: the prompt, one part at a time, to $38,025, $4,563 of tax and a table. 04: the assignment: the tool fills the table and drafts; the planner writes the recommendation and sends. 05: the citations behind the table pass four checks.
Change: 02's three practice inputs become one prompt built in five steps. 04's brief asks for the table and draft. 04's report and 01's email follow.

### Session 3, Dana: "Which one do I pay off first?"
01: the job, from her meeting: run three payoff orders. 02: the right rate, 26%, not the 12% she says. 03: slide the rate from 12% to 26% and watch the best order change at 15%. 05: the letter to her, with the table, and without what she said in confidence.
Change: the rate slide replaces the paragraph "In Dana's file" in 03. 05's first prompt carries the payoff table.

### Session 4, Luis: "What would you do?"
02: a prompt that no longer points to him, with the confidence taken out. 04: the comparison table and its record. 05: an agenda made with safe settings. The table is finished by hand: the outside offer was told in confidence, so that row never enters a tool.
Change: "Hide him in the crowd" comes into view and the six texts go into its fold. One of the six records becomes his table.

### Session 5, Ellen and James: "Do we have enough?"
01: the number nobody stated: slide growth above inflation; 95 is reached at about 0.9% a year. 02: the page and its five checks, on a newer model. 04: what only they can decide: travel, or a margin.
Change: the growth slide comes into view and "How many of eight" goes into the fold with its cube. "The gate and the scorecard" comes into view, on the Parks' page, and the stop-date list goes into its fold.

## Client lines that change
- Anita: "Roth IRA: $40,000" goes (nothing uses it).
- Dana: take-home pay and living costs become "After living costs and minimum payments she has $400 a month." The two card rates become "Credit card: $9,000. Minimum $270. She says the rate is 12%." The papers keep both rates.
- Luis: "It earns about $1.5 million a year" goes (nothing uses it).
- Ellen and James: "The house is paid off" and "No pension and no debt" become one line; the two Social Security lines become one.

## Files that change
CLIENTS.md; session-1 to session-5 index.html; scripts/test-clients.mjs, build-clients.mjs, client-panel.html, scenes-baseline.json (Sessions 4 and 5 only: which scene is in view), test-scene.mjs, test-play.mjs, test-marks.mjs, verify-browser.mjs where they name a changed task; PEDAGOGY.md 5.8; ANALOGIES.md (client table); SOURCES.md and the generated source lists if a source is added; docs/content-bank/ (every line removed); instructor-notes/session-1 to 5 (.md) and the teaching aids; CHANGELOG.md, changelog/index.html, DECISIONS.md, deferred-work.md; this folder.

## Order of work
1. Start from the latest combined branch (1f08580, or main once merged). Agree the turn with the version picker thread.
2. Commit this plan. Add PEDAGOGY 5.8 and the client line changes, with the test that holds them.
3. Session 2 whole, checked and looked at. Stop for the instructor to play it.
4. Then Sessions 3, 5, 4 and 1, each checked before the next.
5. One fresh reviewer for each finished lesson. Handback. No merge until asked.

## Golden values (to confirm by accepting)
| Value | Derivation | Confidence |
|---|---|---|
| Standard deduction $16,600; 10% bracket ends $12,800; 12% ends $52,025 | Rev. Proc. 2026-35, read 2026-12-28 | H |
| Anita: $38,025 and $4,563 | 52,025 - (30,600 - 16,600); x 12%. Her pension already fills the 10% bracket (14,000 > 12,800) | computed |
| Table: $0; $20,000 / $2,400; $38,025 / $4,563; $60,000 / $9,397.50; $80,000 / $13,797.50 | 12% to the bracket top, 22% above | computed |
| Less tax than at 22% later: $0; $2,000; $3,802.50; $3,802.50; $3,802.50 | 22% of the amount less the tax now | computed |
| The slip: $21,425, which is $16,600 too low | forgets the standard deduction | computed |
| Dana, card at 26%: 23 months, $3,331; loan first 24, $3,814; car, loan, card 24, $4,775 | monthly interest, $1,120 a month | computed |
| Dana, card at 12%: loan first costs least, $2,119 against $2,227; the order changes at 15% | same | computed |
| Acting on 12% when it is 26% costs $483 and one more month | 3,814 - 3,331 | computed |
| Luis, share tax could take before he has less than $4,000,000, before interest: Sofia 20%, Ben 33%, outside cash at closing 47% | 1 - 4/5; 1 - 4/6; 1 - 4/7.5 | computed |
| Parks: 25 years with no growth; 95 at about 0.9% a year; with travel about 3.1%; or spend $80,143 a year with no growth | 28 withdrawals, each at the start of a year | computed |
| Frances: $9,808,000; gifts save $160,000 | already on the page | computed |

## Sentence to confirm
"Money in the traditional IRA is taxed when it comes out. Qualified withdrawals from the Roth are tax-free." The Roth half was read on irs.gov on 2026-12-28 (H). The first half needs its source opened before it goes on the page (GAP).

## Risks
- Riskiest step: Session 2 section 02. It replaces three practice inputs and touches the most code.
- Word limits: Sessions 1, 4 and 5 are within 6 words of theirs. Every new line replaces an old one, and no limit moves.
- The finished prompts have not been run on a model, because no signed-in model is available. The page will label what comes back as worked out by hand (DW-338) until they are.
- Built before the new scenes. The tasks are written to sit under any scene, so the rebuild (DW-327 to DW-330) keeps them.

## Rejected
- Every section must serve the client. Sessions 2 and 4 have sections (the seven steps, the breach clock) that would need invented links.
- Wait for each lesson's rebuild. The tasks survive it, and playing Session 2 first tests the idea cheaply.
- Let the tool say how much Anita should convert. That breaks section 03 of the same lesson.
- A tax rate for Luis's sale. It depends on facts he has not given; the share tax could take needs none.
- Give the tool Luis's outside offer. He told it in confidence.

## Proof
test-clients recomputes every value above and fails if section 01 shows a full answer or a session has fewer than two pieces. The full gate in MAINTAINING.md exits 0. Screenshots at 1366 and 390 px are looked at. The instructor plays Session 2.
