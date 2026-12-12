# P7 cohesion read: Sessions 0.1 to 4 and Cases 1 to 4 (rebuilt), against Session 5 and Case 5 (not yet rebuilt)

Read-only, 2026-12-10, branch `claude/semester-repo-overhaul-o2jcxo`. Sessions 0.1 to 3 and Cases 1 to 3 were read first; Session 4 and Case 4 were re-run after Pass F landed (head 64dd94b) and their state is in the section "Session 4 and Case 4 after Pass F", which supersedes any earlier row that calls them in flight. Session 5 and Case 5 were being edited and are not reviewed in depth. Line numbers are as read on 2026-12-10.

## Summary

1. 67 findings: severity 1 (blocks a class) 0; severity 2 (wrong or misleading) 19; severity 3 (polish) 38; 8 rows written as "expected until Pass F or G", of which Pass F closed three, left four as registered open items and Pass G owns one; 2 rows record a clean result. All eleven pages and the hub load with no console error, no href points at a missing file, and no Cole figure in prose disagrees with CASE.md.
2. The largest inconsistency is the reveal-all override: one-way on Sessions 0.1 and 1, absent on Session 2 and Cases 1 to 3, a toggle with a misleading label on Sessions 3, 4 and 5, and on rebuilt Session 4 the label is still not shown until the key is pressed (E-01, E-02, S4-02). The lock family has four wordings and four behaviours on an incomplete answer (E-03, E-04). The outline check is sound everywhere: showing a key or pressing Shift+U earns nothing.
3. The spiral breaks at three joins: Session 2's bridge tests content that is only in Session 1's appendix (B-01), rebuilt Session 4's bridge item 3 tests fine-tuning, which is only in Session 3's appendix (S4-01), and Session 1's closing handoff describes a section 05 that the rebuild replaced (B-02). Sessions 2, 3 and 4 have no closing pointer to the next session (B-05, S4-04).
4. Three terms change meaning between pages (NPI, staged action against staged write, where the pseudonymization key lives: V-01 to V-03), and four appendix sections repeat an earlier page's exercise without adding to it (F-01 to F-04).
5. The repository does not yet meet PEDAGOGY 1.8 from a folder: 26 directory hrefs and no lesson-to-hub link (G-02, G-03). The build spec for these and the hub is `../designs/P6-hub-and-shared.md`.

## Method

- Every page rendered in headless Chromium (`chromium.launch()`, `file://`); section text dumped per section; Sessions 0.1 and 1 read in full, Sessions 2 and 3 read in full for core sections and at the head of each appendix section, the three case pages read through targeted extracts (deliverables, logs, glossary, keys). Scripts are in `/tmp/claude-0/s/941159040808/scratchpad/p7-coh/` (`dump.js`, `inter.js`, `inter2.js`, `su.js`, `links.js`, `house.js`, `turn.js`).
- Line numbers are source lines of the file named, as read on 2026-12-10.
- Severity: 1 blocks a class, 2 wrong or misleading, 3 polish. "Expected" means a disagreement with a page Pass F or G has not rebuilt yet.

## a. Vocabulary

### a.1 Terms each page defines

Glossary cards (G) and inline or per-section term lines (I). Case pages 1 to 3 carry no glossary card (the Terms tab of the case panel is generated; C1-03 is still open).

| Term | 0.1 | S1 | S2 | S3 | S4 |
|---|---|---|---|---|---|
| Token | G `session-0.1` 2200 to 2215; I s1 1721 | G 1597 | | | |
| Context window | G; I s1 | G 1605; I A2 1946 | | G appendix terms 1568 | |
| Model tier | G; I s1 1732 | G 1603 | | | |
| Effort | G; I s1 | G 1604; I s14b | | | |
| Project | G; I s2 | G 1606 | | | |
| Custom instructions | G; I s3 | G 1607 | | | |
| Skill | G; I s6 | G 1608 | | | |
| Web search, Research, Incognito chat, Memory | G | | | | |
| Connector | G; I s5 ("reach ... read its data and take actions in it") | | | G 1562 ("lets an assistant read a system such as the CRM") | |
| Next-token prediction, Probability distribution, Sampling (sampler), Temperature, Hallucination | | G 1598 to 1602 | | | |
| NPI | | G 1609 ("Client information that never enters a third-party AI tool in this course") | | | G 3879 ("the client information Regulation S-P protects") |
| API | | I s2; I A6 2101 | | | |
| Required minimum distribution | | I s9 ("the withdrawals the tax code forces from pre-tax retirement accounts") | G 1596; I s10 | | |
| N-gram, Corpus; Tokenizer, System prompt, Extended thinking, Tool definitions; Embedding, Vector; Transformer, Attention head, Weights, Feed-forward; Loss function, Monte Carlo; Top K, Top P, Log-log axes, Power law; Intelligence Index, Dominated, Frontier, Bradley-Terry score, Prompt caching, Batch API; IRMAA | | I, one "terms for this section" line per appendix section: 1837, 1904, 1961, 1993, 2042, 2101, 2265, 2398 | | | |
| In-plan Roth conversion, Applicable age, Summary plan description, Authority (law and guidance), P.T.C.F, Done, Delegation brief, Approval point, Staged action, Fabrication, Misgrounding, The four checks | | | G 1595 to 1606 | | |
| Duty of care | | used undefined, A2 1915, 1942 | I s9 2228 | | |
| Superseded | | | I s10 type 03, 2381 | G 1557 | |
| Zero-shot, one-shot, few-shot | | | I B6 | | |
| Grounding (RAG), Passage, Index, Ranking and retriever, Margin, Embedding, Extraction, Standing instruction, Source line, Pseudonymize, Staged write | | | | G 1551 to 1562 | |
| Meaning space and nearest neighbour, Context engineering, Fine-tuning, Basis entry, One-party consent, Litigation hold and discoverable, Incident response programme | | | | G appendix terms 1567 to 1574 | |
| Pseudonymized, Anonymized, The key, Covered institution, Service provider, Incident response program, CCO, Usage policy, Prompt injection, Approval setting, Record block; appendix: PII and de-identified, DPA, Zero data retention, Audit report and SSO, Statistical watermark, SynthID and C2PA, Deepfake, Least privilege, Audit trail | | | | | G 3879 to 3903 |

Counts against the cap of about 12 (PEDAGOGY 4): 0.1 twelve; S1 thirteen on the card plus 30 appendix terms in eight section lines; S2 twelve (three rows hold two terms); S3 twelve rows holding 14 terms plus eight appendix rows; S4 twelve plus nine appendix rows.

### a.2 Findings

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| V-01 | 2 | S1 glossary 1609 against S4 glossary 3879 | NPI is defined two ways. Session 1 gives a course rule, not a meaning; Session 4 gives the Regulation S-P meaning. A learner sorts eight cards into "Nonpublic personal information" in S1 section 04 with no definition of the category. | S1: "Client information that never enters a third-party AI tool in this course." S4: "Nonpublic personal information, the client information Regulation S-P protects." | S1 row: "Client information that is not public. Regulation S-P is the rule that protects it (Session 4). In this course none of it enters a third-party AI tool." |
| V-02 | 2 | S2 glossary 1603; S3 glossary 1562 | Two names for one thing: "staged action" (S2) and "staged write" (S3). S3 lists it among "the twelve terms this session adds". | S2: "Something the tool has prepared and is holding for your approval; nothing has left yet." S3: "A staged write is a change it prepares and holds until you approve it." | Keep "staged action" as the term. S3 row: "Connector; staged action (Session 2) ... A staged write is a staged action on a record." |
| V-03 | 2 | S3 glossary 1561; S4 glossary 3880 to 3882 | Pseudonymize is worded so that the two pages can be read as disagreeing on where the key lives. | S3: "Swap names for labels and keep the key in the file." S4: "The key ... stays with the firm and never goes into a prompt." "In the file" can be read as the file that is pasted. | S3: "Swap names for labels and keep the key at the firm, out of anything you paste." S4 already says "codes"; choose "labels" or "codes" for both. |
| V-04 | 3 | S3 appendix terms 1574; S4 glossary 3885 | Incident response programme (S3, British spelling, paraphrase) and program (S4, the rule's words) are two definitions of one term. | S3: "written plan for detecting, containing and reporting unauthorised access". S4 quotes "reasonably designed to detect, respond to, and recover from unauthorized access to or use of customer information". | S3 appendix row takes the rule's quotation and spelling, or is cut and points at Session 4. |
| V-05 | 3 | S1 A3 1961; S3 glossary 1556 | Embedding defined twice, differently, and S3 lists it as a term the session "adds". | S1: "the position a model gives a word, set by the sentences the word turns up in"; Vector: "the list of numbers that records that position". S3: "An array of numbers standing for a piece of text". | S3 row: "Embedding (Session 1, A3): ..." with one wording. Suggested: "The list of numbers a model gives a piece of text; text used in similar ways gets similar numbers." |
| V-06 | 3 | S2 s10 2381; S3 glossary 1557 | Superseded is taught in S2 core (failure type 03) and listed in S3 as a term the session adds. Meanings agree. | S2: "Correct when issued, changed since." S3: "Replaced by a later document. Nothing in the old passage says so." | S3 row gains "(Session 2, type 03)"; it then counts as a callback, not a new term. |
| V-07 | 3 | S1 A2 1946 and 3698; S2 B4 2050 and bridge 3673; Case 1 1626 (ten uses); S3 glossary 1559 | "Standing instruction(s)" is used on four earlier pages before S3 defines it. S1's own glossary defines Custom instructions as "Standing text", and S1's source line has to explain that "your standing instructions" stands for the system prompt. | S1 1946: "In the sort, 'your standing instructions' stands for what the definition calls the system prompt." | Add to the S1 Custom instructions row: "Also called standing instructions." S3 row then reads as a callback. |
| V-08 | 3 | S1 A2 1915, 1942 | "Duty of care" used twice with no gloss; S2 s9 2228 glosses it ("the standard of care you owe the client"). | S1: "Your duty of care is the constraint." | Gloss at S1 1915. |
| V-09 | 3 | 0.1 s5 and glossary; S3 glossary 1562 | Connector narrows between pages: reach and act (0.1) against read (S3). The 0.1 point that a connector can change data is the one S3's staged write depends on. | 0.1: "read its data and take actions in it". S3: "lets an assistant read a system such as the CRM". | S3: "A connector lets an assistant reach a system such as the CRM, to read it and, if allowed, to change it." |
| V-10 | 3 | S1 glossary heading 1595 | "the thirteen terms this session uses": seven of the thirteen are the setup page's (Token, Model tier, Effort, Context window, Project, Custom instructions, Skill), with three small wording differences (Context window "reply" against "response"; Effort; Skill without the folder). S2 and S3 say "adds". | lines 1597 to 1608 against `session-0.1` 2200 to 2215 | Mark the seven "from the setup page" and use the setup page's wording byte for byte; the new-term count for S1 is then six on the card. |
| V-11 | 3 | S2 glossary 1602; S4 glossary 3889 | Approval point (a place in a task) and Approval setting (a product switch) are near-names for different things. No conflict, but S4 should say how they relate. | quoted in the table above | S4 row: "Approval setting: the product switch behind an approval point (Session 2) ...". For Pass F. |
| V-12 | 3 | S1 appendix | Thirty appendix terms in eight section lines, against a cap of about 12 a session. Known to P1 (F19); the section-line device is good and S2 and S3 do not use it (S3 uses "Appendix terms" on the card; S2 has no appendix terms at all, pass D open item 8). | lines listed in the table | One device for appendix terms on all lessons: recommend S3's "Appendix terms" block on the card, each row tagged with its section. |
| V-13 | 3 | `session-3/index.html` 1548 (and `session-4` 3876) | The glossary panel lacks `data-case-terms`, which Sessions 1 (1594) and 2 (1592) carry, so the Case facts panel on Session 3 has no Terms tab (tabs: Facts, Map, Sources). | Tab lists read in Chromium. | Add the attribute (P6 spec D7). |

## b. The spiral: bridges and closing pointers

### b.1 Bridge items against the page they name

| Bridge | Item | Taught where | Same answer? |
|---|---|---|---|
| S1 `#s1` (`BR1`, 3110 to 3123) | 1 new chat starts with | 0.1 s1 (sorter and 1721) | Yes. |
| | 2 custom instructions, which chats, what never | 0.1 s3 | Yes. |
| | 3 connector reach | 0.1 s5 | Yes. |
| | 4 incognito | 0.1 s7 | Yes ("30 days by default"). |
| S2 `#s0` (3668 to 3680) | 1 output against input price, about five times; "a token is a bit over half a word" | S1 A7 price table and A2 (1.8 tokens a word), both appendix | Yes on the figures, but see B-01. |
| | 2 the box you type in against the context window | S1 A2 1946 (appendix); 0.1 s1 (core) | Yes, but see B-01. |
| | 3 three facts held in confidence | S1 `#s13` core | Yes (David's employer, Ruth's loan to Tom, Emma's debt; CASE.md 523 to 525). |
| | 4 which rung, and why a fluent answer is wrong | S1 `#s9` core 2249 area | Yes. |
| S3 `#s1` (2736 to 2800) | 1 order of the four checks (C, A, D, B) | S2 `#s10` core | Yes: existence, text, currency, applicability. |
| | 2 one of the three confidences | S1 `#s13` | Yes. |
| | 3 what a confident tone tells you | S1 `#s9` | Yes; the key quotes S1 word for word ("Confident tone is not a claim about confidence. It is the output of the scoring rule."). |
| | 4 steps the key left with you (2, 4, 6) | S2 `#s9` | Yes against the S2 key; S2's prose under the key says "Steps 2 and 4 stay with you" and treats step 6 separately (B-04). |
| S4 `#s0` (rebuilt) | four lettered questions, two "From Session 3", two "From Session 2" | Items 1, 2 and 4 are core content of the page named. Item 3 (a model fine-tuned on last month's file against a grounded tool) is taught only in Session 3 appendix C4: see S4-01. | Kept as click-to-lock multiple choice with "Show the answers without answering"; the three earlier bridges are typed recall. See S4-03. |

### b.2 Findings

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| B-01 | 2 | S2 `#s0` items 1 and 2 (3668, 3671) | Two of four bridge items say "Session 1" taught something that is only in Session 1's appendix (A2, A7, A8), hidden at the default depth. A core-only learner never met the output-to-input price ratio or "the box you type in" in Session 1. PEDAGOGY 3.13 makes the bridge core; the plan's cohesion test is "a learner who does only core meets every idea before it is used". | S1 core sections are s1, sCase, s2, s9, s13, s14b, s14c, s15; "five times" appears in A7 (price table note), A8 and the A10 diagnoser; "It is not the box you type in" is A2 line 1946. | Item 2: attribute to the setup page ("The setup page showed one window per chat ...") which is core for everyone. Item 1: either move one sentence and the four-row price table into S1 `#s14b` step 1 (where the tiers are already named), or replace the item with a core S1 idea (for example the scoring rule: when does "I don't know" beat a guess). |
| B-02 | 2 | S1 `#s15` 2617 "Handoff to Session 2" | The closing pointer contradicts the rebuilt Session 1 and under-describes Session 2. | "Session 1 explained why the machine produces what it produces and gave you no way to change it ... prompt construction is the only control you have that operates before the sampler ever runs." S1 `#s14b` has the learner set the model, effort, a project, custom instructions and a skill. S2 opens on Case 2 (a wrong citation), then prompts, then what a tool may do unasked, then the four checks. | "Session 1 explained why the machine writes a fluent answer that can be wrong, and set up your account. Session 2 starts from one such answer in a client email: you write the request so the answer can be checked, decide what a tool may do without you, and run four checks on a citation." |
| B-03 | 3 | S1 `#s1` status strip and source line 1591 | Item 1's result is labelled "feeds A2", an appendix section hidden by default; the source line names five topics for four items. | "1 · Not marked feeds A2"; "what a chat window holds, custom instructions, memory, connectors and incognito chats". | Item 1 feeds section 05 (your own account); drop "memory" from the list or fold it into item 1's wording. |
| B-04 | 3 | S2 `#s9` prose under the key; S3 bridge item 4 | S2 says "Steps 2 and 4 stay with you" and then treats step 6 as "the card that moved"; its key and S3's bridge put 2, 4 and 6 under "Yours". | S3 2738: "steps 2, 4 and 6 sit under 'Yours. The tool stays out'". | S2 prose: "Steps 2, 4 and 6 stay with you. Two and four always did; six is the one that moved." |
| B-05 | 3 | S2 and S3 closes | Neither has a "next" pointer in its closing section; the forward link is only in the opening objective (S2) or lede (S3) and the reading card. S1 has one (wrong, B-02); 0.1 has one (right). | S2 `#s12`, S3 `#s16` text. | One sentence at the end of each close. S2: "Session 3 hands the model your own documents and measures how often it is still wrong." S3: "Session 4 prices one wrong answer: the rules, the data, and the record you keep." |
| B-06 | 3 | 0.1 `#s9` 2104 to 2113 against S1 | "the distance between the guess and the clock is the first thing Session 1 uses". Session 1 never uses the baseline; Session 2 `#s12` does ("as recorded on your worksheet"). | No "baseline" or "worksheet" in S1's rendered text. | "is what Session 2 starts your project from". |
| B-07 | 3 | 0.1 `#s5` 1937 | "(The standard behind connectors is called MCP ...; Session 5 returns to it.)" Session 5 has no "MCP" or "Model Context Protocol" anywhere. | grep count 0 in `session-5/index.html`. | Expected until Pass G: either Session 5 `sLib` or `s6` names it, or the setup page drops the pointer. |
| B-08 | 3 | 0.1 `#s1` 1732 and 1613 | "Session 1 prices all four" tiers. The pricing is A7 and A8 (appendix); S1 core names the tiers in `#s14b` and states no price. | S1 text. | "Session 1's appendix prices all four." or see B-01's fix. |
| B-09 | 3 | S3 `#s13` (C10) 2372 | "Reverse prompting, from Session 2": in the rebuilt S2 that is appendix B7. Appendix to appendix, so no core learner is stranded, but the pointer should say so. | S2 section list. | "from Session 2, appendix B7". |

The declared ladder (PEDAGOGY 3.6) is stated consistently on all four rebuilt lessons: 0.1 s0 and s11, S1 `#s9`, S2 objective, S3 lede. PEDAGOGY 3.4 reach is met: S2 reaches one session back, S3 two.

## c. Cross-page facts

Grep of every page's markup and script text (case fence and `COLE` constants excluded). "Agree" rows are listed so the later passes can be checked against the same strings.

| Fact | Rebuilt pages say | Where | Disagreement |
|---|---|---|---|
| Current Claude models | Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5 | 0.1 1621; S1 A2, A7, s14b; S2 B8 | **C-01 (expected, Pass F):** S4 12170 holds `'fable-5-1':{name:'Claude Fable 5.1',inp:10,out:50` against Fable 5.2 at $8 / $40 on S1 and S2. **C-02 (sev 3):** the tier table on Cases 1 to 5 lists three tiers (Haiku 5.5, Sonnet 5.5, Opus 5.5) and never names Fable, while S1 `#s14b` calls Opus "the upper tier" and Fable "the top tier". |
| API prices per million tokens | Haiku $0.10 / $0.50 (over 100K: $0.50 / $2.50), Sonnet $2 / $10, Opus $4 / $20, Fable $8 / $40 | S1 A7; S2 B8 3042; Case 1 tier table; S4 12164 to 12168 | Agree except C-01. |
| Plans | Pro $20 or $17 annual; Max $100; Ultra $200; Team Standard $25 ($20 annual), Premium $125 ($100); Enterprise $20 a seat billed annually plus usage | 0.1 1568 to 1572; S1 2318, 2384; S4 4033, 4307; Case 4 1732, 2218 | Agree. **C-03 (expected, Pass F):** Case 4 1733 lists "Claude personal plans (Free, Pro, Max)" without Ultra. |
| Which plan lists which model | 0.1 1621: "all four to Max and Ultra". S1 2503: "Max, Ultra and Team Premium carry Fable at half of the weekly limits". | | **C-04 (sev 3):** the two sentences are compatible but S1 adds a limit and a plan the setup page does not state; check both against FACTS `claude-plans` and use one sentence. |
| Custom instructions path | 0.1 s3: Settings, then "Instructions for Claude". S1 2531: "Settings > Profile". | | **C-05 (sev 3):** two paths for one setting. S1 also says "the path here was accurate when this section was last revised". Use the setup page's wording on both. |
| Consumer retention | Deleted chat removed within 30 days, whatever the training setting; with the setting on, de-identified data up to 5 years; flagged content 2 years; safety scores 7 years; incognito 30 days by default | 0.1 1637 to 1650, 2026; S1 2689, 3123; Case 1 1788, 1988 | **C-06 (expected, Pass F and G):** S5 4348, 4349, 7597 "keeps a copy up to five years if you let it train on your chats and 30 days if you do not"; Case 4 1733 "with it off, a deleted conversation ..."; both carry the conditional wording Pass B removed. **C-07 (expected, Pass F):** Case 4 and S4 4033 "the pack does not say whether it starts on or off" against 0.1 1628 "On these plans it is on unless you turn it off". |
| Context window | up to 1M tokens on the current models | 0.1 1721; S1 1939 to 1946; S2 3672; S3 1889 | Agree. |
| Sampling parameters | removed in API version 2026-10-21; Claude 4.7 and later | S1 s2, A6; S2 B4 | Agree. S4 5383 comment says "from Opus 4.7 on" (in a fence). |
| Age-73 cohort | "born in 1951 through 1958"; 1959 reserved; 75 for births on or after 1 January 1960 | S2 1786 to 1808; Case 2 1519 to 1539 | Agree; the capture's "1951 to 1959" is flagged on both. No other page states the cohort. |
| First RMD years | David 2042, Meg 2043; age 75 | S1 sCase and s9; S2; Case 2 | Agree with CASE.md F.1. |
| Magesh et al. | 17% to 33%; 202 queries; March to May 2024; GPT-4 43% (read from a figure); JELS 22(2) | S2 2369; S3 1496, 1920, 1924; S4 4579, 4583 | Agree. S4 adds page "216" and calls the 43% "per question ... H" where S3 chips it M as read from a figure: **C-08 (expected, Pass F).** |
| Dahl et al. | 58% to 88%, more than 800,000 queries | S2 2369 | Only page. |
| Regulation S-P | 30 days "after becoming aware that unauthorized access to or use of customer information has occurred or is reasonably likely to have occurred"; 72 hours is what the firm's policies must ensure of service providers | S3 2337, 2340; S4 4368, 4424, 11850 | S3 and the in-flight S4 agree. **C-09 (expected, Pass F):** Case 4 1618 and 1636 still state "Regulation S-P's 72 hours" as the vendor's own duty ("Vendor notifies the firm within 72 hours"). |
| Reg S-P compliance dates | 3 December 2025 larger, 3 June 2026 smaller | S3 2337; S4 4368, 4373, 4424; Case 4 1744 | Agree ("firms" on S3, "entities" on S4: use the rule's word). |
| FINRA notices | 24-09 (27 June 2024, no new obligations, not rescinded); 25-07 (14 April 2025); 26-14 (9 July 2026); index read through 26-25 (30 November 2026); 2027 oversight report 7 December 2026 | S1 2456 to 2487, 2565; S3 2319; S4 4154, 4163, 6333 | Agree. |
| Vendor usage policy | effective 12 November 2026 | S1 2566; S4 4163, 6342 | Agree. |
| SEC priorities | FY2027, released 23 October 2026, "no legal force or effect" | S3 2494; S4 4154 | Agree. |
| Leaderboards | AA index 5.0.2: Fable 65, Astra 62, Neon 62, Carbon 60, Opus 59; cost per task Fable $26.54, Opus $10.04, Sonnet $10.02, Astra $4.00, Sol $1.01, Terra $0.96, Haiku $0.41. LiveBench release 2026-11-06. Arena board 22 November 2026. | S1 A7 2282 to 2331, 4085; S2 B8 3042, 2311 | S1 and S2 agree figure for figure. **C-10 (sev 2):** S1's own footer, line 2671, still says "The frontier scatter reflects Artificial Analysis data pulled on 17 and 24 July 2026, the leaderboard snapshots were read on 11 October 2026, and Claude pricing is as of 11 October 2026", against the December chart, boards and prices in A7 and the "read 7 December 2026" on S2 2303. |
| Read dates | 0.1: "read 7 December 2026" twice (1575, 2350). S2 B8: "read 7 December 2026". S1: "the read date is in the source list". | | Three conventions. See Part 2 item viii. |
| Captures | model `claude-sonnet-5-5`, captured 2026-10-12 | S1, S2, S3, all five cases | Agree. Case files are "as of 31 December 2026" with captures of 2026-10-12 (C2-10, open). |
| Adviser adoption | 52.2% use; about 3% rely on a recommendation | S2 `#s9`, `#s12d` | Only page. |

### c.2 Further page-text findings (found while checking c and d)

| id | sev | where | finding | evidence | fix |
|---|---|---|---|---|---|
| C-11 | 2 | `session-3/index.html` 2473 | The course rule adds "Every exercise here runs on synthetic or fully de-identified facts." PEDAGOGY 1.4 is construction, not redaction, and the same session teaches that a file with a key is pseudonymized, not de-identified. The hub (1392) and Session 1 state the rule without that sentence. | Quoted line; README 123 has the same phrase (P1 H-12). | "Every exercise here runs on synthetic facts." One wording on hub, Session 1 and Session 3 (P6 spec D5). |
| C-12 | 2 | `session-3/index.html` 2477 | A card labelled "Assignment" on a served page: "Three cited sources minimum, at least one scholarly." Assignment and requirement language (PEDAGOGY 1.12; open item F12 from Pass E). | Quoted line. | Instructor's decision already registered; listed here because Sessions 0.1 to 2 now disagree with it in kind (next row). |
| C-13 | 3 | `session-0.1/index.html` 2104, 2112, 2113, 2304; `session-2/index.html` 2542 to 2546; `session-5/index.html` 3486 | The baseline minutes are called "Homework 1" on 0.1 and in Session 5's readme template, and "Your baseline" on Session 2. No served page says what Homework 1 is. | grep. | One name, "your baseline minutes", on all three; drop "Homework 1" from the 0.1 heading and core table. |
| C-14 | 3 | `session-1/index.html` 1569 | The lede still reads "then price it against a real planning practice": pricing is appendix A7, and the practice is synthetic (P1 H-02, H-16). | Quoted line. | P6 spec D4. |
| C-15 | 3 | `session-1/index.html` 2496 | Section 05 is titled "Four settings and one dial" and then gives five numbered steps. | Rendered section. | Either "Five steps: four settings and one dial" or number the dial as part of step 4. |


## d. The household in prose

Method: every dollar figure, percentage and full date on a line that names a Cole, outside the CASE, SOURCES, READINGS and OUTLINE fences and the `COLE` constants, was looked up in `CASE.md` and `scripts/case-facts.json` (`house.js`); every miss was read by hand; 22 named facts were then spot-checked by string.

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| D-01 | none | all seven rebuilt pages | No prose figure disagrees with CASE.md. The misses were derived arithmetic that checks (25% of $2,446,000 = $611,500; 108,000 of 1,000,000 = 10.8%), ISO-against-long date forms (15 April 2008, 8 January 2019, 20 June 2015 = CASE.md 466 to 470), page-illustration figures (91% and 76%), or non-household data. | `house.js` output | none |
| D-02 | 3 | Case 1 1772, 2330, 2364 | The page counts "about 2.5% of investable assets" as a restatement error "where the file says 2%". $60,500 / $2,446,000 is 2.47%; the capture's figure is the closer one and CASE.md 426 prints the rounded "2%". | CASE.md 184 and 426 | Say "the file prints 2%; 2.47% rounds to either, and the point is that the summary changed a figure it was told to copy". Or carry 2.5% in CASE.md and regenerate. Instructor's call. |
| D-03 | 3 | S1 `#s13` | "married 29 years" is right for 2026 (14 June 1997) and will read 30 from June 2027; the case is "as of 31 December 2026", so it holds for the 2027 term. | CASE.md | none; noted for the next case revision. |

Spot-checked and matching: Dorothy Cole died 9 March 2021; $7,900 and $4,650; 16.8% ($60,500 of $360,000); Tom Alder as guardian; $150,000 memo; Ruth's $190,000 IRA and $10,847 2026 distribution; $25,000 loan in 2024; Emma's $14,000; $500,000 term to 2030; wills of 17 May 2011 (Whitfield Law Group); memo of 3 October 2024; plan amendment 1 January 2026; ages, stop dates and first-distribution years.

## e. Interaction patterns (measured in Chromium, 1280 px; label visibility also at 390 px)

### e.1 What each page does

| | 0.1 | S1 | S2 | S3 | Cases 1, 2 | Case 3 |
|---|---|---|---|---|---|---|
| Lock button wording | "Lock my prediction", "Lock my guess" (2), "Lock both", "Lock my ticks"; also "Check my work", "Check against the key", "Check my four", "Check the grid", "Check my twelve", "Show the four answers" | "Lock both" (2), "Lock my guess", "Lock my sort and check it" (2), "Lock my placement", "Lock my flags", bare "Lock" (3), "Commit both answers", "Lock my setup and compare with Case 1", "Lock it in — open defence", "Compare with the key" | "Lock my pick", "Lock my six", "Lock my marks", "Lock my ticks", "Lock my number" (2), "Lock my order", "Lock my call and open the key", "Lock and show the key", "Lock and show what it asked", "Lock and compare" (2); also "Check my assignment", "Check my three" | "Lock my ..." on 12 tasks, "Lock both", "Lock both and run the ranker", "Lock and compare", "Lock and show the prepared copy", "Lock my four answers and open the keys" | "Lock", "Lock my five lines", "Compare with two from this file" (Case 1); "Lock my six", "Lock my ticks", "Lock and compare" (Case 2) | "Lock my order", "Lock my list and open the comparison", "Lock my marks", "Lock my four", "Lock and compare" |
| Lock on an incomplete answer | Enabled; first press asks ("... or press Check again to see the key as it stands"), second press opens the key (sets). Sliders and sorters disabled until placed. | Disabled until complete (15 of 16 commit buttons disabled at load). | Disabled until complete; tick-and-lock tasks accept an empty lock as "none". | Enabled; declines with a message that names the other button ("... first, or use the other button to see the figure without one"). | Disabled until complete | Enabled; declines, names the other button |
| Show-without-answering control | None. The second press of the lock button does this job. | None on 17 of 18 tasks. Case opener only: "Show the answer without committing". Bridge: "Show the answer" per item. | On every rebuilt lock: "Show the key without answering / sorting / committing / placing / marking", "Show the answer without picking", "Show the figure without estimating", "Show the finding without estimating", "Show the measured order without ranking", and nine more objects. Five older tasks (cups, zero-shot, B9, citation triage, sealed vote) have none. | On 17 of 20 tasks, same grammar: "Show the keys without answering", "Show the ranking without picking", "Show the figure without a number", ... | "Show the share without estimating", "Show the answer without committing", "Show the answers without matching" (Case 1); "Show the key without sorting", "Show what it did without ticking", "Show the line without writing" (Case 2) | "Show the file's order without answering" and four more |
| After show-without | n/a | lock and show both disabled | lock and show both disabled; no outline check | same | same | same |
| Skip control | none | none | none ("Reveal all four" on the bridge) | none | none by that name (pass C calls the show buttons "skip") | none |
| Gap display | Three-column tables ("You predicted / Your screen shows / Your plan usually shows"; "You said / The connector gives"), a ten-stop ladder with the guess and the key marked, per-row feedback under each sorter card, self-marks ("Had it / Had part of it / Missed it") | Markers on score tracks, dot rows, a chart with "your guess" drawn, a grid of six choices against the key, a count only on the s13 sort ("The check reports a count and nothing else") | `gapTrack` number line with a band (17 to 33), "Your order against the measured one", "You matched 3 of 8" with dashed outlines on missed lines, "Press what your answer said" ticks on the bridge | Strips of numbered cells, the key's filled and yours ringed; two-column "Your line / The key"; a typed number drawn on an HTML chart | Marks on score tracks (1); flag list against the advisor's flags (1, 2); "You called 2 of 7" (2) | Strips and three-way marks |
| Shift+U | One-way. Label "Shift+U: reveal all answer panels" becomes "All revealed". Opens keyed feedback (+5,400 visible characters), earns no check, second press does nothing. Label hidden at 390 px. | One-way, same behaviour (+15,200 characters). Label uses a dash: "Shift+U — reveal all answer panels". Hidden at 390 px. | **None.** No label, no handler; the key does nothing. | **Toggle.** Label becomes "Override on: all answers revealed"; second press restores "Shift+U: reveal all answer panels" and hides some panels (35,050 to 32,085 visible characters) while the rebuilt keys stay open, so the label then says nothing is revealed when most keys are. Label visible at 390 px. | none | none |
| Outline check earned by | A trusted click on a `[data-commit]` control with its `data-commit-needs` fields filled (shared `outline.js`, v2). Show-without, Shift+U and script clicks earn nothing. 14 tasks. | Same script. One exception in what counts as the commit: on `#s13` the `data-commit` attribute is on the two "Place in:" buttons, so the first card placed earns the section's check, before "Check my work". 8 core tasks at the default depth, 18 with the appendix open. | Same script; 22 tasks. `t-s9` earns on the lock; the five older tasks earn on the first press. | Same script; 18 tasks earn, 0 on the show-without path. | No outline on case pages. | No outline. |
| Appendix depth buttons | none (no appendix) | Foundational, + Standard, + Advanced, Core only | same four | three (Advanced removed, F17) | n/a | n/a |

S4 and S5 (not rebuilt), for the later passes: Shift+U is a toggle, the label uses a middle dot ("Shift+U · reveal all answer panels") and is not visible until the override is on, at 1280 px or 390 px.

### e.2 Findings

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| E-01 | 2 | S2, Cases 1 to 3 | No Shift+U. PEDAGOGY 1.10 ("the labeled Shift+U override") and 4 ("Instructor override: Shift+U, one-way, labeled in the top bar: findable by a substitute") require it. On S2 the five older tasks also have no show-without control, so their keys cannot be opened without answering. | `su.js`: visible characters 21,575 before and after; no `#ovr`. Pass D judgment 5 records the choice. | Restore the handler and the label on S2; on case pages either add it or record the exception in DECISIONS. |
| E-02 | 2 | S3 (and S4, S5) | Shift+U is a toggle; PEDAGOGY 4 says one-way. On S3 the second press leaves most keys open and resets the label. | `su.js` figures above. | One-way everywhere; label "All revealed" after the press. |
| E-03 | 2 | S1 | 17 of 18 tasks have no way to see the key without answering except Shift+U, and the lock is disabled until the answer is complete. That is the nearest thing to gating among the four pages (PEDAGOGY 1.10: "Components commit and reveal; they never block"). | `inter2.js`: `lockDisabledAtLoad:true` on 13 tasks, no show control. | Add the S2 and S3 control to each S1 lock. |
| E-04 | 3 | all | Four wordings of the lock family and four behaviours on an incomplete answer (table). | `inter.js`, `inter2.js`. | See e.3. |
| E-05 | 3 | S1 `#s13` | The outline check is earned by the first placement, not by the check; and the reveal gives "a count and nothing else". Every other rebuilt sort earns on the lock and shows the gap per card. | `data-commit` on "Place in:" buttons. | `data-commit` on "Check my work", renamed "Lock my sort". |
| E-06 | 3 | 0.1, S1, S4, S5 | The Shift+U label is hidden at 390 px (0.1, S1) or until pressed (S4, S5); three punctuation forms (colon, dash, middle dot). The S1 dash is an em dash in served text. | `su.js`. | One string, always visible at 1280 px; at 390 px it may hide (no Shift key on a phone). |
| E-07 | 3 | six lessons | Four top-bar forms. 0.1 (1077): "Start here · setup and click-along" plus a Case 1 link. S1 (1049): "Session 1 · Cole household". S2 (1120): "BUS ADM X433.4 · Session 2", no override label. S3, S4, S5 (1042, 3323, 2472): the generated outline bar with the override as a separate element. A reader moving between pages loses the course name on two of six and the session number on one. | Source lines named. | One left label, "BUS ADM X433.4 · Session N", linked to the hub; one override label (e.3). Instructor to confirm (P6 spec D1). |

### e.3 Recommended standard, and every place that changes

| Element | Standard | Changes needed |
|---|---|---|
| Lock button | "Lock my [noun]" where the learner made one thing (guess, number, order, marks, ticks, sort, pick); "Lock both" for exactly two; "Lock and compare" where the answer is free text read against a model line. Never "Check", "Commit" or bare "Lock". | 0.1: "Check my work" to "Lock my sort"; "Check against the key" to "Lock my sort"; "Check my four" to "Lock my four"; "Check the grid" to "Lock my grid"; "Check my twelve" to "Lock my twelve"; "Show the four answers" to "Lock and compare". S1: bare "Lock" (A4, A5, A8) to "Lock my number", "Lock my pick", "Lock my estimate"; "Commit both answers" to "Lock both"; "Lock my sort and check it" to "Lock my sort"; "Lock it in — open defence" to "Lock my vote"; "Compare with the key" to "Lock and compare"; s13 "Check my work" to "Lock my sort". S2: "Check my assignment" to "Lock my assignment"; "Check my three" to "Lock my three"; "Lock my call and open the key" to "Lock my call"; "Lock and show the key" to "Lock my sort"; "Lock and show what it asked" to "Lock my number". S3: "Lock both and run the ranker" to "Lock both"; "Lock my four answers and open the keys" to "Lock my four"; "Lock my list and open the comparison" to "Lock my list"; "Lock and show the prepared copy" to "Lock my marks". Case 1: "Lock" to "Lock my estimate"; "Compare with two from this file" to "Lock and compare". Case 3: "Lock my list and open the comparison" to "Lock my list". |
| Incomplete answer | S3's behaviour: the lock is always enabled; an incomplete press declines in a `role="status"` line that says what is missing and names the other button. Tick sets may lock empty where "none" is an answer. (Disabled buttons give a keyboard or screen-reader user no reason; the two-press rule hides the show path.) | 0.1: all set tasks (replace the two-press rule with a show button) and the disabled sliders and sorters. S1: all 13 disabled locks. S2: the 11 disabled locks. Cases 1 and 2: the disabled locks. |
| Show-without-answering | One button beside every lock: "Show the key without answering". One string, no per-task object. It opens the key, disables both buttons, earns no check. | 0.1: add to all 12 locks. S1: add to 17 tasks; sCase "Show the answer without committing" and the bridge's four "Show the answer" to the standard string. S2: 16 variant strings to the standard; add to the five older tasks. S3: 17 variants to the standard; add to `t-s2`, `t-sPol`, `t-s15` or record why not. Cases: 14 variants to the standard; add to `t-flag`, `t-check` (Case 1), `t-deliv`, `t-check` (Case 2). |
| Skip | No separate control and no use of the word; the show button is the skip. | S2 bridge "Reveal all four": keep as a convenience, reword "Show all four keys without answering". |
| Gap display | Always the learner's answer beside the key in one element, by kind: number or estimate on one track with both markers (S2 `gapTrack`); order, pick-several and flags as S3's strip (key filled, yours ringed); sorts as per-card "you / key" rows; free text as S3's two columns "Your line / The key" with one self-mark. A count alone is not a gap. | S1 `#s13` (count only), S1 A10 diagnoser (table is fine; add the ring), S2 sealed votes (fine), 0.1 recall close (already two-column). |
| Shift+U | One-way on every lesson and case page; opens every key; earns no check; ignored while a text field or menu has focus; top-bar label "Shift+U: show every key", changing to "Every key shown"; visible at 1280 px. | S2 and the five case pages: add. S3, S4, S5: toggle to one-way. S1: dash to colon. S4, S5: label visible before the press. |
| Outline check | Earned only by a trusted activation of the lock (`data-commit` on the lock button, `data-commit-needs` on its fields). | S1 `#s13`; S2's five older tasks (first press); audit S4 and S5 in Passes F and G. |

## f. Progression

### f.1 What holds

The arc reads as one course: 0.1 the tool and its controls; Session 1 why a model predicts, what never goes in, your own account; Session 2 specifying work, delegation and approval points, checking a citation; Session 3 grounding in your own documents, the meeting record, preparing a client file; Session 4 rules, client data, attacks, the record; Session 5 maintenance and the project. The PEDAGOGY 3.6 ladder (why in Session 1, how often in Session 3, what it costs in Session 4) is intact on the rebuilt pages. Every rebuilt core section opens with a commitment and each lesson opens on its case.

### f.2 Findings

| id | sev | where | finding | evidence | fix |
|---|---|---|---|---|---|
| F-01 | 2 | S2 B5 (`session-2/index.html` about 2097) against S1 A4 (`session-1/index.html` about 1997) | The same exercise twice: estimate how often a small model closes a parenthesis illegally, same Wolfram example, same 15% key. A learner who did A4 already holds the answer when B5 asks for a commitment. | Section text dumps `f_session-1_index.txt`, `v_s2.txt`. | Keep it in Session 1 (it explains the mechanism). In B5 ask the next question: given 15% on a counting task, which of three advisor tasks carries the same risk. |
| F-02 | 3 | S2 B1 against S1 `#s2`; S2 B4 against S1 `#s2` and A6 | Next-token bars and the temperature panel are rebuilt on Session 2 with no new claim; B4 teaches a setting both pages say the app does not expose. | Same dumps. | B1 and B4 open with one retrieval line naming Session 1 and go straight to what is new (prompt wording moves the distribution), or are cut. |
| F-03 | 3 | S3 C1 against S1 A3 | The meaning-space picture is taught twice from the start. | `v_s3.txt`. | C1 opens "Session 1, appendix A3, placed words in a space; here whole passages are placed", and drops the re-introduction. |
| F-04 | 3 | S1 A7 against S2 B8 | Both use the Artificial Analysis frontier data. B8 adds cost per task against cost per token, so it is a partial repeat. | Section c table. | B8 names A7 in its first line and starts from the per-task question. |
| F-05 | 2 | S1 `#s13`, S2 2593, S3 | Prerequisite taught late: the learner sorts "what never goes in" in Session 1 and Session 2's readme template tells them to "remove or pseudonymize" fields, but pseudonymization (PEDAGOGY 1.13) is first explained in Session 3. NPI is a sort bucket in Session 1 with no meaning given (V-01). | grep: no "pseudonym" on Session 1; first on Session 2 at 2593. | One sentence in Session 1 `#s13` ("swapping names for codes is pseudonymizing, and the file is still client data while the key exists; Session 3 does it") and a glossary row. |
| F-06 | 2 | 0.1 `#s9` 2113 to S1 | 0.1 says of the timing guess "the distance between the guess and the clock is the first thing Session 1 uses". Session 1 never mentions the baseline or the guess (0 matches for "baseline"); Session 2 section 07 is where it returns. 0.1 1613 says "Session 1 prices each of these", which is appendix A7. | grep on `session-1/index.html`. | 0.1: "Session 2 asks for this number when you start your project." and "Session 1's appendix prices each of these". |
| F-07 | 3 | S1, S2, S3 | "Standing instruction" is used before it is defined (V-07); the MCP pointer to Session 5 has no landing (B-07, expected until Pass G); prompt injection is pointed forward from 0.1 and Session 3 to Session 4, which is the right place. | Sections a and b. | As in V-07 and B-07. |

### f.3 The three weakest joins

1. **Session 1 to Session 2.** The handoff at the end of Session 1 describes the old section 05 (B-02); Session 2's bridge items 1 and 2 can only be answered from Session 1's appendix (B-01); and Session 2's first three appendix sections restart Session 1's mechanism (F-01, F-02). A learner who did only the core of Session 1 meets a quiz on what they were told was optional.
2. **Session 3 to Session 4.** Session 3 has no closing pointer (B-05); rebuilt Session 4's bridge item 3 rests on Session 3's appendix (S4-01) and is the only multiple-choice bridge (S4-03); Session 3 tells the learner the key is kept "in the file" and Session 4 that it "never goes into a prompt" (V-03); the Case 4 title, opener and Document 4A still say "De-Identified" while the note inside the document says "pseudonymized, not anonymized" (S4-05).
3. **Session 0.1 to Session 1.** Two promises 0.1 makes about Session 1 are not kept in its core (F-06), and Session 1's bridge item 1 is described as feeding appendix A2.

A fourth, smaller: Session 2 to Session 3 has no closing pointer either (B-05), though Session 3's bridge does reach back correctly.

## g. Links

`links.js` resolved 318 relative hrefs in `index.html`, `changelog/index.html`, `README.md`, the six lessons and the five case pages, with anchors checked against static ids and, for generated ids, in Chromium.

| id | sev | where | what | evidence | proposed fix |
|---|---|---|---|---|---|
| G-01 | none | all | No href points at a missing file. No anchor is missing at run time. The five `#turn-N` anchors that Session 3 (1661 to 1701) and Case 3 (1622 to 1749) link to are not in the static markup; the page script creates them, and `cases/case-3.html#turn-4` scrolls to a visible `LI` (`turn.js`). | scripts | none |
| G-02 | 2 | hub 1330 to 1375, 1406; README 95 to 100, 156; every lesson and case footer (`../changelog/`); changelog 839 (`../`) | 26 directory hrefs. From a folder or thumb drive they open a directory listing (PEDAGOGY 1.8). P1 H-04, still reproduces, and it is wider than P1 listed: all eleven lesson and case footers carry `../changelog/`. | list in the scratchpad output | Part 2 item 2. |
| G-03 | 2 | six lessons | No lesson links to the hub (P1 H-05, still reproduces). Lesson-to-lesson links: 0.1 to S1, S1 to 0.1, S3 to S2 (`#s12`, `#s9`); S2, S4 and S5 link to no other lesson. | grep counts | Part 2 item 3. |
| G-04 | 3 | S2 | Links to `../cases/case-1.html` as well as Case 2 (the readme comparison in `#s12`): correct, and the only cross-case link in a lesson. | grep | none |

## Session 4 and Case 4 after Pass F (re-run at head 64dd94b)

Measured with the same scripts (`inter4.js`, `inter24.js`, `s4.js`, `charts.js`, `links.js`, `test-outline.mjs`). Both pages load with no error and no horizontal overflow at 390 px. Session 4: 60 core minutes in 8 sections, 88 appendix in 10, 18 tasks, 10 "Back to" links, 17 of 19 SVG figures with no label under 9 px at 390 px. Outline: 0 of 8 after show-without-answering and after Shift+U, so the earning rule holds. Case 4: six tasks, each with a show-without-answering control; no Shift+U (as Cases 1 to 3).

What Pass F closed from the list this file first carried: the 72 hours is now stated as what the firm's policies must ensure of a service provider (S4 `sRSP`, glossary; agrees with Session 3); "staged action" is gone from Session 4, so V-02 is now only between 0.1, Session 2 and Session 3; the glossary defines NPI, pseudonymized, anonymized and the key in the rule's terms; appendix back-links exist.

| id | sev | where | finding | evidence | fix |
|---|---|---|---|---|---|
| S4-01 | 2 | `session-4/index.html` 5900 (bridge item 3) | "Which setup gives the new answer? (a) A model fine-tuned on last month's file (b) A grounded tool reading the current file". Fine-tuning is taught on Session 3 only in appendix C4; the core mentions it once, in a link to that appendix (`session-3/index.html` 1926). Same defect as B-01: a retrieval item on optional content (PEDAGOGY 3.4). | grep "fine-tun" on Session 3: section `#s6` line 1926 (the link) and appendix only. | Replace option (a) with a core Session 3 idea, for example "The same grounded tool reading last month's file", or re-word the stem to the Session 3 core point that a grounded answer is only as current as the file. |
| S4-02 | 2 | `session-4/index.html` 3325 | `<div id="ovr">Shift+U &middot; reveal all answer panels</div>` is `display:none` at 1280 px and 390 px until the key is pressed; then it reads "Override on · all answers revealed"; a second press restores the first label and hides it while the keys stay open (hidden elements 18, then 7, then 7). PEDAGOGY 4: "one-way, labeled in the top bar". Unchanged by the rebuild (E-02, E-06). | `s4.js`, `inter4.js`. | Label visible at 1280 px before the press; one-way; colon, not a middle dot (e.3). |
| S4-03 | 3 | `session-4/index.html` `#s0` | The only bridge of the five that is multiple choice and locks on the click ("Say a letter for each, then click it. The answer locks"). 0.1 to Session 3 ask for typed or ordered recall with a lock button. Recognition is a weaker retrieval than recall. | Rendered text. | Instructor's call: either accept (it is a three-minute opener for a live room) and record it in DECISIONS, or convert two of the four to typed recall. |
| S4-04 | 3 | `session-4/index.html` `#s9`, `#sCR`, 5112 | No closing pointer to Session 5: the only forward reference is the reading card. Joins B-05 (Sessions 2 and 3). The page links to no other lesson and not to the hub (G-03). | grep "Session 5": lines 5112 and 5288 only. | One sentence at the end of `#s9`: what Session 5 does with the policy and the record. |
| S4-05 | 3 | `cases/case-4.html` 6, 1464, 1495, 1585; `session-4/index.html` 3946, 3947, 3994 | Title "De-Identified File", the opener heading "The Client File, De-Identified" and the Document 4A header say de-identified; the note inside 4A and the glossary (3895) say "pseudonymized, not anonymized" and that "this course says pseudonymized where a key exists". The page corrects its own title. | Quoted lines. | Rename to "Pseudonymized File" on the case title, the opener and the 4A header (4A's header is in a capture: if it cannot change, say so under it), then hub card and README row 4. |
| S4-06 | 3 | `session-4/index.html` 3876 | Glossary panel has no `data-case-terms`: no Terms tab in the Case facts panel (V-13). | Tabs read in Chromium: Facts, Map, Sources. | Add the attribute. |
| S4-07 | 2 | `docs/design/meridian/test-outline.mjs` 93 to 104 | The outline test crashes on rebuilt Session 4: its step finds two `button.vopt` groups in `t-sCase`, clicks one option in each, and `#c4Commit` stays disabled (the opener now needs a third answer that is not a `button.vopt`), so the click times out and Session 5 is never tested. Pass F's "full gate green" is true because this test is not in the gate. 52 PASS lines before the crash. | Run on 2026-12-10 at 64dd94b. | P6 spec A3: fix the step, wrap named blocks in try and catch, then add the test to the gate. |

Still open on these two pages, registered by Pass F and not new findings: the Live API price table holds Fable 5.1 at $10 and $50 and has no Fable 5.2 row (C-01; inside a fence byte-paired with Session 1); the captured Pack B, Pack C and Document 4C state the 72 hours as the vendor's duty and "Free, Pro, Max" with no default (C-03, C-09; `session-4` 4033, 4044, 4061; `case-4` 1618, 1636), with the advisor's correction beside them and a re-capture listed; the Magesh 43% is chipped H on Session 4 (4579, 4583) and M, read from a figure, on Session 3 (C-08); `#ladFig` (30 of 42 labels under 9 px, minimum 8.1) and `#imgFig` (9 of 10, 8.8) at 390 px; "Upload to the course site: one .zip file" at 5140 (submission wording on a served page, Pass F open item 13).

## Expected until Pass G (do not fix on the rebuilt pages)

- Case tier tables omit the top tier on all five cases (C-02): fix in the generator.
- Session 5 states retention as a conditional 30 days where 0.1 states the plan-specific rule (C-06).
- Session 5: Shift+U toggles, the label is invisible until pressed and uses a middle dot (E-02, E-06); bridge in the old form; no "Back to the core" links.
- The MCP pointer from Session 3 to Session 5 has no landing (B-07).

## Not checked

- Cases 1 to 3 and the appendix sections of Sessions 2 and 3 were read through extracts and section heads, not end to end.
- Session 4 and Case 4 were re-run through the scripts and greps after Pass F, not read end to end. Session 5 and Case 5 were not reviewed; their line numbers above will drift.
- Answer keys were not re-derived, wrong-answer feedback was not judged for correctness, and no tax or regulatory statement was checked against its source.
- Keyboard-only operation, screen-reader output, Safari, Firefox and a real phone. All measurements are headless Chromium at 1280 px and 390 px.
- The pre-push gate and the skill validators were not run (read-only task; only `test-outline.mjs` and my own scripts ran). Scripts and dumps are in `/tmp/claude-0/s/941159040808/scratchpad/p7-coh/`.
- H-20 (map text past its box) and H-23 (new-tab view at 390 px) from P1 were not re-measured.
