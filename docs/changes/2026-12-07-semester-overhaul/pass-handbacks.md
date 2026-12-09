# Editing-pass hand-backs: judgment calls and open items

Kept so the decisions log, the register and the handback can be written at the end
without relying on a chat transcript. One section per pass. Each later pass appends its own.

## Pass B: Session 0.1 (head ee92526; full gate green)

Judgment calls
1. Gap marker uses the comma form `[UNVERIFIED, needs source]`; rule A16 hard-fails the colon form.
2. New ladders, scales and bars are HTML and CSS, not SVG (avoids baseline and viewBox faults at 390 px).
3. Sorters use per-row bucket buttons with static feedback markup, not the deck widget.
4. `data-empty` is a new outline contract; outline markers bumped to v2; `data-commit-needs` requires every matched field.
5. One earned check moved outside the page: Session 2 `t-s12c` now needs both boxes.
6. "only with Help improve Claude off" dropped from the 30-day deletion wording (the vendor page applies 30 days to any deleted chat).
7. Retention ratio words count a month as 30 days and a year as twelve months, and say "about" except at the hour and day stops.
8. Step estimate: 3 or 4 steps for request 1 reads "over"; under 5 for request 2 reads "under".
9. Teaching text sits inside reveals; safety warning boxes stay visible before any commit.
10. MCP demoted to a parenthesis; six Session 1 terms left the vocabulary card.
11. Shift+U shows keyed feedback only, earns no outline check, and marks the gates.
12. Memory grid, vocabulary and recall use a two-press rule on an incomplete set.
13. Section 00 stays at 5 minutes; s10 5 to 4, s11 2 to 3; total 57.
14. The beta-projects sentence is sourced to new record `src-claude-projects-what`.

Open items
- Usage-credit definition has no record; page prints the gap marker. Belongs in FACTS `claude-plans`.
- Team and Enterprise model list omitted for want of a source.
- Live-account reads (browser queue C01, C02, C04, C05): Customize and Plugins path and upload buttons, memory path, web-search switch, training-switch label and default, Pro picker and Fable.
- Time section 06 on a clean account.
- `src-claude-privacy-training` needs retention article 10023548 and a confidence review.
- `src-agent-skills` plan list should include Ultra.
- A `data-fact-date` validator; add `docs/design/meridian/test-outline.mjs` to the documented gate.

## Pass C: Session 1 and Case 1 (head a34a2c3; full gate green)

Judgment calls
1. Case 1 flag task runs on a list of the twelve statements under the two documents, not buttons inside them (the documents feed the lesson's DELIVERABLE fence).
2. Case 1 "The one failure" and "Also hit" stay in `built`, hidden until the matcher locks or is skipped; a show-without-matching control prevents gating.
3. Matcher key (cards 1, 2, 4) is the design's reading of the standing instruction; unconfirmed by the instructor.
4. Ruth false-flag feedback omits "A good flag the advisor's log did not raise" while C1-06 is undecided.
5. Skip buttons on all four case tasks.
6. Appendix A6 16 to 10 min, A7 6 to 8 min (appendix 90 to 86); A9 retitled. Core unchanged at 60.
7. Chip letters: `src-aa-leaderboard` kept M; LiveBench and Arena raised to H on the 2026-12-08 browser reads.
8. "scaled 0 to 100" dropped from the Artificial Analysis description (not on the source page).
9. `index_version.session-1` pull removed from the AA record.
10. s14b comparison drawn from the Case 1 readme; step 3 counts on any three elements, the planted one removed at lock and explained.
11. A4 keeps its discussion list. Card sorters are button rows, not drag.
12. Instructor fact card regenerated as a flat list in registry order (45 records; hand grouping dropped).
13. s14c: three Cole documents marked Inside or Outside with no key; instructor note says not to supply one.
14. Footers and stamps regenerated on all pages after SOURCES changes.

Legal, regulatory and vendor-policy sentences changed (for instructor review)
- s14c quotes the vendor usage policy effective 2026-11-12 (FACTS `anthropic-usage-policy-2026-11-12`), adds "This is a term of the vendor's contract, not a regulation", draws no conclusion.
- s14c and A10: FINRA Notice 24-09 still published with no rescission; the 2027 oversight report (2026-12-07) lists it; A10 quotes the report ("Twenty-five percent of firms reported using GenAI solutions, double the number from a year earlier").
- A7: Gemini 4 Argon deprecation effective 2026-12-15 (read 2026-12-08).
- A9: IRMAA gloss written without a quoted primary text. Needs the instructor's check.
- Case 1 retention sentence now unconditional on the training setting, per article 10023548.

Open items
1. Console fence wording (F21 "Nothing is graded on it" in LMBOX; F39 default model id): paired edit with Session 4.
2. s14c: instructor ruling on which Cole documents fall inside the usage-policy definition.
3. C1-06: flag "would fall on the household" as a second finding, or soften check 4.
4. Instructor confirmation of the Case 1 matcher key.
5. C1-04 and F20: SVG label size at 390 px (generator level, every page).
6. C1-03: Case 1 glossary card (about 24 terms) from sourced definitions.
7. C1-07, C1-12, C1-13, C1-14, rest of C1-15; F45; F46.
8. FACTS `claude-consumer-retention` and the `src-claude-privacy-training` scope still carry the conditional 30-day wording; Session 4 repeats it.
9. Gemini 4 Argon leaves the selector 2026-12-15: A7 chart row and Arena table row need a re-read before term.
10. s1 carries a no-op `g1b` mark; the s14b comparison always shows the Skill row as "differs".
11. `verify-migration` check 2 scans git-ignored PNG screenshots in `.verify-shots` and can go red on chance bytes.
12. Instructor fact cards for other sessions are probably as stale as Session 1's was.
13. Poll 4 predicted split is still a prediction.

## Pass D: Session 2 and Case 2 (head aa10f33; gate green except `test-editorial-regions` T7, red by ratchet: classifier 2/15 against baseline 2/28)

Judgment calls
1. Captures e2 and e3 (2026-10-12) are kept verbatim and labelled "not re-run". The email's "born from 1951 to 1959" is a second keyed flag the learner must catch in the Case 2 flag task; the correction beside it reads "regulations: 1951 through 1958".
2. The pack text (reused across runs) is corrected to "born from 1951 through 1958", with a visible note that the pack as sent on 2026-10-12 read "1951 to 1959" and that the fingerprint is of the message as sent.
3. Statement B is shown as open on both pages with the gap marker; "exactly one citation wrong" now reads as: D is the one keyed wrong, A holds, C matches the file with a stated caveat, B is unverified.
4. Case 2 keeps six sections (`checks.mjs` requires them); `next` has its own lock-then-compare task.
5. No Shift+U on Session 2 or Case 2. Every rebuilt lock has a "show without answering" control that opens the reveal and earns no check. The five tasks kept as they were (cups, zero-shot labels, B9 triage, the s10 triage, the sealed vote) lock on the first press and have no such control.
6. `t-s9` earns on the lock button, which enables at seven of seven cards placed.
7. B8 is anchored after `sDel`; its chips are `src-aa-leaderboard` M although the FACTS record is H.
8. s10 uses the study's ranges (39 to 77; base rates 58 to 88 and 17 to 33); the per-tool Lexis and Westlaw figures, the GPT-3.5 69% figure and the Charlotin case count are dropped.
9. Design feedback lines with no record behind them were left out ("about twice the tokens", "most long jobs with tools", "$1.88 a month"); the approval-boundary sentence is attributed to OpenAI only.
10. T.D. 10001 sits under "The law itself" in the Case 2 source sorter (final regulations).
11. s6b keeps its title; the fifth row, Done, is introduced as this course's addition. The editor's counter matches wording ("done when", "stop when"), and the page says a tick means present, not good.
12. `src-secure2-107` repointed to the govinfo public-law text; its confidence letter left at M although P5 says H is earned.
13. Tick-and-lock tasks (the old template, the delegation report, B4) accept a lock with nothing pressed: "none" is an answer there.
14. Bridge: the lock button is not disabled on an empty box; it declines and says so. The shared outline test clicks that button on an empty box, and this keeps the test unchanged. "Reveal all four" moved inside the task so that written answers locked through it earn the check.
15. Bridge item 3 key names the three confidences without their amounts (no figure retyped). Item 1 takes a number and draws it against 5.
16. Glossary: twelve rows, each worded from text already on the page or in the case file. "Summary plan description" and "staged action" are the two closest to paraphrase.
17. B2: the two-toggle "two objects" panel is removed, as the design asks; its illustrative section 1014 example goes with it.
18. B3 diagnoser readouts are produced by the page's own function for each toggle state, not typed; the panel is labelled illustrative.
19. B10 card 3 says the final regulations "reserve" 1959 (the design said "leave that year open").
20. B1's keyed odds are computed on the page from its own weights (about 1 in 5,400); the three wrong-path lines follow the design.
21. FACTS `applies_to`: session-2 removed from `aa-cost-frontier-2026-08`, `openai-api-rates-gpt-5-6` and `claude-api-price-fable-5-1`, the three records the page cited before this pass and no longer cites. Seven other records list session-2 and are not cited by a chip on the page; they were left because the instructor card and corrections register use them.
22. C2-14 accepted as is (the tier table carries the chips). C2-15 left: the page's 278 is within one word under one counting rule.

Legal, tax and regulatory sentences changed (for instructor review)
- Age-73 cohort, both pages and the pack: "born in 1951 through 1958", the 1959 paragraph reserved, 75 for births on or after 1 January 1960. T.D. 10001, section 1.401(a)(9)-2: "(iv) Employees born in 1951 through 1958. In the case of an employee born on or after January 1, 1951, but before January 1, 1959, the applicable age is age 73; (v) [Reserved] (vi) Employees born after 1959. In the case of an employee born on or after January 1, 1960, the applicable age is age 75."
- The same text backs two new B10 test cards: a client born in 1957, known answer 73; a client born in 1959, known answer that the final regulations reserve that year and the email must not pick an age.
- SECURE 2.0 section 107 as quoted in the D rows: "attains age 72 after December 31, 2022, and age 73 before January 1, 2033, the applicable age is 73" and "attains age 74 after December 31, 2032, the applicable age is 75."
- Statement B: no longer marked verified against Form 8606. The form page read on 2026-12-08 says "Use Form 8606 to report: ... Conversions from traditional, SEP, or SIMPLE IRAs to Roth IRAs"; an in-plan conversion was not found on it. No sentence on the tax point was written from recall.
- Statement C: the log row quotes 35 ILCS 5/203(a)(2)(F), "An amount equal to all amounts included in such total pursuant to the provisions of Sections 402(a), 402(c), 403(a), 403(b), 406(a), 407(a), and 408 of the Internal Revenue Code", and says the Department of Revenue guidance is unread.
- Glossary rows that characterise law: "A statute or a regulation is the law itself. An IRS publication or form instruction is guidance about the law, not the law" (the Case 2 log's own wording); "Required minimum distribution: the yearly withdrawals the law requires from pre-tax retirement accounts" (wording already on the page). No primary text is quoted for either.
- Portability and gift-tax triage items lost their dated wording (F12); no new rule text was added.

Bridge items now on the page (for the instructor)
1. Which side costs more per token, what you send or what comes back, and by roughly how much (with a number box). Reaches Session 1 price tiers.
2. When you press send, what travels with your new message. Reaches Session 1 tokens and the context window.
3. Name the three things the Coles told the firm in confidence that never go into a tool. Reaches Session 1 section s13. This replaces the new-chat turn rule, which the page itself called the instructor's working rule and nothing in Session 2 used.
4. Which rung of the hallucination ladder Session 1 climbed, and why a model writes a fluent answer that is wrong.

Break length
- PEDAGOGY section 4: "Mid-session break | 10 min, posted as a clock time", and in the next row "Allocated instructional minutes | 150 | 15 break, 15 reserve".
- The page's budget table (generated APXBUDGET region): "Break | Posted as a clock time, not a duration | 15".
- The instructor notes: "Break, 10 minutes, posted as a clock time, after `sDel`". They already agree with the 10-minute row and were left at 10. The page's 15 follows the allocation row and sits in a generated region; not changed.

Open items
1. For the instructor, statement B: do IRC sections 408A(d)(3) and 402A(c)(4) state that an in-plan Roth conversion is taxable in the year of conversion and cannot be undone, or is another provision the authority? Read both sections and record the text.
2. Captures e2 and e3 need a re-run with the corrected pack (no API key in this pass). C2-10 (file dated 31 December 2026 against captures of 2026-10-12) closes with the same re-run.
3. Statement C: whether a section 408A conversion amount falls within 203(a)(2)(F); the Illinois Department of Revenue guidance has not been read.
4. `test-editorial-regions` T7: Session 2 classifier 2/15 against a baseline of 2/28. The baseline needs a recorded move.
5. F21 and F24 (SVG label size at 390 px): generator level, left for the shared-files pass.
6. F34: PEDAGOGY section 4 carries both 10 and 15 for the break; the page shows 15, the notes 10.
7. F37: the page has 22 task roots against the 13 to 15 PEDAGOGY section 4 sets per file; the instructor's floor of a task in every section, appendix included, is the reason. Needs a recorded exception.
8. F17: terms beyond the glossary's twelve (the appendix vocabulary the design lists for an appendix glossary) are not on a card; an appendix glossary was not built.
9. Seven FACTS records list session-2 and are not cited by a chip on the page (Haiku price, cache and batch, Arena rename, TCJA, tokenizer, OpenAI line-up, approval modes).
10. `src-secure2-107` confidence letter (M, P5 says H).
11. Poll 3 was rewritten for a four-item triage; it has not been run.
12. C2-16: Case 2 has no Shift+U, an empty `#ptrack` and a `#rail` that never shows (note only, as Case 1).
