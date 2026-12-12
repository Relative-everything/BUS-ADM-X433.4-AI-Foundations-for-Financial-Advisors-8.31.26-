# Semester overhaul: strategy and change map

Written 2026-12-07 from the 17 files in `findings/`. Phase 1 found 16 S1, 129 S2 and 165 S3
across 12 pages. Phase 2 re-read 43 of 50 FACTS records: 30 held, 12 moved, 3 could not be
confirmed (hosts since allowed). Verdicts: **keep**, **correct** (facts, defects, wording),
**rewrite** (same job, new content), **replace**, **move** (core and appendix swap).
Rows marked **[ask]** change what is taught and wait on the instructor; everything else proceeds.

## 1. What the course is, and what stays

The arc holds and is not re-cut: 0.1 the tool in your own account; 1 why a model predicts, what
tiers cost, what never goes in; 2 specifying work and checking citations; 3 grounding, meetings
and the record; 4 rules, data, attacks, the audit trail; 5 maintenance when the model changes,
and the final project. The declared spiral (why it happens, how often, what it costs) stays.
Cole v5 stays. Core stays about 60 (Session 5 about 45).

What moved under the course since August, in order of consequence for an adviser:

1. **Assistants now act.** Chat and agent surfaces merged; a vendor plugin for advisers stages CRM writes for approval. The unit of work is a delegated task with approval points, not a drafted paragraph.
2. **Prompt injection is the first-order risk** once the assistant reads mail, pages and client documents and can act.
3. **Old prompt habits now cost quality** (shouted emphasis, absolute rules, reasoning scripts). Vendors say: outcome, reason, what counts as done.
4. **Effort is the user's dial; temperature is not** on current flagship models.
5. **Cost per task diverged from price per token** by about tenfold between models on one price sheet.
6. **Regulators moved**: FINRA's 2027 oversight report (7 December 2026), a vendor usage policy naming finance high-risk, Colorado's 1 January 2027 date, note-taker recordkeeping still open.

## 2. Cross-cutting changes (every page, no instructor decision needed)

| # | Change | Where the fix lives |
|---|---|---|
| X1 | Volatile facts refreshed; 12 moved records rewritten; old values into `retired_values` | `facts/FACTS.json`, then regenerate |
| X2 | Versioned model and plan names in prose become tier-generic or carry a `data-fact` chip | each page |
| X3 | Case-map SVG text unreadable at 390 px (4 to 6 px) on all 12 pages; legend says arrows where there are none | `scripts/case-flowchart.html`, `build-case.mjs` |
| X4 | Outline credit disagrees with the page's own gates; "Reading only" labels on sections that have tasks | `scripts/build-outline.mjs`, `outline-commits.json` |
| X5 | Hub links are directory hrefs (break from a folder or thumb drive, PEDAGOGY 1.8); lessons have no link back to the hub | `index.html`, lesson top bars |
| X6 | Appendix back-links and gold links missing on Sessions 4 and 5 | `build-appendix.mjs` or page markup |
| X7 | Terms: 19 to 35 new terms a page against about 12; glossary card missing on Sessions 4, 5 and the cases | per page, inside existing minutes |
| X8 | Hand-typed read dates that disagree with the generated footer | generate from FACTS `retrieved` |
| X9 | Break is 15 minutes on Sessions 3 and 4 and 10 in the notes (PEDAGOGY 4 says 10) | pages follow section 4 |
| X10 | `README.md` describes a top-bar Case link and footer sources removed on 2026-11-29; `CLAUDE.md` says Meridian is not applied (it is, on 13 pages) | both files |
| X11 | Chips that show a different confidence from their footer entry; `applies_to` lists missing pages | `readings.json`, FACTS |

## 3. Session maps

### Session 0.1 (self-paced, 57 min)

| Section | Verdict | Change |
|---|---|---|
| s0 What you need | correct | Plan table: Max $100, Ultra $200 (S1). Task 3 reveal contradicts its intro (S1). Task 2 readout compares ticks with the plan chosen in Task 1. Define usage credits. |
| s1 to s6 | rewrite | In six of nine predictions the paragraph above states the answer. Reorder: question first, teaching sentence into the reveal. Vary the widget: eight consecutive sections use one component. |
| s1 Model picker | correct | Add the effort menu as a named control. |
| s5 Connectors, s6 Skills | correct | Click path moved (Customize became Plugins); one sentence on why "look, do not connect"; skill description rule. Path needs a live-account check by the instructor. |
| s8 Memory | correct | Where memory is managed; deleting a chat does not delete what was remembered. |
| s9 Baseline | correct | Lock the guess before the measurement; draw the gap; say the timed task adds its own length. |
| s10 Vocabulary | rewrite | Scope the card to this page's twelve terms. |
| s11 Close | correct | A commit-then-reveal readiness check replaces the tick list. |

### Session 1 (core 60)

| Section | Tier | Verdict | Change |
|---|---|---|---|
| s1, sCase | core | correct | Deliverable says Ruth's savings are not in file; the case holds them. Beneficiary "miss" **[ask]**. |
| s2 Candidate rankings | core | keep | |
| s3 N-grams, s5 Tokens, s6 Embeddings | apx | correct | A3 quiz cannot complete after one wrong answer (S1). |
| s7 Transformer task | apx | correct | A4 shows an invalid parenthesis as valid (S1). |
| s4 Fitting by hand | apx | correct | Default form cannot reach its stated target (S1). |
| s8 Nine controls | apx | rewrite | Temperature is refused by current flagship models. Reframe as "what the API exposes and what the app no longer does"; the live panel must not send a rejected value. Console fence, paired with Session 4. |
| s9 Same question three times | core | correct | Scoring table contradicts its verdict (S1). |
| s10 Tiers and leaderboards | apx | replace | Zero tasks today. New A7 scatter from December data; a prediction before it (which model is dominated); "ten evaluations" is 9; three boards now disagree at the top, which becomes the teaching point. Other-vendor rows refreshed. |
| s11 Annual cost, s12 Tier for six tasks | apx | rewrite | s12 becomes tier and effort for six tasks. |
| s13 What never goes in | core | keep | |
| s14 FINRA rules | apx | correct | Cite the 2027 oversight report; agent risk list. |
| s14b Account build, s14c Disclosure | core | correct | Click path; the usage-policy disclosure duty as a checkable fact for the discussion's complication step. |
| s15 Closing check | core | keep | |

### Session 2 (core 63)

| Section | Tier | Verdict | Change |
|---|---|---|---|
| s0 bridge, sCase | core | correct | Age-73 cohort printed "1951 to 1959" against the page's own log "1951 to 1958" (S1): verify the regulation text, then fix the pack and re-run two captures. |
| s1, s2 Probabilities, Laplace | apx | correct | Laplace panel prints raw markup (S1). |
| s6, s6b P.T.C.F | apx, core | rewrite | Keep the frame. Add "done" as a checkable element; replace the prompt-length note with "what to delete from an old template". s6b gets a real commit (it has none). |
| s3 Temperature, s4 Sampling failure, sZ shots | apx | correct | Label as API-level background. |
| s9 Seven steps and the delegation line | core | rewrite | The line is now drawn for a tool that acts: which steps it may take, which wait for approval. |
| sDel Delegation brief | apx to core **[ask]** | move | Rewritten as an agent assignment: result, reader, constraints, done, approval points, reading the report. |
| s8 Interview rewrite | core to apx **[ask]** | move | Pays for sDel. Its panel is broken today (S1: reveals and ticks in one click). |
| s5 Cost per task | apx | replace | New B8 chart: two models on one price sheet cost $1.01 and $10.02 a task. Caption and three findings rewritten from the data. |
| s10 Citation failures | core | rewrite | Keep the four checks. Pair the 2023 to 2024 legal base rates with 2026 deep-research evidence, labelled preprint: links resolve, support often does not. |
| s7, s11 Triage, audits | apx | correct | Build the test before the template. |
| s12d Discussion, s12 Project | core | keep | |

### Session 3 (core 61)

| Section | Tier | Verdict | Change |
|---|---|---|---|
| s1, sCase | core | correct | Word counts that do not reproduce; lesson prints a withheld phrase before the reveal. |
| s2 Meaning space | apx | rewrite | The demo is a word-overlap ranker presented as embeddings: say so and make the contrast the lesson. A typed question inherits a preset's verdict (S1). |
| s4, s6 Retrieval, grounding | core | correct | One sentence: a retrieved document can carry instructions. |
| sRag, sPrep, s7, s9 | apx | correct | "Context engineering" as one vocabulary entry. |
| s10 Note-taker | core | correct | Shares refreshed (about 43% adoption; the 18% is misattributed in FACTS). |
| s11 Adoption against satisfaction | apx | replace | Slopegraph ranks have no FACTS record. Rebuild from the T3 2026 and Kitces figures read this run. |
| sOff Client review in your files | core | rewrite | Section 04's summary carries two facts the page says never enter a tool, and section 05 says paste it into Claude. Use the pseudonymized version and say why. Adviser-plugin pattern **[ask]**. |
| s12 Consent, sPol Written policy | apx | rewrite | Note-taker output as a record is an open question at FINRA (Notices 25-07, 26-14); teach it as open. |
| s13, s15, s16 | apx, core | keep | |

### Session 4 (core 60)

| Section | Tier | Verdict | Change |
|---|---|---|---|
| s0, sCase | core | correct | Plan table (S1 on Case 4); training default stated three ways. |
| s1 Which rules bind you | core | rewrite | Add the vendor usage policy (finance high-risk: licensed review, disclosure) and the FINRA 2027 report; Colorado effective 1 January 2027. |
| s2 What counts as client data | core | correct | Redaction meter says nothing identifies her while employer and age remain (S1). |
| sRSP Two clocks | core | correct | Wording to the rule: the 30 days run from awareness that access occurred or is reasonably likely; the 72 hours is a duty the firm's policies place on the service provider. |
| s5 Attacks | apx to core **[ask]** | move, rewrite | Prompt injection against an assistant that reads and acts; approval modes; the vendor's own "risk is not zero". |
| s7 Examiner's record, sD Discussion, s9 Policy | core | correct | Seed box misreads a tied poll. |
| s3, s4, s6, sWS, sAud, sW1, sW2, sCR | apx | correct | Vendor table refreshed from pages now reachable; D4 figures and attributions; three sections get a commit task. |

### Session 5 (core 45)

| Section | Tier | Verdict | Change |
|---|---|---|---|
| s0, sCase | core | rewrite | The retirement the case anticipated has happened. Tense, check option D (rollback is now impossible, not delayed), and a second live example: OpenAI retirements that fall inside the term. |
| s1 The model will retire | core | replace | Timeline rebuilt from FACTS, with a stated as-of date in place of "Today"; statuses from the deprecations page; all 22 rows sourced or removed. |
| sE2, sE6 | apx | rewrite | Test set first; the log gains a memory review. |
| s6 New tools, sLib | apx | rewrite | The four questions applied to adviser plugins, first-party note-takers and client-linked finance tools; skills as a shared format. |
| s2, s3, s4, sE1, sE3, sE4, s5, s7, sE5 | mixed | correct | Wrong Session 4 references; package names a model in core and "no model named" in the appendix. |

### Cases and hub

| Page | Change |
|---|---|
| Case 1 | Subtitle gives away the prediction; about 25 undefined terms; beneficiary **[ask]**. |
| Case 2 | Cohort error (with Session 2); two log rows marked verified with the primary unread; lock accepts an empty reason. |
| Case 3 | Word counts; one turn reference. |
| Case 4 | Plan table; "first annual review is next" contradicts Case 3; one capture unlabelled. |
| Case 5 | Six future-tense sentences; skip does not lock the commit; a task instruction the deliverable does not follow. |
| All cases | Four of six sections have no commit task. One added per page in "how it was built" (predict the failure caught). |
| Hub | Links, cards that describe hidden appendix material, the Session 4 card's placeholder. |

## 4. Core arithmetic for the proposed moves

| Session | Core now | In | Out | Core after |
|---|---|---|---|---|
| 2 | 63 | sDel 8 | s8 5; s9 trimmed 3 | 63 |
| 4 | 60 | s5 6 | s1 and s2 merged, 10 to 6; s9 trimmed 2 | 60 |

No other session's core changes length. Term budgets are met by defining in place and moving
appendix-only terms to appendix glossary rows.

## 5. Instructor checkpoint (four questions)

1. Session 2: delegation brief into core, interview rewrite out.
2. Session 4: prompt injection into core, paid for by merging s1 and s2.
3. How to carry vendor adviser plugins: a named pattern in Sessions 3 and 5, a core walkthrough, or not at all (R13 bars a vendor session).
4. Case 1: CASE.md and PEDAGOGY 5.7 say the intake summary misses the stale beneficiary; the captured summary lists it as open. Change the case text, or re-capture a summary that misses it.

## 6. Verify before any page states it (PEDAGOGY 1.3)

The age-73 cohort boundary; the 24% bracket room ($162,680 against $166,780 by the case's own
ordinary income); EU AI Act Article 50 transition; the CFP Board guide; the portability late
election; API retention wording (two Anthropic pages differ); the Advisor360 3%; a current
Charlotin count; the Arena top ten (403 to automated reads, needs a browser).
