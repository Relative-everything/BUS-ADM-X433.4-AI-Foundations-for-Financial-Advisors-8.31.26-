# P1 findings: cases/case-4.html (Case File 4, de-identified file, vendor decision, breach timeline)

Audited 2026-12-07, read-only. Severity counts: **S1 1 · S2 3 · S3 8**.
PEDAGOGY 5.6 order holds: brief, your call, deliverable (labelled synthetic and AI-assisted, model and date), how it was built, check, continue. Minutes 3+8+5+6+3+1 = 26, as the header says.
Every household figure in the page body equals `scripts/case-facts.json` (read through `COLE` in the commit step, typed in the documents); `verify-case.mjs` reports the CASE fence current.
Playwright: no console error, no storage, only Google Fonts requested, all 69 buttons work, full marks reachable (22 of 22 found, 0 of 5 over-marked, 8 of 8 answers), no overflow at 390 px.
Worst: the reveal's plan table prints plan names the registry retired on 2026-11-14, and the page contradicts itself on the training default.

## Findings

| id | sev | anchor | quoted text | what is wrong | evidence | proposed fix |
|---|---|---|---|---|---|---|
| C4-01 | S1 | `#caseQ2` reveal table (JS string, `CH.plans` chip to `claude-plans`) | "Free $0, Pro $20 a month ($17 on annual billing), Max 5x $100, Max 20x $200" | The chip cites a registry entry that no longer says this. | FACTS `claude-plans`, retrieved 2026-11-14: "Max $100 (5x Pro usage); Ultra $200 ... 'Max 5x' and 'Max 20x' are no longer plan names". The same names sit in Pack B and Document 4C says "Personal plans (Free, Pro, Max)", omitting Ultra; those two are captures and DW-206 leaves them for a re-capture. The reveal table is page prose, not a capture, so nothing bars correcting it. | Reveal table: "Max $100, Ultra $200". Re-capture the vendor paragraph with a corrected Pack B, or add a dated note under 4C that the plan names are as of 2026-10-12. |
| C4-02 | S2 | `#caseQ2` reveal (2a answer and table), Pack B, check-log row 7 | 2a: "a personal plan is a click, with training on unless you switch it off"; table: "Chats may train the models unless you opt out ... The registry states no default"; Pack B: "The register does not say whether the setting starts on or off"; log: "no default stated · Registry: consumer retention · matches" | The page states a default (on, opt-out) and, in the same table cell, says the registry states none. The registry now states one. | FACTS `claude-consumer-retention` value: "model training is opt-out on Free, Pro, Max and Ultra (on unless turned off)"; notes: "Decided by the instructor 2026-11-14: the pages state opt-out". `instructor-notes/session-4.md` line 52 still says "State no default for the Claude training toggle" while its line 64 prints the opt-out value. | Drop "The registry states no default" from the reveal table; mark Pack B and log row 7 as dated 2026-10-12 or re-capture; fix the instructor note. |
| C4-03 | S2 | `#brief` p1 and header meta | "The firm has held their file since January 2026, and their first annual review is next." · "The task: Preparing the annual review" | Case 3 is that first annual review, already held, and two of the three confidences in this page's note were first told to the firm at it. | CASE.md A.5: "the first annual review is the Session 3 meeting". case-3 `#brief`: "this is their first annual review". Transcript turns 2 and 3 disclose Emma's debt and David's division. `session-4/index.html#sCase` says "the Coles' next review", which is consistent. | "their next review is ahead", matching the lesson; or say the note was prepared before the review and remove the two confidences learned at it. Instructor's call. |
| C4-04 | S2 | `#built` "Also hit", last bullet | `<span title="prompt sha256 c9f75f9efe0b">capture a0</span>` "The model's residual check (capture a0) found ..." | The only capture on the page with no model and no date. PEDAGOGY 5.6 asks for both. | Every other capture reads "capture xN, claude-sonnet-5-5, 2026-10-12". | "(capture a0, claude-sonnet-5-5, 2026-10-12)", if that is what ran. |
| C4-05 | S3 | header `.cf-sub` vs `#deliverable` | "Three documents for the advisor to check" · "Four documents." · "Print the four documents" | The count changes between the header, the brief's three needs and section 3. | 4A, 4B, 4C, 4D rendered. | Header: "Four documents: the file, its key, ...". |
| C4-06 | S3 | all four commit questions and the check | `truth:'B'` on cQ1, cQ2, cQ3, cQ4; `CHKOK=2` (C) here and in case-5 | The correct option is B on every commit question, so position alone answers 1b, 2a, 3a and 3b. | Script lines for `Q` and `CHKOK`. Three of the four mirror the lesson opener, so a change has to be made in both. | Reorder options in at least two questions, on this page and in `session-4#sCase` together. |
| C4-07 | S3 | reveal table and `#built` | Gemini "starts on and auto-deletes after 18 months; with it off, chats are kept up to 72 hours" (`CH.gemp`); Workspace (`CH.gemw`); "written breach notice within 48 hours" (`CH.dpa`); "training on unless you switch it off" (`CH.terms`) | Vendor settings and clocks carry a source chip but no `data-fact`, so no FACTS entry tracks them. Footer entries `src-gemini-privacy`, `src-gemini-workspace`, `src-openai-data`, `src-cfp-genai` and `src-il-pipa` print no retrieval date. | Chips without `data-fact`: src-anthropic-dpa x3, src-anthropic-terms x2, src-gemini-privacy x2, src-gemini-workspace x2, src-il-pipa x1. | Add FACTS entries (or fold into existing ones) and retrieval dates in SOURCES.md. |
| C4-08 | S3 | `facts/FACTS.json` vs footer | `reg-sp-compliance` "retrieved":"2026-10-11"; footer `src-regsp-guide` "Retrieved 2026, November 29" | Two retrieval dates for the same source. Also `gemini-plans` `applies_to` is session-1 only, and the three API price facts omit session-4, though all are chipped here. | FACTS entries; SOURCES fence. | Reconcile the dates; add session-4 to `applies_to`. |
| C4-09 | S3 | Pack C and Document 4D last line | "Compliance by 3 December 2025 for larger entities and 3 June 2026 for smaller entities" · "whether the firm is a larger or smaller entity" (model, "not settled") | Both dates are past today and were past on the scenario's Day 0 (9 March 2027), so entity size no longer decides anything; the model lists it as open. Capture text, so it cannot be edited. | FACTS note: "Both compliance dates have passed: the rule is in force for every covered firm." | One advisor line under 4D: both dates have passed, so the size question is moot. Fix the pack at the next re-capture. |
| C4-10 | S3 | `#brief`, `#deliverable`, `#built` | "Regulation S-P", "tabletop", "service provider", "Data Processing Addendum", "Commercial Terms, Section B", "GDPR Art. 33", "tokens", "hashes to" | Undefined at first use. About 8 terms, under the cap of 12. "Pseudonymized, not anonymized" is defined and the key is said to be retained, as PEDAGOGY 1.13 requires. | Read of the page. | One clause each at first use. |
| C4-11 | S3 | `#caseModal` Map tab at 390 px | flowchart SVG | Text computes to 4.3 to 5.7 px. See P1-case-3 C3-09; same fence. | Playwright. | As C3-09. |
| C4-12 | S3 | footer stamp | "captures dated 2026-10-12" | Captures predate the 2026-11-14 registry refresh that changed the plan names and the training default. Cause of C4-01 and C4-02. | DW-206. | Re-capture the vendor paragraph at the week-before ritual. |

## Captured model outputs on the page

| Capture | Where | Model named | Date named |
|---|---|---|---|
| a2, pseudonymization note (4A) | `#docFile` label | claude-sonnet-5-5 | 2026-10-12 |
| a2, residual check | `#built` details | claude-sonnet-5-5 | 2026-10-12 |
| vendor paragraph (4C), prompt a83f5a03f045 | `#docVendor` label | claude-sonnet-5-5 | 2026-10-12 |
| timeline (4D), prompt ff7f767e826b | `#docTimeline` label | claude-sonnet-5-5 | 2026-10-12 |
| a1, plain note request | `#built` failure quote | claude-sonnet-5-5 | 2026-10-12 |
| c1, plain timeline request | `#built` "Also hit" | claude-sonnet-5-5 | 2026-10-12 |
| b1, plain vendor request | `#built` "Also hit" | claude-sonnet-5-5 | 2026-10-12 |
| a0, residual check on the first extract | `#built` "Also hit" | **not named** | **not named** (C4-04) |

Document 4B (the key) and the body of 4A are labelled as not model-drafted.

## Arithmetic recomputed and found correct

Minutes 26. Fields: 9 replaced + 10 generalized = 19, each with one row in 4B; 3 out; 5 kept; 27 phrases, 30 buttons (Meg x3, David x2 share a key). $420,000 + $1,090,000 + $210,000 = $1,720,000; / $2,446,000 = 70.3%. $1,150,000 = $1,090,000 + $60,000; $1,780,000 / $2,446,000 = 72.8%. Calendar: 9 March 2027 is a Tuesday; + 72 h = Friday 12 March 2:00 pm; 2:00 pm to 9:00 am = 19 h; 10 March + 30 days = Friday 9 April; option A 9 March + 30 = Thursday 8 April; option C 12 March + 30 = Sunday 11 April; c1's "Sat 13 Mar" = 10 March + 72 h. Check log 14 rows, none flagged. Note 59 words (label excluded), vendor paragraph 174. Tier costs: 2,700 and 2,200 tokens give $0.0014 / $0.0274 / $0.0548, shown as about $0.001 / $0.027 / $0.055. Input estimate: 489 + 561 + 429 = 1,479 words / 0.555 = 2,665 tokens. Document 4A contains none of 20 identifier strings searched; "Chicago" remains, as the page says.

## To verify (not corrected from memory)

Regulatory, with the year each claims:
- "Regulation S-P requires a service provider to notify the firm within 72 hours of becoming aware of a breach." (2024 amendments; chip M, `reg-sp-compliance`, FACTS retrieved 2026-10-11 from snippets, sec.gov unreachable at build.)
- "notice as soon as practicable, and no later than 30 days after the firm becomes aware" of unauthorized access to or use of customer information. (2024 amendments.)
- "Compliance by 3 December 2025 for larger entities and 3 June 2026 for smaller entities." (Pack C.)
- "The rule imposes no SEC notification and no 24-hour clock for telling a chief compliance officer." (Two negatives; FACTS says they rest on absence in the primary text.)
- "The rule runs the vendor's clock from the vendor's own awareness" and "Each clock runs from its holder's own awareness."
- "A contract also makes the vendor your firm's service provider" (2a reveal; a legal characterization with only the Anthropic terms chip beside it).
- Whether a pseudonymized file is "customer information" that triggers notice: the page leaves it open; confirm that leaving it open is right.
- Illinois: "the statute asks for notice in the most expedient time possible and without unreasonable delay, and for notice to the Attorney General when more than 500 Illinois residents are affected" (815 ILCS 530/10; chip H; no year or retrieval date stated).
- CFP Board, Generative AI Ethics Guide (February 2025): "pseudonyms, and confidential information removed, before upload".

Vendor terms and prices, year 2026:
- Anthropic Commercial Terms, Section B: "Anthropic may not train models on Customer Content from the Services"; "The Customer is the organisation that signs". (Retrieved 2026-10-27.)
- Data Processing Addendum (dated 2025-02-24): "written breach notice within 48 hours"; "an audit report on request".
- Claude plans: Free $0; Pro $20 or $17 annual; Team Standard $25 ($20 annual); Team Premium $125 ($100 annual); Enterprise $20 a seat billed annually plus usage; and the retired "Max 5x $100, Max 20x $200" (C4-01).
- Personal plans: "de-identified data may be kept up to 5 years" with the training setting on; "a deleted chat leaves within 30 days" with it off; the default state (C4-02).
- ChatGPT: consumer content may train unless "Improve the model for everyone" is off; Business, Enterprise, Edu and API not used for training by default.
- Google: AI Plus $4.99, Pro $19.99, Ultra $99.99 (5x) or $199.99 (20x) a month; Gemini Apps Activity on by default, 18-month auto-delete, 72 hours with it off; Workspace prompts not used for training and not human-reviewed.
- Model and API prices as in P1-case-3 (same chips, same values).

Tax and retirement-income figures: none outside the CASE fence; the page body carries household balances only.

## Interaction inventory

No `data-tier` attribute on this page.

| Section id | Title | Tier | Task | Component | Produce before reveal | Reveal shows the gap | ICAP |
|---|---|---|---|---|---|---|---|
| `brief` | The Coles Before Their Annual Review | none | none (opens the case-facts window) | none | no | no | Passive |
| `commit` | Mark the Note, Pick the Plan, Name the Clock | none | `t-case`: 1a hotspot marking of 27 phrases; 1b, 2a, 3a, 3b single choice; 2b four-row matrix | prediction-commit with hotspot, votes and matrix; one commit button, or a skip that locks everything | yes (commit disabled until at least 1 mark and 8 answers) | yes (per-phrase found, missed or over-marked with three counts; per-question "right" or "not this time") | Active (selection only; no free text) |
| `deliverable` | The File, the Key, the Decision and the Timeline | none | none (print, open details) | none | no | no | Passive |
| `built` | The Prompts, the Model, the Checks and the Failure | none | none (seven copy buttons, two details) | none | no | no | Passive |
| `check` | Where Does the Key Live? | none | `t-check` | commit-first-mcq, one item, four options, one attempt | yes | yes (the picked option's reason, then the right one) | Active |
| `next` | On to Session 4 | none | none | none | no | no | Passive |

Sections with zero commit-then-reveal tasks: `brief`, `deliverable`, `built`, `next`. Two `data-task` roots in total.

## Not checked

Print layout. Keyboard and screen-reader paths. The CASE fence's content beyond the hash check. Whether the documents are verbatim captures. The live text of any cited vendor or regulator page (no network research in this phase). Whether `session-4#sCase` carries the same reveal table and the same plan names.
