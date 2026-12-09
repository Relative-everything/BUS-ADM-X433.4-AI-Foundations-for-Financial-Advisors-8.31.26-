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
