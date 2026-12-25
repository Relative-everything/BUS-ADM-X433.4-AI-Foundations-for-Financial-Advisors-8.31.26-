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

## Pass E: Session 3 and Case 3 (head 2bac507; gate green except `test-editorial-regions` T7, red by ratchet: classifier 1/0 against baseline 3/3)

Judgment calls
1. Captures are kept verbatim. The three `sOff` example outputs (claude-sonnet-5-5, 2026-10-12) were run on the file copy of the summary and on the earlier wording of prompt 1; the page now pastes a prepared copy that withholds four statements. The difference is labelled on each example and made the learner's catch ("what would not be there on today's paste"). They were not re-run (no key in the build), so the same item is also listed open.
2. Case 3 draft email: the nine sentences of the mark-the-draft task are read from the captured draft in the page at load, not typed a second time. The flagged draft and the email as sent are hidden on screen until the lock or the show button; print is unaffected. The check log is closed by default because it names the two flags.
3. Case 3 keeps six sections (`checks.mjs` requires them); `next` has a one-line lock-and-compare as Case 2 does. Minutes 4 + 7 + 6 + 6 + 3 + 1 = 27, and the header says 27.
4. The Case 3 comparison uses three-way marks in place of tick boxes on both pages; `checks.mjs` reads either markup. Turn column aligned (row 3 "4, 5") (C3-07). The lesson's row 5 still names the withheld scenario; the case page does not before its reveal.
5. Bridge item 4 is keyed to steps 2, 4 and 6, as Session 2 now keys its sort (the design said 2 and 4). The check that catches the superseded memo is named as Session 2's third, still current (D), in the bridge and in the `s15` complication.
6. `s4`: the design's explanation that the plan description says "permitted" was corrected against Part O. Document D3 grants the conversion with "may convert"; "permitted" is in its sentences on loans and after-tax contributions. The notes and Poll 1 say the same.
7. `s6` feedback uses the primary wording: tested between March and May 2024; "relevant passages missing from the 20 retrieved"; the 43 is chipped M as read from a figure.
8. Shift+U and each show-without-answering button open a rebuilt task's key for good and earn no outline check. Sorters and quizzes gained a show button too (it marks no gate).
9. C1: the six pairs of the old sort are kept, unchanged, in a closed block of the reveal; the map moved "successor agent" and "guardian" to the estate cluster (F38); the benefit-at-62 and benefit-at-67 pair is not marked as confusable. The model names GPT-2 and GPT-3 are cut from the text ("the two models he describes").
10. C4: the day buttons under the week figure are inactive until a pick or the show button; the figure plays once on the pick.
11. C5: one-line "skipped" texts per stage are shortened from the existing check texts; key from the existing `v` sentences.
12. C6: the page no longer prints how many lines are wrong before the lock ("some lines deliberately wrong"); the design kept "two" in the document heading while removing it from the hint.
13. C7: "Two years, more than double" in the design became "Between a 2024 survey and a 2026 one, more than double". "Highest rated" is limited to "of the three tools whose ratings are held here". Ratings are called "average user rating" with no scale, as FACTS asks.
14. C8: the optional FINRA Notice 24-10 item was not built (it needs a SOURCES record and the instructor's check). The quiz's date of birth is now David's, read from the case figures (F21).
15. C9: the design's "90 days" illustration is dropped. Three explorer cards were reworded to what browser read B02 quotes from the reading: "a transcript of a deliberation is discoverable" and "a privilege waiver" are gone because no quoted text supports them.
16. Design feedback lines kept verbatim except where a record disagreed (items 6, 13, 15).
17. Case 3 C3-02: the count "29 words" could not be reproduced under any stated rule, so the sentence now says "every word" and gives no count.
18. Appendix minutes are now the work each section holds: 60, down from 89.
19. Instructor files: `session-3.md` and `session-3-polls.md` are rewritten to the page; Poll 4 is replaced by a multi-select on the ten statements (key 3, 5, 7, 8, 10). The teaching-aid text is updated but its PDF and `.htm` were not re-exported.
20. Not changed, by scope: the readings fence (F31), the Session 2 anchor offset (F32), the shared case-flowchart source (C3-09), the assignment card's "Three cited sources minimum" (F12 second half), the count of interactions (F14).

Legal, tax and regulatory sentences changed (for instructor review)
- C8, federal consent. Was: "Federal law lets one party record". Now quotes 18 U.S.C. 2511(2)(d) as the 2026-12-07 citation check read it on govinfo: "It shall not be unlawful under this chapter for a person not acting under color of law to intercept a wire, oral, or electronic communication where such person is a party to the communication or where one of the parties to the communication has given prior consent to such interception unless such communication is intercepted for the purpose of committing any criminal or tortious act in violation of the Constitution or laws of the United States or of any State."
- C8, state consent. Was: "Some states require every party's consent, and published counts disagree." Now names California only, from browser read A20 of Penal Code 632(a): "A person who, intentionally and without the consent of all parties to a confidential communication, uses an electronic amplifying or recording device to eavesdrop upon or record the confidential communication ..."; and 632(c), which excludes communications where parties "may reasonably expect that the communication may be overheard or recorded". The page gives no count of such states.
- C9, record status. Was: "A note-taker's summary becomes a firm record the moment it is written" and, on the retention card, "a transcript is subject to the same retention as an email, and a hold reaches it too". Now: an open question at FINRA, with both questions quoted. Notice 25-07: "What are members' recordkeeping challenges regarding AI-generated communications and how do these challenges vary based on the type of AI-generated communication (e.g., AI-powered chatbot, AI-generated transcripts or summaries of meetings)?" Notice 26-14: "supervising and recordkeeping communications that are primarily factual in nature and automatically generated without human intervention". The reading's own line is quoted as the reading's: "every AI-generated note becomes part of your official client record".
- C9, Regulation S-P. Customer notice now in the rule's words, 17 CFR 248.30(a)(4)(iii): "as soon as practicable, but not later than 30 days, after becoming aware that unauthorized access to or use of customer information has occurred or is reasonably likely to have occurred". The 72 hours is now what 248.30(a)(5)(i) says: the firm's policies and procedures must be "reasonably designed to ensure service providers" notify it "as soon as possible, but no later than 72 hours after becoming aware of a breach in security". It was stated before as a direct duty on the vendor.
- C9, SEC side: no sentence written. The page carries `[UNVERIFIED, needs source]` with a register row.
- Not changed and still on P1's to-verify list: "The same regulation requires the privacy notice"; the Rule 206(4)-7 and examination-priorities sentence; the tax sentences inside corpus documents D3, D4, D7 and D8 (case text).

Open items
1. C9: does SEC Rule 204-2 under the Advisers Act (17 CFR 275.204-2), or any SEC staff statement, say whether an AI note-taker's transcript or summary of a client meeting is a record a registered investment adviser must keep, and for how long?
2. C9: is it still true on the teaching date that FINRA has published nothing answering Notices 25-07 and 26-14 (index read through Notice 26-25, 30 November 2026), and do you accept "open question" as the characterisation?
3. Captures: re-run the three `sOff` examples on the prepared copy and the current prompt 1, and the Case 3 captures (C3-11), at the week-before check; relabel model and date.
4. Break: 10 minutes (the old run sheet and teaching aid) or 15 (the page's minutes table)? (F34)
5. Assignment card: does "Three cited sources minimum, at least one scholarly" stay on a served page, or move to the course site? (F12)
6. Readings fence prints "watch before class" and a status of "tentative": change the readings source for every lesson, or leave? (F31)
7. Interaction count is above the 13 to 15 band (F14): keep, or name sections to cut?
8. C8: build the FINRA Notice 24-10 item in place of the fourth quiz item? It needs a SOURCES record and your read of the notice.
9. Teaching aid: re-export `session-3-teaching-aid.pdf` and `.htm` from the updated text.
10. T3 2027 survey (about March 2027) will change the C7 key and Poll 3's market line.
11. C1: mark "benefit at 62 / benefit at 67" as a fifth confusable pair on the map, or leave it unmarked?
12. `src-wiretap` `last_retrieved` moved from the gap marker to 2026-12-07, the date P5 batch 4 read the federal text on govinfo (the record's link); `last_verified` is still empty for a human to write.

## Pass F: Session 4 and Case 4 (head e9c6931 plus the closing commit; full gate green, `test-editorial-regions` T7 included: session-4 classifier 1/2 against baseline 1/2)

Judgment calls
1. Core order and merge (D-163 in the design): `s1` and `s2` are one 6-minute section; `s5` (hidden instructions) is core section 05; deepfake callers became Appendix D4 `sDF`, which sits physically after D5 to D9 because it follows `s5`. Core is 7 + 10 + 6 + 8 + 5 + 6 + 15 + 3 = 60; appendix is 12 + 6 + 5 + 4 + 5 + 13 + 7 + 14 + 12 + 10 = 88.
2. Answer key (a), "0 of six texts set a new AI requirement": keyed. Each card prints the text's own sentence and the reveal says the count is of these six texts, not of every rule. The instructor's confirmation is listed open.
3. Answer key (b), Colorado SB 26-189: the card is keyed to lane 2 on its quoted effective-date sentence only; the page says that whether an adviser's use of a tool is covered is a legal question it does not answer. Open for the instructor, with the alternative of dropping card 5.
4. Answer key (c), the Regulation S-P breach-clock event: the quoted sentence ("has occurred or is reasonably likely to have occurred") does not settle event 1 against event 2, so `sRSP` is lock-then-compare. Every event shows the notice date it gives; none is marked right or wrong; Poll 3 is not keyed.
5. Case 4, 3b: the scenario has one awareness event for the firm (the vendor's email on 10 March 2027), so the date is keyed to Friday 9 April 2027 as P1 recomputed it. This does not depend on key (c).
6. Case 4, basis sort: the design covers only the Basis column of Document 4D. The "What" cells state the basis in words ("The same-business-day expectation is the firm's own policy"), so the whole table is covered on screen until the lock or the show control. The cover is a class added by script: the document is in the page, prints, and shows with scripting off; the print button uncovers it first.
7. Case 4, basis sort, card 4 feedback: the design quotes "Upon receipt of such notification, the covered institution must initiate its incident response program". No record in the repository quotes that sentence, so the feedback cites the written incident response program at 17 CFR 248.30(a)(3), which `src-regsp` does carry.
8. Case 4, find the failure: check 5 on the page said "This is the step that caught the failure below", which answered step 2 before it was asked. The sentence was removed from the check list; the reveal says it.
9. Case 4: show-without-answering controls mark no work-along cue, and the existing "Show the answers without committing" button no longer marks its cue either. The check gained a show control and its correct sentence moved from C to D.
10. Case 4 cites `src-regsp` (H, read 2026-12-08) beside the two quoted sentences; the compliance dates and the "no 24-hour clock" line keep the `src-regsp-guide` chip. The lesson's opener still chips the quotations to the guide record with `data-fact="reg-sp-compliance"`.
11. `src-il-pipa` lowered from H to M and the chip on the case page with it: P5 batch 3 could not reach the statute, so no build has read it.
12. D2 (`s3`): the design's single key for the retention guess could not be supported for all four vendors, so the guess is lock-then-compare; the current Copilot app's period carries `[UNVERIFIED, needs source]` with a register row.
13. D3 (`s4`): the verdict for the Coles' firm reads "not yet", not the design's "Stop", to match what the sandbox below it says for the same locks.
14. Source records left at M although the 2026-12-08 reads support H (`src-gemini-privacy`, `src-gemini-workspace`, `src-openai-data`, `src-claude-privacy-training`), so chips on pages outside this pass still match. F23 not changed for the same reason.
15. F14: the notes now say a 15-minute break, as the page's generated minutes table does. F16: the page holds 18 tasks; nothing was merged. F25 (small figure text at 390 px) and C4-11 (the shared flowchart) were not changed.
16. D1 (`sAnon`) stamp cards and D9 (`sW2`) sorter give a tick or a cross per item and have no lock, so no show-without-answering button was added to them; Shift+U opens their keys. `sD` has no key by design.
17. Instructor files: the rule key's second page is now the six texts with the page's quotations. The earlier nine-item key (dates passed, whom each binds, entity thresholds) was removed because its lines were tied to no quoted source. The Equifax and Capital One dates were removed from the teaching aid for the same reason. Poll 1 keeps its ranking format; Poll 2 moves to Appendix D1; Poll 3 is not keyed.
18. Captures are untouched. Where one disagrees with corrected text: Document 4C's "Free, Pro, Max" is made the learner's catch in D3; Pack B's "The register does not say whether the setting starts on or off", check-log row 7 ("no default stated"), Pack B and Pack C's "requires a service provider to notify the firm within 72 hours", and Document 4D's open "larger or smaller entity" line stay as captured. The last has an advisor's line under the document (C4-09); the others are listed open for re-capture.
19. The Live API fences were not edited. Wording issues inside them are listed open.

Legal, tax and regulatory sentences changed (for instructor review)
- Regulation S-P, customer notice (lesson `sCase`, `s1` card 4, `sRSP`, `s9` clause 4; case 3a, 3b, basis sort, closing numbers). Was: "notice as soon as practicable, and no later than 30 days after the firm becomes aware". Now the rule's words, 17 CFR 248.30(a)(4)(iii): "as soon as practicable, but not later than 30 days, after becoming aware that unauthorized access to or use of customer information has occurred or is reasonably likely to have occurred".
- Regulation S-P, the 72 hours (same places, and D2, D3). Was: "Regulation S-P requires a service provider to notify the firm within 72 hours of becoming aware of a breach", a direct duty on the vendor. Now 17 CFR 248.30(a)(5)(i): the firm's policies and procedures "must be reasonably designed to ensure service providers take appropriate measures to" provide notification "as soon as possible, but no later than 72 hours after becoming aware that a breach in security has occurred resulting in unauthorized access to a customer information system maintained by the service provider". The firm, not the individual adviser, oversees the vendor.
- "A contract also makes the vendor your firm's service provider" (case 2a and matrix row 2) is removed. Now: a signed contract "is also where a firm puts what it requires of a vendor"; "service provider" is called the rule's term, and the page says it treats an AI vendor under contract as one.
- "Each clock runs from its holder's own awareness" (case 3b) is removed.
- `sRSP`: "event 2, the log read, is the defensible start" is removed; the page says which event made the firm aware is a question for the firm's counsel and its written policy.
- `s1` cards 1 to 3, in the texts' own words. SEC priorities: "This statement, like all staff statements, has no legal force or effect: it does not alter or amend applicable law, and it creates no new or additional obligations for any person." FINRA Notice 24-09: "This Notice does not create new legal or regulatory requirements or new interpretations of existing requirements". FINRA 2027 report: "FINRA rules are intended to be technologically neutral and to function dynamically with evolutions in technology and members' processes. They apply when firms use AI just as they would with any other technology."
- `s1` card 5, Colorado SB 26-189, section 5: "this act takes effect January 1, 2027." "This act applies to consequential decisions made on or after January 1, 2027." The earlier nine-item sorter's lines on the EU AI Act, Rule 3110, Rule 2210 and the fiduciary duty are gone with the sorter.
- `s1` card 6, Anthropic Usage Policy (a contract term, not law): "A qualified person must meaningfully review a High-risk AI Recommendation, with the authority to change or modify it, before it is delivered as advice".
- `s1`, Daly: the paraphrase that liability for wrong AI output is "unsettled" is replaced by the speech's words: "Yes, there are liability questions." "Would the model be considered marketing?" "Would it require registration as an investment adviser?" "How would we supervise it?"
- `s1`, NPI: Regulation S-P's definition reaches "the fact that an individual is or has been one of your customers".
- `s7`: FINRA's 2026 sentence on agents that "act or transact" is replaced by the 2027 report's "Maintaining Detailed Activity Records", actions "logged with sufficient detail to reconstruct what happened and why". The duty of care is quoted from the SEC's 2019 interpretation: "An investment adviser must have a reasonable belief that the advice it provides is in the best interest of the client based on the client's objectives"; the step from that to keeping the quoted source is labelled the lesson's inference.
- `s5`: FINRA on prompt injection, a generative AI system "cannot reliably distinguish between legitimate operational instructions and these hidden malicious commands".
- Case 4, Illinois: the sentence is unchanged; its chip is now M because the statute has not been read.
- Not changed and still on P1's to-verify lists: the two negatives (no SEC notice; no 24-hour clock for a chief compliance officer), which rest on absence in the text; the five-year and three-year retention sentence under Rule 204-2, FINRA Rule 4511 and Rule 17a-4 in `s7`; the Rule 206(4)-7 sentence in `s9`; the Marketing Rule attribution of the two AI-washing settlements.

Open items
1. Key (a): do you accept "0 of these six texts" as the key to the `s1` guess, given that cards 5 and 6 are written about AI but are not the SEC or FINRA? If not, the guess becomes lock-then-compare with no score.
2. Key (b): does Colorado SB 26-189 reach a registered investment adviser who uses a general-purpose model to prepare advice, so that card 5 belongs in the sorter? If you cannot say, card 5 is dropped and the count becomes 0 of five.
3. Key (c): under "has occurred or is reasonably likely to have occurred", do the firm's 30 days in the `sRSP` incident start at event 1 (Day 0, the open folder, notice by Day 30) or event 2 (Day 3, the log read, notice by Day 33)? When decided, the section is keyed and Poll 3 scored.
4. Captures to re-run at the week-before check (DW-206, C4-12): Pack B and Document 4C (plan names, the training default), Pack B and Pack C (the 72 hours as the firm's policy sentence), then the check log. Capture a0 on the case page names no model and no date, and the repository holds no record of either (C4-04): what model ran it, and when?
5. Live API box (fence not editable in this pass): its note says "Prompt D from §03" and Prompt D is now in section 02; "requires before it will answer a browser at all" is an inference from `src-anthropic-browser-access`; the "Key discarded" message (F22); the model ids in the menu (F24); the price table has no claude-fable-5-2 row (F05).
6. Illinois, 815 ILCS 530/10: read the section and confirm the quoted phrase "in the most expedient time possible and without unreasonable delay" word for word, and which section carries the Attorney General threshold of more than 500 residents.
7. Microsoft Copilot, current consumer app: how long is a conversation kept by default? (The register row gives the pages to read.)
8. Records whose reads support H but which stay at M: raise `src-gemini-privacy`, `src-gemini-workspace`, `src-openai-data` and `src-claude-privacy-training` to H, and the chips on every page with them?
9. C4-07 and C4-08: the vendor-setting chips on the case page still carry no `data-fact`; adding FACTS records for the Gemini and Workspace settings and the 48-hour addendum clause is registry work for the next facts pass.
10. Re-export `session-4-rule-key.pdf`, `session-4-teaching-aid.pdf` and both `.htm` files from the rewritten text.
11. Task count is 18 against the 13 to 15 band (F16): keep, or fold D4 into D7 and merge D8 with D9?
12. C4-03: the case page now says "their next review is ahead". Two of the three confidences in its note were first told at the review Case 3 shows; is the note meant to be dated after that review?
13. `sCR` and Session 5 carry the shared sentence "Upload to the course site: one .zip file"; it predates this pass and was left. Does it stay on a served page?

Checks at the end of the pass: every gate script exits 0, `verify-browser.mjs` included (0 failures). The first full run had one failure, check 14b on session-4: the reworded label of the 72-hour clock ran outside the narrow figure's viewBox; the narrow figure now draws a shorter label and the re-run is clean. `test-editorial-regions` T7 is green: the session-4 em-dash count did not move (1 literal, 2 entity, as the baseline records). Learner harness: all 18 tasks on the lesson and all 6 on the case page driven on the right, wrong and show-without-answering paths at 1280 and 390 px; no page error, no console error, no storage, no request beyond Google Fonts, no horizontal overflow. On the lesson the commit paths earn 18 of 18 outline checks; the show path earns 1, from the D1 stamp cards, which have no lock and were stamped by the harness. On the case page the commit paths mark 6 of 6 cues and the show path 0.

## Pass G: Session 5 and Case 5 (head 0e5fec9 plus the closing commit; gate green except `verify-migration` checks 1 to 3, red on two lines of the reviewers' `designs/P6-hub-and-shared.md`; `test-editorial-regions` T7 green: session-5 classifier 1/2 against baseline 1/2)

Judgment calls
1. Bridge: four items in 4 minutes, one from each of Sessions 1 to 4, against PEDAGOGY 4's 7 minutes and 3.4's two sessions (the pass brief asked for this form). Items and keys: (1) Session 1, the same question three times on three dates: (a) each run draws a new answer; (2) Session 2, which of Google's four parts a prompt is missing: (c) Context; (3) Session 3, a grounded answer quoting the 2024 memo after the plan was amended on 1 January 2026: (b) a person who opens the source and checks its date; (4) Session 4, what an examiner needs to re-check a memo: (c) the prompt as sent and the answer, with the model and setting, the source quoted, and who decided and when. The bridge is multiple choice and locks on the click, as Session 4's does (cohesion S4-03); it has the standard show control.
2. Decision 1 (cut to fit the core). Measured the reviewers' way, the core was 61.0 minutes and is 43.8. Moved, not deleted: the glossary, the Part 2 paragraph and the Coles panel into closed panels in s0; the five-stop ring and the four verbs open as the bridge's reveal; the gate builder with its two notes (s1), the own-task timer (s5) and the ranking with its two notes (s7) into closed panels labelled by what they hold; the trial notes into the two reveals of s5; the three discussion notes open after the second vote. The cues for s1, s5 and s7 now ask only for the task that stays in the timed core. The discussion's stated time is 12 minutes on the page (the run sheet keeps 15 for a live room).
3. Two core sections still measure over their chip and one under: s0 6.7 against 5, sE5 16.4 against 15, sCase 5.8 against 10 (its documents are in closed panels). No chip was raised and none lowered; the total is what was fitted.
4. Appendix chips are printed at the measured figure, which lowered three of them (E3 12 to 8, E4 10 to 7, E2 14 to 7) and raised six. Case 5 had no stated task times, so each task now prints one (1, 4, 2, 1, 1 and 1 minutes, in page order) and the chips follow: 3, 6, 8, 12, 2, 2 = 33.
5. Decision 2 (one control standard). Every lock is live and declines an incomplete answer in a status line that names what is missing and the other button. Wording: "Lock both" (case opener, lesson and case), "Lock my ticks / guess / pick / count / three / row / prediction / order", "Lock and compare" (the done line, and Case 5's one line). One string, "Show the key without answering", on every task; it was added to E3, E4, E7 (both beats), E8, E9, E1, E11's proposals, the s7 sorter, the gate builder and the vote. A shown key ticks no cue and earns no outline check; Shift+U no longer ticks every cue.
6. Shift+U is one-way on both pages, label "Shift+U: show every key" then "Every key shown". On the lesson the label is fixed in the top bar from 860 px up (the generated bar has no slot for it, so it is positioned over the bar, not inside the fence); below that it is hidden. Case 5 carries it inside its own top bar.
7. The ranking in s7 was lock, then a second button to show the survey; it is now one lock that opens the survey's order beside the learner's, and the second button is the standard show control.
8. E11: the lock is "Lock my ticks" and still sends the question; Enter in the question box no longer presses the lock by script (it says to press it). E3's figure columns and the two sorters' show paths call the sorter directly; no script clicks a commit control.
9. Wide boxes: any box that scrolls sideways (the maintenance log table, the prompt blocks on Case 5, five figures at 390 px) gets a visible line, "Wider than the screen: scroll sideways", `tabindex="0"` and a region role while it overflows. The tables were not restacked.
10. `scripts/verify-browser.mjs` check 13 accepted only a label containing "revealed"; it now also accepts "Every key shown" (the standard's wording). One line, shared script.
11. `docs/design/meridian/test-outline.mjs`: the Session 4 step fills the typed number and unit before the commit (the two-line repair the coordinator named); a Session 5 step asserts the top-bar label, one-way Shift+U with no cue, the empty lock, the lock, and the show control.
12. Retirement calendar: every status word and tense is computed from the FACTS rows against one constant, 7 December 2026 (the `retrieved` date of the lifecycle record). Rows retired before June 2026 are left off the page's calendar.
13. METR: the page gives the study date, the vendor's own "These results are out of date" and the 24 February 2026 follow-up in its words, without stating a direction for the follow-up. `src-metr-2025` and `src-cfp-psychology` stay at M though the 2026-12-08 reads would support H; `src-kitces-aisearch` kind changed to evidence; `src-dellacqua` links the HBS page and `src-cfp-psychology` the CFP Board PDF.
14. The page keeps Morningstar's 184 investors (the article's sentence) and names the authors in the record's order.
15. E2 and E6 moved after E9 (they test the package as improved there). E7's third "done" slot in the design was not built. E10: the client-linked tool cites one vendor's record only; the planning-agent tool was removed (no readable source). The t3 survey chips are H with `data-fact` while the SOURCES record is M, as on Session 3.
16. Case 5, find the instruction the draft breaks (C5-03): built as the design has it. The key is instruction 2, "Address them as 'you'"; the ten names are highlighted only after the lock; a bullet under "Where the human decides" says the form of address was never checked. Document 5A is unchanged.
17. Case 5 cost feedback: the design's "an hour of someone reading sixteen pages" had no source for either quantity; the page says "What the test cost was attention: someone read 24 drafts against five checks."
18. The global `last_retrieved` of `src-anthropic-deprecations` moved to 2026-12-07 (P2 read), which changed the footer line on other pages; all eleven footers were regenerated. `src-anthropic-mcp` gained a session-5 pull dated 2026-12-08, the date its session-0.1 pull already carried.
19. Skipped, as in earlier passes: F18 and C5-11 (SVG label size at 390 px; the shared figure kit and the case-map generator). F39 (17 tasks against the 13 to 15 band): kept. The live-console fences, PEDAGOGY, CHANGELOG, DECISIONS and the register were not edited.

Legal, tax and regulatory sentences changed
1. Appendix E10, note-taker card: "Regulation S-P puts the duty to oversee a service provider on the firm, and this lesson treats an AI vendor under contract as one" (M, applied), the sentence Session 4 now carries. Primary text as Session 4 quotes it, 17 CFR 248.30(a)(5)(i): the firm's policies and procedures "must be reasonably designed to ensure service providers take appropriate measures to" notify the firm "as soon as possible, but no later than 72 hours after becoming aware that a breach in security has occurred resulting in unauthorized access to a customer information system maintained by the service provider".
2. s7 and sE5 source lines: CFP Board, Principal Knowledge Topics, "H. Psychology of Financial Planning (7%)", effective with the March 2022 exam (P5 batch 4 read of the CFP Board PDF). The page had cited a different document title.
3. No tax sentence changed. Case 5's statements about required distributions and Social Security are untouched.

Open items
1. C5-03 ruling: should the one-pager be sent back for the third person, or is the third person accepted? And should the lesson's copy of the deliverable (generated from the case page) say that the form of address was never checked?
2. Decisions the instructor must log, since DECISIONS.md was not editable: the task-count exception (F39, 17 tasks); the Case 5 exception noted in FACTS (C5-09); the bridge's 4 items in 4 minutes across four sessions against PEDAGOGY 3.4 and 4; the multiple-choice bridge (as S4-03).
3. s0 measures 6.7 minutes against a 5-minute chip and sE5 16.4 against 15, with sCase at 5.8 against 10. Move a minute or two of chip from sCase to s0, or cut the bridge to three items?
4. The run sheet keeps a 15-minute discussion; the page states 12 for a reader working alone. One figure or two?
5. A second vendor's client-linked assistant (ChatGPT, P5 read A03) has no SOURCES or FACTS record, so E10 names one vendor. Add the record?
6. Raise `src-metr-2025`, `src-cfp-psychology`, `src-kitces-aisearch` and the t3 survey record to H, and the chips on every page with them?
7. Re-export `session-5-teaching-aid.pdf` and `.htm` from the rewritten `.md`.
8. Week-before check: both vendor calendars, then move `AS_OF` in the page and the `retrieved` date of the lifecycle record together. Three OpenAI shutdown dates and the Opus 4.5 retirement pass during the term.
9. E7's third slot ("done") in the design was not built. Build it, or drop it from the design?
10. `src-noy-zhang`, `src-vanguard-alpha`, `src-investmentnews-t3-2026` and `src-rightcapital-iris` could not be opened by any build; their chips say M and "as reported".
11. For the closing pass: SVG label size at 390 px (F18, C5-11); the hub prints no minutes for Session 5 or Case 5, so nothing there changes; `verify-migration` checks 1 to 3 go green when `designs/P6-hub-and-shared.md` lines 45 and 68 stop spelling the purged terms.

Checks at the end of the pass: every gate script exits 0 except `verify-migration` (checks 1, 2 and 3: the retired terms appear on lines 45 and 68 of `designs/P6-hub-and-shared.md`, a reviewers' file this pass may not edit). `verify-browser.mjs` 0 failures; `test-outline.mjs` green with the new Session 5 step; `docs/next-term/checks.mjs` 0 failures; `test-editorial-regions` T7 green (session-5 classifier 1 literal / 2 entity, equal to the baseline, which was not edited). Learner run in Chromium at 1280 and 390 px: all 17 lesson tasks and all 6 Case 5 tasks on the right, wrong and show-without-answering paths (138 runs), no console error, nothing in browser storage, no request beyond Google Fonts, no horizontal overflow, no unmarked scrolling box, every cue earned on the two answer paths and none on the show path.

## Pass H: fix pass for Session 0.1, Session 1 and Case 1 (head d976517 plus the closing commit; gate green except `verify-migration` checks 1 to 3 and `verify-style`, red only on other editors' worktrees under the git-ignored `.claude/worktrees/`, and `test-editorial-regions` T7, red by ratchet: session-1 classifier 1/41 against baseline 1/43)

Three editors worked this pass in turn; the first two stopped at the usage limit, and their in-flight edits (WIP commits 2179482, 5e2cc3f and 063bf36) were reviewed and kept before the pass went on.

Judgment calls
1. One control standard on all three pages (instructor decision of 2026-12-10, reference Pass G): every lock is live and declines an incomplete answer in a status line that names what is missing and the other button; one wording family ("Lock my ...", "Lock both", "Lock and compare"); "Show the key without answering" beside every lock, earning no outline check and no cue; Shift+U one-way with the top-bar label "Shift+U: show every key", then "Every key shown"; no script clicks a commit control. Session 0.1 sections 00 Task 1 (the plan menu) and 09 (the baseline) have no key, so they have no show control, and the baseline lock stays live after Shift+U. Case 1 now carries Shift+U (P7-14, C1-12), as Case 5 does.
2. Session 0.1, P7-01: the three reveal tables (`#pickTable`, `#cnTable`, `#mmGrid`) stack under 600 px rather than scroll, so no key column is ever off screen.
3. Session 0.1, P7-02: row 1 of the new-chat grid keeps "Stays behind" and now states its condition (the last chat's messages "with Search and reference chats switched off"); the feedback names the chat-search switch and sends the reader to section 08.
4. Session 0.1, P7-04, B-06 and F-06: the baseline section now says "Session 2 asks for this number when you start your final project", not that Session 1 uses it. C-13: "Homework 1" is gone from the page and the notes.
5. Session 0.1, P7-05: every chip is reprinted at the measured figure; the page says about 80 minutes (was 57) and names a 32-minute path (sections 00, 02, 03, 09 and 11). Nothing was cut: Session 0.1 is a setup page with an honest total. (As built by Pass H; Pass RH later changed the path, see its section below.)
6. Session 0.1, P7-17 and P7-18: the frequency claims with no record were cut ("the commonest way this fails" and four like it); the two maintainer-voice lines became reader instructions ("read the list on your screen: it is the record for your account"; "look for the same upload there and follow your screen"). What a usage credit is stays a visible gap, "[UNVERIFIED, needs source]", with its unsourced-register row, because no record holds the clause.
7. Session 0.1, P7-10, P7-11, P7-16, P7-19, P7-20 and P7-23 as the finding proposed (the instruction grid's key gives a reason for every line, where the prompt had promised two judgment calls it never named; request 2 "sent with Research switched on", "Right on all six rows: four reached, two not", "Still held" with each row's retention, "no organization to see it", "than your screen lists", "have now met", section 01 retitled "New chat", "owner" for the role throughout; the notes now say "owner" too). P7-22: section 02 tells the reader to turn off Project coordinator and use a classic project, and a note says that an account showing one conversation per project has the new version ("a project is one conversation") and should create a classic project and try again; chip H on `src-claude-projects-what`.
8. Session 1 bridge (instructor answer 2): four one-pick items on the setup page's core, each wrong option a named misconception whose feedback points to the setup section that teaches it; the first pick locks the item and the reveal shows the pick beside the key. The four items and what they rest on are listed below.
9. Session 1, Decision 1: the core measures 56.1 minutes against chips that sum to 60, and the chips were kept: Decision 1 asks for a core of about 60, and every chip is within a minute of its measure except the named discussion, which keeps its ratified 15 (DW-040) against a measured 13.0. Appendix chips are reprinted at the measure: 42 minutes, was 86. No task was merged or removed (instructor answer 3).
10. Session 1 break: the shared budget generator prints a 10-minute break row (instructor answer 1), which regenerated the budget tables on Sessions 2 to 5; nothing else on those pages changed.
11. Session 1 leaks (P7-03, P7-04, P7-05, P7-10, P7-16): each sentence that gave a key away before its lock was moved into that task's reveal; the A4 count sits behind a reveal; the s9 prediction names and declines the impossible pairs.
12. Session 1, P7-08: A9 tasks 5 and 6 accept any tier (`any:1`), since the page's own feedback says the tier does not protect the learner there; the check or the method does. P7-09 and E-05: the s13 card sort has one lock with a gap line per card, and the deck locks when the key opens. P7-22: "(your pick)" tags. P7-27: the depth bar fills only the depth in force.
13. Session 1 shared items (designs/P6-hub-and-shared.md Part D): D1 footer links; D3 read-date sentence ("The read date of each board and price is in the source list below"); D4 lede in P6's words, with the h1 and title kept ("Prediction, Model Tiers, and the Cost of Using Them"); D5 course rule without its em dash; D6 item 1, the four older SVG charts in marked `.scrollx` boxes. `#fitCh` is held at 460 px only below 880 px: from 881 to 1280 px it fills its column (388 to 449 px wide, smallest label 10.5 px), so no desktop width scrolls; at 390 px every label is 11.4 px or more and the document does not overflow.
14. Session 1, P7-28: the A2 label takes a middle dot, the form of the page's other "To explore" labels; A3 already had a colon. The em-dash count fell (classifier 1/41 against the recorded 1/43). P7-19: the case opener says the letter "explains each spouse's risk profile", the Case 1 brief's words, so the task that asks where each score sits no longer hears first that they differ.
15. Case 1, P7-13: the matching task, the list of checks, the readme and the section 5 question wait for the flag lock or its show control under one `cf-gate` class; with no script everything shows; the intake pack the flag task sends the reader to stays open. Section 5 is retitled "The Check You Would Rely On" so its heading no longer names the failure.
16. Case 1, P7-23: chips 3, 8, 11, 10, 2 and 2, header "About 36 minutes, then Session 1" (was 25). Measured 34.6 minutes with the gates open, 32.4 as loaded; each chip is the measure rounded, so the total reads 36.
17. Case 1 cohesion rows: V-07 (standing instruction glossed at first use), C-02 (the tier table gains Fable 5.2 at $8 / $40 from FACTS `claude-api-price-fable-5-2`; 4,700 input tokens at $8 and 1,600 output at $40 a million is $0.1016, printed "about $0.10"), D-02 (the 2.5% slip is described as a figure worked out again instead of copied, on the page and in the section 6 key).
18. Not edited, by rule: the live-console fences (LM, LMBOX, LMSTYLE), CASE.md, PEDAGOGY, CHANGELOG, DECISIONS, the register, the checklist, `scripts/editorial-baseline.json`, the readings fence (generated from `docs/next-term/readings.json`), and every captured model output.

Legal, tax and regulatory sentences changed
1. Session 1 glossary, Nonpublic personal information (cohesion V-01): "Client information that is not public. Regulation S-P is the rule that protects it (Session 4). In this course none of it enters a third-party AI tool." Chip H on `src-regsp`. Relied on: SOURCES `src-regsp`, `used_for.session-1`: "that nonpublic personal information is the client information Regulation S-P protects, named in the glossary with Session 4 as where the rule is taught (section 01)", and its scope line "The definition and scope limits of nonpublic personal information at 17 CFR 248.3". No words of 248.3 are quoted in the record; Session 4 quotes one clause ("the fact that an individual is or has been one of your customers").
2. Session 1 A2 (cohesion V-08): "Your duty of care, the standard of care you owe the client, is the constraint." The gloss is Session 2's wording at its section 9; no primary text is quoted for it on either page.
3. Session 1 instructor notes, fact card line for FACTS `reg-sp-compliance`: now the corrected record, which quotes 17 CFR 248.30(a)(4)(iii), customer notice "as soon as practicable, but not later than 30 days, after becoming aware that unauthorized access to or use of customer information has occurred or is reasonably likely to have occurred", and 248.30(a)(5)(i), service-provider notice "as soon as possible, but no later than 72 hours after becoming aware that a breach in security has occurred resulting in unauthorized access to a customer information system maintained by the service provider".
4. Vendor policy, Session 0.1 section 00 (P7-03), split across the records that hold each part: "Free, Pro, Max and Ultra accounts carry a model training setting, and on these plans it is on unless you turn it off" (H, `src-claude-pricing`, FACTS `claude-plans`: "The comparison table labels model training Opt-out on Free, Pro, Max and Ultra and None by default on Team and Enterprise"); "The setting is called Help improve Claude" (M, `src-claude-privacy-training`, FACTS `claude-consumer-retention`, whose value begins `With "Help improve Claude" on`); "It decides whether Anthropic may use your chats to train its models, and you change it in your Privacy Settings" (H, `src-anthropic-terms`: chats may be used "including training our models, unless you opt out of training through your account settings"); "On Team and Enterprise plans the plan table lists no model training on your content by default" (H, `claude-plans`, the same comparison-table sentence).
5. Vendor policy, Session 0.1 sections 07 and 08 (P7-19, P7-20): the memory reveal's vendor row now reads "Still held. The two ordinary chats were never deleted. An incognito chat is retained for 30 days by default; a deleted chat is removed from storage within 30 days" (H, `src-claude-incognito`; H, FACTS `claude-consumer-retention`: "a conversation the person deletes is removed from back-end storage within 30 days, whichever way the setting is"), replacing "Kept for a period" for all four rows. The incognito feedback's "On a personal plan nobody else was ever looking" is now "On a personal plan there is no organization to see it"; the next sentence, on Team and Enterprise exports and retention, rests on `src-claude-incognito` and is unchanged.
6. No tax sentence changed. The Session 1 A9 IRMAA gloss is as Pass C wrote it, without a quoted primary text (open item 4).

Session 1 bridge, and what each item rests on in Session 0.1's core
1. "You finish one task and click New chat, outside any project, with memory and chat search off. What does the new chat start with?" Key (a) "An empty window, plus your custom instructions". Rests on section 01 (the new-chat grid: custom instructions come in; the last chat's messages, its PDF and the project's instructions stay behind) and sections 02 and 03.
2. "My client Meg Cole prefers a phone call to email." Where does it belong? Key (d) "In no instruction box: it identifies a client". Rests on section 03 (the instruction-sorting grid, line 3 keyed "Not in any instructions"); option (c) points to section 08 (memory).
3. A connector to the firm's file storage. Key (c) "Every folder her login can open, and possibly the power to change files". Rests on section 05 (the connector table: "Changing or deleting files, where her login can: Reaches, potentially").
4. An incognito chat after it is closed. Key (b) "It stays out of your history and memory, and is kept for 30 days by default". Rests on section 07 (statement B, "retained for 30 days by default") and the section 08 memory grid.
Nothing the Session 2 bridge rests on moved in this pass after 8b03e1f: Session 1's core changed only in its lede, the case opener's description of the letter and the course rule's punctuation.

Minutes (Decision 1 method: visible words outside closed details at load, before any lock, at 200 words a minute, plus each task's stated minutes; headless Chromium, `file://`, 1280 x 900. "Before" is the pages at 88e6b87.)

Session 0.1 (no appendix; a setup page, not cut)

| Section | Before: words, measured, chip | After: words, task minutes, measured, chip |
|---|---|---|
| 00 | 741, 3.7, 5 | 705, 1+2+2, 8.5, 9 |
| 01 | 294, 1.5, 5 | 311, 2+3, 6.6, 7 |
| 02 | 261, 1.3, 5 | 289, 1+4, 6.4, 6 |
| 03 | 458, 2.3, 6 | 491, 2+4, 8.5, 8 |
| 04 | 277, 1.4, 5 | 295, 1+4, 6.5, 6 |
| 05 | 328, 1.6, 4 | 342, 1+3, 5.7, 6 |
| 06 | 594, 3.0, 6 | 608, 2+8, 13.0, 13 |
| 07 | 231, 1.2, 4 | 244, 1+2, 4.2, 4 |
| 08 | 301, 1.5, 4 | 313, 2+3, 6.6, 7 |
| 09 | 292, 1.5, 6 | 282, 3, 4.4, 4 |
| 10 | 554, 2.8, 4 | 563, 2, 4.8, 5 |
| 11 | 356, 1.8, 3 | 369, 3, 4.8, 5 |
| Total | 23.4 measured (no task stated a time), 57 printed | 80.1 measured, 80 printed |

Session 1

| Section | Before: measured, chip | After: words, task minutes, measured, chip |
|---|---|---|
| Opener and bridge (s1) | 4.8, 4 | 569, 1, 3.8, 4 |
| 01 Case 1 (sCase) | 6.1, 10 | 420, 8, 10.1, 10 |
| 02 Candidate rankings (s2) | 4.2, 6 | 457, 3, 5.3, 6 |
| 03 Same question three times (s9) | 4.7, 6 | 549, 2+1, 5.7, 6 |
| 04 What may never be entered (s13) | 1.6, 5 | 327, 3, 4.6, 5 |
| 05 Your own account (s14b) | 9.3, 10 | 841, 5, 9.2, 10 |
| 06 Disclosure discussion (s14c) | 0.9, 15 | 204, 12, 13.0, 15 |
| 07 Close (s15) | 1.2, 4 | 249, 3, 4.2, 4 |
| Core | 32.9, 60 | 56.1, 60 |
| A1 (s3) | 2.3, 11 | 313, 45 s, 2.3, 2 |
| A2 (s5) | 4.8, 5 | 605, 90 s, 4.5, 5 |
| A3 (s6) | 2.8, 9 | 316, 45 s, 2.3, 2 |
| A4 (s7) | 2.4, 9 | 378, 30 s, 2.4, 2 |
| A5 (s4) | 3.2, 12 | 482, 30 s, 2.9, 3 |
| A6 (s8) | 6.8, 10 | 989, 90 s, 6.4, 6 |
| A7 (s10) | 6.6, 8 | 1,066, 75 s, 6.6, 7 |
| A8 (s11) | 3.2, 7 | 511, 40 s, 3.2, 3 |
| A9 (s12) | 3.0, 6 | 612, 3, 6.1, 6 |
| A10 (s14) | 2.9, 9 | 579, 3, 5.9, 6 |
| Appendix | 37.9, 86 | 42.7, 42 |

Printed on the page: core 60, appendix 42, "102 min everything"; the budget table adds a 10-minute break and a 15-minute reserve.

Case 1

| Section | Before: words, task time, measured, chip | After: words, task time, measured, chip |
|---|---|---|
| 1 Brief | 369, 40 s, 2.5, 3 | 369, 40 s, 2.5, 3 |
| 2 Your call first | 373, 4, 5.9, 7 | 384, 6, 7.9, 8 |
| 3 Deliverable | 1,317, 4, 10.6, 5 | 1,316, 4, 10.6, 11 |
| 4 How it was built | 1,657, 2, 10.3, 6 | 1,681, 2, 10.4, 10 |
| 5 The check | 120, 0, 0.6, 3 | 131, 1, 1.7, 2 |
| 6 Continue | 146, 45 s, 1.5, 1 | 161, 45 s, 1.6, 2 |
| Total | 31.3 measured, 25 printed | 34.6 measured with the gates open (32.4 as loaded), 36 printed |

Open items
1. Session 1 A10 (P7-07): the section is "Existing FINRA Rules as Applied to AI" and its one task matches symptoms to this session's mechanisms; nothing asks the learner to use the rule table, and mechanism 4 ("It was trained to produce a coherent story") is taught in no section. Question: add one rule-matching item per FINRA row and teach mechanism 4, or keep the matcher as the session's diagnostic and retitle the task block to say so?
2. Session 1 s14c (carried from Pass C): question: which of the three Cole documents (the intake summary, the risk-profile letter, a memo that recommends a conversion amount) falls inside the usage policy's high-risk definition, or does the page stay keyless as the notes now say?
3. Case 1 matcher key, cards 1, 2 and 4 (carried from Pass C): question: is that the right reading of the standing instruction?
4. Session 1 A9 IRMAA gloss, "the income-related adjustment that raises a Medicare premium when income two years earlier was above a set level" (carried from Pass C): question: confirm the wording, or name the primary text it should quote.
5. Case 1 C1-06 (carried): question: flag "so any gap in Ruth's savings would fall on the household" as a second finding, or soften check 4 to say the "why it changes the plan" clauses are the model's reasoning?
6. P7-29, DW-218 and D-165: CASE.md C.3.5 and PEDAGOGY 5.7 say Session 1's intake summary misses the stale beneficiary form; the capture lists it under open items. Question: re-capture a summary that misses it, or reword the CASE.md sentence and PEDAGOGY 5.7?
7. Session 1 NPI gloss (legal sentence 1): question: is "Client information that is not public" the gloss you want for Session 1, given that the record quotes none of 17 CFR 248.3? If not, which words of 248.3 should SOURCES quote?
8. Session 1 h1 and title, "Prediction, Model Tiers, and the Cost of Using Them" (P7-15 residue): the core holds no pricing; cost is appendix A2, A7 and A8. Question: keep the title (it is the hub card's and the notes'), or rename the session everywhere it is printed?
9. Session 0.1 section 00 Task 2: what a usage credit is, and whether it is bought, is a visible gap. Question: may the next live read of claude.com/pricing supply the clause for FACTS `claude-plans`?
10. Session 0.1 section 06 (P7-25 part 2): `src-agent-skills` lists custom skill upload on Pro, Max, Ultra, Team and Enterprise; `src-claude-skills-use` adds Free; the page says Free. Question: settle on a live read, and until then keep Free?
11. Readings fence "(watch before class; optional)" on Session 1 (P7-18, Pass E F31) and the console's "Nothing is graded on it" (DW-048, Pass C item 1): both are generated or fenced and unchanged. Question as in Pass E item 6 and DW-048.
12. Gate: re-record the session-1 A9 baseline at 1 literal / 41 entity (standing rule 11), as DW-227 did at 1/43.

Proposed register rows
1. Session 1 A10's task does not use the section's rule table, and mechanism 4 is taught nowhere on the page (P7-07). Needs the instructor's design call (open item 1). Files: `session-1/index.html`, `instructor-notes/session-1.md`.
2. Session 1's NPI glossary row rests on a scope line of `src-regsp`, not a quotation of 17 CFR 248.3 (V-01 fix). Close by quoting the definition in SOURCES after a read, or by the instructor's confirmation (open item 7). Files: `SOURCES.md`, `session-1/index.html`.
3. Custom skills on the Free plan: two records disagree and Session 0.1 section 06 follows the wider one (P7-25). Close on a live read. Files: `SOURCES.md` (`src-agent-skills`, `src-claude-skills-use`), `session-0.1/index.html`.
4. Session 0.1 interface labels no record holds (P7-21, P7-22): "Click your initials in the lower-left corner", "A black border", the "Incognito chat" label, "the x at the upper right", the upload button names on the Plugins layout, "Project coordinator", and what a project in the new version looks like. The notes list them for a live read; close when read. Files: `session-0.1/index.html`, `instructor-notes/session-0.1.md`.
5. `scripts/verify-style.mjs` walks git-ignored folders, so in a checkout that holds parallel worktrees under `.claude/worktrees/` it reports "20 file(s) lack the style fence". Pass S taught `verify-migration` to skip them (A1, commit 51e5c6d on its branch); give `verify-style` the same skip list. Files: `scripts/verify-style.mjs`.
6. Session 1 title against content (open item 8). Files: `session-1/index.html`, `index.html`, `instructor-notes/session-1.md`.

Proposed term-start checklist items
1. Under D, a live-account sitting for Session 0.1 before Session 1: on a Pro account (and a Team account if one is at hand), read every label in `instructor-notes/session-0.1.md` "Read these on a live account the week before", and the usage-credit clause on claude.com/pricing; then add the clause to FACTS `claude-plans`, replace the section 00 gap on the page, rebuild the generated registers as MAINTAINING describes, and correct any label the screen contradicts.
2. Under D, the same sitting: whether a Free account can upload a custom skill (settles `src-agent-skills` against `src-claude-skills-use` and Session 0.1 section 06).
3. Under D, item 12 (FACTS) for Case 1: `claude-api-price-fable-5-2` feeds the Case 1 tier table ($8 / $40, about $0.10 for the two drafts); if the price moves, the row and the cost line move with it.

Checks at the end of the pass: every gate script exits 0 except three. `verify-migration` (checks 1 to 3) and `verify-style` are red only on files under the git-ignored `.claude/worktrees/`; on a copy of the tree without that folder both exit 0 (`verify-migration` 16 passed). `test-editorial-regions` T7 is red by ratchet (session-1 classifier 1 literal / 41 entity against the recorded 1/43; baseline not edited). `verify-browser.mjs` 0 failures; `test-outline.mjs` green ("outline and earned checks behave as checkpoint 3 asks"); `docs/next-term/checks.mjs` 0 failures. Learner run in Chromium at 1280 x 800 and 390 x 844: all 14 Session 0.1 tasks, all 18 Session 1 tasks and all 6 Case 1 tasks on the right, wrong, show-without-answering, Shift+U and incomplete-lock paths (30 page runs, 1,341 checks), no console or page error, no storage or cookie write, no request beyond Google Fonts, no horizontal overflow, no unmarked scrolling box, no tap target under 40 px at 390, every reveal after its lock with the learner's answer beside the key, nothing earned on a show path; every task control reached by Tab with a visible focus ring (118, 207 and 20 controls).

## Pass S: the hub and shared files

Pass S's judgment calls, open items, drafted DECISIONS entries, register rows, checklist items and changelog paragraph are in `passes/pass-S-handback.md`, and its progress rows in `passes/pass-S-progress.md`; neither is copied here. Head `f160635`, merged at `4476b2e`; verified in `findings/P9-verify-S.md`. The records pass RD wrote them into the records on 2026-12-11: DECISIONS D-303 to D-319, register rows DW-277 to DW-287, checklist items 28 to 31, questions 6.4 to 6.7 in `handback-draft.md`, and the hub and case-map paragraphs in `changelog-draft.md`; it corrected the sentences the verifier refuted (S-07) in both files.

## Pass I: fix pass for Session 2 and Case 2

Pass I's judgment calls, legal and tax sentences, minutes, open items, proposed register rows and checklist items are in `passes/pass-I-handback.md`, and its progress rows in `passes/pass-I-progress.md`; neither is copied here. Head `299ae02`, merged at `d8f609b`; verified in `findings/P9-verify-I.md`, whose residuals I-R1 to I-R5 are Pass RI's. The records pass RR1 wrote them into the records on 2026-12-11 and 2026-12-12, with the verifier's correction I-R5 (the Shift+U label hides under 720 px, not 860): DECISIONS D-320 to D-332 (call 14, the task count, is D-284 and has no entry of its own); register rows DW-290 to DW-293 and a note on DW-238; checklist items 32 and 33, with the pass's proposed item 2 in item 17; questions 2.1 to 2.7 and 6.2 in `handback-draft.md`, with open item 4, the baseline, under "Already answered"; and the Session 2 and Case 2 paragraphs in `changelog-draft.md`.

## Pass J: fix pass for Session 3 and Case 3

Pass J's minutes, learner run, judgment calls, legal and regulatory sentences, open items with their questions, proposed register rows and checklist items are in `passes/pass-J-handback.md`, and its progress rows in `passes/pass-J-progress.md`; neither is copied here. Head `f65c0c9`, merged at `e2b53a4`. The records pass RR1 wrote them into the records on 2026-12-11 and 2026-12-12: DECISIONS D-333 to D-358; register rows DW-294 to DW-298 and notes on DW-244 and DW-247; checklist items 34 and 35, with the pass's other four proposals in items 10, 17, 20 and 21; questions 3.1, 3.2, 3.4 and 3.7 to 3.11 in `handback-draft.md`; and the Session 3 and Case 3 paragraphs in `changelog-draft.md`. The verification of Pass J, `findings/P9-verify-J.md`, was not finished then, so none of its corrections is applied; the next records pass checks these entries against it.

## Pass K: fix pass for Session 4 and Case 4

Pass K's findings fixed, judgment calls, legal and regulatory sentences, open items, proposed register rows and checklist items, minutes, learner run and changelog paragraph are in `passes/pass-K-handback.md`, and its progress rows in `passes/pass-K-progress.md`; neither is copied here. Head `cd09ab6`, merged at `8832580`; verified in `findings/P9-verify-K.md`, whose residuals P9-K-01 to P9-K-08 are Pass RK's and have no rows, entries or questions here. The records pass RR1 wrote the hand-back into the records on 2026-12-11 and 2026-12-12: DECISIONS D-359 to D-368; register row DW-299 and a note on DW-283; checklist item 36, with the pass's re-export proposal in item 21; questions 4.1 to 4.4 and 4.6 to 4.8 in `handback-draft.md`, with open item 4, the Illinois statute, under "Already answered" (browser read B31); and the Session 4 and Case 4 paragraphs in `changelog-draft.md`, which state no minutes and leave out the two claims of the pass's own paragraph that the verifier refuted: that every lock names what is missing (P9-K-05) and that every show control opens the key without counting the work as done (P9-K-03, P9-K-08).

## Pass RH: residual fixes for Session 0.1, Session 1 and Case 1

Pass RH's judgment calls, printed minute figures, gate, learner run, open items, proposed register rows and checklist items, drafted DECISIONS entries and changelog paragraph are in `passes/pass-RH-handback.md`, and its progress rows in `passes/pass-RH-progress.md`; neither is copied here. Head `0237969`, merged at `93732e2`; verified in `findings/P9-verify-RH.md`, whose residuals RH-V01 and RH-V02 are Pass RW1's. The records pass RR1 wrote them into the records on 2026-12-11 and 2026-12-12 with the verifier's reading (RH-V02 (a) to (c); RH-V01 noted on D-369 and on D-290): DECISIONS D-369 to D-375 and a dated note on D-290; register rows DW-300 and DW-301; checklist items 37 and 38, item 37 naming section 11 and no minute figure; question 1.10 and a note on question 1.4 in `handback-draft.md`; and, in `changelog-draft.md`, the Session 0.1, Session 1 and Case 1 paragraphs changed only where the pass changed what a learner sees, with no short path stated (RH-V01, RH-V02 (d)).

## Pass RS: residual fixes for the hub and shared files

Pass RS's judgment calls, printed minute figures, gate, open items, proposed register rows and checklist items, drafted DECISIONS entries and changelog paragraph are in `passes/pass-RS-handback.md`, and its progress rows in `passes/pass-RS-progress.md`; neither is copied here. Head `482ac2c`, merged at `0fdd345`; verified in `findings/P9-verify-RS.md`. The records pass RR1 wrote them into the records on 2026-12-11 and 2026-12-12 with the verifier's two corrections: DECISIONS D-376 to D-383; register rows DW-302 to DW-304, and DW-306 from the verifier's note on the Show detail button; notes on DW-277 and DW-285, and DW-229 and DW-286 closed; checklist items 28 and 31 amended as the pass proposed, item 28 with the band for a phone held upright (RS-V02); question 6.8 in `handback-draft.md`, with RS-V01's figures; and the hub and case-facts lines in `changelog-draft.md`, with RS-V02's wording.

## Pass RD: documentation residuals and the records for Passes H and S

Pass RD wrote no separate hand-back: its residual table (P9-D-01 to P9-D-11), its commits and what it left for the integrator are in `passes/pass-RD-progress.md`, not copied here. Head `e813a96`, merged at `806da99`; verified in `findings/P9-verify-RD.md`. The records it wrote are D-286 to D-319, DW-272 to DW-287, checklist items 25 to 31, the Pass H and Pass S questions in `handback-draft.md` and the Session 0.1, Session 1, Case 1, hub and case-map paragraphs in `changelog-draft.md`. On 2026-12-12 the records pass RR1 made the verifier's seven residuals: dated notes on D-287 (RD-04) and D-291 (RD-02); the Session 4 rule key added to Part 2 A of `handback-draft.md` (RD-01); "items 22 and 24 to 26 need a signed-in Claude account" in the checklist's section F header (RD-03); S-09 named and the session-card sentence held back in `changelog-draft.md` (RD-05), whose map line now reads "The 401(k) label no longer says pre-tax" (RD-06); and register row DW-305 for Session 0.1's opening-list sentence (RD-07), whose page fix is Pass RW1's. The four items RD left for the integrator are held in question 6.2 (the left-hand top-bar label), DW-287 (what the new-tab title check pins), the note on D-291 and DW-305.
