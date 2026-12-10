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
