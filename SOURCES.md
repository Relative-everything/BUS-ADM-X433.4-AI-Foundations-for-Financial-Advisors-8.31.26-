# SOURCES.md — one record per work

**Hand-edited. This file is the source of truth for every citation in the
corpus, and it is not scraped** (D8). `scripts/build-sources.mjs` parses it,
`scripts/inject-sources.mjs` writes the footer of every lesson from it, and
`scripts/verify-sources.mjs` reports three failures: **no sentinels**, **block was hand-edited**,
**stale against the current build**.

**One record per work, not per citation.** A work cited by four lessons has one
record here and four `used_for` lines. Before this file existed, `src-wolfram`
carried four incompatible citations of the same essay across four lessons: two
date formats, two title capitalisations, the publication name in two of four,
`<b>` against `<em>` with the anchor nested differently, and a confidence chip in
two. That is the defect this file exists to make impossible.

## What is hand-edited here and what is derived

| Hand-edited here | Derived by the generator, never typed |
|---|---|
| identity: `title`, `author`, `publisher`, `link`, `published`, `retrieved` | `total_references` |
| `confidence`, `kind`, `scope` | `cited_by[]`: lesson, section, chip count |
| live-data fields: `moving_target`, `figure_class`, `index_version`, `recheck_before` | the rendered footer entry in each lesson |
| `used_for.<lesson>`, one clause per citing lesson | `BIBLIOGRAPHY.md`, `DATA-PULL.md` |

**A count that a table also computes is never typed here.** Phase 1 found three
hand-edited counts silently out of sync with their tables and Phase 2 found nine
copies of the minute figures. `total_references` is the same failure waiting to
happen, so it does not exist as a field.

## `kind`, and how it wires to A15 by construction

`kind` is the single classification field. **Three of its values are exactly
A15's `data-nochip` enumeration**, and the generator emits `data-nochip="<kind>"`
for those three and for no others. `build-sources.mjs` asserts that its
chip-exempt set equals the checker's, so the two cannot drift apart:

| `kind` | Meaning | Chip? |
|---|---|---|
| `evidence` | evidences a claim the page makes | **required** |
| `assigned_reading` | assigned to students; also evidences claims | **required** |
| `authority` | cited descriptively, travelling with the case, evidencing no page claim | **exempt** (`data-nochip="authority"`) |
| `background` | named for the reader; no page claim rests on it | **exempt** (`data-nochip="background"`) |
| `fabricated` | **labelled exercise material that does not exist** | **exempt, and MUST NEVER carry one** |
| `case` | the declared-synthetic course anchor | chips case content only |

> **`fabricated` is not a convenience class.** `src-kessler` and `src-hallowell`
> are citations invented on purpose so students can fail to catch them. **A
> confidence chip asserts that a claim is evidenced, and the entire point of
> these two is that it is not.** Both are disclosed on the page and neither uses
> `disclose_on_page` to do it: `renderEntry()` emits **"Not a real source."** off
> `kind: fabricated`, ahead of the citation rather than after it, followed by
> "was invented for" and the lesson's `used_for` clause, and sorts the entry after
> every real source (until 2026-09-25 it read "Does not exist. … Used for:
> exercise material in …"). So a fabricated record's `used_for` clause is a
> reader-facing phrase that completes that sentence. Both also carry a
> hand-written label at their point of use. **Both are therefore
> `disclose_on_page: false`.** The flag makes the renderer print the record's
> `scope` verbatim, and their `scope` is written to the maintainer — it ends in
> an instruction in capitals about chips. That belongs in this register and not
> in a footer a student reads. `src-case`, the old family file, was the one record the
> flag was for; it left with that file on 2026-12-28, and the flag stays for the next one.

---

## The eight canonical arbitrations

**Eight keys were cited by more than one lesson with materially different text,
not the seven carried into this task.** Each is resolved to one record below;
the arbitration and what was given up are recorded here rather than in a commit
message, because a reader comparing a lesson against its old footer needs to
find the reason.

| Key | Lessons | What differed | Canonical form, and why |
|---|---|---|---|
| `src-wolfram` | 1, 2, 3, 4 | two date formats (`14 February` / `February 14`), two title capitalisations, publisher named in 2 of 4, `<b>` vs `<em>`, anchor nested differently, confidence chip in 2 | **session-2's identity, session-1's completeness.** Author-date-title-publisher, sentence case for the title as the essay itself sets it, publisher named. The four `used_for` clauses are all kept: they name genuinely different sections of one essay |
| `src-aa` | 1, 2, 4 | **three different index versions and three different dates**: unversioned "as of 28 July 2026"; `v4.1.1` "retrieved August 2026"; `v4.1` "13 August 2026" | **NOT arbitrated. Recorded as a divergence and escalated to `DATA-PULL.md`.** A later version string carrying earlier data is not a formatting difference, it is a data-integrity finding. See `DATA-PULL.md` PULL-001 to PULL-003 |
| `src-case` | 1, 2, 3, 4 | four descriptions of the same synthetic household, three with a chip and one without | **session-3's, which is the fullest** and names what the case actually supplies. The others said less about the same thing. *Record removed 2026-12-28 with the family file.* |
| `src-finra2409` | 1, 3, 4 | link present in 2 of 3; `Used for:` present in 2 of 3; session-3 gives the issue date and the others do not | **session-3's date, session-1's link and scope.** No field was dropped: the union is well defined because none of the three contradicts another |
| `src-magesh` | 2, 3, 4 | volume and page in 2 of 3; title capitalisation differs; session-4 alone gives `Used for:` | **session-3's bibliographic precision** (`22(2), 216`), session-4's `used_for`. Title in the journal's own capitalisation |
| `src-pricing` | 1, 2 | `retrieved 28 July 2026` against `retrieved August 2026` | **`2026-07-28`, the specific date.** "August 2026" is not a retrieval date, it is a month. The divergence is itself a `DATA-PULL.md` entry: two retrievals of a moving target under one key |
| `src-regsp` | 3, 4 | session-3's entry was **added in Part 1** and carries a not-verified caveat; session-4's asserts both compliance dates at H | **session-4's identity, and BOTH `used_for` clauses kept verbatim** including session-3's caveat. The caveat is a per-lesson statement about verification, not a property of the rule |
| `src-secpri` | 3, 4 | session-4 gives the release date and `Used for:`; session-3 gives neither | **session-4's, which is a superset** |

> **Only `src-aa` was refused.** The other seven differed in form, and a form
> difference has a right answer. `src-aa`'s three records differ in **what they
> say the data is** — and Phase 1 measured that session-2's `v4.1.1` figures are
> *identical* to session-1's unversioned ones while session-4's earlier `v4.1`
> differs from both on every shared model. **The version string is not tracking
> the data.** Picking one would publish that defect behind a tidier label, so it
> is carried as a divergence and `DATA-PULL.md` records all three retrievals.

---

# The records

## src-wolfram

```source
title:          What is ChatGPT doing … and why does it work?
author:         Wolfram, S.
publisher:      Stephen Wolfram Writings
link:           https://writings.stephenwolfram.com/2023/02/what-is-chatgpt-doing-and-why-does-it-work/
published:      2023-02-14
last_retrieved: 2026-12-07
last_verified:  2026-08-23
retrieval_note: Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: the essay page answered a plain fetch by the registry pass once the host was allowed (HTTP 200): title, "February 14, 2023" and the section list ("It's Just Adding One Word at a Time" onward) match the record. Audit 2026-12-08 (semester overhaul, Chrome read, browser-read-results A23): the essay text was compared against the pages' quotations; Session 3 Appendix C4 misquoted one sentence, which reads "It can "integrate" it only if it's basically riding in a fairly simple way on top of the framework it already has." The page now carries that wording.
verified_by:    EDITORIAL.md, "Seventeen names. Instructor-verified." — the locked 17 section names of this essay, entered 2026-08-23 in commit bd8f458 and enforced by A11. Enumerating the seventeen section names requires having opened the essay.
confidence:     H
kind:           assigned_reading
moving_target:  false
scope:          The mechanism of next-token prediction, the temperature passage, tokenisation and the GPT-2 token values, embeddings and vector lengths, the parenthesis-counting limit, and the brain-scale comparison. A February 2023 essay describing a 2020-era model; three of its structural claims are stale and session-4 Appendix D5 is about exactly that.
used_for.session-1: next-token prediction, the temperature passage, tokens and the GPT-2 token values, embeddings and vector lengths, the parenthesis-counting limit, and the brain-scale comparison; also the assigned reading sections on the reading card
used_for.session-2:the temperature passage in "It's Just Adding One Word at a Time" (section 00 and Appendix B4) and the parenthesis-language discussion; also the assigned reading sections on the reading card
used_for.session-3: assigned reading; "The Concept of Embeddings" and "Meaning Space and Semantic Laws of Motion" in Appendix C1 (the definition, the five-billion-word construction, the 768 and 12,288 lengths, alligator and crocodile); "Beyond Basic Training" in Appendix C4 (the tell-it-once observation and its limit); also the assigned reading sections on the reading card
used_for.session-4: the temperature passage in "It's Just Adding One Word at a Time" and the one-pass, no-loops description of the model (Appendix D5); also the assigned reading section on the reading card
used_for.session-5: the temperature passage in "It's Just Adding One Word at a Time", behind the sampled-differently failure type (Appendix E1); also named on the reading card as a reading to keep
used_for.session-0.1: the Session 1 reading card (the assigned sections)
last_retrieved.session-3: 2026-12-08
```

## src-aa

```source
title:          Artificial Analysis Intelligence Index and cost-per-task figures
author:         Artificial Analysis
publisher:      Artificial Analysis
link:           https://artificialanalysis.ai/models
published:      not applicable
last_retrieved: 2026-08-13
last_verified:
retrieval_note: PULL-002 (session-2) carries a PARTIAL DATE, "2026-08". A month cannot be ordered against a day, which is where this record's version incoherence hid. The ordering rule now reports every partial date as a precondition failure AND orders it at its earliest possible day, so the v4.1.1 -> v4.1 regression against PULL-003 still fires. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Index versions v4.1, v4.1.1, v4.2 and v4.3 each have a dated announcement article on artificialanalysis.ai; each pull should cite the matching article so the version divergence is anchored. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) leaderboard and /models read in full. None of the models in the July and August pulls is on the board; the index is v5.0.2 and cost per task is on a different scale. The December rows are FACTS aa-frontier-scatter-2026-12 and aa-cost-frontier-2026-12; the pulls below stay as the record of what the pages plot. 2026-12-09: Session 1 no longer cites this record; its Appendix A7 chart was rebuilt on the December leaderboard read (src-aa-leaderboard, FACTS aa-frontier-scatter-2026-12). Audit 2026-12-09 (overhaul Pass D): Session 2 Appendix B8 was rebuilt on the December 2026 leaderboard read (FACTS aa-cost-frontier-2026-12, chipped to src-aa-leaderboard), so the session-2 pull of this record (PULL-002, index v4.1.1, the August lineup) is retired from the page and its per-lesson lines are removed here.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   benchmark_index
index_version:  divergent, see the three pulls below
recheck_before: every teaching of session-1 Appendix A7, session-2 Appendix B8 and session-4 Appendix D5
scope:          A live leaderboard of capability index scores and cost per index task. Every figure drawn from it is a moving target and none of them is stable between terms.
used_for.session-4: benchmarks now reporting output tokens per task (Appendix D5)
last_retrieved.session-4: 2026-08-13
index_version.session-4: v4.1
figures.session-4: none typed since 2026-09-25; the frontier and divergence charts left the page with the rebuild
```

## src-magesh

```source
title:          Hallucination-free? Assessing the reliability of leading AI legal research tools
author:         Magesh, V., Surani, F., Dahl, M., Suzgun, M., Manning, C. D., & Ho, D. E.
publisher:      Journal of Empirical Legal Studies, 22(2), 216-242
link:           https://onlinelibrary.wiley.com/doi/10.1111/jels.12413
published:      2025
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Published 23 April 2025, doi 10.1111/jels.12413 (preprint arXiv:2405.20362); RegLab page reglab.stanford.edu/publications/hallucination-free-assessing-the-reliability-of-leading-ai-legal-research-tools kept as the secondary. More than 200 queries, May 2024, and the 17 to 33 percent rates are confirmed; the 43 percent GPT-4 figure appears only in secondary posts (GAP, see register). Audit 2026-11-14: the arXiv preprint (2405.20362, PDF fetched and read) carries the figure in Figure 4, hallucinated responses Lexis 17%, Westlaw 33%, Practical Law 17%, GPT-4 43%, with GPT-4 accurate on 49%; the 43 percent GAP is closed against the preprint. The JELS page itself was not fetched, so last_retrieved does not move. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: (semester overhaul, Phase 2 research) the arXiv version (2405.20362) was read: "each hallucinate between 17% and 33% of the time"; the journal page at the record link was not opened. Audit 2026-12-08 (browser read A25): the journal page was read. "Volume22, Issue2 June 2025 Pages 216-242"; the tools "each hallucinate between 17% and 33% of the time"; "the sample size of 202 queries"; queries on Lexis+ AI, Ask Practical Law AI and GPT-4 "were run between March 22 and April 22, 2024", on Westlaw AI-AR "between May 23–27, 2024". The 43% GPT-4 figure is in a figure, not the text. So "tested May 2024" is true of Westlaw only; Session 2 now says March to May 2024. Audit 2026-12-08 (semester overhaul, Chrome read of the journal article, browser-read-results A25 and B15): issue line "Volume22, Issue2 June 2025 Pages 216-242"; "each hallucinate between 17% and 33% of the time"; "the sample size of 202 queries"; Lexis+ AI, Ask Practical Law AI and GPT-4 "were run between March 22 and April 22, 2024" and "Queries on Westlaw's AI-AR system were run between May 23–27, 2024", so "tested May 2024" was true of Westlaw only and Session 3 now says March to May 2024. The 43% GPT-4 rate is in a figure and not in the article text; the page says so.
confidence:     H
kind:           evidence
moving_target:  false
scope:          Over 200 preregistered legal queries, expert hand-scored, against Lexis+ AI, Westlaw AI-Assisted Research and GPT-4. Lexis+ AI, Ask Practical Law AI and GPT-4 were run between 22 March and 22 April 2024 and Westlaw AI-Assisted Research between 23 and 27 May 2024: a historical fixture. The measured rates belong to the tools as they were on that date and must never be "updated".
used_for.session-2: the 17% to 33% hallucination range for legal research products on 202 queries run in March to May 2024 (section 05)
used_for.session-3: the 17% to 33% range for the grounded legal tools and the 43% GPT-4 rate read from the article's figure, each counting answers that were incorrect or that cited a source which did not support them (section 03 and Appendix C2), and the claim that the tools made statements their cited sources did not support (section 06)
used_for.session-4: the 17%, 33% and 43% per-question error rates behind the 100-memo simulation (Appendix D4)
used_for.session-5: the wrong-passage and unsupported-citation failure types (Appendix E1)
last_retrieved.session-2: 2026-12-08
last_retrieved.session-3: 2026-12-08
```

## src-openai-pricing

```source
title:          API pricing
author:         OpenAI
publisher:      OpenAI Platform
link:           https://developers.openai.com/api/docs/pricing
published:      not applicable
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: The GPT-5.6 Sol, Terra and Luna rates in session-2 Appendix B8 entered the repository with the 2026-08 pull and no retrieval was recorded for them. openai.com was egress-blocked on 2026-09-12 when this record was written, so the rates are carried at M until the DW-081 re-pull records a retrieval. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): unreachable. The pricing page now lives on developers.openai.com (returned by search 2026-10-27); the Sol, Terra and Luna rates have changed since the August pull; re-pull from the model pages before teaching. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) pricing page read in full. MOVED: GPT-5.6 Sol $5 / $30, Terra $2 / $12, Luna $0.20 / $1.20, now behind the All models toggle; the flagship rows are GPT-6.2 Astra $8 / $40, GPT-6.2 Sol $2 / $10, GPT-6.1 Terra $1 / $5 and GPT-6 Luna $0.10 / $0.50 (FACTS openai-api-rates-gpt-5-6 and openai-api-lineup-and-rates). last_retrieved is not written because Session 2 still carries the August rates. Audit 2026-12-09 (overhaul Pass D): the GPT-5.6 rates left Session 2 with the Appendix B8 rebuild; the OpenAI token prices now shown there are the ones Artificial Analysis records beside each row (FACTS aa-cost-frontier-2026-12).
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   price
recheck_before: every teaching of session-2 Appendix B8
scope:          Per-token input and output rates for the GPT-5.6 Sol, Terra and Luna tiers, as carried in session-2's MODELS array.
```

## src-pricing

```source
title:          Pricing
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/about-claude/pricing
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Fetched in full 2026-08-25 for Phase 3.5, and again in full 2026-09-13 for the session-2 retrieval bridge; the table is unchanged for Sonnet 5, Opus 5 and Fable 5, and the FAQ gives the rule of thumb of one token to about 0.75 words. PULL-002 (session-2) carried a PARTIAL DATE, "2026-08", until the 2026-09-13 pull replaced it. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-14 (fetched in full): Claude Fable 5.2 and Claude Mythos 5.2 added at $8 / $40 with a 0.025x cache read; Fable 5.1, Opus 5.5, Sonnet 5.5 and both Haiku 5.5 tiers unchanged. The Session 1 tier table, cost ladder and Session 2 estimator moved to Fable 5.2 the same day, and the Session 1 document pass now prices its 108,000-token prompt at the Haiku 5.5 over-100K rate the page states. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) pricing page read in full; every figure this record supports is unchanged (FACTS claude-api-price-*, claude-output-input-ratio, claude-cache-and-batch-pricing, claude-tokenizer-4-7). The per-lesson pulls keep the dates their figures were typed.
content_changed: 2026-08-25. The page now states that Sonnet 5's $2 / $10 introductory pricing "is now the standard price" and that "the previously scheduled increase to $3/$15 per million input/output tokens on September 1, 2026 will not occur". The 2026-07-28 pull recorded the increase as scheduled. DEPENDENT LESSON ELEMENTS, RESOLVED 2026-08-25 in Phase 3.6: session-1 Appendix A7's second Sonnet 5 table row and its "rises 50% tomorrow" note both carried the cancelled rise and are gone; the surviving row states $2 / $10 / $0.20 with no date on it. Three script arrays carried the same cancelled figure and were corrected with it — TIERS (Appendix A2 cost boxes), PATHS (Appendix A8 practice cost) and DPT (Appendix A8 document pass), the last two of which also printed the label "Sonnet 5 (from 1 Sep)" on screen. session-2 Appendix B8's "Sonnet 5 lists at $2 in / $10 out per million tokens" was UNAFFECTED and is the standing price. Phase 3.5 flagged rather than resolved; Phase 3.6 resolved on instruction.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   price
recheck_before: every teaching of session-1 Appendix A2, Appendix A7 and Appendix A8
scope:          Per-token input and output rates by model, cache-hit and batch discounts.
used_for.session-1: per-token rates for the four current Claude models, the five-to-one output-to-input price ratio, cache and batch discounts, and the document-pass arithmetic
used_for.session-2: the published Sonnet 5.5, Opus 5.5 and Fable 5.2 input and output rates behind the cost estimator in Appendix B8
last_retrieved.session-1: 2026-11-14
figures.session-1: per-token input and output rates for Haiku 5.5 (tiered at 100K tokens), Sonnet 5.5, Opus 5.5 and Fable 5.2 ($8 in, $40 out); output at five times input on every listed model; cache-read multipliers (0.1x default, 0.05x Opus 5.5 and Sonnet 5.5, 0.025x Fable 5.2), cache-write multipliers and the 50% Batch API discount; all from FACTS claude-api-price-* , claude-output-input-ratio and claude-cache-and-batch-pricing, read in full 2026-10-11
last_retrieved.session-2: 2026-11-14
figures.session-2: the Sonnet 5.5, Opus 5.5 and Fable 5.2 input and output rates in the Appendix B8 cost estimator, $2 / $10, $4 / $20 and $8 / $40 per million tokens (FACTS claude-api-price-sonnet-5-5, claude-api-price-opus-5-5 and claude-api-price-fable-5-2; the estimator moved to Fable 5.2 on the 2026-11-14 full read)
used_for.session-4: the per-million-token API price of the smallest Claude model, $0.10 in and $0.50 out for a prompt up to 100K tokens, on the firm tag of the ladder (Appendix D2) and in the cost line under the live API box
last_retrieved.session-4: 2026-10-11
figures.session-4: input $0.10 and output $0.50 per million tokens for prompts up to 100K tokens, output at five times input (FACTS claude-api-price-haiku-5-5 and claude-output-input-ratio, read in full 2026-10-11)
```

## src-context-windows

```source
title:          Context windows
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/build-with-claude/context-windows
published:      not applicable
last_retrieved: 2026-12-25
last_verified:
retrieval_note: Pass I, 2026-12-11: Session 2's bridge no longer cites this record; Appendix B4 rests on the definition read on 2026-12-07 (FACTS context-window-definition: "the system prompt, every message and document in the request, tool definitions"), so the session-2 retrieval date is that read. Fetched in full 2026-09-13 for the session-2 retrieval bridge. Three sentences carry the lesson's claims. On contents, everything in the request counts toward the context window, the system prompt, every message including tool results, images and documents, and the tool definitions. On accumulation, each turn's input phase contains all previous conversation history plus the current user message, and previous turns are preserved completely. On degradation, as token count grows, accuracy and recall degrade, a phenomenon the page names context rot. The page adds that chat interfaces such as claude.ai can manage the window on a rolling first-in, first-out basis. Merged on 2026-10-27 with src-anthropic-context, a second record of this same page that session-4 cited: its 2026-09-27 read opened the 100K (11 May 2023) and 200K (21 November 2023) announcements and the 1M announcement of 12 August 2025, now at claude.com/blog/1m-context; the 100K post writes 9K, not 9,000. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read in full; the definition is unchanged and the page now names context rot (FACTS context-window-definition). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: page read in full 2026-12-07 (findings/P2-anthropic.md A17); the Session 0.1 definition is unchanged. Re-read 2026-12-25 for the Session 3 use: the claim still holds.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-2 Appendix B4
scope:          What the context window contains, how turns accumulate, that all of it is counted as input, and the vendor's statement that accuracy and recall degrade as the token count grows. The page gives the direction of the degradation and no threshold, turn count or rate. Also the history the page and its announcement posts give: 9K tokens in March 2023, 100K in May 2023, 200K in November 2023, one million by default on current models, about 555,000 words; and the sentence "As token count grows, accuracy and recall degrade, a phenomenon known as context rot."
used_for.session-2: Appendix B4, "the rest of the window" in the list of what can differ between two runs: earlier turns, an attached file and a tool result are all part of the context window
used_for.session-1: the definition of the context window, all the text the model can reference when generating a response, the response itself included, which is not the box you type in (Appendix A2, the glossary card, and the opening recall, item 1: one window per chat)
used_for.session-3: what the context window is, all the text the model can reference when generating a response, the response itself included, and that everything attached and the conversation so far counts, in Appendix C2 and in the glossary card's row carried from the setup page
last_retrieved.session-3: 2026-12-25
figures.session-3: none typed; the C2 bullet and the glossary row paraphrase the page's first sentence and its sentence on what counts (FACTS context-window-definition, read in full 2026-10-11)
last_retrieved.session-2: 2026-12-07
figures.session-2: none typed; Appendix B4 paraphrases the page's sentence on what the window contains: earlier turns, an attached file and a tool result (FACTS context-window-definition, read in full 2026-12-07)
last_retrieved.session-1: 2026-10-11
figures.session-1: none typed; the definition paraphrases the page's first sentence (FACTS context-window-definition, read in full 2026-10-11)
used_for.session-0.1: the definition of the context window, all the text the model can reference when generating a response, the response itself included, in section 01 and on the vocabulary card
last_retrieved.session-0.1: 2026-12-07
figures.session-0.1: none typed; the definition paraphrases the page's first sentence (FACTS context-window-definition, read in full 2026-10-11)
used_for.session-4: the context-window card and the context-rot card in the then-and-now deck (Appendix D5)
```

## src-finra2409

```source
title:          Regulatory Notice 24-09
author:         Financial Industry Regulatory Authority
publisher:      FINRA
link:           https://www.finra.org/rules-guidance/notices/24-09
published:      2024-06-27
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) Notice page read through the fetch tool: dated June 27, 2024, no banner of rescission; the 2027 FINRA oversight report, published the same day, lists it as a current resource (FACTS finra-24-09-status).
confidence:     H
kind:           evidence
moving_target:  false
scope:          FINRA's position that existing rules reach generative AI and that supervision is not suspended by the technology. Creates no new obligations.
used_for.session-1: the position that existing rules apply to generative AI and that supervision is not suspended by the technology, and that the notice is still published with no rescission (Appendix A10 and the section 06 complication)
used_for.session-4: FINRA's position that its rules are technology neutral, that its AI notice adds no new requirement, and that the notice is still published with no rescission (§02)
last_retrieved.session-4: 2026-10-11
figures.session-4: the notice is still published with no rescission (FACTS finra-24-09-status, from finra.org snippets read 2026-10-11)
```

## src-regsp

```source
title:          Regulation S-P: Privacy of consumer financial information and safeguarding customer information, 2024 amendments
author:         U.S. Securities and Exchange Commission
publisher:      SEC, Release Nos. 34-100155; IA-6604; IC-35193 (File No. S7-05-23)
link:           https://www.federalregister.gov/documents/2024/06/03/2024-11116/regulation-s-p-privacy-of-consumer-financial-information-and-safeguarding-customer-information
published:      2024-05-16
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Adopted 16 May 2024; published 3 June 2024 at 89 FR 47688. Link filled with the Federal Register document. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: (semester overhaul, Phase 2 research) the same final rule was read in full on govinfo.gov (89 FR 47688, https://www.govinfo.gov/content/pkg/FR-2024-06-03/html/2024-11116.htm), not at this record's federalregister.gov link, whose full-text pages redirect to a host the build cannot reach; no retrieval date is written for a different URL. 17 CFR 248.30(a)(4)(iii) and (a)(5)(i) are quoted in FACTS reg-sp-compliance. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): rule text read 2026-12-08 on govinfo and the Federal Register API (findings/P5-batch-4.md). Scope rewritten to the quoted text: the 72 hours is what the firm's policies must be reasonably designed to ensure of a service provider, not a duty the rule places on the vendor directly. 17 CFR 248.3 READ 2026-12-25 on govinfo.gov (CFR 2024 edition): (t)(1) "Nonpublic personal information means: (i) Personally identifiable financial information; and (ii) Any list, description, or other grouping of consumers ... that is derived using any personally identifiable financial information that is not publicly available information"; (u)(1) "Personally identifiable financial information means any information: (i) A consumer provides to you to obtain a financial product or service from you; (ii) About a consumer resulting from any transaction involving a financial product or service between you and a consumer; or (iii) You otherwise obtain about a consumer in connection with providing a financial product or service to that consumer." Session 1's glossary row follows these words.
confidence:     H
kind:           evidence
moving_target:  false
figure_class:   regulatory_date
scope: The 2024 amendments, read in the Federal Register (89 FR 47688, published 3 June 2024) and the codified text: a written incident response program with three procedures, 17 CFR 248.30(a)(3); customer notice "as soon as practicable, but not later than 30 days, after becoming aware that unauthorized access to or use of customer information has occurred or is reasonably likely to have occurred", 248.30(a)(4)(iii); written policies and procedures reasonably designed to require oversight of service providers and to ensure they notify the covered institution "as soon as possible, but no later than 72 hours after becoming aware that a breach in security has occurred resulting in unauthorized access to a customer information system maintained by the service provider", 248.30(a)(5)(i); recordkeeping. The definition and scope limits of nonpublic personal information at 17 CFR 248.3. The release gives compliance periods of 18 and 24 months after publication; the calendar dates 3 December 2025 and 3 June 2026 are from the SEC compliance guide (src-regsp-guide).
used_for.session-1: that nonpublic personal information is the client information Regulation S-P protects, named in the glossary with Session 4 as where the rule is taught (the Terms tab, which the opening section points to; section 04's sort uses the term); and that the rule requires written policies and procedures reasonably designed to require oversight of the firm's service providers (section 04, under the course rule)
used_for.session-4: what counts as nonpublic personal information (section 02); that the firm oversees the vendor (Appendices D2 and D3); the written incident response program, the 30-day notice and the 72-hour policy sentence (sections 03 and 07)
used_for.session-3: the privacy notice, and the rule text quoted in Appendix C9 as obligations owed apart from any note-taker and taught in Session 4: the written incident response program, 17 CFR 248.30(a)(3); the 30-day customer notice and the Attorney General's delay, 248.30(a)(4)(iii); the 72-hour sentence the firm's policies must secure from a service provider, 248.30(a)(5)(i)
used_for.session-5: the firm's duty to oversee its service providers, which this lesson applies to an AI vendor under contract, behind the note-taker's Where answer (Appendix E9)
```

## src-secpri

```source
title:          Examination priorities: Fiscal year 2027, §VII
author:         U.S. Securities and Exchange Commission, Division of Examinations
publisher:      SEC
link:           https://www.sec.gov/files/2027-exam-priorities.pdf
published:      2026-10-23
last_retrieved: 2026-12-07
last_verified:
confidence:     H
kind:           evidence
moving_target:  false
retrieval_note: sec.gov is egress-blocked from the build (2026-09-27). §VII's contents in scope are as reported by several consistent law-firm and compliance-firm summaries of the 17 November 2025 release; the record's H stands on the earlier verification of the AI and Regulation S-P focus, and the Appendix D9 use of the polymorphic-malware line is chipped M on the page for that reason. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the FY2027 examination priorities (sec.gov/files/2027-exam-priorities.pdf, released 2026-10-23) and the 2026 priorities press release 2025-132. Section number VII and the quoted disclaimer are not confirmed from the PDF. Audit 2026-11-14: sec.gov search results show the FY2027 priorities were released on 23 October 2026 (press release 2026-109, sec.gov/files/2027-exam-priorities.pdf); sec.gov answered 403 to a direct fetch, so neither year was read and the served pages still cite FY2026 (register). Audit 2026-11-14: the record moves from the fiscal 2026 document (sec.gov/files/2026-exam-priorities.pdf, released 17 November 2025, never read from this build) to the fiscal 2027 document, which the instructor supplied as a PDF and which was read in full; the copy is docs/changes/2026-11-14-facts-refresh/sec-fy2027-exam-priorities.pdf (20 pages, PDF created 21 October 2026). Its disclaimer reads "This statement, like all staff statements, has no legal force or effect: it does not alter or amend applicable law, and it creates no new or additional obligations for any person." It writes "super intelligence (SI)" throughout where earlier years wrote AI, and it does not mention polymorphic malware, so the two Session 4 lines that carried that phrase were reworded. The 23 October release date is from sec.gov search results (press release 2026-109), not printed in the PDF. sec.gov answers 403 to a fetch, so last_retrieved does not move. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) the PDF at the record link was downloaded through the fetch tool and its text read in full, and press release 2026-109 (October 23, 2026) was read at its slugged URL; the disclaimer and the section VII.A.2 wording are as quoted above. The per-lesson retrieval dates, which stood at 2026-10-11 (twelve days before the document was published, because the 14 November read was of an instructor-supplied copy), move to this read.
scope:          §VII, Risk Areas Impacting Various Market Participants. A.1 cybersecurity, including ransomware, data loss prevention, incident response and third-party service providers; A.2 emerging financial technology, where the document calls AI "super intelligence (SI)": preparation for SI-related cyberattacks such as SI-generated phishing and synthetic or deepfake voice and video, policies and procedures relating to monitoring SI, and whether representations are fair and accurate; A.3 Regulation S-ID and Regulation S-P, including customer notification procedures and oversight of service providers under the amended rule. The disclaimer page states the document "has no legal force or effect".
used_for.session-1: that examiners review a firm's policies and procedures on AI, behind section 04's line that a firm's compliance policies govern its use of AI
used_for.session-3: that the fiscal 2027 examination priorities, released 23 October 2026, state that they have no legal force or effect, and that an AI use policy is an examination expectation named in no rule (Appendix C9, §07)
last_retrieved.session-3:2026-12-07
figures.session-3: the no-legal-force statement, read in the document on 2026-11-14; the release date from sec.gov search results (FACTS sec-exam-priorities-status); the absence of a rule that names an AI use policy (FACTS ai-policy-requirement)
used_for.session-4: the fiscal 2027 examination priorities covering AI and Regulation S-P, which state that they have no legal force or effect (§02); that an AI use policy is an examination expectation named in no rule (Appendix D2, §04, §07); its line on AI-generated phishing and deepfake voice and video (Appendix D9)
last_retrieved.session-4:2026-12-07
figures.session-4: the no-legal-force statement and the §VII.A.2 wording, read in the document on 2026-11-14 (FACTS sec-exam-priorities-status and ai-policy-requirement)
```

## src-kalai

```source
title:          Why language models hallucinate
author:         Kalai, A. T., Nachum, O., Vempala, S. S., & Zhang, E.
publisher:      arXiv:2509.04664, §1 and §1.2
link:           https://arxiv.org/abs/2509.04664
published:      2025-09-04
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. arXiv 2509.04664, posted 4 September 2025; the earlier retrieval date of 2025-05-11 predates the paper and is withdrawn. The DeepSeek-V3 on 11 May 2025 fixture in scope is not visible in search results (GAP, see register). Audit 2026-11-14 (PDF fetched and read): the paper states "The language model was DeepSeek-V3 (600 B parameters), accessed via the DeepSeek app on 11 May 2025" for the birthday probe; the dissertation-title table used models "freely accessed 2025-05-09". The fixture GAP is closed; the date belongs to the birthday example. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) arXiv listing read: title, the four authors, submitted 4 September 2025, v1 only. The Session 1 reading card links OpenAI's post of the same name, a different document, which now has its own record (src-openai-hallucinate-post); this record no longer declares the reading card.
confidence:     H
kind:           assigned_reading
moving_target:  false
scope:          Why a model guesses rather than abstains, and the two scoring rules. The model tested was DeepSeek-V3 on 11 May 2025 — a historical fixture; the finding is about that model on that date.
used_for.session-1: why a model guesses rather than abstains, and the two scoring rules
used_for.session-5: why a model fills a missing field with a plausible guess rather than saying the field is missing (Appendices E1 and E4)
used_for.session-2: the retrieval bridge's second item, which restates Session 1's run of one question three times and its line that a confident tone is the output of the scoring rule (section 00)
```

## src-rohrer

```source
title:          Interleaved practice improves mathematics learning
author:         Rohrer, D., Dedrick, R. F., & Stershic, S.
publisher:      Journal of Educational Psychology, 107(3), 900–908
link:           https://doi.org/10.1037/edu0000001
published:      2015
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B01), publisher landing page from the DOI: "Compared with blocked practice, interleaved practice produced higher scores on both the immediate and delayed tests (Cohen’s ds = 0.42 and 0.79, respectively)"; 126 seventh-grade students over three months. Full text behind access; identity and the finding confirmed on the abstract.
confidence:     H
kind:           evidence
moving_target:  false
scope:          Cited ONLY for the design claim that interleaving categories during classification practice beats blocking them, which is what the section 04 deck order does. Bibliographic identity confirmed 2026-08-29 against three independent listings — the ERIC index record EJ1071568, the publisher's abstract page for doi 10.1037/edu0000001, and the author's own publication list at uweb.cas.usf.edu/~drohrer, which hosts the full text. The full text was not pulled into this build environment, so no figure or effect size from it appears anywhere in the corpus.
used_for.session-1: the interleaved deck order of the section 04 card sort
```

## src-sampling

```source
title:          LLM sampling visualiser
author:         artefact2
publisher:      GitHub Pages
link:           https://artefact2.github.io/llm-sampling/
published:      2024-07
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Repository last updated 9 July 2024; the nine-control count should be read off the page before class. Audit 2026-11-29: host not reachable from this build and the tool page was not returned by two web searches (one extended); liveness GAP, with the instructor (DW row). Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B16): nine controls with help markers (Temperature, Dynamic temperature, Smoothing factor, Top K, Top P, Min P, Top A, Tail Free Z, Typical P). The 2024-07 date is not shown on the page.
confidence:     H
kind:           evidence
moving_target:  false
scope:          The nine sampler controls and their interaction. Behaviour reimplemented in Appendix A6, not embedded; no code or asset is loaded from it.
used_for.session-1: the nine sampler controls reimplemented in Appendix A6
```

## src-sec-ai

```source
title:          Enforcement actions against Delphia (USA) Inc. and Global Predictions, Inc.
author:         U.S. Securities and Exchange Commission
publisher:      SEC
link:           https://www.sec.gov/newsroom/press-releases/2024-36
published:      2024-03-18
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Penalty figures consistent across the SEC release and four secondary reports; raised M to H. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) press releases 2024-36 and 2024-167 read through the fetch tool; held (FACTS sec-ai-washing-enforcement).
confidence:     H
kind:           evidence
moving_target:  false
scope:          The two AI-washing settlements and their penalty amounts. Penalty figures are reported at two values across sources; the page states the majority figure.
used_for.session-1: the AI-washing settlements and their penalty amounts
used_for.session-4: the two AI-washing penalties under the Marketing Rule (§02)
last_retrieved.session-4: 2026-10-11
figures.session-4: the two penalty amounts, $225,000 and $175,000 (FACTS sec-ai-washing-enforcement, from sec.gov snippets read 2026-10-11)
```

## src-anthropic-ctx

```source
title:          Introducing Contextual Retrieval
author:         Anthropic
publisher:      Anthropic Engineering
link:           https://www.anthropic.com/research/contextual-retrieval
published:      2024-09-19
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Audit 2026-10-27 (fetched in full): verified with corrections. The engineering address redirects (308) to /research/; the page's H1 is Introducing Contextual Retrieval and it credits research and writing to Daniel Ford. The 35, 49 and 67 percent reductions, the 5.7 to 1.9 percent failure rates, the 200K threshold and the three datasets are all on the page. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).
confidence:     H
kind:           evidence
moving_target:  false
scope:          Top-20-chunk retrieval failure rates — baseline 5.7%, contextual embeddings 3.7%, plus contextual BM25 2.9%, plus reranking 1.9% — and the stated ~200,000-token threshold below which the whole corpus beats retrieval. Vendor-reported benchmarks on codebases, fiction and research papers, not advisory documents.
used_for.session-3: the measured retrieval failure rates, the 67% reduction, and the 200,000-token boundary condition
```

## src-kitces-notetakers

```source
title:          Best AI notetakers for financial advisor meetings: Adoption, satisfaction, and trends
author:         Kitces, M.
publisher:      Kitces.com
link:           https://www.kitces.com/blog/ai-notetakers-client-meeting-for-financial-advisors-adoption-satisfaction-trends-research-productivity/
published:      2025-03-17
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Byline Michael Kitces, dated 17 March 2025 (not 15 January). The more-than-one-to-one ratio, the solo pattern and the satisfaction ranking are confirmed; the UHNW drop-off, the fourfold plan rate and the $60 to $80 pricing were not seen in results (GAP, see register). Audit 2026-11-14 (page fetched in full): published 17 March 2025 per the page metadata, and the three figures the earlier audit could not see are on the page: AI meeting-note use at "nearly 4X the rate" for the most extensive plans, "a precipitous drop-off" among ultra-high-net-worth clientele, and notetakers "charging $60–$80/month or more". The three Session 3 body mentions that read 15 Jan 2025 were corrected to 17 March 2025. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read in full, and again by the registry pass the same day. Its text carries no 18% figure (if present it is inside a chart image, which answers 403) and never says "Research on the Financial Planning Process"; the 18% sentence is in Kitces's 27 August 2025 article (record src-kitces-notetaker-risks). The time claim on the page is a ratio: "the average financial advisor spends more than one hour in meeting preparation and follow-up client-servicing tasks for every hour they spend in client meetings." The satisfaction sentence holds verbatim.
confidence:     M
kind:           assigned_reading
moving_target:  false
scope:          Drawing on Kitces Research on Advisor Productivity, fielded autumn 2024: the greater-than-1:1 prep-and-follow-up ratio, the solo-versus-team adoption pattern, the UHNW drop-off, and the roughly fourfold rate for most-extensive against most-targeted plans.
used_for.session-3: the prep-and-follow-up ratio in the author's words (section 04), the whole-cycle tooling (Appendix C5), and the adoption-against-satisfaction observation with the $60 to $80 pricing (Appendix C7)
used_for.session-2: the Session 3 reading card (the assigned reading on the reading card)
```

## src-lee-cognitive

```source
title:          The impact of generative AI on critical thinking: Self-reported reductions in cognitive effort and confidence effects from a survey of knowledge workers
author:         Lee, H.-P., Sarkar, A., Tankelevitch, L., Drosos, I., Rintel, S., Banks, R., & Wilson, N.
publisher:      Proceedings of the CHI Conference on Human Factors in Computing Systems (CHI '25), ACM, Yokohama, 26 April to 1 May 2025, 23 pages; doi 10.1145/3706598.3713778. Author's version hosted by Microsoft Research
link:           https://www.microsoft.com/en-us/research/wp-content/uploads/2025/01/lee_2025_ai_critical_thinking_survey.pdf
published:      2025-04
last_retrieved: 2026-12-07
last_verified:
retrieval_note: OPENED IN FULL on 2026-10-02 (the Microsoft Research PDF, 23 pages, text extracted and read). Until that date this record carried the link as unverified and the confidence at M, because the 2026-08 build characterised the paper by its title alone. Session 3's §06 still uses only the title claim; Session 5 uses the measured findings below. The regression coefficients are the non-standardised figures in the paper's Table 4. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: microsoft.com refused this build (HTTP 403); search confirms the PDF and the CHI 2025 publication page (microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/). Audit 2026-12-07: (semester overhaul, Phase 2 research) PDF downloaded and its first page read; title, seven authors, venue and DOI match (FACTS lee-2025-critical-thinking).
confidence:     H
kind:           assigned_reading
moving_target:  false
scope:          A survey of 319 knowledge workers who shared 936 first-hand examples of using a generative AI tool at work (374 creation, 303 information, 259 advice; 309 of 319 used ChatGPT). Critical thinking was self-reported as enacted in 555 of the 936 examples (59.29%). In the mixed-effects models, confidence in the tool predicted less enacted critical thinking (coefficient -0.69, p < 0.001) and less perceived effort in five of six Bloom activities; confidence in oneself predicted more (0.26, p = 0.026) and more effort in applying and evaluating. Examples reporting less effort with the tool: 72% knowledge, 79% comprehension, 69% application, 72% analysis, 76% synthesis, 55% evaluation. Three qualitative shifts: from information gathering to information verification, from problem-solving to response integration, from task execution to task stewardship. Self-reported, cross-sectional, not a measure of accuracy.
used_for.session-3: the title claim of self-reported reductions in cognitive effort, in the §06 discussion
used_for.session-5: the survey's size and design, the finding that confidence in the tool predicts less critical thinking and self-confidence more, the share of examples reporting less effort, and the three shifts (§03, §05)
used_for.session-4: the Session 5 reading card (the assigned reading on the reading card)
```

## src-wiretap

```source
title:          Cal. Penal Code §§ 632 and 637.2(a)(1), (c); 18 U.S.C. § 2511(2)(d)
author:         State of California; United States Congress
publisher:      Statutory text
link:           https://www.govinfo.gov/link/uscode/18/2511?link-type=html
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. § 632 added to the citation; § 637.2 at california.public.law/codes/ca_penal_code_section_637.2; statutes verified from two independent code hosts. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (semester overhaul, Chrome read, browser-read-results A20 and B33): both California sections read on the official code site, leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=632. and sectionNum=637.2.: section 632(a) "without the consent of all parties to a confidential communication", and 632(c) limits "confidential communication" to one where no party may reasonably expect to be overheard or recorded; 637.2(a)(1) "Five thousand dollars ($5,000) per violation." The federal paragraph, 18 U.S.C. 2511(2)(d), was read on govinfo by the 2026-12-07 citation check (https://www.govinfo.gov/link/uscode/18/2511?link-type=html): one-party consent, unless the recording is made "for the purpose of committing any criminal or tortious act". The link field now points at the federal text because the federal floor is the one claim the pages make.
confidence:     H
kind:           evidence
moving_target:  false
figure_class:   regulatory_date
scope:          The two-party consent exposure behind the recording-consent section: the California private right of action and the federal wiretap statute.
used_for.session-3: the federal one-party consent floor, and its exception for a recording made for a criminal or tortious purpose, in Appendix C8
last_retrieved.session-3: 2026-12-07
```

## src-iskowitz

```source
title:          AI notetakers and compliance in wealth management: What firms need to know
author:         Iskowitz, Craig
publisher:      WealthTech Today
link:           https://wealthtechtoday.com/2025/07/29/ai-notetakers-and-compliance-in-wealth-management-what-firms-need-to-know/
published:      2025-07-29
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Compliance framing confirmed; the 12 percent ACA figure is unclear from results (the ACA 2025 survey implies about 45 percent formal use in 2024) and needs the article read. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (semester overhaul, Chrome read, browser-read-results B02): article read in full. Byline "Craig Iskowitz", "July 29, 2025". On the page: "every AI-generated note becomes part of your official client record"; examiners "are expected to ask for" written policies, model oversight controls and vendor risk assessments; and "According to the 2024 ACA Group survey, only 12% of financial services firms using AI have implemented any formal risk management framework." The record status and the examiner list are the author's reading of the regulators, not rule text, so M stands and Session 3 Appendix C9 now teaches the record question as open (FACTS finra-ai-records-open).
confidence:     M
kind:           assigned_reading
moving_target:  false
scope:          The compliance framing around note-takers: that an AI summary is a firm record however it is stored, the three things examiners are reported to ask for (written AI-use policies, review of output before it becomes the record, vendor risk assessment), the human-review and edit-trail practices, the retention and high-stakes-meeting rules, and the ACA Group 2024 figure of 12%. A trade publication relaying the SEC and FINRA positions rather than quoting rule text, which is why the chip is M and why session-3 quotes no rule text from it.
used_for.session-3: the six documents in Appendix C9 as one trade writer's list of what examiners are expected to ask for, the ACA Group 12% figure in its prose, and the practice framing in Appendix C8
last_retrieved.session-3: 2026-12-08
```

## src-kitces-advisortech

```source
title:          The Latest in Financial AdvisorTech, AdvisorTech columns, August 2026 and November 2025
author:         Henry-Moreland, B.
publisher:      Kitces.com
link:           https://www.kitces.com/blog/the-latest-in-financial-advisortech-august-2026-ycharts-zephyr-hadrius-greenboard-feathery/
published:      2026-08-03
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Fetch ATTEMPTED 2026-08-25 and REFUSED before it reached the source: www.kitces.com is not permitted by the build environment's egress policy (HTTP 403 on CONNECT). This is a statement about this environment, NOT about the source — the source is not known to have moved or gone. No date is written, because no retrieval happened. Listed in docs/source-verification-queue.md as instructor work. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The August 2026 column (YCharts, Zephyr, Advyzon AI) exists; the consolidation and Jump 9.7 percent claim sits in the November 2025 column (kitces.com/blog/the-latest-in-financial-advisortech-november-2025-right-capital-data-migration-advyzon-elements-emoney/); the October 2025 column was not located. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) the August 2026 column read (published 2026-08-03): "by 2025 our Kitces Research on Advisor Technology showed that around 30% of advisors used some kind of client meeting note tool". The September to December 2026 columns are the better pointers now (P2-adviser-practice, section E).
confidence:     M
kind:           background
moving_target:  true
figure_class:   cumulative_counter
recheck_before: every teaching of session-3 Appendix C7
scope:          Note-taker adoption shares and category consolidation.
used_for.session-3: the roughly 30% note-taker adoption share reported for 2025 (section 04 and Appendix C7)
```

## src-laplace

```source
title:          A philosophical essay on probabilities
author:         Laplace, P. S.
publisher:      John Wiley & Sons; Chapman & Hall (Truscott & Emory, Trans.; original work published 1814)
link:           https://www.gutenberg.org/ebooks/58881
published:      1902
last_retrieved: not applicable
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Project Gutenberg #58881; Chapter II, Concerning Probability, begins on p. 3. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (browser read B17): the Project Gutenberg page lists the translators as Frederick Wilson Truscott and Frederick Lincoln Emory, eBook 58881; the page itself does not print 1902.
confidence:     H
kind:           background
moving_target:  false
scope:          The 1814 argument that probability describes what the observer does not know rather than what the world does. Assigned reading for Appendix B3; the appendix restates the argument rather than resting a measured claim on it.
used_for.session-2: assigned reading behind Appendix B3; no measured claim rests on it
```

## src-google-ptcf

```source
title:          Prompting guide 101: A quick-start handbook for effective prompts
author:         Google
publisher:      Google
link:           https://web.archive.org/web/20260120054653/https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf
published:      2024-10
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. October 2024 edition; first edition April 2024. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read A04): the live link returns "File not found - 404"; the guide was read at the archive capture of 20 January 2026, https://web.archive.org/web/20260120054653/https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf. Cover: "Prompting guide 101 / A quick-start handbook for effective prompts / October 2024 edition"; page 2: "The four main areas to consider when writing an effective prompt are: Persona, Task, Context, Format".
confidence:     H
kind:           evidence
moving_target:  false
scope:          The Persona-Task-Context-Format framework that session-2 Appendix B1 teaches and §02 scores against.
used_for.session-2: the Persona-Task-Context-Format framework taught in Appendix B1 and scored in §02
used_for.session-5: the Persona, Task, Context and Format names, in question 2 of the retrieval bridge (§00) and on the sample prompt (Appendix E3)
last_retrieved.session-2: 2026-12-08
```

## src-zheng-persona

```source
title:          When "A Helpful Assistant" Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models
author:         Zheng, M., Pei, J., Logeswaran, L., Lee, M., & Jurgens, D.
publisher:      Findings of the Association for Computational Linguistics: EMNLP 2024, 15126-15154
link:           https://aclanthology.org/2024.findings-emnlp.888/
published:      2024
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. doi 10.18653/v1/2024.findings-emnlp.888; 162 personas, 2,410 questions, four model families, null result confirmed. Supplement: the Wharton December 2025 replication. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (browser read A21): the ACL Anthology page was read; venue, pages 15126–15154, DOI 10.18653/v1/2024.findings-emnlp.888, "162 roles", "4 popular families of LLMs and 2,410 factual questions" and the null result confirmed.
confidence:     H
kind:           evidence
moving_target:  false
scope:          The study design and its null result: adding a persona to a system prompt did not improve measured performance.
used_for.session-2: the study design and null result behind the caution on personas
last_retrieved.session-2: 2026-12-08
```

## src-anthropic-fluency

```source
title:          AI Fluency: Framework and foundations
author:         Dakan, R., Feller, J., & Anthropic
publisher:      Anthropic Academy
link:           https://academy.claude.com/courses/ai-fluency-framework-foundations
published:      2025
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. anthropic.com/ai-fluency redirects (307) to the Skilljar course; the Skilljar host and the Coursera mirror (coursera.org/learn/ai-fluency-framework-foundations) are confirmed by domain-restricted search, not fetched. Built with Rick Dakan and Joseph Feller; the Delegation, Description, Discernment, Diligence framing is the course's spine. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B03): the Skilljar address now shows a "We’ve moved to Claude Academy" notice, so the link is repointed to academy.claude.com. Course title "AI Fluency: Framework and foundations"; "four interconnected competencies (Delegation, Description, Discernment, and Diligence)"; "Copyright 2025 Rick Dakan, Joseph Feller, and Anthropic." The module names and the 20-minute figure on the reading card were not read.
confidence:     H
kind:           assigned_reading
moving_target:  false
scope:          The Delegation, Description, Discernment, Diligence framing. Assigned reading; no page claim rests on it.
used_for.session-1:the Session 2 reading card (one lesson, "Effective prompting techniques")
```

## src-dahl-fictions

```source
title:          Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models
author:         Dahl, M., Magesh, V., Suzgun, M., & Ho, D. E.
publisher:      Journal of Legal Analysis, 16(1), 64-93
link:           https://academic.oup.com/jla/article/16/1/64/7699227
published:      2024
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Published version, doi 10.1093/jla/laae003 (preprint arXiv:2401.01301); open-access PDF at dho.stanford.edu/wp-content/uploads/Hallucinations_JLA.pdf. The 58, 69 and 88 percent rates are confirmed; the 800,000-question count appears only in a secondary post (GAP, see register). Audit 2026-11-14: the arXiv version (2401.01301, PDF fetched and read) states "In total, we execute more than 800,000 queries—200,000+ per LLM"; the count GAP is closed against the preprint. The OUP page answered 403 and was not fetched, so last_retrieved does not move. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: (semester overhaul, Phase 2 research) the arXiv version (2401.01301, v2) was read: "between 58% of the time with ChatGPT 4 and 88% with Llama 2"; academic.oup.com answered 403. The abstract does not carry the 69% or the 800,000-question figures; those need the full text. Audit 2026-12-08 (browser read A27): the journal page was read. "LLMs hallucinate between 58% (ChatGPT 4) and 88% (Llama 2) of the time"; "we execute more than 800,000 queries—200,000+ per LLM"; four LLMs, including Google's PaLM 2. The 69% GPT-3.5 figure is not in the text (figure only). Session 2 now prints the 58 to 88 range and "queries", and no longer prints 69%.
confidence:     H
kind:           evidence
moving_target:  false
scope:          General-purpose models over more than 800,000 verifiable legal questions, 58-88% hallucination; GPT-4 58%, GPT-3.5 69%, Llama 2 88%. Those three model names are a HISTORICAL FIXTURE: the finding is about those models and updating them to current names would falsify it.
used_for.session-2: the 58% to 88% hallucination range for general-purpose models across more than 800,000 queries (section 05)
last_retrieved.session-2: 2026-12-08
```

## src-charlotin

```source
title:          AI Hallucination Cases database
author:         Charlotin, D.
publisher:      Damien Charlotin
link:           https://www.damiencharlotin.com/hallucinations/
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: PARTIAL DATE. The day was never recorded. The pull captured a count the source itself dates "as of 9 June 2026" (session-2:1669) and the text entered the repo on 2026-08-15, so the retrieval falls in 2026-06-09..2026-06-30. Not narrowed further, and no day is invented. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Database path reported by several search summaries; the HEC Paris affiliation was not confirmed by any result. Third-party counts: about 1,600 (mid-June 2026), 2,028 (9 September 2026), 2,202 (19 October 2026). Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-07: the database page was read by the registry pass once the host was allowed: "2417 cases identified so far", "Last updated: 7 December 2026". The Session 2 count is still the June 2026 one, so that pull is registered below and the footer keeps its date until the page is revised.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   cumulative_counter
recheck_before: every teaching of session-2 §05
scope:          A running count of court cases in which fabricated citations were filed. Cumulative counts as reported through a secondary tracker; the number only ever rises.
used_for.session-2: that a database of court findings of fabricated content exists; no count is printed (section 05)
last_retrieved.session-2: 2026-12-07
figures.session-2: the cumulative count the page states as of 9 June 2026; the database showed 2,417 cases on 2026-12-07
```

## src-t3-survey

```source
title:          2026 T3/Inside Information Software Survey
author:         Veres, B., & Bruckenstein, J.
publisher:      T3 Technology Hub and Inside Information; summarised in Kitces.com Weekend Reading, 14 to 15 March 2026
link:           https://t3technologyhub.com/wp-content/uploads/2026/03/2026-T3_Inside-Information-Software-Survey.pdf
published:      2026-03
last_retrieved: 2026-12-07
last_verified:
retrieval_note: As summarised by Kitces.com Weekend Reading, March 2026. Re-checked 2026-10-04: kitces.com, investmentnews.com and dwealth.news were egress-blocked from this build; a fresh search returned 2,906 responses, 52.2%, 42.9% and 14 note-taking tools, unchanged. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Primary PDF found; 2,906 responses, 95 percent RIA, 52.2 percent (from 41.8) and 42.9 percent confirmed by Kitces, BusinessWire (2026-03-10) and InvestmentNews. Could be raised to H; one chip is in session-5, which this pass does not touch. Audit 2026-11-14 (PDF fetched and read, 91 pages): 2,906 responses; AI search and generative language at 52.15% total category market penetration against 41.78% a year earlier; AI notetaking solutions at 42.86%. The page figures are these, rounded to one decimal. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) PDF downloaded and text-extracted, the second full read: 2,906 responses, 52.15% against 41.78%, AI notetaking 42.86% (FACTS adoption-t3-2026, now H; per-tool shares in FACTS t3-2026-notetaker-shares). The record could be raised to H; left at M here because the inline chips on Sessions 2 and 5 are M and page markup is a later pass. Audit 2026-12-08 (semester overhaul, Chrome read of the PDF, browser-read-results A11): printed page 61 table "AI Notetaking Solutions" read on screen, "Total Category Market Penetration 42.86%", "Category Average Rating: 7.58"; fielded "November and December, 2025, January and the first half of February, 2026"; the methodology says "any rating of 7.00 or above represents user satisfaction" and never states a maximum, so pages say "average user rating", not "out of 10". Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.
confidence: H
kind:           evidence
moving_target:  false
scope:          n = 2,906 advisors, 95% at fee-only RIA or dually registered firms. 52.2% using AI search and generative language, 42.9% using AI notetaking.
used_for.session-2: the adoption shares in the §03 adoption-gap discussion
used_for.session-5: the 42.9% note-taking and 52.2% AI-search adoption shares among 2,906 advisors (Appendix E9)
used_for.session-3: the 42.9% note-taking share among 2,906 advisers and the 2026 shares and average user ratings of the named note-takers (Appendix C7); the report never states the top of its rating scale
last_retrieved.session-3: 2026-12-08
```

## src-kitces-productivity

```source
title:          Kitces Research on Advisor Productivity (fourth edition, 2024 survey data)
author:         Kitces.com
publisher:      Kitces.com (Kitces Research)
link:           https://www.kitces.com/blog/advisor-productivity-key-drivers-practice-management-team-structure-revenue-client-pricing-success/
published:      2025
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Kitces states about two hours of prep plus follow-up per meeting, more than an hour per meeting hour, not one hour per two-hour meeting; dated 2025 on 2024 data, not August 2026; the Advisor360 reliance figure was not found (GAP, see register). Audit 2026-11-14: a search result on businesswire.com attributes "just 3% rely on AI-generated financial recommendations" to Advisor360's 2026 Connected Wealth Report (300 advisors, released 13 January 2026), not to Kitces; the release answered 403 and was not read. The two Session 2 chips on the 3% figure still point here (register). Later on 2026-11-14: the two Session 2 chips on the 3% figure moved to the new record src-advisor360-2026. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (overhaul Pass D): the last Session 2 chip on this record, on the 3% figure in the seven-step key, moved to src-advisor360-2026, so used_for.session-2 is removed.
confidence:     M
kind:           evidence
moving_target:  false
scope:          About two hours of preparation and follow-up per client meeting, more than one hour per meeting hour.
```

## src-morningstar

```source
title:          AI for advisors: Enhancing client conversations
author:         Labotka, D.
publisher:      Morningstar
link:           https://www.morningstar.com/business/insights/blog/financial-advisor-ai-conversations
published:      2025-11
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Listed as November 2025 (2025-11-06 in one index); the earlier 2025-10-15 date is not supported. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B35): the page was read at its final URL (the /client-engagement/ segment is gone): "AI for Advisors: Enhancing Client Conversations November 6, 2025 Danielle Labotka".
confidence:     M
kind:           background
moving_target:  false
scope:          Assigned reading for session-2. No page claim rests on it.
used_for.session-2: assigned reading; no page claim rests on it
last_retrieved.session-2: 2026-12-08
```

## src-finra2614

```source
title:          Regulatory Notice 26-14: FINRA requests comment on proposed changes to modernize Rule 2210 (Communications with the Public)
author:         Financial Industry Regulatory Authority
publisher:      FINRA
link:           https://www.finra.org/rules-guidance/notices/26-14
published:      2026-07-09
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Page fetched and read 2026-11-14. Published 9 July 2026; comment period expired 11 September 2026. A request for comment, not a rule: it proposes replacing the principal pre-use approval requirement for retail communications with risk-based supervision standards, and cites changes in social media use and advances in generative AI. Its Artificial Intelligence section says FINRA's rules and guidance are intended to be technologically neutral and that "Members are responsible for their communications, regardless of whether they are generated by a human or AI technology." Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) Notice 26-14 read on finra.org: "Comment Period Expires: September 11, 2026"; no final rule appears in the 2026 notices index through Notice 26-25 (30 November 2026).
confidence:     H
kind:           evidence
moving_target:  false
scope:          FINRA's July 2026 request for comment on modernising Rule 2210. A proposal, creating no obligation; it restates that members are responsible for their communications whether a human or AI generated them.
used_for.session-4: that members answer for their communications whether a human or AI wrote them, named beside Notice 24-09 on the §02 source line
last_retrieved.session-4: 2026-11-14
used_for.session-3: its question on "supervising and recordkeeping communications that are primarily factual in nature and automatically generated without human intervention", which Appendix C9 reads as one that would cover an AI meeting summary
last_retrieved.session-3: 2026-12-07
```

## src-finra2507

```source
title:          Regulatory Notice 25-07 (request for comment, 14 April 2025)
author:         Financial Industry Regulatory Authority
publisher:      FINRA
link:           https://www.finra.org/rules-guidance/notices/25-07
published:      2025-04-14
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-08 by the semester overhaul (Pass E) from the Phase 2 regulation research, which read the notice on finra.org on 2026-12-07 (findings/P2-regulation.md item 3). Dated 14 April 2025. A request for comment, creating no obligation. It asks: "What are members' recordkeeping challenges regarding AI-generated communications and how do these challenges vary based on the type of AI-generated communication (e.g., AI-powered chatbot, AI-generated transcripts or summaries of meetings)?" and says these technologies have "raised novel questions about their ability to comply with the applicable SEC and FINRA recordkeeping rules and whether such rules need to be updated." The research file did not record the notice's full title, so the title field is a description; the number, date, link and quotations are as read.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   regulatory_date
recheck_before: every teaching of session-3 Appendix C9
scope:          FINRA's April 2025 request for comment, which asks members about recordkeeping for AI-generated communications and names AI-generated transcripts and summaries of meetings. A question, not an answer: FINRA had published no rule or guidance settling it in its notices index through Notice 26-25 (30 November 2026).
used_for.session-3: its question on members' recordkeeping challenges with AI-generated communications, which names "AI-generated transcripts or summaries of meetings" (Appendix C9)
last_retrieved.session-3: 2026-12-07
```

## src-finra2410

```source
title:          Regulatory Notice 24-10: FINRA reminds members that recording of calls with FINRA staff is not permitted
author:         Financial Industry Regulatory Authority
publisher:      FINRA
link:           https://www.finra.org/rules-guidance/notices/24-10
published:      2024-07-30
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Read 2026-12-25. Members may not record calls, meetings or conversations with FINRA staff in connection with exams, investigations or other oversight, "including use of any audio or video recording technologies that enable automated capture of the content". Added on instructor decision 3.5 (2026-12-12).
content_changed: 
confidence:     H
kind:           authority
moving_target:  false
figure_class:   none
scope:          Recording conversations with FINRA staff.
used_for.session-3: that a note-taker must not join a call with FINRA staff (Appendix C8)
last_retrieved.session-3: 2026-12-25
figures.session-3: none
```

## src-advisor360-2026

```source
title:          2026 Connected Wealth Report
author:         Advisor360
publisher:      Advisor360, news release on Business Wire
link:           https://www.businesswire.com/news/home/20260113913247/en/
published:      2026-01-13
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. businesswire.com answered 403 to this build's fetch on 2026-11-14. A search result on the publisher's domain gives the release date, a survey of 300 advisors fielded in fall 2025, and the sentence "just 3% rely on AI-generated financial recommendations", which is why the confidence is M. Added 2026-11-14 at the instructor's instruction, to take the two Session 2 chips on the 3% figure off src-kitces-productivity, which never carried it. Audit 2026-11-29: confirmed by search, page not read; Advisor360 hosts the report itself at advisor360.com/connected-wealth-report-2026 (with the press release on Business Wire as linked). Audit 2026-12-07: (semester overhaul, Phase 2 research) the report PDF (advisor360.com/hubfs/Website/Connected%20Wealth%20Report/2026%20CWR/2026-CWR-Advisors-and-AI.pdf) answered the registry pass once the host was allowed: "Advisor360° surveyed 300 financial advisors" and "93% of Advisors Want Final Say on AI Outputs" are in its text; the 3% figure was not found in the text layer (the figures are charts), so it stays unconfirmed. Audit 2026-12-08 (browser reads A09 and B04): the Business Wire release was read. Dated "Jan 13, 2026"; "just 3% rely on AI-generated financial recommendations"; the body says 300 advisors and the About section 301; fielded "in the fall 2025 by FUSE Research Network". The 3% is a press-release figure, not in the report text.
confidence:     M
kind:           evidence
moving_target:  false
scope:          Advisor360's survey of 300 financial advisors, fielded in fall 2025 and released 13 January 2026: 3% rely on AI-generated financial recommendations. A vendor survey; the figure is directional.
used_for.session-2: the roughly 3% of advisors who rely on a model's recommendation, set against the adoption share (section 03 and its key, and the discussion card)
last_retrieved.session-2: 2026-12-08
```

## src-eo-14434

```source
title:          Executive Order 14434: Inaugurating the Era of Super Intelligence
author:         Executive Office of the President
publisher:      The White House, Presidential Actions
link:           https://www.whitehouse.gov/presidential-actions/2026/09/inaugurating-the-era-of-super-intelligence/
published:      2026-09-29
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Page fetched and read in full 2026-11-14. Section 1: "the executive branch shall use the terms 'Super Intelligence' and 'SI' in place of 'Artificial Intelligence' and 'AI'". Section 2(a): agencies shall do so "in official correspondence, public communications, websites, reports, policy documents, and other non-statutory documents within the executive branch"; 2(b): nothing requires altering previously issued regulations or historical documents. Section 3(a): the terms "mean the technologies and systems encompassed by the term 'artificial intelligence' as defined in section 9401(3) of title 15, United States Code"; 3(b): proposed legislative language for a federal definition is due within 60 days. Federal Register publication on 2 October 2026 is by search result only. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) the order was read in full in the Federal Register on govinfo.gov (91 FR 63129, 2 October 2026, https://www.govinfo.gov/content/pkg/FR-2026-10-02/html/2026-20321.htm), not at this record's whitehouse.gov link, so no retrieval date is written for it.
confidence:     H
kind:           evidence
moving_target:  false
scope:          The order that tells executive departments and agencies to write Super Intelligence and SI where they wrote Artificial Intelligence and AI, in non-statutory documents, and that defines the new term as what the statute already calls artificial intelligence. A legislative definition was due within 60 days and may change the meaning.
used_for.session-4: why the SEC's fiscal 2027 examination priorities say super intelligence (SI), and that the term is defined as the same technologies (§02)
last_retrieved.session-4: 2026-11-14
```

## src-bostrom-superintelligence

```source
title:          How long before superintelligence?
author:         Bostrom, N.
publisher:      International Journal of Futures Studies, 2 (1998); reprinted in Linguistic and Philosophical Investigations, 5(1), 11 to 30 (2006)
link:           https://nickbostrom.com/papers/how-long-before-superintelligence/
published:      1998
last_retrieved: 2026-11-29
last_verified:
retrieval_note: The author's page fetched and read 2026-11-14: written 1997, revised 25 October 1998, with postscripts to 2008. Definition, verbatim: "By a 'superintelligence' we mean an intellect that is much smarter than the best human brains in practically every field, including scientific creativity, general wisdom and social skills." The page is cited for an early definition, not as the first use of the word: who coined it was not established, and I. J. Good's 1965 "ultraintelligent machine" is the usual earlier reference by secondary sources only. Audit 2026-11-29: the link redirected to https://nickbostrom.com/papers/how-long-before-superintelligence/; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Pass F (2026-12-09): no served page cites this record now; the Session 4 note on the SEC's "super intelligence (SI)" wording no longer names Bostrom.
confidence:     H
kind:           evidence
moving_target:  false
scope:          An early and much-cited definition of superintelligence as an intellect far beyond the best human minds in practically every field. Cited for what the word meant before a federal order adopted it as a name for AI.
```

## src-kessler

```source
title:          Kessler v. Commissioner, 152 T.C. 88 (2019)
author:         not applicable
publisher:      not applicable
link:           not applicable
published:      not applicable
last_retrieved: not applicable
last_verified:  not applicable
confidence:     not applicable
kind:           fabricated
moving_target:  false
disclose_on_page: false
scope:          A deliberately fabricated citation, appearing in the session-2 §05 citation triage as exercise material so that students practise failing to catch it. Its invented holding is that no excise tax applies to a missed required minimum distribution when the owner relied on an adviser's written statement of the starting age; the real rule is the excise tax of IRC §4974(a), 25% of the shortfall and 10% if corrected in the correction window (CASE.md §F.4). MUST NEVER CARRY A CONFIDENCE CHIP: a chip asserts the claim is evidenced, and the whole point is that it is not.
used_for.session-2: the §05 citation triage on the required minimum distribution age, where it is one of the four citations to check and the page labels it as fabricated
```

## src-hallowell

```source
title:          Hallowell v. Commissioner, T.C. Memo. 2023-217
author:         not applicable
publisher:      not applicable
link:           not applicable
published:      not applicable
last_retrieved: not applicable
last_verified:  not applicable
confidence:     not applicable
kind:           fabricated
moving_target:  false
disclose_on_page: false
scope:          A deliberately fabricated citation used as exercise material in the session-4 §04 record sorter (record 6), labelled in the answer key and the section's source line. MUST NEVER CARRY A CONFIDENCE CHIP.
used_for.session-4: the §04 exercise, where it is the case cited in record 6 and the answer key names it as invented
```

## src-finra2026

```source
title:          2026 FINRA Annual Regulatory Oversight Report
author:         Financial Industry Regulatory Authority
publisher:      FINRA
link:           https://www.finra.org/rules-guidance/guidance/reports/2026-finra-annual-regulatory-oversight-report
published:      2025-12-09
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read. SUPERSEDED as the current edition: FINRA published the 2027 report on 7 December 2026 (record src-finra2027). This record stays because Sessions 1, 3 and 4 and the Session 4 reading card still cite the 2026 report. Audit 2026-12-08 (semester overhaul, Phase 5 batch 4): read in full. The page states no expectation and does not use the word "transact"; scope and the Session 4 use line rewritten to its own words, and Pass F moved the Session 4 agent-record sentences to src-finra2027.
confidence:     H
kind:           assigned_reading
moving_target:  false
scope:          FINRA's first standalone generative-AI section: things firms "may want to consider" (enterprise-level supervisory processes; testing for accuracy and bias; cybersecurity and threat-actor use; monitoring that "may include storing prompt and output logs") and, for AI agents that take action, things firms "may wish to consider" (including "how to track agent actions and decisions"). The report says it creates no new legal or regulatory requirement.
used_for.session-4: the monitoring sentence quoted beside slot 2 of the record, "may include storing prompt and output logs for accountability and troubleshooting; tracking which model version was used and when" (section 04); the assigned reading on the reading card
used_for.session-3: the Session 4 reading card (the assigned reading on the reading card)
```

## src-finra-inj

```source
title:          Understanding Generative AI and Prompt Injection Fundamentals
author:         Financial Industry Regulatory Authority
publisher:      FINRA
link:           https://www.finra.org/rules-guidance/key-topics/artificial-intelligence/understanding-generative-ai-and-prompt-injection-fundamentals
published:      2026-03-06
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).
confidence:     H
kind:           evidence
moving_target:  false
scope:          A self-regulatory organisation publishing a standalone primer on an attack technique, which is the evidence for the claim that prompt injection has left the research literature.
used_for.session-4: the sentence that a generative AI system "cannot reliably distinguish between legitimate operational instructions and these hidden malicious commands" (section 05); the March 2026 resource (Appendix D9)
```

## src-daly

```source
title:          Artificial Intelligence and the Future of Investment Management
author:         Daly, B., Director, Division of Investment Management
publisher:      SEC (speech delivered at the ICI Winter Board Meeting)
link:           https://www.sec.gov/newsroom/speeches-statements/daly-020326-artificial-intelligence-future-investment-management-remarks-investment-company-institute-ici-winter
published:      2026-02-03
last_retrieved: 2026-11-29
last_verified:
retrieval_note: The link is the sec.gov address the search engine returned on 2026-09-27 for this title, date and venue (Manalapan, Florida, delivered virtually). sec.gov is egress-blocked from the build, so the page itself was not re-read; the scope below stands on the earlier verification. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: Daly's October 2026 remarks at Stanford, same theme. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).
confidence:     H
kind:           evidence
moving_target:  false
scope:          NARROW. Speaking of a hypothetical "fund- or adviser-provided AI agent" that answers investors' questions, the Director says "Yes, there are liability questions." and "Yes, there are also regulatory questions: Would the model be considered marketing?" "Would it require registration as an investment adviser?" "How would we supervise it?" "These are real questions." He also says "These are not insurmountable challenges." and calls the speech "a request for engagement"; no comment period is opened. The supervision question is the regulator's ("we"), not a statement about a firm's supervision. The words "responsible" and "responsibility" do not occur. It says NOTHING about watermarking, SynthID, benchmark scores or model token counts. Scope corrected 2026-12-09 from findings/P5-batch-2.md (page read 2026-12-07).
used_for.session-4: the liability and regulatory questions the Director lists, quoted (section 02)
```

## src-owasp

```source
title:          OWASP GenAI LLM Top 10 2026 and OWASP Top 10 for Agentic Applications 2026
author:         OWASP GenAI Security Project
publisher:      OWASP GenAI Security Project, genai.owasp.org
link:           https://genai.owasp.org/2026/09/01/owasp-genai-security-project-unveils-2026-top-10-for-llm-applications-new-agent-control-standard-and-sponsors-as-community-tops-30000-members/
published:      2026-08-03
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Fetch of the cited link ATTEMPTED 2026-08-25 and REFUSED before it reached the source: owasp.org and genai.owasp.org are both blocked by the build environment's egress policy (403 on CONNECT), so last_retrieved stays unresolved — the cited page itself was never loaded. A SURROGATE was reachable and was read: the GitHub repository backing that exact project page, fetched 2026-08-25. Reading a surrogate is not retrieving the source and no date is written for one. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): the record is repointed from the owasp.org project page, which OWASP describes as an archive, to the project's dated announcement of the 2026 edition; the Agentic Top 10 page is genai.owasp.org/resource/2025-12-09/owasp-top-10-for-agentic-applications-for-2026; the publication date is on the owasp.org project page and in the announcement. The old link (owasp.org/www-project-top-10-for-large-language-model-applications/) is kept here as the archive. Audit 2026-11-14: the OWASP resource page (genai.owasp.org/resource/owasp-genai-llm-top-10-2026/, fetched and read) dates the LLM Top 10 2026 3 August 2026, so published moves from 4 to 3 August; the cited announcement link was not re-fetched, and the incident count in scope (6,639 against 7,714 in other summaries) is still unread. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) the announcement at the record link was read (dated "Sept. 2, 2026", posted September 1, 2026), with the resource page (dated "August 3, 2026") and the 2026 list: LLM01:2026 Prompt Injection is still first; Excessive Agency is third; "Hidden Context Exposure" replaces "System Prompt Leakage". The three pages say only "thousands of real-world AI security incidents": the 6,639 count and the quarter-weight are on none of them and stay unconfirmed (presumably in the PDF, not opened). Scope corrected from 4 to 3 August 2026 to agree with the published field. Pass F (2026-12-09): no served page cites this record now. The Session 4 inbox task was rebuilt on the vendor pages and FINRA, and the OWASP chips left with the old fix buttons; the record stays for the term-start read of the 2026 edition.
content_changed: 2026-08-25. THE SOURCE HAS MOVED. Established from the project's own GitHub repository, which the blocked page is built from. OWASP's own words describe the cited project page as maintained as a historical archive; active development moved to github.com/GenAI-Security-Project/GenAI-LLM-Top10 and a new edition, OWASP GenAI LLM Top 10 2026, was published 2026-08-04. DEPENDENT LESSON ELEMENTS: session-4 Appendix D9's claim that prompt injection is LLM01 SURVIVES the move intact — it is LLM01:2026 Prompt Injection in the new edition, and is now anchorable to a dated edition instead of an undated page. The CITATION does not survive: the `link` field points at an archive. The 'six of ten agentic categories' half of the same sentence is separately UNCONFIRMED — an Agentic Top 10 2026 v1.0 exists (published 2025-12-01) but sits on no reachable host and its category count was not read. NOT silently updated.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   leaderboard_position
recheck_before: session-4 Appendix D9 cites this record (three chips); the link points at the 2025 archive and the 2026 edition's URL is confirmed from a browser (term-start checklist item 11)
scope:          The LLM01 ranking for prompt injection in the 2026 edition of the LLM Top 10 (resource page dated 3 August 2026, announced in a release dated 2 September 2026; the incident count behind the ranking is unconfirmed) and the mapping into the agentic categories of the Top 10 for Agentic Applications for 2026 (published 9 December 2025). The ranking is revised between editions, so the position is a moving target even though the finding is not.
```

## src-cve

```source
title:          CVE-2025-32711 (EchoLeak, CVSS 9.3)
author:         Microsoft Security Response Center
publisher:      Microsoft Security Update Guide
link:           https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-32711
published:      2025-06-11
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The MSRC advisory is the primary; the EchoLeak name is Aim Security's; the NVD record at nvd.nist.gov/vuln/detail/CVE-2025-32711 was not confirmed from a browser. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B27): MSRC page read; identifier, score, release date and no-user-interaction confirmed. Scope rewritten to the page's words.
confidence:     H
kind:           evidence
moving_target:  false
scope: Microsoft's record: "Ai command injection in M365 Copilot allows an unauthorized attacker to disclose information over a network"; CVSS 9.3; no user interaction; "This vulnerability has already been fully mitigated by Microsoft"; listed as not publicly disclosed and not exploited; acknowledgement to Aim Labs. The name EchoLeak and the one-email mechanism are not on this page; they come from the researchers' write-up, which no build has read.
used_for.session-4: the public vulnerability record for CVE-2025-32711, quoted without the name EchoLeak (Appendix D9)
used_for.session-5: the did-what-the-text-said failure type, EchoLeak (Appendix E1)
```

## src-deloitte

```source
title:          Generative AI is expected to magnify the risk of deepfakes and other fraud in banking
author:         Lalchand, S., Srinivas, V., Maggiore, B., & Henderson, J.
publisher:      Deloitte Insights, Deloitte Center for Financial Services
link:           https://www.deloitte.com/us/en/insights/industry/financial-services/deepfake-banking-fraud-risk-on-the-rise.html
published:      2024-05-29
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The primary report; $12.3 billion to $40 billion by 2027, a 32 percent compound rate, stated as a forecast. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B36): page read; the $40 billion sentence quoted on the page is verbatim.
confidence:     M
kind:           evidence
moving_target:  false
scope:          US GenAI-enabled fraud losses projected from $12.3bn (2023) to $40bn (2027). A PROJECTION, NOT A MEASUREMENT, and the page says so.
used_for.session-4: the projected scale of generative-AI fraud, quoted and labelled a 2024 projection for 2027 on the four-attack board (Appendix D9)
```

## src-arup

```source
title:          A deepfake ‘CFO’ tricked British design firm Arup in $25 million fraud
author: Prakash, P.
publisher:      Fortune
link:           https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/
published:      2024-05-17
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The FT page is unreachable and ft.com is not indexed for the search tool; the FT's own post of 17 May 2024 says $25mn in 15 transfers to five Hong Kong banks; secondary coverage agrees (HK$200m). The FT headline still needs FT access (GAP). Audit 2026-11-29: still no reachable FT URL (ft.com refuses the build's fetch and the search tool); Fortune's report of 2024-05-17 is the indexed alternative. Replacement is with the instructor (DW row). Instructor decision 2026-11-29: recited from the unreachable FT page to Fortune's report of the same date, which the search index shows reporting about $25.6 million (HK$200 million) in 15 transfers, confirmed by Arup; title is the page title as indexed; byline not shown in search results; page not read by this build; confidence stays H on the two-independent-sources rule (Fortune, CNN as syndicated, ENR agree on the figure and the 15 transfers). Audit 2026-12-07: (semester overhaul, Phase 2 research) not re-read by the research (fortune.com not attempted). Phase 1 (Session 4, F06) found the in-text source line names the Financial Times while this record is Fortune, and two figures ($25 million, $25.6 million) under one chip; both are page fixes. Audit 2026-12-08 (browser read B05): article read; byline Prarthana Prakash, 17 May 2024; Fortune relays CNN Business. Pass F gives one figure on the page, $25.6 million (HK$200 million), and names Fortune in the source line.
confidence:     H
kind:           evidence
moving_target:  false
scope: Fortune, relaying CNN Business: an employee in Arup's Hong Kong office joined a video call "with deepfakes of Arup's CFO and other staff members" and "later transferred $25.6 million (200 million Hong Kong dollars) to the fraudsters over 15 transactions." The headline rounds to $25 million. The one deepfake figure the course endorses putting in front of a client.
used_for.session-4: the Arup deepfake video-call loss, $25.6 million (HK$200 million) over 15 transactions (Appendix D9)
```

## src-synthid

```source
title:          SynthID
author:         Google DeepMind
publisher:      Google DeepMind
link:           https://deepmind.google/models/synthid/
published:      [UNVERIFIED, needs source]
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Fetch ATTEMPTED 2026-08-25 and REFUSED before it reached the source: the Google DeepMind host is not permitted by the build environment's egress policy (HTTP 403 on CONNECT). This is a statement about this environment, NOT about the source — the source is not known to have moved or gone. No date is written, because no retrieval happened. Listed in docs/source-verification-queue.md as instructor work. STILL OPEN AFTER 2026-08-25, and this record now says which references are open rather than leaving them to be counted by hand. `src-synthid-text` was added that day for a page that WAS retrieved, and it closed exactly one of the eleven references — session-4:1476, the factual-responses claim. The other ten remain on this key and this page has still never been loaded: :1412 and :1416 are C2PA metadata and soft-binding claims that belong to the C2PA specification rather than to Google; :1425 and :1440 are the tournament-sampling mechanism, whose real authority is the Nature paper the retrieved page names and which no build has read either; :1443 and :1457 are image, video and audio robustness, which the retrieved page does not cover at all; :1460 is the adoption-figure paragraph, whose second sentence asserts what a page nobody has loaded currently says and now carries [UNCONFIRMED]; :1493 is the formatter-erases-the-slack claim; :1500 chips a sentence whose sources are Zhao, two arXiv preprints and Christ. Registered in docs/deferred-work.md as session-4 work. 2026-10-11, next-term Phase 5: FACTS google-synthid records the page, https://deepmind.google/models/synthid/, as still unreachable from the build container and reads it from primary-domain search snippets, so this record now carries that link and the FACTS retrieval date at M; a snippet is not a reading, and last_verified stays empty. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the dated SynthID Detector post and the Gemini-app image verification post on blog.google; the product page is undated and moves. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): page read in full 2026-12-08 (findings/P5-batch-2.md). Scope cut to what the page says; the screenshot and pixel claims left Session 4 with it.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendices D7 and D8
scope: Read in full 2026-12-08: "SynthID embeds digital watermarks directly into AI-generated images, audio, text or video."; for images and video, "an invisible digital watermark", "designed to stand up to modifications like cropping, adding filters, changing frame rates, or lossy compression"; audio from Lyria and NotebookLM; text "generated by the Gemini app and web experience"; "Gemini, Search and Chrome will check for a SynthID watermark, and let you know if it finds one." The page does not mention pixels, screenshots, tournament sampling, Imagen or a frequency-domain method.
used_for.session-4: what SynthID marks across images, video, audio and Gemini text, and the changes its image mark is designed to stand up to (Appendix D7)
last_retrieved.session-4: 2026-12-08
figures.session-4: what SynthID embeds and the four listed modifications (page read in full 2026-12-08, findings/P5-batch-2.md; FACTS google-synthid)
```

## src-synthid-text

```source
title:          SynthID: Tools for watermarking and detecting LLM-generated Text
author:         Google
publisher:      Google (Responsible Generative AI Toolkit)
link: https://web.archive.org/web/20251228175004/https://ai.google.dev/responsible/docs/safeguards/synthid
published:      2025-04-09
last_retrieved: 2026-12-08
last_verified:
retrieval_note: The 2025-04-09 in `published` is the page's OWN last-updated stamp, in UTC, not a publication date; it is a living documentation page and the stamp is the only date it carries. RETRIEVED OUTSIDE THIS BUILD ENVIRONMENT: the instructor's analyst surface loaded the page on 2026-08-25 and supplied the substantiations recorded in `scope`. This environment answers 403 on CONNECT for the host, so no generator here has read the page and none can re-check it. A retrieval is not a reading, so `last_verified` is EMPTY and stays that way until a human attests at a terminal. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): the live address now redirects to the DeepMind SynthID landing page, which carries none of the scoped claims. The record is repointed to the Internet Archive capture of 28 December 2025, read on 2026-12-08 (browser-read-results.md A19, B28): "SynthID Text watermarks are robust to some transformations—cropping pieces of text, modifying a few words, or mild paraphrasing—but this method does have limitations."; "Watermark application is less effective on factual responses"; "Detector confidence scores can be greatly reduced when an AI-generated text is thoroughly rewritten, or translated to another language."; "Watermark detection is probabilistic."; "SynthID Text is not designed to directly stop motivated adversaries from causing harm."
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendices D7 and D8
scope:          TEXT WATERMARKING ONLY. The boundary is load-bearing, because the sibling record `src-synthid` is cited for image, video and audio claims that this page does not reach. What it substantiates, and nothing outside this list: detection is probabilistic and returns watermarked, not watermarked, or uncertain, against two tunable thresholds; the signal survives cropping, changing a few words, and mild paraphrase; detector confidence is greatly reduced by thorough rewriting or by translation; watermarking is less effective on factual responses, because there is less opportunity to augment generation without decreasing accuracy; detector exposure is a three-way deployer choice between fully-private, semi-private and public; the scheme is not designed to stop motivated adversaries; and the underlying technical description is Dathathri et al., Scalable watermarking for identifying large language model outputs, Nature 634:818-823 (2024), https://www.nature.com/articles/s41586-024-08025-4. IT SUBSTANTIATES NO ADOPTION FIGURE AND NO MARKET-SHARE CLAIM, which is the fact that keeps session-4's scale paragraph open rather than closing it.
used_for.session-4: watermarks working less well on factual answers, and the three results a detector can return (Appendix D8); the published scheme behind the knockout figure (Appendix D7)
```

## src-claude-marks

```source
title:          How Claude marks AI-generated content
author:         Anthropic
publisher:      Claude Help Center, support.claude.com article 16266773
link:           https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Opened directly on 2026-09-25 and again, in full, on 2026-09-27, together with the Claude Content Checker page at claude.com/check-content. Quotations below are the pages' own words. Read again in full on 2026-10-12 and found to match the 2026-10-11 reading (FACTS claude-text-watermark). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) support article read in full; its per-model table now lists the text watermark for every model it names, with a caveat for six older models at non-default sampling (FACTS claude-text-watermark).
content_changed: 2026-10-12. The help page no longer gives 2 December 2026 as the date by which earlier models are all covered; it keeps a per-model list and says the law gives models launched before 2 August 2026 a transition period while marking is added. DEPENDENT LESSON ELEMENTS, RESOLVED 2026-10-12 in next-term Phase 5: session-4 Appendix D7, the Which models bullet, now cites the 14 August 2026 announcement, the 2 August 2026 launch rule and the per-model list, and no longer states a completion date; the §02 sorter line and the D8 talk box say supported Claude models.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendices D7 and D8
scope:          Claude models launched in the EU on or after 2 August 2026 mark generated text with an imperceptible watermark at launch, the law gives models launched earlier a transition period and Anthropic is adding marking to them, the page keeps a per-model list of which models and which surfaces mark text, and marking applies "to output from supported models wherever Claude is offered, worldwide". Files Claude makes of a supported type (such as PNG, JPG and SVG) carry signed Content Credentials following the C2PA standard. Text watermark detection is in private preview, "available to eligible organizations as required under EU law (such as regulators, law enforcement, media, fact-checkers, independent researchers, educational organizations, and EU civil society groups)" and to enterprises with their own Article 50 obligations, through a registration form. A detected mark "tells you that the content may have been processed by Claude" and does not confirm full provenance; "Lack of a detected mark doesn't mean the content wasn't AI-generated or processed": heavy editing, paraphrase, translation, very short passages, or metadata stripped "through format conversion, re-saving, screenshots, or other means". The free Claude Content Checker checks a file, in the browser, for a Claude-issued credential; "The tool does not check text." Anthropic signed the EU AI Act Article 50(2) Code of Practice on Transparency of AI-Generated Content. That the mark carries no account or user identifier is stated in the announcement, src-claude-watermark, which is the record to cite for it.
used_for.session-4: which Claude models mark their text and where that is listed, who can check a mark and what it shows, and the Content Credential on supported files (Appendices D7 and D8); the EU marking rule in the §02 sorter
```

## src-cfp-genai

```source
title:          Generative AI Ethics Guide: A Checklist for Upholding the Code and Standards
author:         CFP Board
publisher:      Certified Financial Planner Board of Standards, Inc.
link:           https://www.cfp.net/ethics/compliance-resources/2025/02/generative-ai-ethics-guide
published:      2025-02-25
last_retrieved: 2026-12-07
last_verified:
retrieval_note: NOT RETRIEVED. cfp.net and the press-release hosts are egress-blocked from this build environment (2026-09-25). The title, the February 2025 date and the substance in scope come from search-engine summaries of the guide and of CFP Board's press release of 25 February 2025, which is why the confidence is M. The instructor holds the PDF (instructor-notes/session-3.md, the 09-21 night) and can raise it by reading the page. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Page and PDF exist on cfp.net with the stated date; the pseudonym wording stays M until the PDF is read. Audit 2026-11-29: host not reachable from this build; search returns the guide itself as a PDF (cfp.net/-/media/files/cfp-board/standards-and-ethics/compliance-resources/cfp-board-ethics-and-generative-ai-checklist.pdf) and did not return this record's landing URL, so the landing URL is unconfirmed today; the link is left as is. Audit 2026-12-07: the landing page at the record link was read by the registry pass once cfp.net was allowed: "Generative AI Ethics Guide: A Checklist for Upholding the Code and Standards", "February 25, 2025", with a link to download the checklist; the news release of the same date was read too (FACTS cfp-genai-guide). The checklist PDF was not read, so the pseudonym wording in scope is still unverified and the record stays M.
confidence:     M
kind:           assigned_reading
moving_target:  false
scope:          A checklist for CFP professionals using generative AI: safeguard confidentiality, including using pseudonyms and anonymisation to remove confidential information before uploading; verify the accuracy of output; confirm the platform stores output in compliance with recordkeeping rules; confirm the vendor commits to notice of data breaches; and keep professional judgment with the professional.
used_for.session-4: using pseudonyms and removing identifying details before upload (§02, Appendix D1)
used_for.session-3: the Session 4 reading card (the assigned reading on the reading card)
used_for.session-0.1: the Session 1 reading card (pages 2 to 7 of the guide)
```

## src-cfp-code

```source
title:          Code of Ethics and Standards of Conduct
author:         CFP Board
publisher:      Certified Financial Planner Board of Standards, Inc.
link: https://www.cfp.net/ethics/code-of-ethics-and-standards-of-conduct
published:      2019-10-01
last_retrieved: 2026-12-25
last_verified:
retrieval_note: NOT RETRIEVED. cfp.net is egress-blocked from this build environment (2026-09-25). Standard A.14's name and its reasonable-care duty are carried from the instructor's own run sheet for the 2026-09-21 session, which names Standards A.9 and A.14 at high confidence from the Code itself; the wording on the session-4 page is a paraphrase, not a quotation, and the chip is M until the page is read. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Effective 1 October 2019; Standard A.14's title reads "and", not "or". Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. READ 2026-12-25 on cfp.net (the earlier link was a PDF). Standard A.9, Confidentiality and Privacy: disclosure is allowed "To a CFP Professional's Firm or other persons with whom the CFP professional is providing services to or for the client, when necessary to perform those services"; the professional "must take reasonable steps to protect the security of non-public personal information about any client". Raised to H on that read.
confidence: H
kind:           evidence
moving_target:  false
scope:          Standard A.14, Duties When Selecting, Using, and Recommending Technology: a CFP professional must exercise reasonable care and judgment when selecting, using or recommending technology in providing professional services. Standard A.9, Confidentiality and Privacy.
used_for.session-4: Standard A.14, reasonable care in selecting and using technology (Appendix D3)
used_for.session-3: the two halves of Standard A.9 on sharing and protecting client information (Appendix C8)
last_retrieved.session-3: 2026-12-25
```

## src-sec-withdraw

```source
title:          Withdrawal of proposed regulatory actions, including Conflicts of Interest Associated with the Use of Predictive Data Analytics (S7-12-23)
author:         U.S. Securities and Exchange Commission
publisher:      SEC, Release Nos. 33-11377; 34-103247; IA-6885; IC-35635
link:           https://www.sec.gov/rules-regulations/2025/06/s7-12-23
published:      2025-06-12
last_retrieved: 2026-12-07
last_verified:
retrieval_note: NOT READ FROM THE SEC. The withdrawal on 12 June 2025 of fourteen proposals, the predictive data analytics proposal of August 2023 among them, is reported consistently by several law-firm client alerts reached through search on 2026-09-25; the SEC page itself was not loaded from this build. M until it is. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Release numbers added; raised M to H on the release and the Federal Register notice. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) the S7-12-23 page read through the fetch tool; release numbers and the 12 June 2025 date held (FACTS sec-pda-withdrawal).
confidence:     H
kind:           evidence
moving_target:  false
scope:          That the SEC withdrew its 2023 proposal on conflicts of interest from predictive data analytics used by broker-dealers and investment advisers, on 12 June 2025, together with thirteen other proposals; any future rule would need a new proposal.
used_for.session-4: the withdrawn 2023 predictive data analytics proposal, withdrawn on 12 June 2025 (§02 sorter and bullets)
last_retrieved.session-4: 2026-10-11
figures.session-4: the withdrawal date, 12 June 2025 (FACTS sec-pda-withdrawal, from sec.gov snippets read 2026-10-11)
```

## src-anthropic-terms

```source
title:          Consumer Terms of Service, Commercial Terms of Service and Privacy Policy
author:         Anthropic
publisher:      Anthropic, anthropic.com/legal
link:           https://www.anthropic.com/legal/commercial-terms
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope:          Consumer plans: Anthropic may use chats "including training our models, unless you opt out of training through your account settings"; retention five years if training is allowed, 30 days if not; the Consumer Terms are a contract between the individual and Anthropic. Commercial plans (Team, Enterprise, the API): "Anthropic may not train models on Customer Content from Services" (Section B); the Customer "retains all rights to its Inputs, and owns its Outputs" (Section B); Confidential Information may be used only to exercise rights and perform obligations under the Terms and is destroyed promptly on request (Sections E.2, E.4); the Terms are an agreement between Anthropic and the organisation the signer represents, and nobody may accept for an organisation without legal authority to bind it.
retrieval_note: Opened directly on 2026-09-27: the Commercial Terms (effective 17 June 2025), the Consumer Terms (effective 8 October 2025), the Privacy Policy (effective 10 September 2026) and the 28 August 2025 news post on the consumer training change. The consumer-side retention figures (five years if training is allowed, 30 days if not) are stated in the news post and on the Claude Code data-usage page; privacy.claude.com itself could not be opened. Earlier retrieval 2026-08-14. Audit 2026-10-27 (fetched in full): verified. Commercial Terms (17 June 2025), Consumer Terms dated 2025-10-08, Privacy Policy (10 September 2026) and the 28 August 2025 post all match. Supplement: anthropic.com/legal/consumer-terms and anthropic.com/news/updates-to-our-consumer-terms. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).
used_for.session-4: the consumer training clause and its opt-out, and the business plans' exclusion from training (Appendices D2 and D3), and the Commercial Terms' exclusion of training behind a Claude API key in the Live API box (above section 00)
used_for.session-1: the Commercial Terms' exclusion of training behind a Claude API key, in the live model console (in §03)
used_for.session-5: the consumer training default behind the chat assistant's Where answer (Appendix E9)
used_for.session-0.1: what the model training setting decides, that Anthropic may use chats for training unless you opt out, and that you change it in your Privacy Settings (section 00)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: training "unless you opt out of training through your account settings" (Consumer Terms) and "You can change your choice in your Privacy Settings at any time." (the 28 August 2025 news post), both read in full 2026-12-08 (findings/P5-batch-1.md); the plan list and the setting's name are cited to src-claude-pricing and FACTS claude-consumer-retention, not to this record; no default stated
```

## src-directory

```source
title:          Browse skills, connectors, and plugins in one directory
author:         Anthropic
publisher:      support.claude.com article 14328846
link:           https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Audit 2026-10-27 (fetched in full): verified with corrections. Page shows Updated September 25, 2026. The earlier scope clause that organisation sharing is off by default is not on the page and is dropped. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) this record's page was not re-read. The changelog entry "One Plugins page in Claude" (20 November 2026, record src-claude-plugins-page) says one Plugins page replaces the separate Skills, Connectors and Plugins tabs and "Customize in the sidebar becomes Plugins", which makes the Session 0.1 click path wrong on personal plans. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) page read in full by the source re-read (findings/P5-batch-2.md): confirmed, with one drift: "Click \"Customize\" or \"Plugins\" in the left sidebar." Session 0.1 now names both labels.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-0.1
scope:          The sidebar entry ("Click \"Customize\" or \"Plugins\" in the left sidebar") and its three tabs (Skills, Connectors, Plugins), install and enable semantics, "Click \"Connect\" on any service to start the authentication flow", and directory-installed skills being view-only.
used_for.session-0.1: where the connectors catalog sits: Plugins or Customize in the left sidebar, then connectors (section 05)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: the sidebar entry reads Customize or Plugins; tabs Skills, Connectors and Plugins; Connect on a service starts the authentication flow (read in full 2026-12-08, findings/P5-batch-2.md)
```

## src-effort

```source
title:          Change the model, effort, and thinking settings
author:         Anthropic
publisher:      support.claude.com article 8664678
link:           https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Audit 2026-10-27 (fetched in full): verified with corrections. All six claims in scope are live, including the five effort levels, xhigh on Opus 4.7 and later, and that thinking cannot be switched off on Opus 5. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read in full, and its markdown again by the registry pass: five levels (Low, Medium, High, Extra high, Max); "Low and Medium work well for routine tasks and stretch your usage further"; "High offers the best overall balance of quality and speed"; thinking cannot be turned off on six named models (FACTS claude-effort-menu). last_retrieved is not advanced because the pages that cite this record have not been checked against the new text. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) article read in full by the source re-read (findings/P5-batch-3.md): confirmed. Session 0.1 section 01 now names effort as a control in the model menu, from "The model menu next to the send button controls three settings: which Claude model you're chatting with, how much effort it puts into each response, and whether it uses thinking." and "Higher effort means more thorough responses, but they take longer and use more tokens, so you'll reach your usage limits faster." (both quoted in FACTS claude-effort-menu and findings/P2-practice-shifts.md F14).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-0.1
scope:          The five effort levels, which models carry the effort selector, extended thinking not being disableable in Claude on Opus 5, xhigh requiring Opus 4.7 or newer, the rule that a change applies starting with Claude's next response, and admin role gating of models and effort levels.
used_for.session-4: effort as the setting you change on current models (Appendix D5)
used_for.session-0.1: that the model menu sets three things (the model, the effort and thinking) and that higher effort is more thorough, slower and uses limits faster (section 01 and the vocabulary card)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: three settings in the model menu; no level is named on the page (FACTS claude-effort-menu; read in full 2026-12-08, findings/P5-batch-3.md)
used_for.session-1: that the model menu sets the model, the effort and thinking, that each model has a recommended level marked as the default, and that higher effort is more thorough, slower and uses limits faster (section 05, step 1b, and the glossary card)
```

## src-memory

```source
title:          Use Claude's chat search and memory to build on previous context
author:         Anthropic
publisher:      support.claude.com article 11817273
link:           https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Audit 2026-10-27 (fetched in full): verified with corrections. All claims live; the toggle is now named Memory from chats under Settings, Your Claude; the no-organisation-controls statement for Team now applies to legacy Team plans only. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read as page HTML. MOVED: memory is "on by default for Free, Pro, Max, and Ultra plans", and on Team and Enterprise "In most organizations created on or after October 31, 2026 (Pacific Time), memory starts on for each member"; project chats also use account memory. last_retrieved is not advanced because Session 0.1 still states the earlier default. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) article read in full by the source re-read (findings/P5-batch-4.md); the article has been rewritten since October. Scope, plan list and figures corrected from its quotations: Ultra added; the Team and Enterprise default now turns on the organization's creation date (31 October 2026, Pacific Time); the settings path is "Settings > Your Claude (or Settings > Memory in the older Settings layout)"; "Owners and Primary Owners can turn memory on or off for the organization in Organization settings > Capabilities" on Team and Enterprise alike, and "Turning off memory at the organization level doesn't delete existing memory entries", which contradicts two items of the earlier scope (Team plans having no organisation-level controls; what disabling deletes); project memory is used alongside account memory unless "Use account memory" is turned off. Session 0.1 sections 01, 07, 08, 10 and 11 were rebuilt against these quotations the same day, so last_retrieved moves.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-0.1
scope:          Memory "is on by default for Free, Pro, Max, and Ultra plans on the web, Claude Desktop, and Claude Mobile". "On Team and Enterprise plans, owners control whether memory is available. In most organizations created on or after October 31, 2026 (Pacific Time), memory starts on for each member unless they've turned it off before with the same account. In older organizations, it's off for each member until they turn it on." "Owners and Primary Owners can turn memory on or off for the organization in Organization settings > Capabilities. This organization-wide setting is on by default."; "Turning off memory at the organization level doesn't delete existing memory entries." Where it is managed: "Settings > Your Claude (or Settings > Memory in the older Settings layout)"; the legacy experience is under "Settings > Your Claude (or Settings > Capabilities in the older Settings layout)". "Claude saves memory as a set of individual topics as you chat, rather than summarizing conversations after they end"; in the legacy experience the synthesis "is updated every 24 hours". Everything remembered is listed under Topics, each readable, editable and deletable. Project memory: "Each project has its own memory. While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects"; to keep it fully separate, turn off "Use account memory". One chat without memory: the "+" menu, "Memory" off, before the first message; "Unlike an incognito chat, the chat stays in your chat history". Never saved, even on request: government ID numbers, criminal history, financial account numbers, immigration status. "When a conversation is deleted, including under a retention period, memory entries generated from it aren't removed, but you can delete individual memories while memory is on." Pause keeps existing memory and stops using and adding to it; Reset "Permanently deletes all memories including project memories". On Enterprise and Team, incognito chats are included in standard data exports and follow the organization's retention policies (retained for at least 30 days). Past-chat search is on the paid plans (Pro, Max, Ultra, Team, Enterprise), appears as tool calls, is limited to the project inside a project, and is unavailable where an Enterprise organization uses customer-managed encryption keys. Upgraded from M to H by the verified evidence annex, section A; read in full again 2026-10-13 and 2026-12-08.
used_for.session-0.1: that a paid plan can search past chats with Search and reference chats on, what memory saves and where it is managed, who controls it by plan, how a project's memory sits beside account memory, what is never saved, the Memory switch in the + menu for one chat, that deleting a chat leaves its memory entries, and what an incognito chat leaves out of history and memory (sections 01, 07, 08, 10 and 11)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: memory on by default for Free, Pro, Max and Ultra; on Team and Enterprise most organizations created on or after 31 October 2026 start with it on for each member and older ones with it off until the member turns it on; managed under Settings > Your Claude (Settings > Memory in the older layout); never saved: government ID numbers, criminal history, financial account numbers, immigration status; deleting a chat does not delete the memory made from it (read in full 2026-12-08, findings/P5-batch-4.md)
used_for.session-2: Appendix B4, memory as a source of run-to-run difference
used_for.session-4: the memory flip card in the then-and-now deck: memory saved as a set of topics as you chat, on by default on consumer plans (Appendix D5)
used_for.session-1: the opening recall, item 1: that a new chat starts empty apart from what custom instructions and memory add
used_for.session-5: that deleting a chat leaves the memory entries made from it, behind the memory sorter (Appendix E7)
```

## src-models

```source
title:          Models overview
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/models/overview
published:      not applicable
last_retrieved: 2026-12-25
retrieval_note: Re-fetched 2026-09-13 at the page's current address for session-2 §01. Every Claude model ID is a pinned snapshot, including the dateless IDs from the 4.6 generation on; Fable 5.1 is the current flagship at $10 / $50 per MTok and Fable 5 is listed as a legacy model, still available. Audit 2026-10-27 (fetched in full): verified with corrections. Until this audit the scope named Haiku 4.5 at 200K as the fourth current model; the page now lists Haiku 5.5 at 1M and Haiku 4.5 among the legacy models. Same page as src-anthropic-models-overview (that record's address redirects here); the two records are not merged because the other one is cited only by session-5, which this pass does not touch. Audit 2026-11-14 (fetched in full): Claude Fable 5.2 (claude-fable-5-2, not sooner than 9 November 2027) replaced Fable 5.1 as the first of the four latest models; 1M context and 128K output on all four. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) models overview read in full; 1M context and 128K output unchanged for the four current models (FACTS claude-context-window). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: models overview read in full 2026-12-07 (findings/P2-anthropic.md A8); 1M context unchanged. Re-read 2026-12-25 for the Session 3 use: the claim still holds.
last_verified:
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-0.1
scope:          The four current models (Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5), each with a 1M context window; which models carry adaptive against extended thinking, and effort defaults; that every model ID is a pinned snapshot; about 555,000 words to the million tokens. The comparison table also carries each model's price per MTok and a reliable knowledge cutoff of June 2026; neither figure is quoted from this record in any lesson.
used_for.session-0.1: the 1M-token context window of the current Claude models (section 01)
last_retrieved.session-0.1: 2026-12-07
figures.session-0.1: 1M tokens of context on the current Claude models (FACTS claude-context-window, read in full 2026-10-11)
used_for.session-2: Appendix B4, the pinned-snapshot statement behind the version item in the run-to-run list
last_retrieved.session-2: 2026-10-11
figures.session-2: none typed; the version item paraphrases the page's statement that every model ID is a pinned snapshot
used_for.session-1: the 1M-token context window of the current Claude models (Appendix A2)
used_for.session-3: the 1M-token context window of the current Claude models, beside the 200,000-token rule of thumb from 2024 (Appendix C2)
last_retrieved.session-3: 2026-12-25
figures.session-3: 1M tokens of context on the current Claude models (FACTS claude-context-window, read in full 2026-10-11)
last_retrieved.session-1: 2026-10-11
figures.session-1: context window of 1M tokens on Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 (FACTS claude-context-window, read in full 2026-10-11)
used_for.session-4: the 1M-token context window of the current Claude models, on the context-window card of the then-and-now deck (Appendix D5)
last_retrieved.session-4: 2026-10-11
figures.session-4: 1M tokens of context on the current Claude models, about 555,000 words (FACTS claude-context-window, read in full 2026-10-11)
```

## src-personalization

```source
title:          Understanding Claude's personalization features
author:         Anthropic
publisher:      support.claude.com article 10185728
link:           https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Audit 2026-10-27 (fetched in full): verified with corrections. Styles are no longer on the page; it now lists instructions, project instructions and skills. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-0.1
scope:          Profile instructions applying account-wide, project instructions, skills as a separate mechanism, and five projects on the free plan.
used_for.session-0.1: what custom instructions and project instructions are, where each applies, the setting's label on the current and the older Settings layout, and that a Free account can hold five projects (sections 02 and 03)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: instructions "will be applied to all of your conversations with Claude", under "Instructions" (or "Instructions for Claude" in the older Settings layout); project instructions "only apply to chats within that project"; Free accounts can create five projects (read in full 2026-12-08, findings/P5-batch-1.md)
used_for.session-2: Appendix B4, standing instructions as a source of run-to-run difference; and the retrieval bridge's fourth item, which restates Session 1's scope table: account instructions shape every new conversation, project instructions one project (section 00)
used_for.session-1: the opening recall, item 2: account instructions apply to every conversation and project instructions to one project; and section 05: where custom instructions are set, under Instructions (Instructions for Claude on the older Settings layout)
```

## src-tools3

```source
title:          When should I use web search, extended thinking, and research?
author:         Anthropic
publisher:      support.claude.com article 11095361
link:           https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research
published:      2026-06-02
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Audit 2026-10-27 (fetched in full): verified with corrections. Dated June 2, 2026 on the page; the one-or-two against five-or-more tool-call wording is verbatim. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article read in full 2026-12-08 (findings/P5-batch-2.md): confirmed; the step-count bands in Session 0.1 section 04 are its figures.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-0.1
scope:          One to two tool calls for web search on a factual query, five or more tool calls over one to three minutes for research, and the combined behaviour of the two.
used_for.session-0.1: when web search suits a question and when research does: one or two tool calls against five or more over one to three minutes (section 04)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: web search for plain factual queries that take one or two tool calls; research for five or more tool calls over one to three minutes (the page is dated 2 June 2026, read in full 2026-10-13)
```

## src-openai-data

```source
title:          How your data is used to improve model performance
author:         OpenAI
publisher:      OpenAI Help Center, article 5722486
link:           https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. help.openai.com and openai.com are egress-blocked from this build environment (2026-09-27). The figures in scope come from search-engine summaries of this article and of "Chat and file retention in ChatGPT" (article 8983778), which is why the confidence is M. Read both pages before teaching the numbers. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the retention figures belong to Chat and file retention in ChatGPT (help.openai.com article 8983778). Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): both articles were read in full on 2026-12-08 (findings/P5-batch-3.md). "ChatGPT for Healthcare" and "(formerly Team)" are not on the page and are dropped from scope; the retention sentences are attributed to article 8983778 (https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt). Confidence left at M so chips on pages outside this pass still match; the read supports H. 2026-12-25: raised to H on decision 6.1 of 2026-12-12; the retention sentences moved to src-openai-retention. This record now backs the training setting only.
confidence: H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope: Article 5722486: "When you use our services for individuals (Free, Plus, Pro), we may use your content to train our models. You can choose whether your conversations help improve our models. To opt out, turn off Improve the model for everyone under Settings > Data controls in ChatGPT"; "By default, we don't use inputs or outputs from ChatGPT Business, ChatGPT Enterprise, ChatGPT Edu, or our API to improve our models." The article does not use the words "on by default". Retention is on article 8983778, Chat and file retention in ChatGPT: "Regular and archived chats remain saved to your account until you delete them or an applicable workspace retention policy removes them."; a deleted chat is scheduled "for permanent deletion from its systems within 30 days", with stated exceptions; a temporary chat may be kept "for up to 30 days for safety purposes". Every one of these is a term the vendor can change without notice.
used_for.session-4: ChatGPT's consumer training switch and the business plans' exclusion from training (Appendix D2)
used_for.session-1: that ChatGPT consumer content may be used for training unless the setting is turned off, in the other-assistants table (Appendix A7)
```

## src-openai-retention

```source
title:          Chat and file retention in ChatGPT
author:         OpenAI
publisher:      OpenAI Help Center, article 8983778
link:           https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt
published:      not applicable
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Added 2026-12-25 with DW-245: the retention sentences had been chipped to article 5722486, which does not carry them. Page read in full 2026-12-25.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope:          "Regular and archived chats remain saved to your account until you delete them or an applicable workspace retention policy removes them."; a deleted chat is scheduled "for permanent deletion from its systems within 30 days", with stated exceptions; a temporary chat may be kept "for up to 30 days for safety purposes".
used_for.session-4: how long ChatGPT keeps a chat on a personal plan (Appendix D2)
```

## src-ms-copilot

```source
title:          Privacy FAQ for Microsoft Copilot
author:         Microsoft
publisher:      Microsoft Support
link:           https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. support.microsoft.com is egress-blocked from this build environment (2026-09-27). The figures in scope come from search-engine summaries of this FAQ and of "Conversation history in Microsoft Copilot", which is why the confidence is M. Read both pages before teaching the numbers. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The setting is named Training on conversation activity (and Training on voice conversations) on Microsoft's privacy-controls page; the takes-effect-within-30-days clause is on no returned page and is dropped. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): FAQ and sibling privacy pages read on 2026-12-08 (findings/P5-batch-4.md; browser-read-results.md A18). The record described the retired app; scope rewritten. The current app's retention period is an open gap, marked on the page. Re-read 2026-12-25 (instructor decision 4.6): the two pages for the app available since 18 August 2026 (support.microsoft.com privacy/microsoft-copilot/overview and activity-history) state no keeping period. The older app's FAQ gives 18 months and tells users to sign in to the updated app by 31 December 2026 to keep their chats.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope: The FAQ now says its Model Training section "applies only to the older version of the Microsoft Copilot app": "An updated version of the Microsoft Copilot app for web, desktop, and mobile devices is available as of August 18, 2026." For the older app: "Except for certain categories of users or users who have opted out, Microsoft uses data from Bing, MSN, Copilot, and interactions with ads on Microsoft for AI training." and "By default, we store conversation activity for 18 months." For the current app, Microsoft's privacy pages (support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history and /privacy-controls): "Prompts, responses, and your file contents when using the Microsoft Copilot app aren't used to train foundation models."; the controls page lists no model-training switch; no retention period is given on the pages read.
used_for.session-4: that the current Copilot app does not train foundation models on prompts and has no training switch, that its pages give no keeping period, and the older app's 18 months (Appendix D2)
```

## src-ms-copilot-edp

```source
title: Enterprise data protection in Microsoft Copilot and Microsoft Copilot Chat
author:         Microsoft
publisher:      Microsoft Learn
link: https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. learn.microsoft.com is egress-blocked from this build environment (2026-09-27). The substance in scope comes from search-engine summaries of the page, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; search did not return this URL and returned "Microsoft Copilot Chat Privacy and Protections" (learn.microsoft.com/en-us/copilot/plan/privacy-and-protections) carrying the same enterprise data protection text, which suggests the page moved; unconfirmed, link left as is. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): read in full for the first time on 2026-12-08 (findings/P5-batch-1.md); the address redirects to /copilot/plan/enterprise-data-protection and the title no longer says "Microsoft 365"; "Last updated on 2026-11-04". Link, title and scope corrected. Confidence left at M so chips match; the read supports H.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope: For Microsoft Copilot and Microsoft Copilot Chat "as used by organizations", covered by the Microsoft Products and Services Data Protection Addendum: "prompts and responses are protected by the same contractual terms and commitments widely trusted by our customers for their emails in Exchange and their files in SharePoint"; "encryption at rest and in transit"; "the prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation models." The page does not use the words "work or school account"; "work account" on the lesson page is the lesson's gloss.
used_for.session-4: prompts and responses under a work account are not used to train the foundation models (Appendix D2)
```

## src-gemini-privacy

```source
title:          Gemini Apps Privacy Hub
author:         Google
publisher:      Gemini Apps Help, answer 13594961
link:           https://support.google.com/gemini/answer/13594961
published:      not applicable
last_retrieved: 2026-12-25
last_verified:
retrieval_note: NOT RETRIEVED. support.google.com is egress-blocked from this build environment (2026-09-27). The figures in scope come from search-engine summaries of this hub and of "Manage and delete your activity in Gemini Apps" (answer 13278892), which is why the confidence is M. Read both pages before teaching the numbers. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): the hub (dated "Last updated: December 2, 2026") and help answer 13278892 were read in full on 2026-12-08 (findings/P5-batch-2.md; browser-read-results.md C06). The setting is "Gemini History", not "Keep Activity" or "Gemini Apps Activity"; "72 hours" is nowhere on the page and the off-state figure is "around 2 months". Scope and use lines rewritten to the quotations. Confidence left at M so the chips on pages outside this pass still match; the read supports H. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H. 2026-12-25: read again live; the quoted lines are unchanged.
confidence: H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope: The control is named "Gemini History". Help answer 13278892: "If you're 18 or over, History is on by default." and "Gemini history older than 18 months is auto-deleted by default."; the hub: "You can change your auto-delete setting in Gemini History from the default of 18 months to 3 months, 36 months, or indefinite." With History off: "future chats will still be saved for around 2 months". "If History is off and you don't submit feedback, Google also does not use your future chats to train generative AI models." Reviewed chats "are retained for up to three years". The hub warns: "Please don't enter confidential information that you wouldn't want a reviewer to see or Google to use to improve our services".
used_for.session-4: Gemini History on by default for adults, the 18-month auto-delete, human review and the three-year keep of reviewed chats, and around two months with History off (Appendix D2)
```

## src-gemini-workspace

```source
title:          Generative AI in Google Workspace Privacy Hub
author:         Google
publisher:      Google Workspace Help, answer 15706919
link: https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub
published:      not applicable
last_retrieved: 2026-12-25
last_verified:
retrieval_note: NOT RETRIEVED. support.google.com is egress-blocked from this build environment (2026-09-27). The substance in scope comes from search-engine summaries of the page, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): read in full for the first time on 2026-12-08 at its new host (findings/P5-batch-3.md; "Last updated: October 6, 2026"). The advertising clause is not on the page and is dropped from scope. Confidence left at M so chips match; the read supports H. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H. 2026-12-25: read again live; the quoted lines are unchanged.
confidence: H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope: "Your content is not human reviewed or otherwise used for Generative AI model training outside your domain without permission."; "Workspace does not use customer data for training models without customer's prior permission or instruction."; "User prompts are considered customer data under the Cloud Data Processing Addendum."
used_for.session-4: Workspace prompts not used to train models and not reviewed by humans (Appendix D2)
```

## src-deepseek

```source
title:          Wiz Research uncovers exposed DeepSeek database leaking sensitive information, including chat history
author:         Nagli, G. (Wiz Research)
publisher:      Wiz blog
link:           https://www.wiz.io/blog/wiz-research-uncovers-exposed-deepseek-database-leak
published:      2025-01-29
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. wiz.io is egress-blocked from this build environment (2026-09-27). The facts in scope come from search-engine summaries of the post and of the reporting that cited it (TechCrunch, The Register, SecurityWeek, 30 January 2025), which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; search returned Wiz Research pages and secondary coverage of the finding but not this post's URL; unconfirmed today, last confirmed 2026-10-27.
confidence:     M
kind:           evidence
moving_target:  false
scope:          A publicly reachable ClickHouse database belonging to DeepSeek held over a million lines of log streams, including chat history, API keys and back-end details, with no authentication. Wiz disclosed it and DeepSeek secured it promptly. The lesson uses it as the "logs" leak: the vendor's own record of what was typed.
used_for.session-4: the DeepSeek database left open with over a million log lines, chat history included (Appendix D2)
```

## src-chatgpt-index

```source
title:          Your public ChatGPT queries are getting indexed by Google and other search engines
author:         TechCrunch
publisher:      TechCrunch
link:           https://techcrunch.com/2025/07/31/your-public-chatgpt-queries-are-getting-indexed-by-google-and-other-search-engines
published:      2025-07-31
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. techcrunch.com is egress-blocked from this build environment (2026-09-27). The facts in scope come from search-engine summaries of this article and of Search Engine Land's and Search Engine Journal's reporting of the same days, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. OpenAI pulled the discoverable option within hours (Stuckey quote). Supplement: TechCrunch, 27 July 2026, on Claude shared chats and artifacts indexed by Google. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.
confidence:     M
kind:           evidence
moving_target:  false
scope:          Conversations shared from ChatGPT with the "make this chat discoverable" box ticked appeared in Google search results in late July 2025; OpenAI removed the option within days. The lesson uses it as the "caches" leak: a copy a search engine has made is the search engine's, whatever the vendor does next. The count of indexed chats (reported as about 4,500) is not stated on the page.
used_for.session-4: shared ChatGPT chats appearing in Google search results, and the option's withdrawal (Appendix D2)
```

## src-meta-feed

```source
title:          Meta AI's discover feed is full of revealing personal info: here's how to protect your privacy
author:         Bouman, A.
publisher:      Tom's Guide
link:           https://www.tomsguide.com/computing/online-security/meta-ais-discover-feed-is-full-of-revealing-personal-info-heres-how-to-protect-your-privacy
published:      2025-06-13
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. The article's own headline uses a dash where this record uses a colon, so that the injected footer adds no em dash to the lesson. The facts in scope come from search-engine summaries of this article and of the Mozilla Foundation's campaign page on the same feed (June 2025), which is why the confidence is M. A stronger citation (the original reporting) is a review-list item. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The page headline uses an em dash; the colon in the record is an editorial substitution. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.
confidence:     M
kind:           evidence
moving_target:  false
scope:          The Meta AI app's Discover feed showed conversations people had shared with a Share button, many of them plainly private (medical, legal, financial, tied to real names), with little warning that sharing meant publishing. The lesson uses it as the "uncovered features" leak: a feature nobody's policy covered.
used_for.session-4: the Meta AI app's Share button posting private chats to a public feed (Appendix D2)
```

## src-anthropic-threat

```source
title:          Detecting and countering misuse of AI: September 2026
author:         Anthropic
publisher:      Anthropic
link:           https://www.anthropic.com/threat-intelligence-report-september-2026
published:      2026-09
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Retrieved 2026-09-27 through a summarising fetch, not read whole. The passage the lesson rests on was returned verbatim: "If their monitoring AI agents identified that any of their deployed malware was detected by a security product, agents would then set about the process of autonomously modifying and rebuilding the malware to evade the existing detections." Read the report before teaching the case. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-08 (semester overhaul, Phase 5 batch 3): the $1.5 to 2.5 million figure belongs to an earlier data-theft intrusion, not to the prompt injection; Pass F rewrote the Session 4 sentence to say so.
confidence:     H
kind:           evidence
moving_target:  false
scope:          Anthropic's fourth threat-intelligence report, covering misuse disrupted between December 2025 and August 2026 across seven harm areas. The case the lesson uses (GTG-20006, assessed as a Russian espionage actor) had AI agents watch security products for detections of its deployed malware and rebuild the malware until it evaded them. The lesson names no group and quotes no tradecraft beyond that sentence.
used_for.session-4: an espionage group's agents watching security tools for detections of their malware and rebuilding it until undetected; and a financially motivated group that injected instructions into an AI vendor's evaluation sandbox, having earlier sought between $1.5 and 2.5 million for data from a separate intrusion (Appendix D9)
```

## src-gtig-ai

```source
title:          GTIG AI Threat Tracker: Advances in threat actor usage of AI tools
author:         Google Threat Intelligence Group
publisher:      Google
link:           https://cloud.google.com/blog/topics/threat-intelligence/threat-actor-usage-of-ai-tools
published:      2025-11-05
last_retrieved: 2026-11-29
last_verified:
retrieval_note: NOT RETRIEVED. services.google.com and cloud.google.com are egress-blocked from this build environment (2026-09-27). The facts in scope come from search-engine summaries of the report and of the reporting on its release (The Hacker News, BleepingComputer, Infosecurity Magazine, 5 November 2025), which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Blog post address; outlets date it 4 or 5 November 2025; the every-hour wording should be verified before teaching. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).
confidence:     M
kind:           evidence
moving_target:  false
scope:          PROMPTFLUX, a VBScript dropper that called the Gemini API to request obfuscated rewrites of its own source code, described as experimental and not yet able to do real damage; PROMPTSTEAL, which generated commands through a hosted model; and the report's statement that, for the first time, malware families used large language models during execution. Google disabled the associated API access.
used_for.session-4: a program that asked a model to rewrite its own code every hour (Appendix D9)
```

## src-joa-prompt

```source
title:          Writing an effective AI prompt for an audit
author: Arman, D.
publisher:      Journal of Accountancy, A&A Focus newsletter (AICPA)
link:           https://www.journalofaccountancy.com/newsletters/a-a-focus/writing-an-effective-ai-prompt-for-an-audit/
published:      2025-11-17
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. journalofaccountancy.com is egress-blocked from this build environment (2026-09-27). The syllabus lists this reading as "Writing an Effective AI Prompt for an Audit Trail"; the page's own title, as the search engine returns it, is the one recorded here, and the November 2025 date is from the same summary. The article was not read, so the lesson claims nothing about what it says: it names it as the assigned reading behind the record block and no more. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. An A&A Focus webcast recap (Durak, Supkis Cheek, the STAR framework); the Journal dates it 17 November 2025; the byline is not shown in search metadata. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B07): byline "By Dave Arman, CPA", 17 November 2025; a write-up of the 5 November A&A Focus webcast.
confidence:     M
kind:           assigned_reading
moving_target:  false
scope:          The assigned reading for §04, from the Journal of Accountancy's A&A Focus series on AI in audit work. Its content is not characterised anywhere in the lesson.
used_for.session-4: the assigned reading behind the record block (§04)
```

## src-claude-pricing

```source
title:          Plans and pricing
author:         Anthropic
publisher:      claude.com
link:           https://claude.com/pricing
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Opened directly on 2026-09-27, with the Help Center articles on the Max plan (11049741) and on Enterprise seats (13393991) and the Claude Enterprise solutions page. The Max 20x figure is on the Help Center article, not the pricing page. Prices move without notice. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-14 (fetched in full, with Help Center 11049741): the $200 tier is now a separate plan named Ultra and Max is the single $100 tier; "Max 5x" and "Max 20x" are no longer plan names. The comparison table labels model training Opt-out on the four individual plans. Session 0.1 and Session 1 were reworded the same day; cases/case-4.html keeps the old names inside a captured prompt until its re-capture. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) claude.com/pricing page HTML read; plan prices unchanged (FACTS claude-plans). The per-lesson pulls keep their dates. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: claude.com/pricing page HTML read 2026-12-07 (findings/P2-anthropic.md A10); the Session 0.1 plan table, model list and training label were checked against its quotations.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_pricing
recheck_before: every teaching of session-4 Appendix D2
scope:          Free $0. Pro $20 a month billed monthly, $17 a month on annual billing. Max $100 a month for five times Pro usage; Ultra $200 a month with no five-hour limit and ten times Pro weekly usage. Team: standard seat $25 a month or $20 annual, premium seat $125 or $100, teams of 2 to 150, with SSO, admin controls, enterprise search and no model training on content by default. Enterprise: $20 a seat a month billed annually plus usage at API rates, minimum 20 seats, adding SSO/SAML and domain capture, role-based access, SCIM, audit logs, a compliance API, custom data retention and a HIPAA-ready offering. API per million tokens, October 2026: from $0.10 in and $0.50 out for the smallest model, for prompts up to 100K tokens, to $10 in and $50 out for the largest (FACTS claude-api-price-haiku-5-5 and claude-api-price-fable-5-1).
used_for.session-1: the Pro and Max subscription prices set against metered API cost in the practice-cost comparison (Appendix A8)
used_for.session-4: the personal and firm price tags and what Team and Enterprise add, on the ladder (Appendix D2)
last_retrieved.session-1: 2026-11-14
figures.session-1: Pro $20 per month billed monthly; Max $100 and Ultra $200 (FACTS claude-plans, read in full 2026-11-14)
last_retrieved.session-4: 2026-10-11
figures.session-4: Pro $20 a month or $17 a month on annual billing; Team and Enterprise from $20 a seat a month billed annually (FACTS claude-plans, read in full 2026-10-11)
used_for.session-0.1: the plan prices (Free, Pro, Max, Ultra, Team, Enterprise), Pro as the course minimum, which models each plan includes, and the training label on the individual plans (section 00)
last_retrieved.session-0.1: 2026-12-07
figures.session-0.1: Free $0; Pro $20 a month or $17 a month billed annually; Max $100 and Ultra $200; Team Standard $25 ($20 annual) and Premium $125 ($100 annual); Enterprise $20 per seat billed annually plus usage; Free includes Sonnet and Haiku, Pro adds Opus with Fable through usage credits, Max, Ultra and Team Premium include Fable (FACTS claude-plans, page HTML read 2026-12-07)
```

## src-gemini-plans

```source
title:          Gemini subscriptions
author:         Google
publisher:      gemini.google
link:           https://gemini.google/subscriptions/
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: A real retrieval on 2026-10-11, recorded in FACTS gemini-plans: the figures were read through primary-domain search listings of this page, because gemini.google was unreachable from the build container, so the page itself was not opened and the confidence is M (D-015). The Google One page also lists a $9.99 AI Plus (2 TB) variant and shows Pro at $199.99 per year, so "$199.99" is ambiguous without the period. Record added 2026-10-27 (DW-181) from the FACTS record without a fresh fetch; last_retrieved is copied from it. Prices move without notice. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-07: gemini.google/subscriptions read by the registry pass once the host was allowed: Google AI Plus "$4.99 per month", Google AI Pro "$19.99 per month", Google AI Ultra "$99.99 per month $199.99 per month 5x 20x". Unchanged, so the per-lesson pulls move too.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   vendor_pricing
recheck_before: every teaching of session-1 Appendix A7 
scope:          Google AI consumer plan prices: Google AI Plus $4.99, Google AI Pro $19.99, Google AI Ultra $99.99 (5x) or $199.99 (20x) a month. Training and retention terms for these plans are not in the register.
used_for.session-1: the Gemini row of the other-assistants table, set beside Claude (Appendix A7)
last_retrieved.session-1:2026-12-07
figures.session-1: Google AI Plus $4.99; Google AI Pro $19.99; Google AI Ultra $99.99 (5x) or $199.99 (20x) a month (FACTS gemini-plans, primary-domain snippets read 2026-10-11)
```

## src-anthropic-retention

```source
title:          API and data retention
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Opened directly on 2026-09-27, with the Help Center articles on custom retention for Enterprise plans (10440198) and on retention for covered models (15425996, effective 9 June 2026) and the Claude Code data-usage page. Two Anthropic pages differ on the Enterprise chat default (30 days standard against "indefinitely unless a custom period is set"); the lesson states only what both agree on. Audit 2026-10-27 (fetched in full): verified with corrections. The page no longer states a blanket 30-day standard API retention; it says content "is not retained by default; the exception is Covered Models, which require 30-day retention", and defers the rest to the commercial data retention policy (privacy.claude.com article 7996866, unreachable from the build). Help Center 15425996 (Covered Models, effective 9 June 2026) states the 30 days; Help Center 10440198 states the Enterprise default as indefinite. The three lesson sentences that stated 30 days were reworded and chipped to FACTS claude-api-retention. Supplements: both Help Center articles. Audit 2026-11-14 (fetched in full): Fable 5.2 and Mythos 5.2 joined the Covered Models on 9 November 2026; nothing else changed. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read in full; the quoted sentences are unchanged. The page now opens with three arrangements (Legacy ZDR, HIPAA readiness, EFS ZDR in beta), and the Privacy Center article 7996866, readable now, says API inputs and outputs are deleted "within 30 days of receipt or generation"; see FACTS claude-api-retention for the two wordings.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope:          Conversation content sent through the API is not retained by default; the exception is the Covered Models (Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, Mythos 5), which require 30-day retention; standard retention otherwise is defined in the commercial data retention policy the page links; under a Zero Data Retention arrangement, obtained through sales and applied per organisation, "Anthropic does not store customer prompts or responses at rest after the API response is returned"; the Team and Enterprise chat interfaces are not ZDR-eligible; retained data is never used for training without express permission; a flagged chat may be kept up to two years. The Enterprise custom retention period, 30 days at minimum with an indefinite default, is on Help Center article 10440198, which covers claude.ai chats and not the API.
used_for.session-4: the retention rung of the ladder and the retention clause of the contract view (Appendices D2 and D3), and the API retention behind a Claude key in the Live API box (above §00)
used_for.session-1: the API retention behind a Claude key, in the live model console (in §03)
```

## src-anthropic-api-credits

```source
title:          API credits for Max, Ultra, and Team plans
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Opened directly on 2026-10-16, with the Help Center article of the same name (17154008). The programme was announced 7 October 2026. Audit 2026-10-27 (fetched in full): verified. The 7 October 2026 announcement date is carried by a third-party aggregator only; no dated first-party page was found. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Read 2026-12-08 (findings/P5-batch-2.md): the title now names Ultra; "Monthly amount: $100 USD (Max), $200 USD (Ultra), up to $500 USD (Team, pooled*)"; the sharing sentence now reads "All usage of the covered products in the linked organization draws from the same balance."
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-1 and session-4
scope:          Max plans carry $100 USD a month of Claude API credit, Ultra $200, Team plans a pooled balance capped at $500; the credit is claimed by linking one Claude Console organisation to the plan, arrives each billing cycle and does not roll over. "All usage of the covered products in the linked organization draws from the same balance. To cap spending on a project, give it its own workspace and set that workspace's spend limit." "If the organization has no credits left, API requests stop until your next monthly API credits arrive. Usage is never charged to your Claude plan." The credits cover the Claude API, Managed Agents, the Agent SDK and the playground, and not Claude Code or the Claude apps.
used_for.session-1: a key issued from the course workspace draws on a class balance that stops when spent, with nothing charged to the student, in the live model console (in §03)
used_for.session-4: a key issued from the course workspace draws on a class balance that stops when spent, with nothing charged to the student, in the Live API box (above §00)
```

## src-anthropic-browser-access

```source
title:          TypeScript SDK
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Opened directly on 2026-10-16. The docs page names the option and the risk; the header the option sends, anthropic-dangerous-direct-browser-access: true, is read from the SDK's own source (anthropic-sdk-typescript, src/client.ts, buildHeaders), which is why the chip is M rather than H: the page documents the switch, the code documents the wire. Audit 2026-10-27 (fetched in full): verified. Both page quotations exact; the header anthropic-dangerous-direct-browser-access confirmed in the SDK source (src/client.ts); the clause that the API answers a browser only when the header is present is an inference, stated as such. Raised M to H. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4
scope:          Browser use of the SDK is "disabled by default to avoid exposing your secret API credentials" and is enabled only by setting dangerouslyAllowBrowser to true, which the SDK honours by sending the header anthropic-dangerous-direct-browser-access: true on every request; the API answers a browser only when that header is present. The page's own warning: "Any user with access to the browser can potentially inspect, extract, and misuse these credentials."
used_for.session-4: the extra header a Claude request from a browser must carry, and why its name is the warning, in the Live API box (above §00)
```

## src-anthropic-dpa

```source
title:          Data Processing Addendum
author:         Anthropic
publisher:      Anthropic, anthropic.com/legal
link:           https://www.anthropic.com/legal/data-processing-addendum
published:      2025-02-24
last_retrieved: 2026-12-25
last_verified:
retrieval_note: Opened directly on 2026-09-27, three reads, consistent. Incorporated by reference into the Commercial Terms (Section C, Data Privacy). Quotations in scope are the document's own words. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). 2026-12-25: read again live; the quoted lines are unchanged.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D3
scope:          Section G.1: "Anthropic will notify Customer in writing without undue delay, but in any event within 48 hours, after becoming aware of any Security Breach." Section H.1: within thirty days of termination or expiration, on request, return a copy of all Customer Data or provide self-service functionality to do the same, and delete all copies. Section F.1: "Upon Customer's written request, and subject to the confidentiality obligations set forth in the Agreement, Anthropic will provide Customer with such audit reports or certificates applicable to the Services (e.g., SOC 2 report), to the extent available". Section C.3: reasonable prior notice of a new subprocessor and fifteen days to object. Section B.2: processing only to provide or maintain the Services and on the Customer's documented instructions.
used_for.session-4: the breach-notice, export and audit clauses of the contract view (Appendix D3) and the matching rungs of the ladder (Appendix D2)
```

## src-anthropic-certs

```source
title:          What certifications has Anthropic obtained?
author:         Anthropic
publisher:      Claude Help Center, support.claude.com article 10015870
link:           https://support.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Opened directly on 2026-09-27 (the article says it was last updated 16 March 2026), with the HIPAA-ready Enterprise plans article (13296973) and the January 2025 news post on ISO 42001. The Trust Portal itself is egress-blocked from this build. Audit 2026-10-27 (fetched in full): verified. Certification list live (Updated March 16, 2026). Supplement: the BAA and primary-owner detail is on the HIPAA-ready Enterprise plans article (support.claude.com article 13296973); ISO 42001 post at anthropic.com/news/anthropic-achieves-iso-42001-certification-for-responsible-ai. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendices D2 and D3
scope:          SOC 2 Type I and Type II; ISO 27001:2022; ISO/IEC 42001:2023; a HIPAA-ready configuration with a Business Associate Agreement, available on Enterprise plans and accepted by the organisation's primary owner; compliance documents requested through the Trust Portal.
used_for.session-4: the audit rung of the ladder and the audit clause of the contract view (Appendices D2 and D3)
```

## src-gemini-api-terms

```source
title:          Gemini API Additional Terms of Service
author:         Google
publisher:      Google AI for Developers, ai.google.dev
link:           https://ai.google.dev/gemini-api/terms
published:      not applicable
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. ai.google.dev is egress-blocked from this build environment (2026-09-27). The wording in scope appears verbatim in search snippets of the page itself and in two independent mirrors of the terms (Simon Willison, October 2024; ScanCode LicenseDB, 2025). Read the page before class; Google changes it. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the archived text dated 20 November 2025 (ai.google.dev/gemini-api/terms-archive/terms_11_20_25) anchors the quoted sentence to a frozen version. Audit 2026-11-29: confirmed by publisher-domain search, page not read; the current version is shown as effective 2026-03-23.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4
scope:          On the unpaid services (Google AI Studio and the free API quota), Google uses submitted content and generated responses "to provide, improve, and develop Google products and services and machine learning technologies", and "human reviewers may read, annotate, and process your API input and output"; on the paid services, prompts and responses are not used to improve products.
used_for.session-4: why a free key is the training tier and a paid key is the contract tier (Appendix D2, and the Live API box above §00)
```

## src-gemini-ratelimits

```source
title:          Rate limits
author:         Google
publisher:      Google AI for Developers, ai.google.dev
link:           https://ai.google.dev/gemini-api/docs/rate-limits
published:      not applicable
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. ai.google.dev is egress-blocked from this build environment (2026-09-27), and the secondary sources disagree (250 requests a day for an older flash model against about 20 for the newer ones, after Google cut free quotas in December 2025 and moved to per-project limits). No number is printed on the page. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.
confidence:     L
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4
scope:          The free tier's request limits are small, were cut in December 2025, and are now set per project; the only reliable figure is the one in your own AI Studio console.
used_for.session-4: the one line saying the free quota is small and must be checked in your own console (§00, in the Live API box above it)
```

## src-uae-voice

```source
title:          Fraudsters cloned company director's voice in $35 million heist, police find
author:         Brewster, T.
publisher:      Forbes
link:           https://www.forbes.com/sites/thomasbrewster/2021/10/14/huge-bank-fraud-uses-deep-fake-voice-tech-to-steal-millions/
published:      2021-10-14
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. forbes.com is egress-blocked from this build environment (2026-09-27). Cross-checked against search snippets from Dark Reading, Unite.AI, SingularityHub and Interesting Engineering (October 2021), all consistent on the amount, the year and the court filing Forbes reported. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Forbes' own text describes the victim as a branch manager of a Japanese company, not a UAE bank; the UAE is the investigating jurisdiction. Secondary outlets paraphrase it as a bank manager. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B38): article read in full; the figure is "as much as $35 million", so the page now says "up to".
confidence:     H
kind:           evidence
moving_target:  false
scope: In early 2020 a branch manager of a Japanese company in Hong Kong received a call from a voice he recognised as the director of his parent business; criminals had "cloned the voice of a company director in the U.A.E. to steal as much as $35 million", backed by emails from the director and a hired lawyer about an acquisition; the figure is an upper bound from a court document in which the UAE sought US investigators' help.
used_for.session-4: the second bar on the bill: a voice alone, up to $35 million (Appendix D9)
```

## src-sg-deepfake-2026

```source
title:          Fake Zoom call with PM Wong: police release deepfake footage of scam that caused victim to hand over S$4.9 million
author: Ang, R.
publisher:      Mothership.sg
link:           https://mothership.sg/2026/05/pm-wong-zoom-deepfake-scam/
published: 2026-05-17
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. mothership.sg is egress-blocked from this build environment (2026-09-27). Cross-checked against search snippets from the South China Morning Post, The Star (Malaysia), Malay Mail, VnExpress International and Fintech News Singapore, all consistent on the amount and the dates; the Singapore Police Force released the deepfake footage on 16 May 2026. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. S$4.9 million (about US$3.8 million), deepfakes of the Prime Minister, President Tharman and Minister Indranee, realised 14 May 2026; the Singapore Police Force media release of 16 May 2026 and Malay Mail (17 May 2026) corroborate. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B08): article read; byline Russell Ang, 17 May 2026. The US dollar conversion, the corporate account and the 14 May date are not on the page and left the scope; Session 4 shows the Singapore dollar figure only.
confidence:     H
kind:           evidence
moving_target:  false
scope: "One victim transferred at least S$4.9 million after falling for the scam"; the fake call "featured deepfake versions of PM Wong, President Tharman Shanmugaratnam, Minister Indranee Rajah, and representatives from the Monetary Authority of Singapore (MAS)". The police news release is dated 16 May 2026. The article gives no US dollar figure, no account type and no date of discovery.
used_for.session-4: the third case on the bill: a video call with deepfaked officials, at least S$4.9 million, shown in Singapore dollars and not drawn on the US dollar scale (Appendix D9)
```

## src-fbi-ic3-2025

```source
title:          Cryptocurrency and AI scams bilk Americans of billions: 2025 Internet Crime Report
author:         Federal Bureau of Investigation
publisher:      FBI, Internet Crime Complaint Center
link:           https://www.fbi.gov/news/press-releases/cryptocurrency-and-ai-scams-bilk-americans-of-billions
published: 2026-04-06
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. fbi.gov and ic3.gov are egress-blocked from this build environment (2026-09-27). Figures are consistent across search snippets of the FBI press release and of SpyCloud, SecureWorld, Paubox, Abnormal, McDonald Hopkins and Alston & Bird. The report is at ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. All headline figures confirmed (1,008,597 complaints, $20.877 billion, up 26 percent, BEC $3.05 billion from 24,768, AI 22,364 complaints and about $893 million); outlets split the release date between 6 and 7 April 2026. Supplement: the IC3 2025 Annual Report PDF (ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf) as the primary. Audit 2026-11-14: the 2025 Internet Crime Report itself (ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 66 pages, fetched and read) gives 1,008,597 complaints, $20.877 billion in losses, a 26% increase, and 22,364 AI-related complaints with $893,346,472 in losses. "Cyber-enabled fraud" is the report's name for a subset, 452,868 complaints and $17.697 billion, so the Session 4 caption now says reported internet crime. The press release at this record's link (fbi.gov) is not an allowed host and was not fetched, so last_retrieved does not move. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-07: (semester overhaul, Phase 2 research) the report itself is readable at https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf (read): 1,008,597 complaints, $20.877 billion in losses, "AI Related 22,364" complaints and "$893,346,472". The fbi.gov link of this record is still unreachable; ic3.gov is the verifiable host. Audit 2026-12-08 (browser read A24; report PDF read in Phase 5 batch 2): figures confirmed; release dated April 6, 2026. "Undercount" and "a floor" are in neither text and left the scope and the page.
confidence:     H
kind:           evidence
moving_target:  false
scope: For 2025: 1,008,597 complaints and $20.877 billion in reported losses (the release says "nearly $21 billion"); business email compromise $3.05 billion from 24,768 complaints; the AI section "accounts for 22,364 complaints, costing Americans nearly $893 million." Neither the release nor the report calls the AI figure an undercount or a floor.
used_for.session-4: the bill's caption and the deepfake row's scale line (Appendix D9)
```

## src-drift

```source
title:          Cybersecurity Alert: Salesloft Drift AI Supply Chain Attack
author:         Financial Industry Regulatory Authority
publisher:      FINRA
link:           https://www.finra.org/rules-guidance/guidance/salesloft-drift-AI-supply-chain-attack
published:      2025-09-10
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. finra.org is egress-blocked from this build environment (2026-09-27). The incident is described consistently by AppOmni, WTW, TechRadar and Paubox (August and September 2025), citing Google Threat Intelligence's count of more than 700 affected organisations. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Dated 10 September 2025; the MFA-bypass phrase in scope should be read off the alert before it is taught. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): read in full 2026-12-08 (findings/P5-batch-3.md). The 20 August 2025 revocation date is not on the alert and is dropped; the 2025-09-10 in `published` is not shown on the alert.
confidence:     H
kind:           evidence
moving_target:  false
scope: "In August 2025, Salesloft experienced a supply chain breach through its Drift chatbot integration that impacted more than 700 organizations." "Threat actors stole OAuth authentication tokens that allowed them to impersonate the trusted Drift application"; "the threat actors bypassed traditional multi-factor authentication"; unauthorized access "between Aug. 8, 2025, and Aug. 18, 2025". The alert gives no token-revocation date and prints no publication date.
used_for.session-4: the connector breach on the exfiltration row of the four-attack board (Appendix D9)
```

## src-ibm-breach-2026

```source
title:          IBM study: one in four malicious breaches are AI-enabled, costing companies $6 million on average
author:         IBM
publisher:      IBM Newsroom
link:           https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average
published:      2026-07-29
last_retrieved: 2026-12-07
last_verified:
retrieval_note: NOT RETRIEVED. newsroom.ibm.com is egress-blocked from this build environment (2026-09-27). Figures consistent across search snippets of the IBM release, Infosecurity Magazine, Security Boulevard, ASIS Security Management and Cybersecurity Dive. Supersedes the 2025 edition's $4.44 million and $10.22 million. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. 602 organisations, $4.99 million global, $11.5 million US, one in four AI-enabled at $6 million (up 56 percent) confirmed; the shadow-AI 43 percent figure was not seen (GAP, see register). Audit 2026-11-14 (release fetched and read in full): every figure now in scope is in the release. The US average of $11.5 million and the shadow-AI 43% figure the record carried are not in it, so both left the scope, and the Session 4 exfiltration row now gives the global average and the financial-services figure. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) release read: "One in four malicious breaches were AI-enabled", $6 million against a $4.99 million global average, financial services $6.3 million, 602 organizations, March 2025 to February 2026. Held.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   survey
recheck_before: every teaching of session-4 Appendix D9
scope:          IBM's release on the Cost of a Data Breach Report 2026: 602 organisations, breaches March 2025 to February 2026; global average breach cost $4.99 million; one in four malicious breaches AI-enabled, up 56%, at $6 million on average; financial services breaches $6.3 million on average. The release does not carry a US average or a shadow-AI share; those are in the full report, which was not read.
used_for.session-4: the scale line on the exfiltration row of the four-attack board (Appendix D9)
```

## src-anthropic-threat-aug25

```source
title:          Detecting and countering misuse of AI: August 2025
author:         Anthropic
publisher:      Anthropic
link:           https://www.anthropic.com/news/detecting-countering-misuse-aug-2025
published:      2025-08-27
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Opened directly on 2026-09-27. Cross-checked against Malwarebytes, Forrester and Halcyon, which report the demand range as $75,000 to $500,000. No payment figure is public. Audit 2026-10-27 (fetched in full): verified with corrections. The page's wording is "ransoms that sometimes exceeded $500,000"; the earlier scope quoted a sentence the page does not carry. Full PDF of the report is linked from the page. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).
confidence:     H
kind:           evidence
moving_target:  false
scope:          One actor used Claude Code to automate reconnaissance, credential harvesting, intrusion and extortion against at least 17 organisations, including healthcare, emergency services, government and religious institutions, with "ransoms that sometimes exceeded $500,000". Demands, not measured losses.
used_for.session-4: the scale line on the AI-written malware row of the four-attack board (Appendix D9)
```

## src-0din-gemini

```source
title:          Phishing for Gemini
author:         Figueroa, M.
publisher:      Mozilla 0Din
link:           https://0din.ai/blog/phishing-for-gemini
published:      2025-07-10
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. 0din.ai is egress-blocked from this build environment (2026-09-27). The mechanism is described consistently in search snippets of the disclosure's coverage and in Microsoft's Defender documentation on prompt-injection protection, which names white-on-white text and zero-size fonts among the techniques it scans for. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Audit 2026-11-29: host not reachable from this build; search returns the post at https://0din.ai/blog/phishing-for-gemini (no www), so the record now carries that URL; page not read. Audit 2026-12-08 (browser read B09): page read; the Session 4 use moved to core section 05 in Pass F.
confidence:     H
kind:           evidence
moving_target:  false
scope:          An email styled with HTML and CSS to set the font size to zero and the colour to white carried an instruction that Gemini for Workspace followed when the recipient asked it to summarise the email.
used_for.session-4: white text and zero-size fonts as hiding techniques (section 05)
```

## src-unit42-ipi

```source
title:          Fooling AI agents: web-based indirect prompt injection observed in the wild
author:         Palo Alto Networks Unit 42
publisher:      Palo Alto Networks
link:           https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/
published:      2026-03-03
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. unit42.paloaltonetworks.com is egress-blocked from this build environment (2026-09-27). The counts in scope come from the Cloud Security Alliance's research note on the report and from search snippets of the report itself. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the arXiv paper 2604.27202 anchors the 22-technique count. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B21): page read; the Session 4 use moved to core section 05 in Pass F.
confidence:     H
kind:           evidence
moving_target:  false
scope: "Our research identified 22 distinct techniques attackers used in the wild to put together payloads"; delivery "often concealed through techniques like zero-sizing, CSS suppression, obfuscation". Off-screen text, payloads that assemble at runtime and the authority-override framing were not located in the passages read on 2026-12-08 and are not used on a page.
used_for.session-4: 22 techniques seen in the wild, with zero-sizing among the concealment methods (section 05)
```

## src-ascii-smuggling

```source
title:          Microsoft Copilot: From Prompt Injection to Exfiltration of Personal Information
author:         Rehberger, J.
publisher:      Embrace The Red
link:           https://embracethered.com/blog/posts/2024/m365-copilot-prompt-injection-tool-invocation-and-data-exfil-using-ascii-smuggling/
published:      2024-08-26
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. embracethered.com is egress-blocked from this build environment (2026-09-27). The technique was first shown by Riley Goodside on 11 January 2024; cross-checked against The Hacker News, SC Media, Cisco and Keysight, and Microsoft's fix in August 2024. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Title corrected to the one the page carries. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B30): page read; the Session 4 use moved to core section 05 in Pass F.
confidence:     H
kind:           evidence
moving_target:  false
scope:          Unicode tag characters carry letters the screen never draws, so an instruction can sit inside ordinary-looking text invisibly; used to make Microsoft 365 Copilot exfiltrate email content until Microsoft fixed it.
used_for.session-4: invisible characters as a hiding technique (section 05)
```

## src-trailofbits-image

```source
title:          Weaponizing image scaling against production AI systems
author:         Trail of Bits
publisher:      Trail of Bits blog
link:           https://blog.trailofbits.com/2025/08/21/weaponizing-image-scaling-against-production-ai-systems/
published:      2025-08-21
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. blog.trailofbits.com is egress-blocked from this build environment (2026-09-27). Cross-checked against BleepingComputer and SecurityWeek (August 2025) and Brave's October 2025 disclosure of faint text in screenshots read by AI browsers. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Authors Kikimora Morozova and a co-author not confirmed from snippets. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B39): page read; the Session 4 use moved to core section 05 in Pass F.
confidence:     H
kind:           evidence
moving_target:  false
scope:          Images that look benign at full size reveal an instruction once the AI platform downscales them, so a multimodal model reads text the human never saw; the authors recommend explicit confirmation for sensitive tool actions when embedded text is detected.
used_for.session-4: text inside an image as a hiding technique, quoted (section 05)
```

## src-anthropic-injection

```source
title:          Mitigating prompt injections in browser use
author:         Anthropic
publisher:      Anthropic
link:           https://www.anthropic.com/research/prompt-injection-defenses
published:      2025-11-24
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Opened directly on 2026-09-27, with the Claude for Chrome pilot post on claude.com and the computer-use tool's security section in the platform docs. Audit 2026-10-27 (fetched in full): verified with corrections. Live title drops "the risk of". The 1 percent sentence is present; the platform docs now read "Claude follows commands found in content even when they conflict with your instructions"; the asks-before-publishing-purchasing wording is on claude.com/blog/claude-for-chrome. Audit 2026-11-29: the link redirected to https://www.anthropic.com/research/prompt-injection-defenses; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): read 2026-12-08 (findings/P5-batch-1.md); two scope quotations corrected to the current text.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D9
scope: "A 1% attack success rate—while a significant improvement—still represents meaningful risk."; the computer-use docs now read "In some circumstances, Claude follows commands found in content even when they conflict with your instructions."; the Claude for Chrome article (claude.com/resources/articles/claude-for-chrome): "Action confirmations: Claude asks users before taking high-risk actions like publishing, purchasing, or sharing personal data."
used_for.session-4: the quoted sentence that the browser assistant asks before high-risk actions (section 05)
```

## src-agent-skills

```source
title:          Agent Skills
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Opened directly on 2026-09-27. Audit 2026-10-27 (fetched in full): verified with corrections. Page title is now Agent Skills; the name and description limits and the plan list are verbatim; the page has added reserved words (anthropic, claude) and a no-XML rule for the frontmatter. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: page read in full 2026-12-08 (findings/P5-batch-2.md); the Session 0.1 defect hunt was keyed to its name and description rules. Added 2026-12-25 (instructor decision 0.1.2): the Help Center article "Use Skills in Claude" (support.claude.com/en/articles/12512180, read the same day) says skills are available on Free, Pro, Max, Ultra, Team and Enterprise plans and that Free users can "upload your own from your skills list"; the developer documentation omits Free for custom upload. The page follows the Help Center until a Free account is tried.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 §04
scope: A skill is a folder with a SKILL.md file: YAML front matter with a required name (at most 64 characters, lowercase letters, numbers and hyphens) and a required description (non-empty, at most 1,024 characters, saying what the skill does and when to use it), then the instructions in markdown. Custom skills upload in the Claude app's settings on "Pro, Max, Ultra, Team, and Enterprise plans with code execution enabled".
used_for.session-4: the skill form of the record block (section 04) and the agents card of the then-and-now deck (Appendix D5)
used_for.session-0.1: the shape of a skill folder, a required SKILL.md that opens with a name and a description, behind the sample skill (section 06)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: name: lowercase letters, numbers and hyphens, 64 characters at most; description: what the skill does and when to use it (read in full 2026-10-13)
```

## src-il-pipa

```source
title:          Personal Information Protection Act, 815 ILCS 530/10
author:         Illinois General Assembly
publisher:      Illinois Compiled Statutes
link:           https://www.ilga.gov/Documents/legislation/ilcs/documents/081505300K10.htm
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. ilga.gov is egress-blocked from this build environment (2026-09-27). The statutory wording in scope appears in search snippets of the statute and of Justia, the Illinois Attorney General's guidance page and a Hogan Lovells summary, all consistent. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-10 (semester overhaul, Pass F): findings/P5-batch-3.md could not reach ilga.gov, so no build has read the statute; confidence lowered from H to M until 815 ILCS 530/10 is read and the quoted phrase and the section carrying the Attorney General threshold are confirmed. Audit 2026-12-12: (semester overhaul, Pass RK; DW-245, D-251, P9-D-03) the statute had been read in a browser on 2026-12-08, before the lowering above (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B31): 815 ILCS 530/10(a), “The disclosure notification shall be made in the most expedient time possible and without unreasonable delay, consistent with any measures necessary to determine the scope of the breach and restore the reasonable integrity, security, and confidentiality of the data system.”; (e)(2), “Any data collector required to issue notice pursuant to this Section to more than 500 Illinois residents as a result of a single breach of the security system shall provide notice to the Attorney General of the breach”. The quoted phrase and the 500-resident Attorney General trigger are confirmed verbatim on ilga.gov, so the confidence returns to H. B31 also notes the (e)(1) carve-out for HIPAA covered entities complying with Section 50.
confidence:     H
kind:           authority
moving_target:  false
scope:          Notice to affected Illinois residents "in the most expedient time possible and without unreasonable delay"; notice to the Attorney General when a single breach requires notice to more than 500 Illinois residents, 815 ILCS 530/10(e)(2).
```

## src-equifax

```source
title:          Data protection: actions taken by Equifax and federal agencies in response to the 2017 breach (GAO-18-559)
author:         U.S. Government Accountability Office
publisher:      GAO
link:           https://www.gao.gov/products/gao-18-559
published:      2018-08-30
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. gao.gov is egress-blocked from this build environment (2026-09-27). The dates and figures in scope are consistent across search snippets of the GAO report, the FTC's July 2019 settlement release, the CFPB's release, the House Oversight Committee's December 2018 report and EPIC. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Supplement: the full report PDF (gao.gov/assets/700/694347.pdf) and the House Oversight minority report of December 2018. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27.
confidence:     H
kind:           background
moving_target:  false
scope:          Equifax discovered the breach on 29 July 2017 and announced it on 7 September 2017; GAO-18-559 reports at least 145.5 million US consumers affected. The 147 million figure and the July 2019 settlement with the FTC, the CFPB and the states (at least $575 million, up to $700 million) postdate the report and rest on the FTC's July 2019 release.
```

## src-capitalone

```source
title:          Information on the Capital One Cyber Incident
author:         Capital One
publisher:      Capital One
link:           https://www.capitalone.com/digital/facts2019/
published:      2019-07-29
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. capitalone.com is egress-blocked from this build environment (2026-09-27). Dates and figures consistent across search snippets of Capital One's page, CBS News and SiliconANGLE (August 2020, the $80 million OCC penalty), Banking Dive and the Department of Justice's case page. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Supplement: Capital One's Form 10-Q for the quarter ended 31 March 2020 (EDGAR) and contemporaneous wire coverage. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.
confidence:     H
kind:           background
moving_target:  false
scope:          Tipped on 17 July 2019, Capital One determined on 19 July 2019 that an intrusion had occurred, contacted the FBI, and announced it publicly on 29 July 2019; about 100 million US and 6 million Canadian applicants affected. The $80 million OCC penalty of August 2020 and the $190 million class settlement postdate the page and rest on their own reports.
```

## src-eu-ai-act

```source
title:          Regulation (EU) 2024/1689 (the Artificial Intelligence Act), Article 50, transparency obligations
author:         European Parliament and Council
publisher:      Official Journal of the European Union, EUR-Lex
link:           https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng
published:      2024-07-12
last_retrieved: 2026-12-25
last_verified:
retrieval_note: NOT RETRIEVED. eur-lex.europa.eu is egress-blocked from this build environment (2026-09-27). The application date of 2 August 2026, the machine-readable marking duty and the Article 50(2) code of practice are corroborated by Anthropic's own page on how Claude marks content, which was opened; the Regulation's text was not, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Link points at the consolidated text as amended 27 July 2026; the original Official Journal text is eur-lex.europa.eu/eli/reg/2024/1689/oj/eng. Secondary sources report that the 2026 Digital Omnibus amendment kept the 2 August 2026 date for Article 50 and gave systems already on the market until 2 December 2026 for machine-readable marking; not read from the text. Audit 2026-11-29: eur-lex returned a bot-check (HTTP 202) to this build; search confirms 2026-07-27 is still the current consolidated version. Audit 2026-12-07: the Official Journal text was read by the registry pass from the Publications Office (publications.europa.eu/resource/celex/32024R1689 and /celex/32026R1744, HTML, English); EUR-Lex itself still answers a script challenge, so the link is unchanged and this date records the read of the same text on the other host. Article 113: "It shall apply from 2 August 2026." Article 50(2) as scoped. Regulation (EU) 2026/1744 (OJ 24.7.2026) adds Article 111(4): providers of systems "placed on the market before 2 August 2026 shall take the necessary steps in order to comply with Article 50(2) by 2 December 2026." M becomes H (FACTS eu-ai-act-article-50). Read again 2026-12-25: Regulation (EU) 2026/1744 from the Publications Office, Article 111(4) as quoted; the Session 4 bullet now carries the transition date.
confidence:     H
kind:           authority
moving_target:  false
scope:          Providers of AI systems that generate synthetic audio, image, video or text must ensure the output is marked in a machine-readable format and detectable as artificially generated; deployers of deepfakes must disclose them; the obligations apply from 2 August 2026, with providers of systems already on the market before that date given until 2 December 2026 to comply with Article 50(2) (Article 111(4), added by Regulation (EU) 2026/1744), and bind providers placing systems on the EU market and deployers in the EU.
used_for.session-4: why a US adviser's Claude text carries a mark it cannot check (§02 sorter, Appendix D7)
```

## src-claude-memory

```source
title:          Bringing memory to teams
author:         Anthropic
publisher:      claude.com blog
link:           https://claude.com/resources/articles/memory
published:      2025-09-11
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Opened directly on 2026-09-27, with the Help Center article on chat search and memory (11817273), which states that memory is saved as a set of topics as you chat. Audit 2026-10-27 (fetched in full): verified with corrections. Page title carries no "at work". The topics-as-you-chat claim is on help article 11817273 (src-memory), not on this post. Audit 2026-11-29: the link redirected to https://claude.com/resources/articles/memory; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): scope cut to what the page says (findings/P5-batch-2.md, P5-batch-4.md); the deck card in Appendix D5 was reworded to match.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D5
scope: Memory came to Team and Enterprise plans on 11 September 2025 and to Pro and Max on 23 October 2025. The topics design is on the help article, src-memory.
used_for.session-4: the memory card in the then-and-now deck (Appendix D5)
```

## src-anthropic-ctx-eng

```source
title:          Effective context engineering for AI agents
author:         Rajasekaran, P., Dixon, E., Ryan, C., & Hadfield, J.
publisher:      Anthropic Engineering
link:           https://www.anthropic.com/research/effective-context-engineering-for-ai-agents
published:      2025-09-29
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Opened directly on 2026-09-27, with the current prompting best-practices page, which still says a role in the system prompt focuses behaviour and tone. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: the link redirected to https://www.anthropic.com/research/effective-context-engineering-for-ai-agents; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record).
confidence:     H
kind:           evidence
moving_target:  false
scope:          "Context engineering refers to the set of strategies for curating and maintaining the optimal set of tokens (information) during LLM inference": what the model sees, its tools, its notes and what it retrieves, rather than the wording of one prompt.
used_for.session-4: the prompt-engineering card in the then-and-now deck (Appendix D5)
used_for.session-3: the definition of context engineering beside the retrieval pipeline (Appendix C2 and the glossary)
```

## src-anthropic-thinking

```source
title:          Claude 3.7 Sonnet and Claude Code
author:         Anthropic
publisher:      Anthropic
link:           https://www.anthropic.com/news/claude-3-7-sonnet
published:      2025-02-24
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Opened directly on 2026-09-27, with the current prompting best-practices page, which describes manual step-by-step prompting as a fallback for when thinking is off. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): scope cut to what the page says (findings/P5-batch-2.md, P5-batch-4.md); the deck card in Appendix D5 was reworded to match.
confidence:     H
kind:           evidence
moving_target:  false
scope: "Claude 3.7 Sonnet can produce near-instant responses or extended, step-by-step thinking that is made visible to the user" (published 24 February 2025). The post says nothing about 2026 or about step-by-step prompting as a fallback.
used_for.session-4: the chain-of-thought card in the then-and-now deck (Appendix D5)
```

## src-anthropic-mcp

```source
title:          Introducing the Model Context Protocol
author:         Anthropic
publisher:      Anthropic
link:           https://www.anthropic.com/news/model-context-protocol
published:      2024-11-25
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Opened directly on 2026-09-27, with the web search post of 20 March 2025 and the integrations post of 1 May 2025 on claude.com, both opened. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: post read in full 2026-12-08 (findings/P5-batch-3.md): confirmed.
confidence:     H
kind:           evidence
moving_target:  false
scope:          A standard for connecting assistants to the systems where data lives (November 2024); web search with direct citations in Claude (March 2025); integrations and advanced research across internal and external sources (May 2025): grounding built in rather than a retrieval pipeline you build.
used_for.session-4: the grounding card in the then-and-now deck (Appendix D5)
used_for.session-0.1: that MCP is the Model Context Protocol, an open standard for connecting AI assistants to the systems where data lives (section 05)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: the name Model Context Protocol and its description as an open standard (FACTS mcp-name; the post read in full 2026-10-13)
used_for.session-5: that MCP, the Model Context Protocol, is the open standard behind connectors (glossary, appendix terms; the landing for the pointer on the setup page)
last_retrieved.session-5: 2026-12-08
figures.session-5: the name Model Context Protocol and its description as an open standard (FACTS mcp-name)
```

## src-anthropic-agents

```source
title:          Building effective agents
author: Anthropic (the page credits "Erik S. and Barry Zhang")
publisher:      Anthropic Engineering
link:           https://www.anthropic.com/research/building-effective-agents
published:      2024-12-19
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Opened directly on 2026-09-27, with the Agent SDK post of 29 September 2025 on claude.com and the tool-use documentation, whose section on the agentic loop was also opened. No source opened uses the phrase "loop engineering"; Anthropic's words are "in a loop", "the agent loop" and "the agentic loop". Audit 2026-10-27 (fetched in full): verified with corrections. The engineering address redirects (308) to /research/; the live byline abbreviates the first author's surname (Erik S.), so Schluntz is kept from the earlier record and not re-confirmed from the page. The in-a-loop quotation is exact. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): scope cut to what the page says (findings/P5-batch-2.md, P5-batch-4.md); the deck card in Appendix D5 was reworded to match.
confidence:     H
kind:           evidence
moving_target:  false
scope: Agents "are typically just LLMs using tools based on environmental feedback in a loop". The phrases "gather context, take action, verify work, repeat" and "agentic loop" are not on this page.
used_for.session-4: the loop cards in the then-and-now deck and the second stale claim's current guidance (Appendix D5)
```

## src-advisers-204-2

```source
title:          Books and records to be maintained by investment advisers, 17 CFR 275.204-2
author:         U.S. Securities and Exchange Commission
publisher:      Code of Federal Regulations
link: https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol5/pdf/CFR-2024-title17-vol5-sec275-204-2.pdf
published:      not applicable
last_retrieved: 2026-12-25
last_verified:
retrieval_note: NOT RETRIEVED. ecfr.gov, law.cornell.edu and govinfo.gov are egress-blocked from this build environment (2026-09-27). The rule's citation is certain; its wording as stated in scope is from the maintainer's knowledge of the rule and is why the confidence is M. Read paragraph (a)(7) and paragraph (e)(1) before teaching them as settled. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): unreachable. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): paragraphs (a)(7) and (e)(1) read on 2026-12-08 in the govinfo annual edition revised as of 1 April 2025 (https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol5/xml/CFR-2025-title17-vol5-sec275-204-2.xml; findings/P5-batch-1.md); the scope matches. Whether the section changed after that edition was not read. This supersedes the NOT RETRIEVED opening above. READ 2026-12-25 on govinfo.gov (CFR 2024 edition): (a)(7) "Originals of all written communications received and copies of all written communications sent by such investment adviser relating to: (i) Any recommendation made or proposed to be made and any advice given or proposed to be given"; (e)(1) kept "for a period of not less than five years from the end of the fiscal year during which the last entry was made on such record". Raised to H on that read.
confidence: H
kind:           authority
moving_target:  false
scope:          Paragraph (a)(7): originals of written communications received and copies of those sent relating to any recommendation made or proposed or any advice given or proposed; paragraph (e)(1): kept for not less than five years from the end of the fiscal year of the last entry, the first two years in an appropriate office of the adviser.
used_for.session-4: the rule behind the prompt-as-sent slot of the record (§04)
used_for.session-3: the adviser rule on written communications and its five years (Appendix C9)
last_retrieved.session-3: 2026-12-25
```

## src-sec-34-107098

```source
title:          Proposed amendments to the adviser and broker-dealer recordkeeping rules, Release No. 34-107098, 91 FR 82466
author:         U.S. Securities and Exchange Commission
publisher:      Federal Register
link:           https://www.federalregister.gov/d/2026-25395
published:      2026-12-14
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Read 2026-12-25 on govinfo.gov. Proposes to except "automated written transcriptions or summaries of oral communications sent or otherwise made available solely to persons who were present for such oral communications"; sending one to someone not present, or annotating it, "would constitute a ... separate written communication". Comments close 2027-02-12. Added on instructor decision 3.1 (2026-12-12). A proposal, not a rule.
content_changed: 
confidence:     H
kind:           authority
moving_target:  true
figure_class:   none
scope:          The SEC's December 2026 proposal on what written communications an adviser must keep.
used_for.session-3: the proposed exception for automated transcripts and summaries (Appendix C9)
last_retrieved.session-3: 2026-12-25
figures.session-3: none
recheck_before: any teaching of session-3 Appendix C9
```

## src-finra-4511

```source
title:          FINRA Rule 4511, General Requirements, and Exchange Act Rule 17a-4
author:         Financial Industry Regulatory Authority
publisher:      FINRA Rulebook
link: https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol4/pdf/CFR-2024-title17-vol4-sec240-17a-4.pdf
published:      not applicable
last_retrieved: 2026-12-25
last_verified:
retrieval_note: NOT RETRIEVED. finra.org is egress-blocked from this build environment (2026-09-27). The rules' citations are certain; the periods in scope are from the maintainer's knowledge and are why the confidence is M. A broker-dealer's correspondence period differs from an adviser's, so the page never states one number for both. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Supplement: FINRA's SEA Rule 17a-4 and Related Interpretations page, which carries the retention periods the scope states. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): Rule 4511 read on finra.org and 17 CFR 240.17a-4(b)(4) on govinfo (annual edition revised 1 April 2025, https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol4/xml/CFR-2025-title17-vol4-sec240-17a-4.xml) on 2026-12-08 (findings/P5-batch-2.md). The three-year period is 17a-4(b)(4), "not less than three years, the first two years in an easily accessible place"; Rule 4511 points to it. 17 CFR 240.17a-4(b)(4) READ 2026-12-25 on govinfo.gov: "for a period of not less than three years, the first two years in an easily accessible place", originals of all communications received and copies of all communications sent relating to the business. The three years come from the Exchange Act rule, not from FINRA Rule 4511, and both pages now say so (instructor decision 4.7).
confidence: H
kind:           authority
moving_target:  false
scope:          Members must make and preserve books and records under FINRA rules, the Exchange Act and its rules, in a format consistent with Exchange Act Rule 17a-4; records with no stated period are kept at least six years; correspondence under Rule 17a-4(b)(4) for three years, the first two in an easily accessible place.
used_for.session-4: the broker-dealer counterpart of the books-and-records rule (§04)
```

## src-advisers-fiduciary

```source
title:          Commission Interpretation Regarding Standard of Conduct for Investment Advisers, Release IA-5248
author:         U.S. Securities and Exchange Commission
publisher:      SEC
link:           https://www.govinfo.gov/content/pkg/FR-2019-07-12/html/2019-12208.htm
published:      2019-06-05
last_retrieved: 2026-12-25
last_verified:
retrieval_note: NOT RETRIEVED. sec.gov is egress-blocked from this build environment (2026-09-27). The release's existence, date and number are certain; the characterisation in scope is from the maintainer's knowledge and is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Adopted 5 June 2019; Federal Register 12 July 2019. Scope reworded to the release's own terms. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (semester overhaul, Phase 5 batch 3): sec.gov still refused; the same release read in full in the Federal Register at govinfo (84 FR 33669). "A reasonable basis the adviser can show" is not its wording; the two Session 4 sentences now quote the release. READ 2026-12-25 on govinfo.gov (84 FR 33669, 12 July 2019, the same interpretation; the earlier sec.gov link is refused from the build): "To meet its duty of loyalty, an adviser must make full and fair disclosure to its clients of all material facts relating to the advisory relationship." Raised to H on that read.
confidence:     H
kind:           authority
moving_target:  false
scope:          The fiduciary duty of care under the Advisers Act includes a duty to provide advice that is in the client's best interest, resting on a reasonable inquiry into the client and a reasonable belief that the advice is in the client's best interest, which is why the source behind an AI-assisted answer belongs in the file.
used_for.session-4: the sentence quoted beside slot 3 of the record, "An investment adviser must have a reasonable belief that the advice it provides is in the best interest of the client based on the client's objectives" (section 04); the step from that belief to keeping the quoted source is labelled on the page as the lesson's inference
used_for.session-1: the quoted duty to make full and fair disclosure of all material facts relating to the advisory relationship (section 06)
```

## src-advisers-206-4-7

```source
title:          Compliance procedures and practices, 17 CFR 275.206(4)-7
author:         U.S. Securities and Exchange Commission
publisher:      Code of Federal Regulations
link:           https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.206(4)-7
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. ecfr.gov and law.cornell.edu are egress-blocked from this build environment (2026-09-27). The rule's citation is certain; the wording in scope is from the maintainer's knowledge and is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the SEC examinations staff's September 2026 observations on investment adviser annual compliance reviews (sec.gov/files/examinations-observations-regarding-investment-adviser-annual-compliance-review-091426.pdf). Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-12: (semester overhaul, Pass RJ; CO-18) the rule had been read in a browser on 2026-12-08 on the current eCFR, banner "Displaying title 17, up to date as of 12/07/2026. Title 17 was last amended 12/04/2026." (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A22 and B40): § 275.206(4)-7 "(a) Policies and procedures. Adopt and implement written policies and procedures reasonably designed to prevent violation, by you and your supervised persons, of the Act and the rules that the Commission has adopted under the Act; (b) Annual review. Review, no less frequently than annually, the adequacy of the policies and procedures ... (c) Chief compliance officer. Designate an individual (who is a supervised person) responsible for administering the policies and procedures"; source note "[68 FR 74730, Dec. 24, 2003, as amended at 88 FR 63386, Sept. 14, 2023; 89 FR 91253, Nov. 19, 2024]". B40: "The section says nothing about records"; the record duty is § 275.204-2(a)(17): "(i) A copy of the investment adviser's policies and procedures formulated pursuant to § 275.206(4)-7(a) of this chapter that are in effect, or at any time within the past five years were in effect; (ii) Any records documenting the investment adviser's annual review of those policies and procedures conducted pursuant to § 275.206(4)-7(b) of this chapter". "Neither section mentions AI." The scope's last clause now names Rule 204-2(a)(17) and the adviser's compliance policies, as B40 asks. The wording in scope no longer rests on the maintainer's knowledge, the reason this record was M: the rule was read at the primary source in the current build, so the confidence is H. last_verified stays empty for the instructor.
confidence:     H
kind:           authority
moving_target:  false
scope:          A registered adviser must adopt and implement written policies and procedures reasonably designed to prevent violations, review them no less than annually, and designate a chief compliance officer; the compliance policies, including any AI-use policy adopted under them, and the record of their annual review are required records under Rule 204-2(a)(17).
used_for.session-4: the rule behind the who-decided slot of the record and the annual review of the AI-use policy (§04)
```

## src-anthropic-deprecations

```source
title:          Model deprecations
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/about-claude/model-deprecations
published: not applicable
last_retrieved: 2026-12-25
last_verified:
retrieval_note: Pass I, 2026-12-11: Session 2's claims (the model id on its two captures; temperature removed in API version 2026-10-21) rest on the 2026-12-07 read recorded in FACTS claude-model-ids-and-retirements and claude-sampling-params-removed, so the session-2 retrieval date is that read; the earlier 2026-10-11 date predated the removal. OPENED on 2026-10-02 and RE-OPENED on 2026-10-04 (platform.claude.com is reachable from this build). On 2026-10-04 every date the page carried on 2026-10-02 was unchanged; the not-sooner-than dates of the current and legacy models were added to the scope for the §02 calendar's new rows. The published date is the page's most recent deprecation announcement (Claude Sonnet 4.5, 30 September 2026); the page is updated in place with every announcement. RE-OPENED in full on 2026-10-12, after FACTS claude-model-ids-and-retirements read it in full on 2026-10-11: every date in the §02 calendar is unchanged, and the table now also lists claude-haiku-5-5 (Active, not sooner than 7 October 2027), with claude-haiku-4-5-20251001 still Active and not sooner than 15 October 2026. Audit 2026-10-27 (fetched in full): verified. Every one of the 24 dates, the lifecycle terms, the 60 days' notice and the testing advice match the live table; the page has added Mythos rows and an API parameter deprecations section (see scope). Audit 2026-11-14 (fetched in full): claude-fable-5-2 and claude-mythos-5-2 added, Active, not sooner than 9 November 2027; claude-fable-5-1 stays Active (1 September 2027); claude-sonnet-4-5-20250929 still retires 30 November 2026. Session 0.1 and Session 1 name Fable 5.2; the Session 2 sentence is dated October 2026 and the Session 5 calendar is a 12 October snapshot, both left as written (register). Later on 2026-11-14 the Session 5 §02 calendar gained the claude-fable-5-2 row and its source line reads opened 14 November 2026. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read in full. MOVED: claude-sonnet-4-5-20250929 is Retired (30 November 2026) and claude-opus-4-5-20251101 is Deprecated (23 November 2026, retiring 22 January 2027); FACTS claude-model-ids-and-retirements and claude-opus-4-5-retirement. last_retrieved is not advanced because Session 5 and Case 5 still state the retirement as upcoming. The registry pass read the page's markdown the same day: 25 rows in the lifecycle table (FACTS claude-model-lifecycle-table-2026-12) and "For publicly released models, Anthropic gives at least 60 days' notice before retirement."; the API parameter table removes temperature, top_p and top_k in API version 2026-10-21 (FACTS claude-sampling-params-removed). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: deprecations page read in full 2026-12-07 (findings/P2-anthropic.md A9); Session 0.1 uses the four current model names only. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) Session 5 and Case 5 now state the Sonnet 4.5 retirement in the past tense and quote the sentence the page carried when read in full on 2026-12-07 and 2026-12-08 ("Requests to retired models fail."), so last_retrieved is advanced to the 2026-12-07 read. published is the page's most recent announcement, "2026-11-23: Claude Opus 4.5 model" (findings/P5-batch-1.md). The table marks every unretired, undeprecated row Active and none Legacy; the Session 5 calendar uses the table's three words. Re-read 2026-12-25 for the Session 3 use: the claim still holds.
content_changed: 2026-10-12. The page lists Claude Haiku 5.5 (claude-haiku-5-5, not sooner than 7 October 2027), which the 2026-10-04 pull did not record; Claude Haiku 4.5 keeps its 15 October 2026 date but is no longer one of the four current models. DEPENDENT LESSON ELEMENTS, RESOLVED 2026-10-12: the session-5 §02 calendar gained a Haiku 5.5 row and moved Haiku 4.5 to the legacy rows, and the lineup bullet no longer counts the legacy models.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor lifecycle schedule
recheck_before: each teaching of Session 5
scope:          Anthropic's lifecycle terms (active, legacy, deprecated, retired); that deprecated models get a recommended replacement and a retirement date; that requests to retired models fail; at least 60 days' notice before a publicly released model is retired; the advice to test applications against the replacement well before the retirement date; and the dated table of retirements the §02 calendar draws: Claude 2, 2.1 and Sonnet 3 retired 21 July 2025; Sonnet 3.5 models 28 October 2025; Opus 3 5 January 2026; Sonnet 3.7 and Haiku 3.5 19 February 2026; Haiku 3 20 April 2026; Sonnet 4 and Opus 4 15 June 2026; Opus 4.1 5 August 2026; Sonnet 4.5 deprecated 30 September 2026 and retired 30 November 2026 with Sonnet 5.5 as the replacement; Opus 4.5 deprecated 23 November 2026 with retirement on 22 January 2027; current and legacy models carry a not-sooner-than date: Haiku 4.5 15 October 2026, Opus 4.6 5 February 2027, Sonnet 4.6 17 February 2027, Opus 4.7 16 April 2027, Opus 4.8 28 May 2027, Fable 5 9 June 2027, Sonnet 5 30 June 2027, Opus 5 24 July 2027, Fable 5.1 1 September 2027, Opus 5.5 22 September 2027, Sonnet 5.5 28 September 2027, Haiku 5.5 7 October 2027. Dates are for Anthropic-operated platforms; partner platforms set their own. Since the 2026-10-21 API version the page also carries an API parameter deprecations table: temperature, top_p and top_k are removed in API version 2026-10-21, and a request that sends any of them returns a 400 error on every model; earlier API versions return a 400 when one is set to a non-default value on Claude 4.7 and later models; the recommended replacement is to omit them and guide the model by prompting.
used_for.session-1: the names of the four current Claude models in the tier table (Appendix A7); and that Claude models from Opus 4.7 on reject a temperature setting, so the live temperature panel runs on an older Claude model when a Claude key is connected (Appendix A6)
last_retrieved.session-2: 2026-12-07
figures.session-2: none
used_for.session-5: the two lifecycle words (deprecated, retired), the notice of at least 60 days, the sentence "Requests to retired models fail.", and the deprecation, retirement and not-sooner-than dates behind the opener and its since-then lines (§01), the stop-date task, its calendar and the gate panel (§02), and the dated rows in Appendices E6 and E7
last_retrieved.session-5: 2026-12-07
figures.session-5: Sonnet 4.5 deprecated 30 September 2026 and retired 30 November 2026 with Sonnet 5.5 as the replacement; Opus 4.5 deprecated 23 November 2026, retiring 22 January 2027; the rows of the lifecycle table the §02 calendar draws from 1 June 2026 on; at least 60 days of notice (FACTS claude-model-lifecycle-table-2026-12, claude-model-ids-and-retirements and claude-opus-4-5-retirement, page read in full 2026-12-07, findings/P2-anthropic.md)
last_retrieved.session-1: 2026-11-14
figures.session-1: model names Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 (FACTS claude-model-ids-and-retirements, read in full 2026-11-14)
used_for.session-0.1: the names of the four current Claude models, in the model-picker check (section 00)
last_retrieved.session-0.1: 2026-12-07
figures.session-0.1: model names Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 (FACTS claude-model-ids-and-retirements, read in full 2026-11-14)
used_for.session-2: Appendix B4's list of what can differ between two runs and its third consequence card: temperature removed from the API, from the API parameter deprecations table
used_for.session-4: temperature, top_p and top_k removed in API version 2026-10-21, on the first stale claim and its flip card (Appendix D5)
```

## src-api-migration-2026-10-21

```source
title:          Migrating to API version 2026-10-21
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/api/migration-2026-10-21
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Fetched in full 2026-10-27 by the bibliography audit, with the API versions page. The sampling-parameters section states the removal, the 400 on every model, and the fallback of keeping a request on 2023-06-01; the TypeScript SDK page states that SDKs from major version 1.0 send 2026-10-21 by default. Added by the audit because the Messages API reference and the Opus 5.5 migration guide no longer carry the temperature rule. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Read 2026-12-08 (findings/P5-batch-2.md): "a request that sends temperature, top_p, or top_k returns a 400 error, even at the parameter’s default value." The first SDK major versions to send 2026-10-21 differ by language: TypeScript and PHP 1.0.0; Python, Go, Ruby and the CLI 2.0.0; Java 3.0.0; C# 13.0.0. The "major version 1.0" sentence above holds for TypeScript and PHP only.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-1 Appendix A6
scope:          Under API version 2026-10-21 the temperature, top_p and top_k request parameters are removed and a request that sends any of them returns a 400 error on every model; a request that relies on a non-default value must either stop sending the parameter or stay on API version 2023-06-01, where Claude 4.6 and earlier models still accept it. The first SDK major versions to send 2026-10-21 by default differ by language (TypeScript and PHP 1.0.0; Python, Go, Ruby and the CLI 2.0.0; Java 3.0.0; C# 13.0.0), so a console that varies temperature has to name the earlier version itself.
used_for.session-1: why the live temperature panel pins API version 2023-06-01 as well as a 4.6-or-earlier model (Appendix A6)
```

## src-anthropic-deprecation-commitments

```source
title:          Commitments on model deprecation and preservation
author:         Anthropic
publisher:      Anthropic, research and alignment pages
link:           https://www.anthropic.com/news/deprecation-commitments
published:      2025-11-04
last_retrieved: 2026-11-29
last_verified:
retrieval_note: OPENED on 2026-10-02 (anthropic.com is reachable from this build). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: the link redirected to https://www.anthropic.com/news/deprecation-commitments; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the rebuilt §02 of Session 5 no longer carries the sentence on preserved weights, so the session-5 use is removed.
confidence:     H
kind:           evidence
moving_target:  false
scope:          Anthropic commits to preserving the weights of all publicly released models, and of models deployed for significant internal use, for at least the lifetime of the company; states that retiring past models is currently necessary to make new models available because serving cost scales roughly linearly with the number of models served; and describes a post-deployment report and interview for each deprecated model. No claim about any adviser's workflow rests on it.
```

## src-openai-retire-4o

```source
title:          Retiring GPT-4o and other ChatGPT models
author:         OpenAI
publisher:      OpenAI Help Center, article 20001051
link:           https://help.openai.com/en/articles/20001051-retiring-gpt-4o-and-other-chatgpt-models
published:      2026-01
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. help.openai.com and openai.com are egress-blocked from this build environment (2026-10-02). The facts in scope come from the search engine's summary of the article and from three consistent reports (YourStory; Gigazine, 30 January 2026; letsdatascience), plus TechCrunch and Tom's Guide (April 2025) for the GPT-4 retirement, which is why the confidence is M. Still blocked on 2026-10-04. Open the article before saying a date aloud. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. A living help page; the headline GPT-4o date is confirmed; the other dates in scope should be read off the page before Session 5. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) Session 5 no longer cites this record (P1-session-5 F38: no sentence used it); the second vendor calendar in §01 and §02 is OpenAI's API deprecations page, src-openai-deprecations. No served page cites this record now. findings/P5-batch-4.md read the article on 2026-12-08: the 13 February 2026 ChatGPT retirements are on it; the GPT-4 removal of 30 April 2025 and the published month are not.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   vendor lifecycle schedule
recheck_before: each teaching of Session 5
scope:          GPT-4 was removed from ChatGPT on 30 April 2025, replaced as the default by GPT-4o. GPT-4o, GPT-4.1, GPT-4.1 mini and o4-mini were retired from ChatGPT on 13 February 2026, with conversations moved to newer defaults; the models remained available in the API. One line on the page, to show the retirement cycle is vendor-wide.
```

## src-noy-zhang

```source
title:          Experimental evidence on the productivity effects of generative artificial intelligence
author:         Noy, S., & Zhang, W.
publisher:      Science, 381(6654), 187-192
link:           https://www.science.org/doi/10.1126/science.adh2586
published:      2023-07
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. science.org and the NBER conference copy are egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as was economics.mit.edu). The figures in scope are the ones every summary found repeats (Stanford SCALE's publication listing, Marginal Revolution, Gulf News, the IT-Daily report), which is why the confidence is M. The task and occupation lines added on 2026-10-04 come from the same consistent summaries. Volume and page numbers are not recorded because they were not read off the article. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. 14 July 2023, doi 10.1126/science.adh2586; 453 participants, 40 percent time, 18 percent quality and the narrowing of inequality confirmed by three or more sources. Could be raised to H; the chip is in session-5, which this pass does not touch. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27.
confidence:     M
kind:           evidence
moving_target:  false
scope:          453 college-educated professionals (marketers, grant writers, consultants, data analysts, human-resource professionals, managers) given two occupation-specific, incentivised, mid-level professional writing tasks (a press release, a short report, an analysis plan, a delicate email), half randomly given access to ChatGPT for the second. Average time fell about 40% and output quality, graded blind by professionals in the same occupations, rose about 18%; the gap between weaker and stronger writers narrowed. A writing-task trial, not a planning one; stated as such on the page.
used_for.session-5: the 40% less time and 18% higher quality result among the three context trials (§03)
```

## src-dellacqua

```source
title:          Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality
author:         Dell'Acqua, F., McFowland III, E., Mollick, E., Lifshitz-Assaf, H., Kellogg, K., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K.
publisher:      Harvard Business School Working Paper 24-013, September 2023; SSRN 4573321; published in Organization Science, March to April 2026 issue
link:           https://www.hbs.edu/faculty/Pages/item.aspx?num=64700
published:      2023-09
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. hbs.edu and ssrn.com are egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04). The figures in scope are consistent across the reports found (Computing, beSpacific, Silicon Canals, the TFT summary, the Brainscape card set), which is why the confidence is M. The task descriptions and the below- and above-average split added on 2026-10-04 come from the same consistent reports. The working-paper number is not recorded because it was not read off the paper. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Published version doi 10.1287/orsc.2025.21838 (open access) lists the author as Lifshitz; all figures (758, 12.2 percent, 25.1 percent, over 40 percent, 43 against 17, 19 points) confirmed. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the HBS faculty page for the working paper was read on 2026-12-08 (browser-read-results.md, B22) and the link now points at it; the SSRN page sits behind a human check and was not read. On the abstract: 758 knowledge workers, three conditions, 18 tasks inside the frontier, 12.2% more tasks, 25.1% more quickly, and on a task chosen to be outside the frontier "19% less likely to produce correct solutions". Session 5 now uses the abstract's terms. Not on the abstract and still from secondary reports: about 7% of the firm, the quality gains (more than 40%; 43% against 17%) and the task descriptions. HBS lists the journal issue as March to April 2026.
confidence:     M
kind:           evidence
moving_target:  false
scope:          758 Boston Consulting Group consultants, about 7% of the firm's individual contributors, randomised to no AI, GPT-4, or GPT-4 with a prompting overview, on 18 realistic consulting tasks. The 18 inside-the-frontier tasks were built around a new footwear product (idea generation, market segmentation, a memo, marketing copy); the outside-the-frontier task was a brand recommendation that required interview notes and a spreadsheet to be read together. Inside the model's capability frontier the AI group completed 12.2% more tasks, 25.1% faster, at more than 40% higher rated quality, with below-average consultants gaining 43% in quality and above-average 17%. On a task chosen to be outside the frontier, the abstract says subjects using AI were "19% less likely to produce correct solutions compared with those without AI". The jagged-frontier framing: tasks that look alike to a person can sit on opposite sides of what the model can do.
used_for.session-5: that on 18 tasks inside the frontier people with AI completed 12.2% more tasks and did them 25.1% more quickly, and that on a task chosen to be outside it they were 19% less likely to produce a correct solution (§03 context bar, bullet and trial card; the evidence card in §05)
```

## src-brown-few-shot

```source
title:          Language Models are Few-Shot Learners
author:         Brown, T., Mann, B., Ryder, N., et al.
publisher:      arXiv:2005.14165v4, sections 1 and 2
link:           https://arxiv.org/abs/2005.14165
published:      2020-05-28
last_retrieved: 2026-12-29
last_verified:
retrieval_note: Added 2026-12-29 (source links): Session 2's two definition tags named only a FACTS id, so they had no entry to open. Abstract page and PDF read that day. "Few-shot" allows "as many demonstrations as will fit into the model's context window (typically 10 to 100)"; "One-Shot (1S) is the same as few-shot except that only one demonstration is allowed"; "Zero-Shot (0S) is the same as one-shot except that no demonstrations are allowed, and the model is only given a natural language instruction describing the task". Submitted 28 May 2020; v4 22 July 2020.
confidence:     H
kind:           evidence
moving_target:  false
scope:          The definitions of zero-shot, one-shot and few-shot prompting. The FACTS record is zero-shot-definition.
used_for.session-2: the definitions of zero-shot, one-shot and few-shot prompting (the labelling task in Appendix B6)
```

## src-brynjolfsson

```source
title:          Generative AI at work
author:         Brynjolfsson, E., Li, D., & Raymond, L.
publisher:      NBER Working Paper 31161, April 2023. Published, with a revised sample, as The Quarterly Journal of Economics 140(2), 889 to 942, 2025; doi 10.1093/qje/qjae044
link:           https://www.nber.org/papers/w31161
published:      2023
last_retrieved: 2026-12-07
last_verified:
retrieval_note: NOT RETRIEVED. nber.org, arxiv.org and academic.oup.com are egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04). The figures in scope are consistent across the reports found (the NBER abstract as the search engine returns it, IDEAS/RePEc, the SSRN listing, the arXiv listing), which is why the confidence is M. The setting and tool lines added on 2026-10-04 come from the same reports. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. QJE 140(2), 889-942 confirmed, but the 5,179 agents, 14 percent and 34 percent figures are the NBER working paper 31161 numbers; the QJE abstract reports 5,172 agents and about 15 percent. The chip is in session-5, which this pass does not touch; the record keeps the NBER link and figures until that lesson is revised (see register). Audit 2026-11-14 (NBER page fetched): the abstract reads "data from 5,179 customer support agents ... by 14% on average, including a 34% improvement for novice and low-skilled workers". Decided the same day by the instructor: Session 5 keeps these figures and the record cites the working paper for them, naming the QJE article (5,172 agents in its abstract; academic.oup.com answered 403) as the published version. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) NBER page read: "data from 5,179 customer support agents ... by 14% on average, including a 34% improvement for novice and low-skilled workers"; issue date April 2023, revised November 2023; the page gives the published version as The Quarterly Journal of Economics, vol 140(2), pages 889-942, which the publisher field here already carries.
confidence:     M
kind:           evidence
moving_target:  false
scope:          5,179 customer-support agents doing live text-chat support for a Fortune 500 software firm's small-business customers, with a generative-AI assistant that suggested replies and documentation links (which the agent could use or ignore) rolled out in stages. Issues resolved per hour rose 14% on average, 34% for the least experienced and least skilled agents, with little measurable effect on the most experienced; the authors read the tool as spreading the practices of the best workers. A support-centre trial, stated as such on the page.
used_for.session-5: the 14% average and 34% novice result among the three context trials (§03)
```

## src-metr-2025

```source
title:          Measuring the impact of early-2025 AI on experienced open-source developer productivity
author:         Becker, J., Rush, N., Barnes, E., & Rein, D. (METR)
publisher:      METR, blog
link:           https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/
published:      2025-07-10
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. metr.org is egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as were the secondary hosts tried). The figures in scope are consistent across five reports found (The Decoder, eWeek, diginomica, letsdatascience, the Harvard tagteam feed of the post), which is why the confidence is M. The task line added on 2026-10-04 comes from the same reports. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. All figures (16 developers, 246 tasks, 19 percent slower, 24 percent forecast, 20 percent believed) confirmed by five or more reports. Supplement: arXiv:2507.09089 and METR's 2026 note that its newer data is unreliable. Audit 2026-11-29: confirmed by publisher-domain search, page not read. The search snippet of the METR page now states that these historical results no longer reflect the current impact of AI models on open-source developer productivity, and METR published a follow-up on 2026-02-24 (metr.org/blog/2026-02-24-uplift-update/). Whether Session 5 should say so is with the instructor (DW row). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the page was read in full on 2026-12-08 (findings/P5-batch-3.md), the first read by any build: 16 developers, 246 issues, "they take 19% longer", expected 24%, believed 20%, all on the page. The page now carries its own caveat (see scope). The follow-up post, metr.org/blog/2026-02-24-uplift-update/, was read the same day (browser-read-results.md, A14) and is quoted in §03 of Session 5. Confidence could be raised to H for the figures; left at M so the record and the page chips agree until the instructor rules. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.
confidence: H
kind:           evidence
moving_target:  false
scope:          A randomised trial with 16 experienced open-source developers, each years into the repository they worked on, on 246 real tasks from those repositories (bug fixes, features, refactors), each task randomly assigned to AI allowed or not (mainly Cursor Pro with Claude 3.5 and 3.7 Sonnet, early 2025). With AI the tasks took 19% longer. Before the study the developers expected to be 24% faster; afterwards they believed they had been about 20% faster. The perception gap, not the coding, is what the page teaches. The authors' own caveat, on the page since February 2026: "We believe these historical results no longer reflect the current impact of AI models on open-source developer productivity." The follow-up of 24 February 2026 reports, for developers from the first study who took part again, "a speedup of -18% with a confidence interval between -38% and +9%", and for newly recruited developers -4% (between -15% and +9%), and says the newer data give "an unreliable signal" because of selection effects.
used_for.session-5: the estimate task in §03: the 19% longer clock result against the 24% forecast and the 20% belief, dated early 2025, with the authors' own caveat and the figures of their 24 February 2026 follow-up
```

## src-morningstar-fired

```source
title:          Why do investors break up with their financial advisor?
author:         Labotka, D., & Lamas, S.
publisher:      Morningstar, behavioural research
link:           https://www.morningstar.com/financial-advisors/why-do-investors-break-up-with-their-financial-advisor
published:      2023-04-12
last_retrieved: 2026-12-07
last_verified:
retrieval_note: NOT RETRIEVED. morningstar.com is egress-blocked from this build environment (2026-10-02). The figures in scope are consistent across four reports found (Financial Advisor magazine, InsuranceNewsNet, Institutional Investor's RIA Intel, the IFA Magazine podcast with both authors); the reports give the sample as 184 investors in one and 185 in another, and the page says "about 185". Re-checked 2026-10-04: morningstar.com and the secondary hosts were still blocked; a fresh search returned the same six shares and 184 investors. The exact title and publication date were not read off the report, so both are recorded as the reports give them, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Canonical Morningstar article bylined Labotka, 12 April 2023; 184 of 3,003 across three 2021 to 2022 surveys; the 185 variant is unsupported and dropped. Audit 2026-11-14 (page fetched): "We gathered data from 184 investors who have previously fired their financial advisor"; the two Session 5 sentences that read about 185 now read 184. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read: "Danielle Labotka Apr 12, 2023"; 184 investors; "Quality of financial advice/services (32% of responses)". Held.
confidence:     M
kind:           evidence
moving_target:  false
scope:          Three Morningstar surveys in 2021 and 2022, 3,003 responses, of which 184 investors had fired an advisor. Reasons, as shares of responses: quality of advice and services 32%, quality of the relationship 21%, cost 17%, returns 11%, comfort handling finances alone 10%, communication 9%. The authors' reading: the top two reasons are the advice and the relationship, not performance or fees.
used_for.session-5: the six reasons and their shares, which the learner ranks before the reveal (§04), and the first two in the discussion (§05)
```

## src-vanguard-alpha

```source
title:          Putting a value on your value: Quantifying Vanguard Advisor's Alpha
author:         Kinniry, F. M., Jaconetti, C. M., DiJoseph, M. A., Walker, D. J., & Quinn, M. C.
publisher:      The Vanguard Group, research paper (2022 update)
link:           [UNVERIFIED, needs source]
published:      2022-07
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. vanguard.com and its regional PDF hosts are egress-blocked from this build environment (2026-10-02). The figures in scope are consistent across the reports found (PLANADVISER, Index Fund Advisors, InvestmentNews, Investment Executive, Vanguard Canada's own summary as the search engine returns it), which is why the confidence is M. Vanguard frames the figure as potential value added over time, not an annual guarantee. Re-checked 2026-10-04: vanguard.ca, Vanguard's own host for the infographic, was blocked; a fresh search returned about 3% and 150 basis points unchanged. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The about 3 percent framing is confirmed on Vanguard's own pages; the 150 bps behavioural-coaching figure is printed in the 2016 US and 2018 Canada editions, while one summary says the 2022 edition frames coaching as 0 to over 200 bps (GAP, see register). Audit 2026-11-14: the link on this record returned Vanguard's 404 page ("This page is currently unavailable") to this build's fetch, although a web search the same day still lists it, so the 2022 PDF could not be read here and the link wants checking in a browser; search results for two copies of the 2022 edition show behavioural coaching as "0 to > 200 bps" (register). Later on 2026-11-14, at the instructor's instruction to keep the page to quantified evidence: the two Session 5 sentences no longer say coaching is about half; they state the about-3% figure, which is confirmed on Vanguard's own pages, and name coaching as a module. Audit 2026-11-29: the link returns Vanguard's "Global Error Page" (HTTP 404 content); no copy of the 2022 US edition was found on a Vanguard host by search. Replacement is with the instructor (DW row). Instructor decision 2026-11-29: keep the 2022 citation, remove the dead link, relink when a Vanguard-hosted copy is found (register).
confidence:     M
kind:           evidence
moving_target:  false
scope:          Vanguard's framework attributes about 3 percentage points a year of potential net value to an adviser following its best practices; behavioural coaching, keeping clients to their plan in fearful or greedy markets, is one of its modules. The share coaching makes up differs by edition (about 150 basis points in the 2014 to 2020 editions; a range in the 2022 edition by search result) and is on no page.
used_for.session-5: the about-3% figure and behavioural coaching as one of its modules (§04, §05)
```

## src-cfp-psychology

```source
title:          Principal Knowledge Topics
author:         CFP Board
publisher:      CFP Board, published March 2021 (PDF, 7 pages); the change was reported by Longo, T., Financial Advisor, 30 March 2021, carried on cfp.net In the News
link:           https://www.cfp.net/-/media/files/cfp-board/cfp-certification/2021-practice-analysis/2021-principal-knowledge-topics.pdf
published:      2021-03
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. cfp.net is egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as was institutionalinvestor.com). The facts in scope come from the search engine's summary of the release and from Institutional Investor's RIA Intel report, which agree, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Dated 30 March 2021; the 7 percent exam-weight figure is in the exam blueprint. Could be raised to H; the chip is in session-5, which this pass does not touch. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) both pages were read on 2026-12-08 (findings/P5-batch-4.md). The page this record linked until today, cfp.net/news/2021/03/cfp-board-adds-psychology-of-financial-planning-to-exam-requirements, is an In the News item by Tracey Longo of Financial Advisor, not a CFP Board release; it carries the new category and March 2022 and not the 7%. The record now points at CFP Board's own Principal Knowledge Topics PDF, which carries "H. Psychology of Financial Planning (7%)", the 2021 Practice Analysis Study, the March 2022 blueprint and topics H.65 to H.70. With the PDF the record would support H; left at M so the record and the page chips agree until the instructor rules. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.
confidence: H
kind:           evidence
moving_target:  false
scope:          "The following Principal Knowledge Topics are based on the results of CFP Board's 2021 Practice Analysis Study. The Principal Knowledge Domains will serve as the blueprint for the March 2022 CFP® Certification Examination and subsequent administrations of the exam." Domain H, the last of eight, is "Psychology of Financial Planning (7%)": client and planner attitudes, values, biases; behavioral finance; sources of money conflict; principles of counseling; general principles of effective communication; crisis events with severe consequences.
used_for.session-5: that counselling, values and biases are a tested domain of the CFP exam, 7% of the blueprint from March 2022 (§04)
```

## src-rightcapital-iris

```source
title:          RightCapital launches Iris, the first planning-focused AI agent designed to transform the financial planning process
author:         RightCapital
publisher:      ACCESS Newswire, press release, 23 June 2026
link:           https://www.accessnewswire.com/newsroom/en/business-and-professional-services/rightcapital-launches-iristm-the-first-planning-focused-ai-agent-designed-to-transform-the-fin-1180326
published:      2026-06-23
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. accessnewswire.com and rightcapital.com are egress-blocked from this build environment (2026-10-02; unchanged on 2026-10-04). The facts in scope are consistent across four reports found (InvestmentNews, WealthManagement.com, Pulse 2.0, the Eagle-Tribune syndication of the release), which is why the confidence is M. A vendor's description of its own product; the page uses it as one example of a planning-software agent, not as an endorsement. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. ACCESS Newswire release confirmed with the features named (Double Check, Cash Flow Reviews, Plan Builder); the 70 percent Smart Import claim is the vendor's; the Premium and Platinum no-cost detail was not seen (GAP). Supplement: InvestmentNews, RightCapital claims industry first with AI agent for financial planning (investmentnews.com, article 267144). Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the planning-agent tool card was removed from Appendix E9 of Session 5 (the source was never read: findings/P5-batch-1.md, UNREADABLE), so no served page cites this record now.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   vendor product claim
recheck_before: each teaching of Session 5
scope:          A planning-software agent that reads the client's plan data inside the software, flags anomalies, runs retirement simulations and explains results, offered on the Premium and Platinum plans at no added cost; preceded by a document-import feature the vendor says cuts manual data entry by 70% or more.
```

## src-pew-ai-summaries

```source
title:          Do people click on links in Google AI summaries?
author:         Pew Research Center
publisher:      Pew Research Center, short read, 22 July 2025
link:           https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/
published:      2025-07-22
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. pewresearch.org is egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as was theregister.com). The figures in scope are consistent across five reports found (The Register, TheWrap, PPC Land, AI Weekly, Gigazine), which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Pew's own text quoted in results: 900 adults, March 2025, 68,879 searches, 8 against 15 percent, 1 percent, 26 against 16 percent. Could be raised to H; the chip is in session-5, which this pass does not touch. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) read in a browser on 2026-12-08 (browser-read-results.md, B23). The title is the page's own; the earlier title was the URL's wording. 900 adults, March 2025, 8% against 15%, 1% and 26% against 16% are on the page. The count of 68,879 searches is not in the short read's text and is dropped from the scope.
confidence:     M
kind:           evidence
moving_target:  false
scope:          Google searches in March 2025 by 900 US adults who agreed to share their online browsing activity. Users clicked a traditional result on 8% of visits when an AI summary appeared and 15% when it did not; a link inside the summary itself was clicked on 1% of such visits; users ended their session on 26% of pages with a summary against 16% without.
used_for.session-5: the 8% against 15% click rates behind the AI-search tool card (Appendix E9)
```

## src-kitces-aisearch

```source
title:          Ways advisors can optimize for AI search (AI SEO)
author:         Carnduff, B.
publisher:      Kitces.com, Nerd's Eye View
link:           https://www.kitces.com/blog/artificial-intelligence-ai-search-engine-optimization-seo-financial-advisor-marketing-content-strategy/
published:      2025-11-17
last_retrieved: 2026-12-08
last_verified:
retrieval_note: NOT RETRIEVED. kitces.com is egress-blocked from this build environment (2026-10-02, and again on 2026-10-04), both for the container's proxy and for the fetch tool. The syllabus lists the reading as "Ways Advisors Can Optimize for AI Search with a Marketing Strategy Refresh"; the title recorded here is the one the search engine returns for the URL. The one recommendation on the page is the one the search engine's summary of the article repeats; nothing else from the article is characterised. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. A guest post on Nerd's Eye View; the who-what-where recommendation is confirmed verbatim; the 17 November 2025 date is not shown in results. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) read on 2026-12-08 (findings/P5-batch-3.md): headline "Ways Advisors Can Optimize For AI Search With A Marketing Strategy Refresh", 17 November 2025, a guest post by Brent Carnduff; "We recommend advisors focus on consistently reinforcing their Who (their name and firm), What (their niche or specialty), and Where (their location or service area)." The article is not on the Session 5 reading list (docs/next-term/readings.json; P1-session-5 F12), so kind is evidence and the page cites it as a source. The article carries many recommendations; the page uses one. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.
confidence: H
kind:           evidence
moving_target:  false
scope:          A guest post on how advisers can be found through AI search tools. The page carries one recommendation from it: establish a who-what-where (name and firm, niche or specialty, location or service area) and repeat it consistently across platforms, because models and search engines rely on recognisable, repeated patterns.
used_for.session-5: the who-what-where recommendation on the AI-search tool card and its bullet (Appendix E9)
```

## src-investmentnews-t3-2026

```source
title:          AI moves from novelty to backbone as advisors reshape their fintech stacks
author:         Almazora, L.
publisher:      InvestmentNews, reporting the 2026 T3 / Inside Information Software Survey
link:           https://www.investmentnews.com/fintech/ai-moves-from-novelty-to-backbone-as-advisors-reshape-fintech-stacks/265643
published:      2026-03-11
last_retrieved: [UNVERIFIED, needs source]
last_verified:
retrieval_note: NOT RETRIEVED. investmentnews.com is egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as was dwealth.news). The facts in scope are consistent across three reports found (InvestmentNews, a vendor's release about the same survey, the dwealth Advisor Tech Talk column of 17 March 2026), which is why the confidence is M. The survey's headline shares are held separately at H in src-t3-survey. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The 42.86 percent and stack-supplement claims are confirmed; the fourteen-tools, fastest-curve line is in the T3 BusinessWire release. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.
confidence:     M
kind:           evidence
moving_target:  false
scope:          In the 2026 survey, AI note-taking appeared as a tracked category for the first time, with 14 solutions, and the survey's co-producer called its adoption curve one of the fastest tracked; the survey also found that AI tools had not displaced the established providers in CRM, planning and portfolio software, so advisers were using AI as a supplement to their stack.
used_for.session-5: that the survey tracked 14 note-taking tools, a category counted for the first time (Appendix E9)
```

## src-anthropic-models-overview

```source
title:          Models overview
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/models/overview
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: OPENED on 2026-10-04 (platform.claude.com is reachable from this build). The page carries no publication date of its own; it is updated in place with each model release, so the year is recorded and the retrieval date is the one to read. RE-OPENED on 2026-10-12 (the old address redirects to platform.claude.com/docs/en/models/overview), after FACTS claude-model-ids-and-retirements read the same page on 2026-10-11. Audit 2026-10-27 (fetched in full): verified with corrections. Link updated to the address the old one redirected to. Same page as src-models; not merged in this pass (see that record). Audit 2026-11-14 (fetched in full): the four latest models are now Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5; the Session 5 §02 calendar still shows Fable 5.1 in the lineup row and is a dated snapshot until its next re-pull (register). Later on 2026-11-14 the Session 5 §02 calendar was brought to the page as read that day: Fable 5.1 is a legacy row and Fable 5.2 (not sooner than 9 November 2027) is the fourth lineup row. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) models overview read in full; the four current ids and their not-sooner-than dates are unchanged (FACTS claude-model-ids-and-retirements). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the rebuilt §02 of Session 5 draws its calendar from the deprecations page alone (FACTS claude-model-lifecycle-table-2026-12) and no longer names a set of four current models, so the session-5 use is removed.
content_changed: 2026-10-12. The four current models are now Claude Fable 5.1, Claude Opus 5.5, Claude Sonnet 5.5 and Claude Haiku 5.5 (retirement not sooner than 7 October 2027); the 2026-10-04 pull recorded Claude Haiku 4.5 as the fourth. Haiku 4.5 now sits among the legacy models. DEPENDENT LESSON ELEMENTS, RESOLVED 2026-10-12: the session-5 §02 calendar rows for Haiku 4.5 and Haiku 5.5, and the lineup bullet.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor model lineup
recheck_before: each teaching of Session 5
scope:          The current lineup of four models (Claude Fable 5.2, Claude Opus 5.5, Claude Sonnet 5.5, Claude Haiku 5.5) with each one's retirement commitment (not sooner than 9 November 2027, 22 September 2027, 28 September 2027 and 7 October 2027), and the legacy models still available (Fable 5.1, Fable 5, Opus 5, Opus 4.8, Opus 4.7, Opus 4.6, Opus 4.5, Sonnet 5, Sonnet 4.6, Haiku 4.5). The page recommends Opus 5.5 for most workloads. The comparison table carries prices and a June 2026 knowledge cutoff; no benchmark is on the page.
```

## src-claude-code-skills

```source
title:          Extend Claude with skills
author:         Anthropic
publisher:      Claude Code documentation, code.claude.com
link:           https://code.claude.com/docs/en/skills
published:      2026
last_retrieved: 2026-10-27
last_verified:
retrieval_note: OPENED on 2026-10-04 (code.claude.com is reachable from this build). The documentation is updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified with corrections. Page title is now Extend Claude with skills. Every frontmatter field is now optional and only description is recommended; the folder name supplies the skill name. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) findings/P5-batch-1.md read the page and its markdown on 2026-12-08 and corrected the model field: "Model for the turn when you run this skill with /name. Accepts /model values, or inherit for the active model. When Claude runs the skill, the session keeps its model." Scope and the Session 5 sentence now say so. last_retrieved is not advanced here: other pages cite this record and were not re-read against it in this pass.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor product documentation
recheck_before: each teaching of Session 5
scope:          A skill is a folder holding a SKILL.md file whose frontmatter names the skill and describes what it does and when to use it; the assistant decides from that description when to apply the skill, so a user's ordinary request can trigger it without naming it, and a user can also invoke it by name. Skills live in a personal folder, a project folder, a plugin, or the managed settings directory an organisation deploys, where enterprise skills take precedence. The frontmatter has a model field that sets the model for the turn only when the user runs the skill by name; when the assistant applies the skill on its own, the session keeps its model. The frontmatter can also set tools and effort.
used_for.session-5: that a skill is one described file, that the description is what triggers it, that an organisation can distribute skills centrally, and that a skill's model field sets the model only when the skill is run by name (§02 bullets; Appendix E10 One Repository, Every Desk)
```

## src-claude-code-marketplace

```source
title:          Create a marketplace
author:         Anthropic
publisher:      Claude Code documentation, code.claude.com
link:           https://code.claude.com/docs/en/plugins/create-marketplace
published:      2026
last_retrieved: 2026-10-27
last_verified:
retrieval_note: OPENED on 2026-10-04 (code.claude.com is reachable from this build). Updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified with corrections. The old /plugin-marketplaces address still serves the page; the canonical path is /docs/en/plugins/create-marketplace. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor product documentation
recheck_before: each teaching of Session 5
scope:          A plugin marketplace is a directory or repository with a .claude-plugin/marketplace.json file listing plugins and where to fetch each; pushed to a git host, anyone with access registers it with one command and installs plugins from it; the repository can be private; an administrator can require it on every machine. Plugins can hold skills, and a plugin's skills appear under the plugin's name.
used_for.session-5: the repository card in Appendix E10: one catalogue file, one git repository, the add-and-install step
```

## src-claude-code-org

```source
title:          Manage Claude Code plugins for your organization
author:         Anthropic
publisher:      Claude Code documentation, code.claude.com
link:           https://code.claude.com/docs/en/plugins/org
published:      2026
last_retrieved: 2026-10-27
last_verified:
retrieval_note: OPENED on 2026-10-04 (code.claude.com is reachable from this build). Updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor product documentation
recheck_before: each teaching of Session 5
scope:          Managed settings (a managed-settings file, an MDM policy, or server-managed settings from the organisation's console) decide which plugins are installed and allowed on every machine, and users cannot override them. extraKnownMarketplaces registers a marketplace on each machine and enabledPlugins names the plugins to install from it; after the settings reach a machine the plugins install at the start of the user's next session. autoUpdate on the marketplace entry keeps it and its plugins refreshing in the background. strictKnownMarketplaces is an allow-list of marketplace sources and blockedMarketplaces a block-list; adding a source outside the list fails with a message containing "is blocked by enterprise policy".
used_for.session-5: the policy card, the push-an-update beat and two of the four proposals in Appendix E10
```

## src-claude-code-host

```source
title:          Host and maintain a marketplace
author:         Anthropic
publisher:      Claude Code documentation, code.claude.com
link:           https://code.claude.com/docs/en/plugins/host-marketplace
published:      2026
last_retrieved: 2026-10-27
last_verified:
retrieval_note: OPENED on 2026-10-04 (code.claude.com is reachable from this build). Updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor product documentation
recheck_before: each teaching of Session 5
scope:          A marketplace can be hosted on GitHub, another git host, a hosted catalogue URL or a shared directory; users receive changes through background auto-update once it is turned on for the marketplace, or when they run the update command; a user gets a new copy of a plugin only when its version changes, so a release is a version bump or an omitted version that tracks commits. Access to a private repository follows the user's own git credentials.
used_for.session-5: how an update travels from the repository to the desks in Appendix E10
```

## src-claude-code-settings

```source
title:          Settings files and precedence
author:         Anthropic
publisher:      Claude Code documentation, code.claude.com
link:           https://code.claude.com/docs/en/settings
published:      2026
last_retrieved: 2026-10-27
last_verified:
retrieval_note: OPENED on 2026-10-04 (code.claude.com is reachable from this build). Updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor product documentation
recheck_before: each teaching of Session 5
scope:          Managed settings sit above every other level (command line, project, shared project, user) and nothing a user sets overrides them, apart from a few security-sensitive exceptions. A managed model sets the model a session starts with; the lock on which models may be used is availableModels, which constrains the model picker, the command-line flag and the model key in a user's own files, and a managed list applies as-is.
used_for.session-5: that a firm can lock the list of models any session may use (§02 bullets; the third proposal in Appendix E10)
```

## src-rp-2022-32

```source
title:          Late portability elections under Rev. Proc. 2022-32 (IRB 2022-30)
author:         Internal Revenue Service
publisher:      Internal Revenue Bulletin
link:           https://www.irs.gov/pub/irs-drop/rp-22-32.pdf
published:      2022-07-08
last_retrieved: 2026-12-07
last_verified:
retrieval_note: irs.gov is unreachable from the build container (FACTS portability-late-election, 2026-10-11). The terms come from irs.gov search snippets, and the Form 706 instructions (Rev. July 2026) still cite the revenue procedure as current. The relief is unavailable to an estate that must file under IRC 6018(a). Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Published in 2022-30 I.R.B. 101. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: rp-22-32.pdf downloaded and read by the registry pass once irs.gov was allowed: "on or before the fifth annual anniversary of the decedent's date of death"; supersedes Rev. Proc. 2017-34; effective July 8, 2022 (FACTS portability-late-election, now H). Confidence left at M here because the inline chip on Session 2 is M and page markup is a later pass.
content_changed:
confidence:     M
kind:           evidence
moving_target:  false
figure_class:   regulatory_date
recheck_before: any teaching of session-2 Appendix B9
scope:          The simplified method for a late portability election: an estate not required to file under IRC 6018(a) may elect portability on a complete Form 706 filed on or before the fifth anniversary of death, which supersedes the second anniversary in Rev. Proc. 2017-34; later relief only by private letter ruling under Treas. Reg. 301.9100-3.
used_for.session-2: the late portability election and its fifth-anniversary limit behind the key to the sixth triage item (Appendix B9)
last_retrieved.session-2:2026-12-07
figures.session-2: the fifth anniversary of death as the limit, and a death in 2021 reaching it during 2026 (FACTS portability-late-election, read 2026-10-11)
```

## src-regsp-guide

```source
title:          Enhancements to Regulation S-P: A Small Entity Compliance Guide
author:         U.S. Securities and Exchange Commission
publisher:      SEC
link:           https://www.sec.gov/files/rules/final/2024/regulation-s-p-small-entity-compliance-guide.pdf
published:      2024
last_retrieved: 2026-12-07
last_verified:
retrieval_note: sec.gov is unreachable from the build container (FACTS reg-sp-compliance, 2026-10-11). Every figure comes from sec.gov snippets of the compliance guide, fact sheet 34-100155 and the press release, corroborated by law-firm summaries. The two negatives, no SEC notification and no 24-hour clock to the chief compliance officer, rest on their absence from the primary text plus secondary statements. Both compliance dates have passed, so the rule is in force for every covered firm. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Undated staff guide under /rules/final/2024/; the 72-hour clock should be cited to the adopting release (src-regsp). Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) the guide PDF was downloaded and read in full: "Larger entities must comply with the amendments by December 3, 2025 ... while smaller entities must comply with the amendments by June 3, 2026". The per-lesson pulls keep their dates because the page wording they support is being corrected to the rule text in a later pass (FACTS reg-sp-compliance). 2026-12-25: sec.gov answered 403 to a re-read from this build, so the Session 3 retrieval date stands.
content_changed:
confidence:     M
kind:           evidence
moving_target:  false
figure_class:   regulatory_date
recheck_before: any teaching of session-3 Appendix C9, session-4 §03 and Appendix D3
scope:          The compliance dates of the 2024 amendments, 3 December 2025 for larger entities and 3 June 2026 for smaller entities; the written incident response program; customer notice as soon as practicable and no later than 30 days after the firm becomes aware of unauthorized access to or use of customer information; and the 72-hour notice a service provider owes the firm.
used_for.session-3: the compliance dates, and the condition that no customer notice is needed where, after a reasonable investigation, the firm determines the information has not been and is not reasonably likely to be used in a manner that would result in substantial harm or inconvenience (Appendix C9)
last_retrieved.session-3: 2026-10-11
figures.session-3: the two compliance dates, the 30-day and 72-hour clocks (FACTS reg-sp-compliance, read 2026-10-11)
used_for.session-4: the compliance dates 3 December 2025 and 3 June 2026, so the rule is in force for every covered firm (§02 and §03, Appendices D2 and D3); the firm's 30 days counted from its own awareness, and the one way out of the customer notice, a finding of no substantial harm or inconvenience (§03); the absence of a 24-hour clock for telling a chief compliance officer (§01 and §03)
last_retrieved.session-4: 2026-10-11
figures.session-4: the two compliance dates, the 30-day clock counted from the firm's awareness, the no-substantial-harm finding, and the absence of a 24-hour clock for telling a chief compliance officer (FACTS reg-sp-compliance, read 2026-10-11)
```

## src-secure2-107

```source
title:          SECURE 2.0 Act of 2022, section 107 (increase in age for required beginning date)
author:         United States Congress
publisher:      Division T of the Consolidated Appropriations Act, 2023, Pub. L. 117-328
link:           https://www.govinfo.gov/content/pkg/PLAW-117publ328/html/PLAW-117publ328.htm
published:      2022-12-29
last_retrieved: 2026-10-12
last_verified:
retrieval_note: Citation and effect verified 2026-10-12 from three secondary summaries (Milliman, Foley, Kilpatrick Townsend) found by web search; congress.gov is not reachable from the build container, so the statutory text itself was not fetched. Applicable age 73 for those born 1951 to 1959 and 75 for 1960 and later; the 1959 cohort was clarified by the May 2023 chairs' letter and the July 2024 proposed regulations. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (overhaul Phase 5, batch 2): the statute text was read at the Government Publishing Office, https://www.govinfo.gov/content/pkg/PLAW-117publ328/html/PLAW-117publ328.htm; section 107 reads "(I) In the case of an individual who attains age 72 after December 31, 2022, and age 73 before January 1, 2033, the applicable age is 73. (II) In the case of an individual who attains age 74 after December 31, 2032, the applicable age is 75." congress.gov was still behind a challenge page on the 2026-12-08 browser read. Audit 2026-12-09 (Pass D): the statement that 73 applies to births 1951 to 1959 in the note above is superseded; the birth-year cohorts on the pages (1951 through 1958 at 73, 1959 reserved, 1960 and later at 75) are those of the final regulations and are chipped to src-td10001, not to this record. Session 2 and Case 2 now agree. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.
content_changed:
confidence: H
kind:           authority
moving_target:  false
figure_class:   none
recheck_before: any teaching of session-2 §05
scope:          The statutory source of the applicable age for required minimum distributions; named as a citation inside the session-2 citation-triage items, evidencing no page claim.
used_for.session-2: named as the authority in statement D of the email and in the planted mis-citation of the citation triage; the birth-year cohorts are chipped to src-td10001
last_retrieved.session-2: 2026-12-08
figures.session-2: none (the item text carries the applicable ages)
```

## src-td10001

```source
title:          Required Minimum Distributions, T.D. 10001, 89 FR 58886 (final regulations under IRC § 401(a)(9))
author:         Department of the Treasury, Internal Revenue Service
publisher:      Federal Register
link:           https://www.govinfo.gov/content/pkg/FR-2024-07-19/html/2024-14542.htm
published:      2024-07-19
last_retrieved: 2026-11-29
last_verified:
retrieval_note: Verified 2026-10-12 from the GovInfo Federal Register listing, the IRS newsroom release (IR-2024-190) and the Journal of Accountancy report found by web search: issued 18 July 2024, published 19 July 2024, effective 17 September 2024, applying to calendar years beginning on or after 1 January 2025; companion proposed regulations REG-103529-23 issued the same day. The GovInfo page itself was not fetched from the build container. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-14 (govinfo text fetched and read): "(iv) Employees born in 1951 through 1958 ... the applicable age is age 73; (v) [Reserved] (vi) Employees born after 1959 ... the applicable age is age 75", with a footnote that section 107 is ambiguous for people born in 1959. The two Case 2 commentary sentences that said 1951 to 1959 now say 1951 to 1958 and that 1959 is open; the exercise email itself still says 1951 to 1959. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Re-read 2026-12-25 on govinfo.gov: the preamble lists the applicable ages by birth date as 70½ (born before 1 July 1949), 72 (to 31 December 1950), 73 (1951 through 1958) and 75 (from 1 January 1960), and reserves 1959.
content_changed:
confidence:     H
kind:           authority
moving_target:  false
figure_class:   none
recheck_before: any teaching of session-2 §05
scope:          The 2024 final regulations on required minimum distributions, Treas. Reg. §§ 1.401(a)(9)-1 to -9; named as a citation inside the session-2 citation-triage items.
used_for.session-2: the applicable ages by birth year in the key to the email (73 for births 1951 through 1958, the 1959 paragraph reserved, 75 for births on or after 1 January 1960), the sound citation in the triage
last_retrieved.session-2: 2026-12-28
figures.session-2: none
```

## src-irmaa-1395r

```source
title:          42 U.S.C. § 1395r(i), Reduction in premium subsidy based on income
author:         United States Congress
publisher:      United States Code (govinfo.gov, 2023 edition)
link:           https://www.govinfo.gov/content/pkg/USCODE-2023-title42/html/USCODE-2023-title42-chap7-subchapXVIII-partB-sec1395r.htm
published:      not applicable
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Read 2026-12-25. Paragraph (4)(B)(i): modified adjusted gross income is that of the "last taxable year beginning in the second calendar year preceding the year involved". Added on instructor decision 1.6 (2026-12-12).
confidence:     H
kind:           authority
moving_target:  false
scope:          The income-related increase in the Medicare Part B premium and the two-year look-back that sets it.
```

## src-irs-590b

```source
title:          Publication 590-B, Distributions from Individual Retirement Arrangements (IRAs)
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/publications/p590b
published:      annual
last_retrieved: 2026-12-28
last_verified:
retrieval_note: Title verified 2026-10-12 from the IRS Form 8606 instructions (which cite it) found by web search; irs.gov is not reachable from the build container, so the current edition was not fetched. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Current edition is the 2025 publication. Audit 2026-11-29: confirmed by publisher-domain search, page not read; the evergreen page now serves the 2025 edition (posted 2026-01-22) and a 2026 draft exists. Read 2026-12-28 in full text: the 2025 edition, the sentence once quoted in a workshop input, since removed and the $100,000 example at age 75.
content_changed:
confidence:     H
kind:           authority
moving_target:  true
figure_class:   none
recheck_before: any teaching of session-2 §05
scope:          The IRS publication on IRA distributions, including required minimum distributions and Roth IRA distribution rules; named as a citation inside the session-2 citation-triage items.
used_for.session-2: named as a cited authority in the citation triage, with its own worked example ($100,000 divided by 24.6 is $4,065 for a 75-year-old in 2026)
last_retrieved.session-2: 2026-12-28
figures.session-2: $100,000, 24.6, $4,065, age 73
```

## src-irs-traditional-iras

```source
title:          Traditional IRAs
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/retirement-plans/traditional-iras
published:      not applicable
last_retrieved: 2026-12-28
last_verified:
retrieval_note: Page read 2026-12-28; the quoted sentence is on it.
content_changed:
confidence:     H
kind:           authority
moving_target:  true
figure_class:   none
recheck_before: any teaching of session-2 §05
scope:          What a traditional IRA is and when it is taxed: "amounts in your traditional IRA (including earnings and gains) are not taxed until you take a distribution (withdrawal) from your IRA".
used_for.session-2: why a dollar left in the traditional IRA is taxed later (section 05)
last_retrieved.session-2: 2026-12-28
figures.session-2: none
```

## src-irs-roth-iras

```source
title:          Roth IRAs
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/retirement-plans/roth-iras
published:      not applicable
last_retrieved: 2026-12-28
last_verified:
retrieval_note: Page read 2026-12-28; the quoted sentence is on it.
content_changed:
confidence:     H
kind:           authority
moving_target:  true
figure_class:   none
recheck_before: any teaching of session-2 §05
scope:          What a Roth IRA is: "If you satisfy the requirements, qualified distributions are tax-free."
used_for.session-2: why a converted dollar is not taxed again when a qualified withdrawal is made (section 05)
last_retrieved.session-2: 2026-12-28
figures.session-2: none
```

## src-irs-8606

```source
title:          Form 8606, Nondeductible IRAs, and its instructions
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/forms-pubs/about-form-8606
published:      annual
last_retrieved: 2026-10-12
last_verified:
retrieval_note: Scope verified 2026-10-12 from the 2022 to 2025 instruction texts found by web search (nondeductible contributions, distributions with basis, conversions to Roth IRAs, Roth distributions); irs.gov is not reachable from the build container, so the current form was not fetched. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Current instructions are the 2025 revision. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (overhaul Phase 5, batch 1): the About page and the 2025 instructions were read. "Use Form 8606 to report: ... Conversions from traditional, SEP, or SIMPLE IRAs to Roth IRAs". The instructions contain no "in-plan" and no "designated Roth" text, so the form does not cover a conversion inside an employer plan. Audit 2026-12-09 (Pass D): Case 2 log row B no longer rests its Verified mark on this page; the row is shown as open.
content_changed:
confidence:     M
kind:           authority
moving_target:  true
figure_class:   none
recheck_before: any teaching of session-2 §05
scope:          The form on which a Roth conversion and any IRA basis are reported; named as a citation inside the session-2 citation-triage items.
used_for.session-2: named as a cited authority in the citation triage; the item says what kind of document it is
last_retrieved.session-2: 2026-12-08
figures.session-2: none
```

## src-usc-42-402

```source
title:          42 U.S.C. § 402, Old-age and survivors insurance benefit payments
author:         United States Congress
publisher:      United States Code (govinfo.gov)
link:           https://www.govinfo.gov/link/uscode/42/402
published:      not applicable
last_retrieved: 2026-12-28
last_verified:
retrieval_note: Read 2026-12-28. Subsection (k)(3)(A): a person entitled to an old-age benefit and to any other monthly insurance benefit is paid the old-age benefit, and the other benefit is reduced, not below zero, by an amount equal to it. So a surviving spouse with a smaller benefit of their own receives, in total, the larger of the two. Reductions for claiming before full retirement age are in subsection (q), not used here.
content_changed:
confidence:     H
kind:           authority
moving_target:  false
figure_class:   none
scope:          That after the first death a couple's two benefits do not both continue: the household keeps the larger amount.
used_for.session-5: the line in Document 5A and the note under the answer in section 01, that the larger Social Security benefit continues after the first death and the smaller one stops
last_retrieved.session-5: 2026-12-28
figures.session-5: none
```

## src-irc-2512

```source
title:          26 U.S.C. § 2512, Valuation of gifts
author:         United States Congress
publisher:      United States Code (govinfo.gov)
link:           https://www.govinfo.gov/link/uscode/26/2512
published:      not applicable
last_retrieved: 2026-12-28
last_verified:
retrieval_note: Read 2026-12-28 in the 2023 edition of the Code (USCODE-2023-title26). Subsection (b): where property is transferred for less than an adequate and full consideration in money or money's worth, the amount by which the value of the property exceeded the value of the consideration is a gift. A sale made in the ordinary course of business is treated separately in 26 CFR 25.2512-8, not read.
content_changed:
confidence:     H
kind:           authority
moving_target:  false
figure_class:   none
scope:          That a sale for less than full value counts partly as a gift.
used_for.session-4: the note under the three exits in section 01, that a sale to a child below full value counts partly as a gift
last_retrieved.session-4: 2026-12-28
figures.session-4: none
```

## src-irc-408a

```source
title:          26 U.S.C. § 408A, Roth IRAs
author:         United States Congress
publisher:      United States Code (govinfo.gov)
link:           https://www.govinfo.gov/link/uscode/26/408A
published:      not applicable
last_retrieved: 2026-12-28
last_verified:
retrieval_note: Read 2026-12-28 in the 2023 edition of the Code (USCODE-2023-title26). Subsection (d)(3)(A) puts a conversion in gross income for the year; subsection (d)(6)(B)(iii) says the recharacterization rule does not apply to a conversion.
content_changed:
confidence:     H
kind:           authority
moving_target:  false
figure_class:   none
scope:          How a conversion from a traditional IRA to a Roth IRA is taxed, and that it cannot be undone.
used_for.session-2: statements A and B of the email in section 01, and the meaning of a Roth conversion in the glossary
last_retrieved.session-2: 2026-12-28
figures.session-2: none
```

## src-irc-402a

```source
title:          26 U.S.C. § 402A, Optional treatment of elective deferrals as Roth contributions
author:         United States Congress
publisher:      United States Code (govinfo.gov)
link:           https://www.govinfo.gov/link/uscode/26/402A
published:      not applicable
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Read 2026-12-25. Paragraph (c)(4)(A)(i): "there shall be included in gross income any amount which would be includible were it not part of a qualified rollover contribution"; (c)(4)(E) covers transfers of amounts not otherwise distributable. Added on instructor decision 2.1 (2026-12-12).
content_changed: 
confidence:     H
kind:           authority
moving_target:  false
figure_class:   none
scope:          The income-tax treatment of a rollover into a designated Roth account inside the same employer plan.
```

## src-notice-2010-84

```source
title:          Notice 2010-84, Guidance on In-Plan Roth Rollovers, Internal Revenue Bulletin 2010-51
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/irb/2010-51_IRB
published:      2010-12-20
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Read 2026-12-25. Q&A-6 asks whether a participant can "later unwind the in-plan Roth rollover" and answers "No. The recharacterization rule in § 408A(d)(6) applies only to contributions to IRAs." Notice 2013-74, Q&A-1 (Internal Revenue Bulletin 2013-52), read the same day: "the rules in Notice 2010–84 apply to all in-plan Roth rollovers, including rollovers of otherwise nondistributable amounts". Added on instructor decision 2.1 (2026-12-12).
content_changed: 
confidence:     H
kind:           authority
moving_target:  false
figure_class:   none
scope:          Whether an in-plan Roth rollover can be undone, and how it is taxed.
```

## src-irm-4-10-7

```source
title:          Internal Revenue Manual 4.10.7, Issue Resolution
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/irm/part4/irm_04-010-007
published:      not applicable
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Read 2026-12-25, section 4.10.7.2.7 (dated 1 January 2006): "Publications are nonbinding on the IRS and do not necessarily cover all positions for a given issue. While a good source of general information, publications should not be cited to sustain a position." Added on instructor decision 2.3 (2026-12-12).
content_changed: 
confidence:     H
kind:           authority
moving_target:  false
figure_class:   none
scope:          The weight of authority the IRS gives statutes, regulations and its own publications.
used_for.session-2: that an IRS publication is guidance and not the law, in the glossary row on authority
last_retrieved.session-2: 2026-12-25
figures.session-2: none
```

## src-aa-leaderboard

```source
title:          Language model leaderboard, Intelligence Index
author:         Artificial Analysis
publisher:      Artificial Analysis
link:           https://artificialanalysis.ai/leaderboards/models
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: artificialanalysis.ai is unreachable from the build container (FACTS leaderboard-snapshot-aa, 2026-10-11); the snapshot is read from primary-domain search snippets and carried at M. Effort tiers matter: Opus 5.5 at High scores 54 against 58 at Max, and GPT-6 Astra at High scores 51. The scores are not comparable with the index figures in the July 2026 scatter, which src-aa carries. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the dated launch articles (artificialanalysis.ai/articles/claude-opus-5-5 and /claude-sonnet-5-5); re-read the board the week before Session 1. Audit 2026-11-14 (page fetched and read; the host is allowed since that day): the index is v5.0.1 and the page's own summary lists Claude Fable 5.2 (Max) 65, Fable 5.2 (Xhigh) 62, Fable 5.2 (High) 62, Gemini 4 Carbon (High) 60 and Claude Opus 5.5 (Max) 59. The 7 October snapshot (v4.3.2) left the Session 1 table. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read in full. MOVED to v5.0.2: Claude Fable 5.2 (Max) 65, GPT-6.2 Astra (Max) 62, Gemini 4 Neon (Xhigh) 62, Gemini 4 Carbon (High) 60, Claude Opus 5.5 (Max) 59 (FACTS leaderboard-snapshot-aa). The effort example above is stale: Opus 5.5 is 52 at High and 59 at Max. last_retrieved is not advanced because Session 1 still shows the 14 November snapshot. Read in full 2026-12-07 (P2-benchmarks) and again 2026-12-08 (findings/P5-batch-2.md): index v5.0.2; the top-five sentence and the cost-per-task rows are in FACTS leaderboard-snapshot-aa, aa-frontier-scatter-2026-12 and aa-effort-variants-2026-12. Claude Opus 5.5 is 52 at High and 59 at Max on v5.0.2; the 54 against 58 pair above was an October reading on an older index version. M stays: a live board.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   benchmark_index
index_version:  v5.0.1
recheck_before: every teaching of session-1 Appendix A7
scope:          The current Intelligence Index scores of the leading models at a stated effort setting. A live leaderboard: every figure drawn from it is a moving target.
used_for.session-1: the Appendix A7 chart (eight models, score against cost per index task, index v5.0.2), the snapshot row of the leaderboard table, the Opus 5.5 High against Max pair, and the High against Max cost of the top model in Appendix A9
last_retrieved.session-1: 2026-12-08
index_version.session-1: v5.0.1
figures.session-1: four index scores with their effort settings, 2026-11-14 (FACTS leaderboard-snapshot-aa)
used_for.session-2: index score, cost per index task and token prices for the seven models in the Appendix B8 ranking, and the definition of the cost-per-task unit
last_retrieved.session-2: 2026-12-07
```

## src-aa-index

```source
title:          Intelligence Index methodology
author:         Artificial Analysis
publisher:      Artificial Analysis
link:           https://artificialanalysis.ai/methodology/intelligence-benchmarking
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Host unreachable from the build container (FACTS aa-index-definition, 2026-10-11); the description is read from primary-domain snippets. The evaluations-page FAQ still says 25% per category; the v4.3 announcement and the methodology page say 30/20/20/30, which is what the lesson states. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the methodology page (artificialanalysis.ai/methodology/intelligence-benchmarking) and the v4.3 announcement article. Audit 2026-11-14 (methodology page fetched and read): "Artificial Analysis Intelligence Index v5.0.1 incorporates 9 evaluations" and "a weighted average across four categories: Knowledge Work (25%), Coding (25%), Science (25%), and General (25%)". The record is repointed from the evaluations page (artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index), whose FAQ lagged the methodology in October, to the methodology page that was read. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) methodology page read in full. MOVED to v5.0.2, which replaced Terminal-Bench 4.0 with 4.1; nine evaluations and four 25% categories held (FACTS aa-index-definition). last_retrieved is not advanced because Session 1 still says v5.0.1. Read 2026-12-07 (P2-benchmarks, methodology page in full) and 2026-12-08 (findings/P5-batch-3.md): the index is v5.0.2. "Scaled 0 to 100" is not on the page, so Session 1 no longer says it.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   benchmark_index
index_version:  v5.0.1
recheck_before: every teaching of session-1 Appendix A7
scope:          What the Intelligence Index measures: a weighted average of 9 evaluations in four categories, scaled 0 to 100, at version 5.0.2.
used_for.session-1: what the Intelligence Index measures, version 5.0.2 (Appendix A7)
last_retrieved.session-1: 2026-12-08
index_version.session-1: v5.0.1
figures.session-1: 9 evaluations; Knowledge Work, Coding, Science and General at 25% each; scale 0 to 100 (FACTS aa-index-definition)
```

## src-livebench

```source
title:          LiveBench leaderboard and question releases
author:         LiveBench
publisher:      livebench.ai
link:           https://livebench.ai/
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: The site is unreachable from the build container (FACTS livebench-last-release, 2026-10-11). The release date is read from the homepage snippet and GitHub issue titles that reference the 2026-06-25 release; the GitHub README is stale and still says 2025-04-25. The description (23 objective tasks in 7 categories, refreshed about every six months) comes from the README, fetched in full. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): unreachable. livebench.ai was returned by search on 2026-10-27 as LiveBench 2.0 with the v1 board at livebench.ai/v1/ (latest release 2026-06-25); the task count and release name in scope are GAP until read from the site. Audit 2026-11-14 (page fetched and read): the site titles itself "LiveBench 2.0 - A challenging, contamination-free long-horizon AI benchmark" and describes models doing "real work (decks, research reports, bug fixes, apps that run for hours)". The 23-tasks-in-7-categories description belonged to the earlier board and left the Session 1 table; the new board's release name needs a browser. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) the site's script bundle and data files were read: the latest LiveBench 2.0 release is 2026-11-06, last updated 11 November 2026; 2026-06-25 was the last LiveBench 1.0 release (FACTS livebench-last-release). last_retrieved is not advanced because Session 1 still carries the earlier line. Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A13): "Last updated 11 November 2026"; release selector default "2026-11-06 · LiveBench 2.0"; rendered top of the board Gemini 4 Neon 87.4, Claude Fable 5.2 (xhigh) 84.9, GPT-6.2 Astra 84.9. The rendered board matches the order computed from the data files on 2026-12-07.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   benchmark_index
recheck_before: every teaching of session-1 Appendix A7
scope:          What LiveBench 2.0 measures, its release dates, and the top of the 2026-11-06 release as the board renders it.
used_for.session-1: what LiveBench 2.0 measures, and the top three of its 2026-11-06 release: Gemini 4 Neon 87.4, Claude Fable 5.2 (xhigh) 84.9, GPT-6.2 Astra 84.9 (Appendix A7)
last_retrieved.session-1: 2026-12-08
figures.session-1: LiveBench 2.0, long-horizon work graded on what the model hands back; last release read on the earlier board LiveBench-2026-06-25 (FACTS aa-index-definition and livebench-last-release)
```

## src-arena-board

```source
title:          Text leaderboard
author:         Arena
publisher:      arena.ai
link:           https://arena.ai/leaderboard/chat/text
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: The live board could not be read (arena.ai unreachable from the build container, FACTS leaderboard-snapshot-arena, 2026-10-11). The pair of scores comes from one secondary roundup dated 2026-10-08, with Gemini 4 Argon's 1,525 corroborated by two others. Scores move weekly, so this is a placeholder until the live board is re-read the week before Session 1. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Gemini 4 Argon at 1,525 (preliminary) in first place is corroborated; Claude Opus 5.5 at 1,507 in second is not (snapshots show 1504 fourth on 2 October, 1508 third on 13 October); replace with the live board figure the week before Session 1. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-07: (semester overhaul, Phase 2 research) leaderboard paths still answer 403; snippets only (FACTS leaderboard-snapshot-arena). Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A01 and B12): the board header reads "Nov 22, 2026 / 9,241,799 votes / 427 models"; the bot wall did not appear. Top ten in FACTS leaderboard-snapshot-arena. Methodology page: "Bradley-Terry regression", "Elo-like rating of model strength". The secondary roundup above is superseded.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   leaderboard_position
recheck_before: every teaching of session-1 Appendix A7
scope:          What Arena measures, human pairwise preference votes converted to a Bradley-Terry (Elo-style) score, and the top of its text leaderboard as dated 22 November 2026.
used_for.session-1: what Arena measures and four places on its text leaderboard dated 22 November 2026: Gemini 4 Carbon (High) 1,527 first, Gemini 4 Argon (High) 1,520 second, Claude Opus 5.5 (High) 1,507 fifth, Claude Fable 5.2 (Max) 1,502 eighth (Appendix A7)
last_retrieved.session-1: 2026-12-08
figures.session-1: four scores and the board date (FACTS leaderboard-snapshot-arena, board read in a browser 2026-12-08); the measure description is FACTS aa-index-definition, confirmed on the methodology page the same day
```

## src-arena-rename

```source
title:          LMArena is now Arena
author:         Arena
publisher:      arena.ai
link:           https://arena.ai/blog/lmarena-is-now-arena
published:      2026-01-28
last_retrieved: 2026-12-07
last_verified:
retrieval_note: arena.ai is unreachable from the build container (FACTS arena-rename, 2026-10-11); the date comes from the blog post's search metadata. A historical "formerly LMArena" is fine; a present-tense LMArena is not. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: the link redirected to https://arena.ai/blog/lmarena-is-now-arena; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) blog post read in full: "Published on 28 Jan 2026"; "LMArena is now Arena"; "Now available at: arena.ai." (FACTS arena-rename, now H). 2026-12-09: confidence raised to H to match FACTS arena-rename, whose 2026-12-07 note records the blog post read in full ("Published on 28 Jan 2026 ... LMArena is now Arena").
confidence:     H
kind:           evidence
moving_target:  false
scope:          The leaderboard formerly called LMArena, and before that Chatbot Arena, has been Arena, at arena.ai, since 28 January 2026.
used_for.session-1: the name Arena, with one parenthetical "formerly LMArena" at first mention (Appendix A7)
```


## src-claude-watermark

```source
title:          How Claude's text watermarking works
author:         Anthropic
publisher:      Anthropic, anthropic.com/news
link:           https://www.anthropic.com/news/claude-text-watermark
published:      2026-08-14
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Fetched in full 2026-10-11 (FACTS claude-text-watermark) and read again in full on 2026-10-12 with the same content; the post carries an update note of 1 September 2026 on the detection API. The announcement says future Claude models; the help article, src-claude-marks, keeps the per-model list, so the lesson does not say every Claude text output is marked today. Audit 2026-10-27 (fetched in full): verified with corrections. Title is "watermarking", with an update note of 1 September 2026; every claim in scope is verbatim; the post links the Nature SynthID paper and the EU signatory page. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) news post read in full (published Aug 14, 2026, updated Sep 1, 2026); quoted lines unchanged; a detection API in private preview is new (FACTS claude-text-watermark).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendices D7 and D8
scope:          Future Claude models generate text that contains a statistical watermark, announced 14 August 2026 and adopted to comply with the EU AI Act. Nothing is added to the text and there are no hidden characters. Watermarking carries no identifying information and cannot be traced to a specific person, organization or chat. Claude's method is a version of the SynthID-Text approach Google DeepMind published in Nature in 2024. When Claude produces a file of a supported type (such as .png, .jpg or .svg) it attaches a C2PA content credential in the file's metadata, which also carries no identifying information.
used_for.session-4: that Claude's text watermark is statistical, adds no hidden characters and does not identify users, and that supported files carry a content credential with no identifying information (Appendices D7 and D8)
last_retrieved.session-4: 2026-10-11
figures.session-4: the 14 August 2026 announcement date and the statement that the mark identifies no user (FACTS claude-text-watermark, read in full 2026-10-11)
```

## src-claude-privacy-training

```source
title:          Is my data used for model training?
author:         Anthropic
publisher:      Anthropic Privacy Center, article 10023580
link:           https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: privacy.claude.com is unreachable from the build container (FACTS claude-consumer-retention, 2026-10-11). The values come from primary-domain search snippets plus the fully fetched anthropic.com post "Updates to Consumer Terms and Privacy Policy", read again in full on 2026-10-12: up to five years if you allow model training, the existing 30-day period if you do not. The page does not say whether the toggle starts on or off, so the lesson takes the training default from the Consumer Terms, src-anthropic-terms, and states none from this page. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): unreachable. privacy.claude.com is unreachable from this build; the 5-year, 30-day, 2-year, 7-year and 5-year figures and the plan scope are confirmed by domain-restricted search snippets. Supplement: How long do you store my data? (privacy.claude.com/en/articles/10023548) and the Privacy Policy (anthropic.com/legal/privacy), which states the default-on wording "unless you opt out". Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read in full (dated March 16, 2026), with the retention article 10023548 (dated July 1, 2026), where the five-year and 30-day sentences are (FACTS claude-consumer-retention, now H). last_retrieved is not advanced here only because the reading card and five inline chips show this record at M; raising it is a page-pass decision. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article 10023580 and the retention article 10023548 read in full 2026-12-08 (findings/P5-batch-2.md). The retention figures are on 10023548, and the 30-day deletion is stated there for any deleted conversation, not only with the setting off; Session 0.1 was reworded to that. The record itself (link, confidence, scope) is left for the accuracy pass. Read in full 2026-12-08 (findings/P5-batch-2.md): the page is dated "March 16, 2026". The retention figures in scope (five years, 30 days, two years, seven years) are on the sibling article 10023548, "How long do you store my data?" (https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data), also read in full: a conversation the person deletes is "Deleted from our back-end storage systems within 30 days", whatever the training setting. Neither article names Ultra or a default. 2026-12-25: raised to H on decision 6.1 of 2026-12-12; the retention figures moved to src-claude-retention (DW-228). This record now backs the training setting only.
confidence: H
kind:           assigned_reading
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope: Article 10023580 (dated March 16, 2026) covers "our consumer products such as Claude Free, Pro, Max"; it names no Ultra plan and states no default for the setting. The retention figures are on the sibling article 10023548, How long do you store my data? (dated July 1, 2026): "If you allow us to use your chats or coding sessions to improve Claude, we may retain your data in a de-identified format for up to 5 years in our model training pipelines."; a deleted conversation is "Deleted from our back-end storage systems within 30 days", stated for any deleted conversation; "We retain inputs and outputs for up to 2 years and trust and safety classification scores for up to 7 years if your chat or session is flagged"; thumbs feedback keeps the related conversation "for up to 5 years".
used_for.session-4: that a personal Claude plan has a training setting the person controls (Appendix D2)
last_retrieved.session-4: 2026-12-08
used_for.session-0.1: the name of the Help improve Claude setting, what it means on a personal plan, and that the article states no default
last_retrieved.session-0.1: 2026-12-08
```

## src-claude-retention

```source
title:          How long do you store my data?
author:         Anthropic
publisher:      Anthropic Privacy Center, article 10023548
link:           https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data
published:      2026-07-01
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Added 2026-12-25 to close DW-228: the retention figures had been chipped to article 10023580, which does not carry them. Page read in full 2026-12-25, dated July 1, 2026.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendix D2
scope:          "Deleted from our back-end storage systems within 30 days", for any conversation the person deletes; "we may retain your data in a de-identified format for up to 5 years in our model training pipelines" where training is allowed; flagged inputs and outputs "for up to 2 years", safety scores "for up to 7 years"; feedback five years. Consumer plans only.
used_for.session-0.1: how long a deleted chat stays in storage, and the retention figures behind the settings walk
used_for.session-4: how long a personal Claude plan keeps chats: up to five years, de-identified, where training is allowed, and 30 days after a conversation is deleted (Appendix D2)
used_for.session-5: the chat assistant's Where answer: five years where training is allowed, 30 days after deletion (Appendix E9)
```

## src-openai-provenance

```source
title:          Provenance signals in content processed by OpenAI tools
author:         OpenAI
publisher:      OpenAI Help Center, article 8912793
link:           https://help.openai.com/en/articles/8912793-provenance-signals-in-content-processed-by-openai-tools
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: help.openai.com is unreachable from the build container (FACTS openai-provenance, 2026-10-11). The values come from primary-domain search snippets. The help article was retitled from "C2PA in ChatGPT images", and the date the EU text watermark began (about 5 October 2026) is inferred from search listings and not read on the page, so the lesson states no date for it. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The EU-only text watermark in scope was supported by no snippet; read the EU post before teaching it. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (semester overhaul, Phase 5 batch 3): the article read in full for the first time (HTTP 200 after a redirect to the retitled slug). Title, link and scope corrected to the page: the article does not name Codex, and "off by default" is not its wording. Pass F removed Codex from the two Session 4 sentences.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-4 Appendices D7 and D8
scope:          "Images generated with ChatGPT or the OpenAI API include both signals" (Content Credentials and SynthID watermarks); "In the EU, ChatGPT-generated text includes an invisible change to the randomness used in the model's word choices to comply with the EU AI Act"; "API customers globally can turn on text watermarks". The article does not name Codex.
used_for.session-4: what OpenAI marks: C2PA credentials and SynthID in images, the EU-only text watermark for ChatGPT, and the API switch (Appendix D7)
last_retrieved.session-4: 2026-12-08
figures.session-4: the image marks and the EU-only text watermark, read on the article 2026-12-08 (semester overhaul, Phase 5 batch 3)
```

## src-iss-ai-policy

```source
title:          AI Adoption Set to Rise Amongst Advisors
author:         ISS Market Intelligence
publisher:      ISS Market Intelligence, Advisor Pulse; summarised by PLANADVISER, Advisers Using AI, by the Numbers
link:           https://www.issmarketintelligence.com/resources/ai-adoption-set-to-rise-amongst-advisors/
published:      2025-07
last_retrieved: 2026-10-11
last_verified:
retrieval_note: planadviser.com is unreachable from the build container (FACTS adoption-iss-policy, 2026-10-11). The figures come from primary-domain search snippets; the ISS release itself is at insights.issgovernance.com, dated 2025-07-22. The survey is a self-report by advisers, fielded in June 2025. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): record repointed from the PLANADVISER summary to the survey producer's own write-up, which states n = 466, the June 2025 fielding and the 78 percent against 35 percent policy figures verbatim; the ISS STOXX release of 22 July 2025 (insights.issgovernance.com) carries the 48 percent and 87 percent headline figures. PLANADVISER's piece (planadviser.com/exclusives/advisers-using-ai-by-the-numbers/) is kept as the secondary. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.
confidence:     M
kind:           evidence
moving_target:  false
figure_class:   survey
recheck_before: any teaching of session-4 §07
scope:          ISS survey, n = 466, fielded June 2025: 48% of U.S. advisors use AI in their workflows; 78% of RIAs say their firm has no written AI policy, against 35% at regional, independent and bank firms.
used_for.session-4: the share of RIAs that say their firm has no written AI policy, where the AI use policy is introduced (§07)
last_retrieved.session-4: 2026-10-11
figures.session-4: 78% of RIAs with no written AI policy, 35% at regional, independent and bank firms, n = 466, fielded June 2025 (FACTS adoption-iss-policy, from primary-domain snippets read 2026-10-11)
```

## src-il-retirement-subtraction

```source
title:          Illinois Income Tax Act, 35 ILCS 5/203(a)(2)(F): the subtraction for federally taxed retirement income
author:         Illinois General Assembly
publisher:      Illinois Compiled Statutes
link:           https://www.ilga.gov/Documents/legislation/ilcs/documents/003500050K203.htm
published:      not applicable
last_retrieved: 2026-10-12
last_verified:
retrieval_note: Verified 2026-10-12 by web search from a tax-preparation guide (TaxSlayer, Form IL-1040 line 5) and Illinois Department of Revenue general information letters as summarised by a rulings aggregator (IT 10-0025-GIL, IT 15-0008-GIL on a rollover to a Roth IRA, IT 23-0005-GIL): the subtraction reaches amounts included in federal income under IRC 402(a), 402(c), 403(a), 403(b), 406(a), 407(a) and 408, so a conversion from a qualified plan or IRA is subtractable to the extent included in federal AGI; general information letters are not binding on the Department. ilga.gov is not reachable from the build container, so the statutory text itself was not fetched. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Newest Department guidance found: IT 26-0004-GIL (2026-04-23). Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (browser read B13): 35 ILCS 5/203(a)(2)(F) read on ilga.gov at the Documents URL now on this record: "(F) An amount equal to all amounts included in such total pursuant to the provisions of Sections 402(a), 402(c), 403(a), 403(b), 406(a), 407(a), and 408 of the Internal Revenue Code, or included in such total as distributions under the provisions of any retirement or disability plan for employees of any governmental agency or unit, or retirement payments to retired partners". The subparagraph names IRC 408 and not 408A; that the subtraction reaches Roth-conversion income rests on Illinois Department of Revenue guidance, which was not read.
content_changed:
confidence:     M
kind:           authority
moving_target:  false
figure_class:   none
recheck_before: any teaching of session-2 
scope:          The Illinois provision behind the treatment of a Roth conversion as federally taxed and subtracted on the Illinois return; named as a citation inside the session-2 citation-triage items and the case-2 verification log, evidencing no page claim of its own.
```

## src-idor-pub120

```source
title:          Publication 120, Retirement Income
author:         Illinois Department of Revenue
publisher:      Illinois Department of Revenue
link:           https://tax.illinois.gov/research/publications/pubs/retirement-income.html
published:      2025-12
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Read 2026-12-12 in the research behind instructor decision 2.2, with the Department's FAQ answer 99 (tax.illinois.gov/questionsandanswers/answer.99.html): both list the federally taxed amount of a traditional IRA converted to a Roth IRA as subtracted. Neither names a conversion inside an employer plan; the log says so. Second read 2026-12-25, once the host was allowed: the publication page lists "converting a traditional IRA to a Roth IRA" and IRA amounts "including amounts rolled over to a Roth IRA" among the subtracted income, and FAQ answer 99 lists "a traditional IRA that has been converted to a Roth IRA". M becomes H.
content_changed: 
confidence: H
kind:           authority
moving_target:  false
figure_class:   none
scope:          Which retirement income Illinois subtracts, by the Department's own description.
```

## src-claude-skills-use

```source
title:          Use skills in Claude
author:         Anthropic
publisher:      Claude Help Center, article 12512180
link:           https://support.claude.com/en/articles/12512180-use-skills-in-claude
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Fetched in full on 2026-10-13 (support.claude.com is reachable from this build; the page reads "Updated over 3 weeks ago" and carries no publication date). Read for the custom-skill upload steps, the plans that offer skills and the code execution setting. FACTS claude-skills-format carries the same facts, read in full 2026-10-11. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-14 (fetched in full): the individual plans are now named Free, Pro, Max and Ultra; the ZIP upload and the Capabilities setting are unchanged. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) support article read as page HTML; plan list and settings unchanged; the consumer toggle has a second label, "Create and edit files" (FACTS claude-skills-format). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: article read as page HTML 2026-12-07 (findings/P2-anthropic.md A11); Session 0.1 section 06 now lists Ultra and both labels of the setting.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: the start of each term
scope:          How a custom skill is added in Claude (package the skill folder as a ZIP file, then Customize > Skills, the + button, + Create skill, Upload a skill), that skills are available on Free, Pro, Max, Ultra, Team and Enterprise plans, and that they need code execution and file creation: Settings > Capabilities on Free, Pro, Max and Ultra, where the setting is "Code execution and file creation (called Create and edit files in the updated Settings layout)", and an organization policy under Organization settings > Plugins & skills on Team and Enterprise.
used_for.session-0.1: how a custom skill is added (a ZIP of the skill folder), the plans that offer skills, and the code execution setting they need (section 06)
last_retrieved.session-0.1: 2026-12-07
used_for.session-1: how a skill is added (a ZIP of the skill folder), the plans that offer skills, and the code execution setting the upload needs (section 05)
figures.session-0.1: none typed; the upload steps and the plan list restate the page (FACTS claude-skills-format, read in full 2026-10-11 and again 2026-10-13)
```

## src-claude-web-search

```source
title:          Enable and use web search
author:         Anthropic
publisher:      Claude Help Center, article 10684626
link:           https://support.claude.com/en/articles/10684626-enable-and-use-web-search
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Fetched in full on 2026-10-13 (the page reads "Updated this week" and carries no publication date). The page lists the models that can search the web, says the new Claude experience has no web search toggle because Claude searches the web when it helps, and gives the + menu route for accounts that have the toggle. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article read in full 2026-12-08 (findings/P5-batch-2.md): confirmed.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: the start of each term
scope:          Web search is available on the current Claude models; on the new Claude experience there is no web search toggle and Claude searches the web when it helps; elsewhere it is switched on from the + menu; every response that uses it carries citations; on Team and Enterprise an owner enables it for the workspace first.
used_for.session-0.1: where the web search switch is, that the newer layout has none, and that responses carry citations (section 04)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: none typed
```

## src-claude-research

```source
title:          Use research on Claude
author:         Anthropic
publisher:      Claude Help Center, article 11088861
link:           https://support.claude.com/en/articles/11088861-use-research-on-claude
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Fetched in full on 2026-10-13. The page carries the date 2 June 2026 where other articles say "Updated" with a relative time. Audit 2026-10-27 (fetched in full): verified with corrections. The page no longer shows a date; the 2 June 2026 date belongs to article 11095361 (src-tools3). Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read in full: "During research, Claude can use tools from your connectors automatically, without asking for approval each time."; on mobile "Claude only searches the web and doesn't use your connectors. You won't see an error or other sign that your connectors were skipped."; "Research runs on Claude Opus 5.5 and falls back to Claude Opus 4.8 when needed." last_retrieved is not advanced because Session 0.1 has not been checked against these lines. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) article read in full by the source re-read (findings/P5-batch-3.md): confirmed, and the plan list now names Ultra. Scope extended with the two connector sentences quoted in the 2026-12-07 audit above, which Session 0.1 section 04 now carries.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: the start of each term
scope:          Research is available on the paid plans (Pro, Max, Ultra, Team, Enterprise) on the web, Claude Desktop and Claude Mobile; it is switched on from the + menu and runs only with web search turned on; it is subject to the same usage limits as standard conversations but can use them up faster. With connectors: "During research, Claude can use tools from your connectors automatically, without asking for approval each time."; on Claude Mobile "Claude only searches the web and doesn't use your connectors. You won't see an error or other sign that your connectors were skipped."
used_for.session-0.1: that research needs a paid plan, where it is switched on, that it can use up usage limits faster, and that it uses connector tools without asking each time (section 04)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: none typed
```

## src-claude-incognito

```source
title:          Use incognito chats
author:         Anthropic
publisher:      Claude Help Center, article 12260368
link:           https://support.claude.com/en/articles/12260368-use-incognito-chats
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Fetched in full on 2026-10-13 (the page reads "Updated over a week ago" and carries no publication date). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article read in full 2026-12-08 (findings/P5-batch-4.md): confirmed.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: the start of each term
scope:          Incognito chats are temporary conversations not saved to chat history or to memory, available on all plans, opened from the ghost icon outside a project, and not used for training; they are retained for 30 days by default, or longer under an organization's custom retention setting; on Team and Enterprise plans they are included in organizational data exports available to owners.
used_for.session-0.1: what an incognito chat leaves out, that it is retained for 30 days by default, where it opens, and that Team and Enterprise exports include it (section 07)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: 30 days default retention (read in full 2026-10-13)
used_for.session-1: the opening recall, item 4: that an incognito chat is kept out of history and memory and is still retained for 30 days by default
```

## src-claude-projects

```source
title:          How can I create and manage projects?
author:         Anthropic
publisher:      Claude Help Center, article 9519177
link:           https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Fetched in full on 2026-10-13 (the page reads "Updated over a week ago" and carries no publication date). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read as page HTML: "A new version of projects is now available in beta, rolling out in stages ... In the new version, a project is one conversation"; still stated for the classic version: "Free users can create a maximum of five projects." A learner's Projects screen may differ. last_retrieved is not advanced because Session 0.1 has not been checked against the new text.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: the start of each term
scope:          Projects are available to all users including Free, which can create five; a project is created from the Projects page with + New Project; Claude does not see a project's name or description; Set project instructions saves instructions that Claude uses for all the chats within the project; context is not shared across chats in a project unless it is added to project knowledge; "If you see Project coordinator, turn it off to create a classic project." (findings/P5-batch-1.md, read 2026-12-08).
used_for.session-0.1: how a project is created, with Project coordinator turned off where it shows, that Claude does not see its name or description, and that its instructions apply to all chats in it (section 02)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: five projects on Free; "If you see Project coordinator, turn it off to create a classic project." (read in full 2026-12-08, findings/P5-batch-1.md)
```

## src-claude-connectors

```source
title:          Use connectors to extend Claude's capabilities
author:         Anthropic
publisher:      Claude Help Center, article 11176164
link:           https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities
published:      not applicable
last_retrieved: 2026-10-27
last_verified:
retrieval_note: Fetched in full on 2026-10-13 (the page reads "Updated over a week ago" and carries no publication date). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article read in full 2026-12-08 (findings/P5-batch-2.md): confirmed; the Session 0.1 reach map was keyed to its quotations.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: the start of each term
scope:          Connectors let Claude access a user's apps and services, retrieve data and take actions in them; Claude inherits each person's permissions from the connected service; connecting grants Claude permission to access and potentially modify data in the service; on Team and Enterprise plans an owner must enable a connector for the organization first.
used_for.session-0.1: what a connector is, that Claude inherits the user's permissions in the service, the warning that connecting can change data, and the owner step on Team and Enterprise (section 05)
last_retrieved.session-0.1: 2026-12-08
figures.session-0.1: none typed
used_for.session-1: the opening recall, item 3: that a connector reaches what the user's own login can reach and may be able to change it
```

## src-3b1b-llm

```source
title:          Large Language Models explained briefly (video, about 8 minutes)
author:         Sanderson, G. (3Blue1Brown)
publisher:      YouTube
link:           https://www.youtube.com/watch?v=LPZh9BOjkQs
published:      2024-11-20
last_retrieved: 2026-10-13
last_verified:
retrieval_note: Title, date (companion post 2024-11-20, made for the Computer History Museum exhibit) and length (about 7:58) verified 2026-10-13 from the 3Blue1Brown newsletter and aggregators found by web search; the YouTube id itself was not resolved from this container, so Jared confirms the link on review. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Video id LPZh9BOjkQs confirmed via transcript and mirror pages; 20 November 2024, about 7:58; the Computer History Museum exhibit confirmed. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27.
content_changed:
confidence:     M
kind:           assigned_reading
moving_target:  true
figure_class:   none
recheck_before: the week before the session that assigns it
scope:          Assigned video for Session 1 (watch before class): what a large language model is, in eight minutes.
used_for.session-0.1: the Session 1 reading card (the assigned video on the reading card, watched before class)
```

## src-irs-guidance-primer

```source
title:          Understanding IRS guidance: a brief primer
author:         Internal Revenue Service
publisher:      IRS newsroom
link:           https://www.irs.gov/newsroom/understanding-irs-guidance-a-brief-primer
published:      not stated
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Existence and content (revenue rulings, revenue procedures, notices, announcements, and their place in the Internal Revenue Bulletin) verified 2026-10-13 from the IRS newsroom listing and two law-library guides found by web search; irs.gov is not reachable from the build container. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Read in full 2026-12-08 (findings/P5-batch-4.md): confirmed; the page says it was last reviewed 28 February 2026.
content_changed:
confidence:     M
kind:           assigned_reading
moving_target:  true
figure_class:   none
recheck_before: the week before the session that assigns it
scope:          Assigned reading for Session 2: the kinds of IRS guidance and what authority each carries, the frame for the citation-verification work.
used_for.session-1: the Session 2 reading card (the assigned reading on the reading card)
```

## src-anthropic-prompting-101

```source
title:          Prompting 101, Code w/ Claude (video, about 25 minutes)
author:         Anthropic (Moran, H., & Ryan, C.)
publisher:      YouTube
link:           https://www.youtube.com/watch?v=ysPbXH0LpIE
published:      2025-07-31
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Listed in the runbook's Appendix R (tentative); a web search on 2026-10-13 returned nothing that confirms the title, date or id, so the record stands at L until Jared confirms the link on review. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. YouTube search returns the exact id ysPbXH0LpIE titled Prompting 101; presented 22 May 2025 at Code w/ Claude, about 24:49; the 2025-07-31 upload date is not confirmed from YouTube. Left at L so the reading card (docs/next-term/readings.json carries the chip) and the footer agree; a raise to M once that file is revised. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B14): title "Prompting 101 | Code w/ Claude", channel Anthropic, upload date 2025-07-31 (confirmed), duration 24 minutes 53 seconds, recorded at Code w/ Claude on 22 May 2025, speakers Hannah Moran and Christian Ryan. The "unconfirmed" caveat above no longer applies.
content_changed:
confidence:     H
kind:           assigned_reading
moving_target:  true
figure_class:   none
recheck_before: the week before the session that assigns it
scope:          Assigned optional video for Session 2 (watch before class): prompt structure as Anthropic teaches it.
used_for.session-1: the Session 2 reading card (the optional video on the reading card)
```

## src-claude-projects-rag

```source
title:          Retrieval augmented generation (RAG) for projects; What are projects?
author:         Claude Help Center
publisher:      support.claude.com
link:           https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Fetched in full 2026-10-13: "RAG for projects is available on paid plans (Pro, Max, Team, and Enterprise)"; "RAG automatically activates when your project approaches or exceeds the context window limits". The companion article "What are projects?" (support.claude.com/en/articles/9517075) is the second half of the reading. Audit 2026-10-27 (fetched in full): verified with corrections. RAG article shows Updated September 10, 2026; the companion What are projects? is support.claude.com/en/articles/9517075. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read: dated October 30, 2026; "RAG for projects is available on paid plans (Pro, Max, Ultra, Team, and Enterprise)"; "expand your project's capacity by up to 10x". The companion article "What are projects?" now opens with a note that a new version of projects is in beta.
content_changed:
confidence:     H
kind:           assigned_reading
moving_target:  true
figure_class:   none
recheck_before: the week before the session that assigns it
scope:          Assigned reading for Session 3: how project knowledge is retrieved once it exceeds the context window, the product behind the retrieval sections.
used_for.session-2: the Session 3 reading card (the assigned reading on the reading card)
```

## src-karpathy-intro

```source
title:          [1hr Talk] Intro to Large Language Models, the segment 45:43 to 58:37 (video)
author:         Karpathy, A.
publisher:      YouTube
link:           https://www.youtube.com/watch?v=zjkBMFhNj_g
published:      2023-11-22
last_retrieved: 2026-10-13
last_verified:
retrieval_note: Title, date (posted 2023-11-23 per the summaries; the talk is dated 2023-11-22) and the security segment (jailbreaks, prompt injection, data poisoning) verified 2026-10-13 from three independent write-ups found by web search; the YouTube id was not resolved from this container. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Video id zjkBMFhNj_g confirmed; chapter list 45:43 Security intro, 46:14 Jailbreaks, 51:30 Prompt injection, 56:23 Data poisoning, 58:37 Conclusions matches the segment; an aggregator shows the upload as 23 November 2023. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27.
content_changed:
confidence:     M
kind:           assigned_reading
moving_target:  true
figure_class:   none
recheck_before: the week before the session that assigns it
scope:          Assigned video segment for Session 4 (watch before class): jailbreaks, prompt injection and data poisoning, the attack classes Session 4 teaches.
used_for.session-3: the Session 4 reading card (the assigned video segment on the reading card, watched before class)
```

## src-openai-hallucinate-post

```source
title:          Why language models hallucinate
author:         OpenAI
publisher:      OpenAI; a summary of Kalai, Nachum, Vempala and Zhang, arXiv:2509.04664
link:           https://openai.com/index/why-language-models-hallucinate/
published:      2025-09-05
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Added 2026-12-07. The Session 1 reading card links this post but was keyed to src-kalai, the arXiv paper, a different document at a different confidence (Phase 1, Session 0.1, F07). openai.com is not reachable from the build; the title and date are from search summaries (FACTS openai-hallucination-paper), so M. The paper itself is src-kalai. Read 2026-12-08 (findings/P5-batch-3.md, and in a browser, docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A12): title and "September 5, 2025" on the page; "language models hallucinate because standard training and evaluation procedures reward guessing over acknowledging uncertainty."
confidence:     H
kind:           assigned_reading
moving_target:  false
scope:          OpenAI's short account of why training and evaluation reward guessing over acknowledging uncertainty. The assigned ten-minute reading; the paper behind it is src-kalai.
used_for.session-0.1: the Session 1 reading card (the assigned reading on the reading card)
```

## src-anthropic-aup

```source
title:          Usage Policy
author:         Anthropic
publisher:      Anthropic
link:           https://www.anthropic.com/legal/aup
published:      2026-12-08
last_retrieved: 2026-12-25
last_verified:
retrieval_note: Added 2026-12-07 from the semester overhaul's Phase 2 research (page HTML read; the finance bullet and the two controls were read, not every line). The published date is the policy's stated effective date. Announcement: anthropic.com/news/2026-usage-policy-update. Quotations in FACTS anthropic-usage-policy-2026-12-08. Session 1 section 06 cites it from 2026-12-09. Re-read 2026-12-25: effective 8 December 2026; the quotations used on both pages are unchanged; the Exclusions list was read in full.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of the Session 1 disclosure discussion and Session 4 section 01
scope:          The High-risk Use Case Requirements as rewritten for 12 November 2026 and in the version effective 8 December 2026: finance is named (personalized recommendations on specific investment products, individual tax advice, return preparation), with two duties, review by a qualified person before the output is delivered as advice and disclosure that AI was used. A vendor contract term, not a regulation.
used_for.session-1: the two exclusions quoted in the key for the three documents; the two quotations in the section 06 complication: the finance entry in the high-risk uses, and the duty to tell the person who receives the advice that AI was used; and that a qualified person reviews such an output before it is delivered as advice
used_for.session-4: the two duties quoted on card 6 and the finance definition under it (section 02)
last_retrieved.session-4: 2026-12-25
```

## src-claude-financial-advisors

```source
title:          Claude for Financial Advisors
author:         Anthropic
publisher:      claude.com
link:           https://claude.com/resources/articles/claude-for-financial-advisors
published:      2026-09-14
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 from the semester overhaul's Phase 2 research (the article, claude.com/solutions/financial-advisors and the changelog entry read as page HTML). The article carries an update dated 27 October 2026. The solutions page is marketing: quote its FAQ, not its testimonials. Quotations in FACTS claude-for-financial-advisors.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of the Session 3 and Session 5 sections that name the plugin
scope:          What the plugin is in the vendor's words: a bundle of connectors and workflow skills installed from the plugin directory, not a model or an app; it drafts and holds notes, emails and CRM updates for approval, places no trades and gives no investment advice. The connector list changes.
used_for.session-2: that the adviser plugin drafts notes, emails and record updates and holds them for approval (section 03 key and section 04)
last_retrieved.session-2: 2026-12-07
used_for.session-3: the named pattern in section 05: a vendor plugin that does meeting preparation and follow-up, drafts and holds notes, emails and record updates until the adviser approves them, and is neither a new model nor a separate app
last_retrieved.session-3: 2026-12-07
used_for.session-5: that the adviser plugin drafts notes, emails and record updates and holds each until the adviser approves it, in the gold link from §04 and on the wiring desk (Appendix E9)
```

## src-chatgpt-pricing

```source
title:          ChatGPT pricing
author:         OpenAI
publisher:      chatgpt.com
link:           https://chatgpt.com/pricing/
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Added 2026-12-09 from a browser read of 2026-12-08 (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A02). Individual plans as rendered on the cards: "Free $0 / month", "Go $8 / month", "Plus $20 / month", "Pro From $100 / month". Business view: Standard seat $20 a month billed annually or $25 monthly; Premium seat $100 or $125. The privacy row on all four individual plans reads "Content is used to train our models ... Opt-out available". The prices are filled in by script, so a plain fetch does not show them.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   price
recheck_before: every teaching of session-1 Appendix A7
scope:          ChatGPT individual plan prices (Free, Go, Plus, Pro) and the Business seat prices, as the pricing page rendered them on 8 December 2026.
used_for.session-1: the ChatGPT plan prices in the other-assistants table (Appendix A7)
last_retrieved.session-1: 2026-12-08
figures.session-1: Free $0, Go $8, Plus $20, Pro from $100 a month (FACTS openai-models-and-plans; read in a browser 2026-12-08)
```

## src-gemini-models

```source
title:          Gemini models
author:         Google
publisher:      Google AI for Developers
link:           https://ai.google.dev/gemini-api/docs/models
published:      not applicable
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Added 2026-12-09 from a browser read of 2026-12-08 (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A05); the address lands on aistudio.google.com/docs/models. "gemini-4-argon is deprecated. Effective December 15, 2026, it will no longer be available to select in Google AI Studio. API requests to gemini-4-argon will automatically route to gemini-4-carbon at Gemini 4 Carbon rates." The page lists Gemini 4 Carbon, Neon and Hydrogen as the other Gemini 4 models.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of session-1 Appendix A7
scope:          The Gemini 4 model names and ids, and the deprecation of Gemini 4 Argon effective 15 December 2026.
used_for.session-1: that Gemini 4 Argon, second on the Arena board, is deprecated from 15 December 2026 (Appendix A7)
last_retrieved.session-1: 2026-12-08
figures.session-1: the deprecation date and the routing to Gemini 4 Carbon (FACTS gemini-4-model-ids; read in a browser 2026-12-08)
```

## src-finra2027

```source
title:          2027 FINRA Annual Regulatory Oversight Report: Artificial Intelligence, continuing and emerging trends
author:         Financial Industry Regulatory Authority
publisher:      FINRA
link:           https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai
published:      2026-12-07
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 from the semester overhaul's Phase 2 research (the AI topic and the news release read in full). It supersedes src-finra2026 as the current edition. Quotations in FACTS finra-2027-oversight-report. Session 1 Appendix A10 cites it from 2026-12-09; the Session 4 reading card still points at the 2026 report.
confidence:     H
kind:           evidence
moving_target:  false
scope:          The AI topic of FINRA's 2027 report: a quarter of member firms report using generative AI; effective practices for privacy, hallucination, vendor AI and AI agents; Notice 24-09 listed as a current resource. FINRA regulates broker-dealers, so for an RIA-only adviser this is a practice reference.
used_for.session-1: the 25 percent adoption sentence, the agent risk list and the two hallucination practices quoted in Appendix A10, and that the report lists Notice 24-09 as a current resource
used_for.session-3: that FINRA rules "apply when firms use AI just as they would with any other technology", and "Data Retention Controls", quoted in Appendix C9, where the report's AI and books-and-records topics are said to name no note-taker
last_retrieved.session-3: 2026-12-07
used_for.session-4: the sentence that FINRA rules apply to AI as to any other technology, and that FINRA is assessing whether further rulemaking or guidance is required (section 02); "Maintaining Detailed Activity Records" (section 04 and Appendix D6); the three effective practices for AI agents quoted in section 05
last_retrieved.session-4: 2026-12-07
```

## src-openai-deprecations

```source
title:          Deprecations
author:         OpenAI
publisher:      OpenAI Platform
link:           https://developers.openai.com/api/docs/deprecations
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 from the semester overhaul's Phase 2 research (page read in full). Dates in FACTS openai-api-deprecations-early-2027. Cited by Session 5 from 2026-12-10 (semester overhaul, pass G).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   regulatory_date
recheck_before: every teaching of Session 5 section 00
scope:          Shutdown date, notice date and named replacement for each retiring OpenAI API model; three groups fall between 11 December 2026 and 26 February 2027.
used_for.session-5: the second vendor calendar: the three groups of OpenAI API models with shutdown dates between 11 December 2026 and 26 February 2027, in the since-then lines (§01) and the stop-date task and its calendar (§02)
```

## src-kitces-notetaker-risks

```source
title:          The risks of AI meeting notetakers: Evaluating accuracy
author:         Henry-Moreland, B.
publisher:      Kitces.com
link:           https://www.kitces.com/blog/artificial-intelligence-ai-meeting-notetakers-note-tools-client-communication-accuracy-domentation/
published:      2025-08-27
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 from the semester overhaul's Phase 2 research and read again by the registry pass the same day (page metadata: published 2025-08-27, modified 2025-10-20). The byline, Ben Henry-Moreland, was read on 2027-01-02. This is where the 18% figure is stated in text.
confidence:     M
kind:           assigned_reading
moving_target:  false
scope:          "The 2024 Kitces Research on Advisor Productivity found that around 18% of advisory teams use some type of AI meeting notes tool." Also an Oasis Group test of six adviser notetakers, reported second hand: key data points captured with about 85% to 96% accuracy and action items 62% to 87%.
used_for.session-3: the 18% share of advisory teams using an AI meeting-notes tool in the 2024 Kitces study (section 04 and Appendix C7)
used_for.session-2: the Session 3 reading card (the Executive Summary)
```

## src-anthropic-prompting

```source
title:          Prompting best practices
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F1, F5 to F7, F24; P2-anthropic B7). The registry pass fetched the page the same day and found the quoted lines. Session 2 cites it (sections 02 and 03).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of Session 2 sections 01 and the delegation section
scope:          Anthropic's general prompting guide. Used for: soften emphasis written for older models; explain why instead of bare commands; a one-sentence role sets focus and tone; examples steer format, tone and structure; and the system-prompt block "Payments, account numbers, and financial records" ("Never initiate, send or release a payment, withdrawal or transfer of money yourself ... Prepare the payment request and leave the release to a person"; "The block guides Claude and doesn't enforce anything, so have a person approve each call to any tool that can move money.").
used_for.session-2: the old-template key in section 02 (a one-sentence role sets focus and tone; soften language written to get an older model's attention; give the reason behind an instruction; reduce instructions that pushed older models to be thorough), and the vendor's instruction to its own model to prepare a payment and leave the release to a person, and never to send a message as a named person who has not read and approved it (section 03)
last_retrieved.session-2: 2026-12-07
```

## src-anthropic-prompting-newest

```source
title:          Prompting Claude Fable 5.2
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F2 to F4, F12, F15, F25, F43). The registry pass fetched the page the same day and found the quoted lines. Session 1 and Session 2 cite it.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor product documentation
recheck_before: every teaching of Session 2; the page is replaced when a newer model ships
scope:          The vendor's prompting page for its newest model; the title and link change with each release, so name the model on a page only through a FACTS chip. Used for: prefer general instructions over prescriptive steps; an instruction containing "never" is treated as absolute; stale cautions build up through memory and instruction files; most of the capability gain arrives by high effort; write the final report "for an intelligent but low-context reader"; approve specifically ("Yes, run the migration on the staging database") instead of "continue".
used_for.session-1: that most of the capability gain comes at High effort and that above High the gain is uneven, behind the Max option in Appendix A9
used_for.session-2: an instruction containing "never" is treated as absolute, and remove instructions that ask for written-out reasoning (the old-template key, section 02); "ask for approval before deleting files" in place of "never delete files", and say exactly what you want when telling a tool to keep going (section 04)
last_retrieved.session-2: 2026-12-07
```

## src-openai-prompt-guidance

```source
title:          Using GPT-6.2
author:         OpenAI
publisher:      OpenAI API docs
link:           https://developers.openai.com/api/docs/guides/prompt-guidance
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full as raw markdown (P2-practice-shifts F8, F9, F12, F17). The registry pass fetched the page the same day and found the quoted lines. The page title is "Using GPT-6.2"; the findings call it the prompt-guidance page after its URL. No page cites this record yet.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor product documentation
recheck_before: every teaching of Session 2; the page is replaced when a newer model ships
scope:          OpenAI's guide for its newest API models (GPT-6.2 Astra and Sol). Used for: "specify the outcome the model should complete and which decisions need the user's input"; revisit "be concise"; "Treat your final answer as the user's first look at your work"; and the unsupported sampling parameters (FACTS openai-sampling-params-unsupported). The longer GPT-5.6 guide (developers.openai.com/api/docs/guides/prompt-guidance-gpt-5p6, also read in full) carries "Describe the destination rather than prescribing every step" and "Avoid unnecessary absolute rules"; the current page does not repeat those lines.
used_for.session-1: that the current OpenAI reasoning models do not take a temperature setting (section 02)
```

## src-openai-model-guide-gpt6

```source
title:          A model guide for the GPT-6 family
author:         OpenAI
publisher:      OpenAI
link:           https://openai.com/index/practical-guide-building-gpt-6/
published:      2026-10-02
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F10). The registry pass fetched the page the same day and confirmed the title and the 2 October 2026 date; the Session 2 design calls it "the 2 October 2026 practical guide" after its URL and folds it into src-openai-prompt-guidance, but it is a separate document and has this record. Session 2 cites it (sections 02 and 04).
confidence:     H
kind:           evidence
moving_target:  false
scope:          OpenAI's plain-language guide. Used for the four parts of a clear assignment ("the result you want, who it's for, the relevant context and constraints, and what counts as done") and for decision boundaries ("State which actions can proceed independently and which require approval, replacing blanket \"always ask\" rules with clear boundaries.").
used_for.session-2: "what counts as done", behind the fifth row of the prompt builder (section 02); the four parts of a clear assignment and stated approval boundaries in place of a blanket "always ask" (section 04)
last_retrieved.session-2: 2026-12-07
```

## src-anthropic-chrome-permissions

```source
title:          Claude in Chrome permissions guide
author:         Anthropic
publisher:      Claude Help Center, support.claude.com article 12902446
link:           https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F23). The registry pass fetched the page the same day and found the quoted lines. No page cites this record yet.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of Session 4 and of the Session 2 delegation section
scope:          The approval modes and what each checks: "Manually approve (Manual), formerly \"Ask before acting.\""; "Skip all approvals (Skip), formerly \"Act without asking.\" Claude doesn't pause to ask and nothing checks its actions automatically."; "no defense is perfect and no mode replaces your judgment." Mode names have changed once already (FACTS claude-approval-modes). The Session 2 design asks for this page as src-anthropic-permissions; this is that record.
used_for.session-4: "no defense is perfect and no mode replaces your judgment" and the advice to stay close for work with real consequences, quoted (section 05)
last_retrieved.session-4: 2026-12-07
```

## src-anthropic-chrome-safely

```source
title:          Use Claude in Chrome safely
author:         Anthropic
publisher:      Claude Help Center, support.claude.com article 12902428
link:           https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F23, F46, F47). The registry pass fetched the page the same day and found the quoted lines. Session 2 cites it (section 03).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of Session 4
scope:          The vendor's own account of browser-agent risk: "You remain responsible for all browser actions taken by Claude performed on your behalf."; it advises against use for "Managing financial accounts or investments"; Claude is prohibited from "Engaging in stock trading or investment transactions"; "Important: The risk is not zero."; attack success "less than 0.08% against our internal testing" (the vendor's internal figure, not an independent one); whatever is visible in a tab can be captured in screenshots.
used_for.session-2: the vendor's advice against using its browser tool for managing financial accounts or investments (section 03)
last_retrieved.session-2: 2026-12-07
used_for.session-4: "The risk is not zero" and the vendor's own "less than 0.08%" internal test figure, both quoted (section 05)
last_retrieved.session-4: 2026-12-07
```

## src-anthropic-cowork-safely

```source
title:          Use Claude Cowork safely
author:         Anthropic
publisher:      Claude Help Center, support.claude.com article 13364135
link:           https://support.claude.com/en/articles/13364135-use-claude-cowork-safely
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. The practice-shifts research read the first half in full (F45, F48) and the Anthropic research read the page HTML (B3). The registry pass fetched the page the same day and found the quoted lines. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) cited by Session 0.1 section 05 for the reason behind "look, do not connect".
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of Session 4 and of Session 0.1 section 05
scope:          The vendor's definition of when prompt injection can succeed: "two things must be true at the same time: Claude can read information outside your trusted boundary, and can perform actions that could compromise the user."; "Avoid granting access to local files with sensitive information, like financial documents."; "Connector tools you've set to \"Always allow\" aren't screened, unless the connector marks the tool as destructive."
used_for.session-0.1: why no work system is connected: an assistant that can read text from outside and also act can be steered by that text (section 05)
used_for.session-4: the two-condition rule for prompt injection and the "Always allow" sentence, both quoted (section 05)
last_retrieved.session-4: 2026-12-07
```

## src-finra-agents-2026

```source
title:          Emerging trend in GenAI: Observations on AI agents
author:         Financial Industry Regulatory Authority
publisher:      FINRA
link:           https://www.finra.org/media-center/blog/observations-on-ai-agents
published:      2026-01-27
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F26). The registry pass fetched the page the same day and confirmed the title and the 27 January 2026 date. No page cites this record yet.
confidence:     H
kind:           evidence
moving_target:  false
scope:          FINRA's named risks for AI agents: "Autonomy: AI agents acting autonomously without human validation and approval. Scope and Authority: Agents may act beyond the user's actual or intended scope and authority. Auditability and Transparency: Complicated, multi-step agent reasoning tasks can make outcomes difficult to trace or explain". FINRA regulates broker-dealers, so for an RIA-only adviser this is a practice reference. The 2027 oversight report (src-finra2027) is the later statement.
```

## src-onweller-2026

```source
title:          Cited but not verified: Parsing and evaluating source attribution in LLM deep research agents
author:         Onweller, H., Lumer, E., Huber, A., Ramchandani, P., Subbiah, V. K., & Feld, C.
publisher:      arXiv preprint 2605.06635
link:           https://arxiv.org/abs/2605.06635
published:      2026-05-07
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Abstract page read, body not read (P2-practice-shifts F39). The registry pass fetched the abstract page the same day and took the title, the six authors and the submission date from its metadata. Session 2 cites it (section 05).
confidence:     M
kind:           evidence
moving_target:  false
scope:          Preprint, abstract only: "even the strongest frontier models maintain link validity above 94% and relevance above 80%, yet achieve only 39-77% factual accuracy"; accuracy falls as tool calls rise from 2 to 150. Not peer reviewed; an LLM-as-judge method; the models tested are earlier than the December 2026 flagships. Label it a preprint wherever it is cited.
used_for.session-2: the estimate that opens section 05: link validity above 94% against 39 to 77% factual accuracy, and accuracy falling as tool calls rise; labelled a preprint with the abstract read
last_retrieved.session-2: 2026-12-07
```

## src-rao-2026

```source
title:          Detecting and correcting reference hallucinations in commercial LLMs and deep research agents
author:         Rao, D., Wong, E., & Callison-Burch, C.
publisher:      arXiv preprint 2604.03173
link:           https://arxiv.org/abs/2604.03173
published:      2026-04-03
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Abstract page read, body not read (P2-practice-shifts F39). The registry pass fetched the abstract page the same day and took the title, the three authors and the submission date from its metadata. No page cites this record yet.
confidence:     M
kind:           evidence
moving_target:  false
scope:          Preprint, abstract only: "3-13% of citation URLs are hallucinated"; deep research agents "generate substantially more citations per query than search-augmented LLMs but hallucinate URLs at higher rates." Not peer reviewed; the models tested are earlier than the December 2026 flagships. Label it a preprint wherever it is cited.
```

## src-colorado-sb26-189

```source
title:          Senate Bill 26-189, Automated Decision-Making Technology (Session Laws of Colorado 2026, chapter 131)
author:         Colorado General Assembly
publisher:      Colorado General Assembly
link:           https://leg.colorado.gov/bills/sb26-189
published:      2026-05-14
last_retrieved: 2026-12-25
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. The bill page and the 17-page session-law PDF linked from it (leg.colorado.gov/laws/session-laws/SB26-189/131/download) were read in full (P2-regulation, record 7). The registry pass fetched the bill page the same day and confirmed its title. No page cites this record yet. Session law PDF (chapter 131) read 2026-12-25: "automated decision-making technology" does not include "a tool used by an individual solely to summarize, organize, translate, draft, route, or present information for human review of administrative processing"; "consequential decision" does not include "advertising, marketing, differentiated product recommendations, search, or content moderation"; "materially influence" means an output that is a non-de minimis factor and affects the outcome. Quoted on card 5 of Session 4 (instructor decision 4.2).
confidence:     H
kind:           authority
moving_target:  false
scope:          The signed act. Section 5: the act takes effect 1 January 2027, except the rulemaking subsections and housekeeping sections, which took effect on passage; it applies to consequential decisions made on or after 1 January 2027. The bill page's "Effective Date 05/14/2026" is the date of the on-passage sections, not of the duties. Quotation in FACTS colorado-sb26-189. Whether the act reaches an adviser's use is a legal characterization the instructor verifies (PEDAGOGY 1.3).
used_for.session-4: the title and effective-date clause quoted on card 5, and "a financial or lending service" among consequential decisions (section 02)
last_retrieved.session-4: 2026-12-07
```

## src-colorado-ag-ai

```source
title:          Artificial Intelligence (the Colorado Attorney General's page on Senate Bill 26-189 and its rules)
author:         Colorado Department of Law, Office of the Attorney General
publisher:      Colorado Attorney General
link:           https://coag.gov/ai/
published:
last_retrieved: 2026-12-08
last_verified:
retrieval_note: Added 2026-12-09 by the Session 4 page pass. Read in a browser on 2026-12-08 (browser-read-results.md, line A17); the build container cannot reach coag.gov. The adopted rules (a docx linked from the page) were not opened.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   regulator_page
recheck_before: every teaching of Session 4
scope:          The attorney general's own summary of the act and of where its rules stand: "Senate Bill 26-189 was signed into law May 2026 and repeals and reenacts those provisions with new requirements regarding the use of automated decision-making technology in consequential decisions."; "This new law and its provisions go into effect January 1, 2027."; it "creates certain requirements for both developers of ADMT that is used to materially influence a consequential decision and deployers who use ADMT."; "On November 19, 2026, the Department adopted the ADMT & Chatbot Safety Act Rules"; the rules "will become final twenty days after publication" following an Attorney General Opinion, so as read they were adopted and not yet final. The page does not say whether an investment adviser's use of a tool makes it a deployer.
used_for.session-4: the attorney general's summary of whom the act places requirements on, and that the rules adopted on 19 November 2026 were not yet final (section 02)
last_retrieved.session-4: 2026-12-08
```

## src-anthropic-skills-best-practices

```source
title:          Skill authoring best practices
author:         Anthropic
publisher:      Claude Platform Docs
link:           https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Sections read, not the whole page, so M (P2-practice-shifts F42). The registry pass fetched the page the same day and found the quoted lines. Cited by Session 5 from 2026-12-10 (semester overhaul, pass G).
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   vendor product documentation
recheck_before: every teaching of Session 5 and of the Session 0.1 skill exercise
scope:          How the vendor says to build and test a skill: "Create evaluations BEFORE writing extensive documentation."; build three scenarios, run them, compare against a baseline, refine; "Test your Skill with all the models you plan to use it with."
used_for.session-5: the vendor's advice to write the evaluations before the skill, three scenarios with known answers, and to test on every model the skill will run on (Appendix E6)
```

## src-agent-skills-aaif

```source
title:          Donating Agent Skills to the Agentic AI Foundation
author:         Anthropic
publisher:      Anthropic
link:           https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation
published:      2026-10-22
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Page HTML read (P2-anthropic B10); the changelog entry of the same date read in full (P2-practice-shifts F29). The registry pass fetched the post the same day and confirmed the title, the date and two quoted sentences. Cited by Session 5 from 2026-12-10 (semester overhaul, pass G).
confidence:     H
kind:           evidence
moving_target:  false
scope:          Agent Skills became an open standard under the Linux Foundation's Agentic AI Foundation, the same home as MCP; the post's definition of a skill and its count of adopting platforms are quoted in FACTS agent-skills-standard.
used_for.session-5: that the skill format is an open standard given to the Agentic AI Foundation on 22 October 2026, with more than 70 agent platforms counted by the vendor, behind the fourth proposal and the format bullet (Appendix E10)
```

## src-claude-plugins-page

```source
title:          One Plugins page in Claude
author:         Anthropic
publisher:      claude.com changelog
link:           https://claude.com/changelog/plugins-page
published:      2026-11-20
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F28). The registry pass fetched the entry the same day and confirmed the title and date. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) cited by Session 0.1 sections 05, 06 and 10 for the two labels of the sidebar entry.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor product documentation
recheck_before: every teaching of Session 0.1 sections 05 and 06
scope:          The click path changed: "One Plugins page now replaces the separate Skills, Connectors, and Plugins tabs, and Customize in the sidebar becomes Plugins." Free, Pro, Max and Ultra from 20 November 2026; Team from 30 November 2026; Enterprise to follow. A learner on a plan not yet moved still sees the old tabs.
used_for.session-0.1: that the sidebar entry is Plugins on accounts already moved and Customize on accounts not yet moved, so the page names both (sections 05, 06 and 10)
```

## src-claude-projects-what

```source
title:          What are projects?
author:         Anthropic
publisher:      Claude Help Center, support.claude.com article 9517075
link:           https://support.claude.com/en/articles/9517075-what-are-projects
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 by the Session 0.1 rebuild (semester overhaul, pass B), at the request of its interaction design. Quoted in findings/P2-anthropic.md B12 (page HTML read 2026-12-07) and fetched again by this pass the same day (HTTP 200, title "What are projects? | Claude Help Center", "Updated over a week ago"), where the two quoted sentences were found.
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of Session 0.1 section 02
scope:          "Note: A new version of projects is now available in beta, rolling out in stages. We've started moving existing projects for some Pro, Max, and Ultra users to the new version."; "In the new version, a project is one conversation". Still stated for the classic version: "Projects are available to all users, including those with free Claude accounts. Free users can create a maximum of five projects."
used_for.session-0.1: that some accounts are being moved to a new version of projects, so a Projects screen may not match the steps (section 02)
```

## src-claude-personal-finance

```source
title:          Use Personal Finance in Claude
author:         Anthropic
publisher:      Claude Help Center, support.claude.com article 18185620
link:           https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude
published:      not applicable
last_retrieved: 2026-12-07
last_verified:
retrieval_note: Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Page HTML read (P2-anthropic B9). The registry pass fetched the page the same day and found the quoted lines. Cited by Session 5 from 2026-12-10 (semester overhaul, pass G).
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of the Session 3 and Session 5 sections that name it
scope:          A consumer feature, in beta on Pro, Max and Ultra in the US only, that links a person's bank, card, loan and investment accounts read-only through Plaid. It is not on Team or Enterprise, so it is what a client may bring to a meeting, not an adviser tool. Quotations in FACTS claude-personal-finance.
used_for.session-5: the client-linked assistant on the wiring desk: a consumer feature that reads a client's linked accounts under no contract with the adviser (Appendix E9)
```

## src-chatgpt-finances

```source
title:          Finances in ChatGPT
author:         OpenAI
publisher:      OpenAI Help Center, article 20001222
link:           https://help.openai.com/en/articles/20001222
published:      not applicable
last_retrieved: 2026-12-25
last_verified:  
retrieval_note: Added 2026-12-25 on decision 5.6 (DW-263). Page read in full 2026-12-25; it said "Updated: 3 days ago".
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   vendor_policy
recheck_before: every teaching of the Session 5 section that names it
scope:          A consumer feature, "available in the U.S. to Free, Go, Plus, and Pro users", that connects accounts through Plaid and credit reports through Experian. The page says ChatGPT "is not a fiduciary, registered investment adviser, broker-dealer, tax preparer, or law firm." Quotations in FACTS chatgpt-finances.
used_for.session-5: that a client-linked assistant is also on ChatGPT, Free plan included (Appendix E9)
```

## src-rp-2026-35

```source
title:          Rev. Proc. 2026-35
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/pub/irs-drop/rp-26-35.pdf
published:      2026
last_retrieved: 2026-12-28
last_verified:
retrieval_note: PDF read in full text 2026-12-28. Replaced each autumn by the next year’s revenue procedure.
content_changed:
confidence:     H
kind:           evidence
moving_target:  false
figure_class:   regulatory_limit
recheck_before: every teaching of session-1 or session-2
scope:          The inflation-adjusted amounts for 2027. Section 3.01 sets the income tax brackets. Section 3.44 sets the basic exclusion amount for estate tax, section 3.46 the yearly gift amount, section 3.15 the standard deduction.
used_for.session-1: the 2027 estate tax exemption, the 2027 yearly gift amount and the 2027 joint standard deduction (sections 01, 03 and 04)
last_retrieved.session-1: 2026-12-28
figures.session-1: exemption $15,480,000 (3.44); yearly gift amount $20,000 (3.46); joint standard deduction $33,200 (3.15)
used_for.session-2: the end of the 12% bracket and the 22% rate for a single filer, and the single standard deduction, 2027 (sections 01, 02, 04 and 05)
last_retrieved.session-2: 2026-12-28
figures.session-2: 10% ends at $12,800 (3.01); 12% ends at $52,025 (3.01); 22% above it (3.01); single standard deduction $16,600 (3.15)
```

## src-i706

```source
title:          Instructions for Form 706 (Rev. July 2026)
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/instructions/i706
published:      2026-07
last_retrieved: 2026-12-28
last_verified:
retrieval_note: Web page read 2026-12-28.
content_changed:
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   regulatory_limit
recheck_before: every teaching of session-1
scope:          How the federal estate tax is computed, with the unified rate schedule in Table A, whose top rate is 40%.
used_for.session-1: the 40% rate on the part of an estate above the exemption (sections 01 and 04)
last_retrieved.session-1: 2026-12-28
figures.session-1: 40% (Table A, top rate)
```

## src-irs-estate-faq

```source
title:          Estate and gift tax FAQs
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/newsroom/estate-and-gift-tax-faqs
published:      2026-09-14
last_retrieved: 2026-12-28
last_verified:
retrieval_note: Read 2026-12-28; the page gives its last review as 14 September 2026. The $7 million stand-in on the page is the lesson’s rounding and is not on this source.
content_changed:
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   regulatory_limit
recheck_before: every teaching of session-1
scope:          The page still describes the 2017 law, under which the exemption was due in 2026 to go back to $5 million as adjusted for inflation. That law was replaced in 2025; see Rev. Proc. 2026-35 for the current figure.
used_for.session-1: what the old law said would happen to the exemption in 2026 (the opening scene and sections 01 and 03)
last_retrieved.session-1: 2026-12-28
figures.session-1: $5 million, adjusted for inflation, in 2026 under the old law
```

## src-irm-5-5-2

```source
title:          Internal Revenue Manual 5.5.2, Probate Proceedings
author:         Internal Revenue Service
publisher:      Internal Revenue Service
link:           https://www.irs.gov/irm/part5/irm_05-005-002
published:      2011-02-01
last_retrieved: 2026-12-28
last_verified:
retrieval_note: Read 2026-12-28. The quoted subsection carries the date 02-01-2011. Confirmed by the instructor 2026-12-28.
content_changed:
confidence:     H
kind:           evidence
moving_target:  true
figure_class:   regulatory_date
recheck_before: every teaching of session-1
scope:          Section 5.5.2.8: an asset that has a beneficiary designation, such as a retirement account, is not controlled by a will, and beneficiary designations take precedence over the will.
used_for.session-1: that an IRA form takes precedence over a will (section 01)
last_retrieved.session-1: 2026-12-28
figures.session-1: none
```

## src-anthropic-fluency-index

```source
title:          The AI Fluency Index
author:         Anthropic
publisher:      Anthropic Academy
link:           https://academy.claude.com/tutorials/the-ai-fluency-index
published:      2026-02-23
last_retrieved: 2026-12-29
last_verified:
retrieval_note: Read in full on 2026-12-29 for TRY-IT-OUT.md (docs/changes/2026-12-29-try-it-out-register/). The PDF version at www-cdn.anthropic.com redirects to a host the build could not reach and was not read. Correlational by the report's own account.
confidence:     H
kind:           background
moving_target:  false
scope:          A study of 9,830 Claude conversations from one week. Conversations that iterate show about twice the fluency behaviours of those that do not (2.67 more against 1.33) and are 5.6 times more likely to question the reasoning. When Claude produced an artifact, users checked facts less (3.7 points), questioned reasoning less (3.1) and identified missing context less (5.2). Cited by TRY-IT-OUT.md only; no page claim rests on it.
```

## src-anthropic-reduce-hallucinations

```source
title:          Reduce hallucinations
author:         Anthropic
publisher:      Claude Platform documentation
link:           https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
published:      not applicable
last_retrieved: 2026-12-29
last_verified:
retrieval_note: Read in full on 2026-12-29 for TRY-IT-OUT.md. A vendor guide that is edited without notice; the list of techniques is as read that day.
confidence:     H
kind:           background
moving_target:  true
figure_class:   vendor product documentation
recheck_before: any rebuild that leans on a row of TRY-IT-OUT.md citing it
scope:          The vendor's techniques for fewer invented answers: allow the model to say it does not know; ask for direct quotes before the answer; make the answer auditable with citations, and retract a claim with no supporting quote; run the same prompt several times and compare (best-of-N); refine over several turns; restrict the answer to the documents supplied. Cited by TRY-IT-OUT.md only; no page claim rests on it.
```

## src-claude-skills-what

```source
title:          What are skills?
author:         Anthropic
publisher:      Claude Help Center, article 12512176
link:           https://support.claude.com/en/articles/12512176-what-are-skills
published:      not applicable
last_retrieved: 2026-12-29
last_verified:
retrieval_note: Read on 2026-12-29 for TRY-IT-OUT.md. A Help Center page that changes with the product; re-read before the setup page's skill step is rebuilt.
confidence:     H
kind:           background
moving_target:  true
figure_class:   vendor product documentation
recheck_before: the rebuild of the setup page's skill step
scope:          That a skill is loaded only when it is relevant to the task, where saved instructions apply to every conversation, and that skills need code execution switched on. Cited by TRY-IT-OUT.md only; no page claim rests on it.
```

## src-zamfirescu-johnny

```source
title:          Why Johnny can't prompt: how non-AI experts try (and fail) to design LLM prompts
author:         Zamfirescu-Pereira, J. D., Wong, R. Y., Hartmann, B., & Yang, Q.
publisher:      Proceedings of the 2023 CHI Conference on Human Factors in Computing Systems
link:           https://people.eecs.berkeley.edu/~bjoern/papers/zamfirescu-johnny-chi2023.pdf
published:      2023
last_retrieved: 2026-12-29
last_verified:
retrieval_note: The authors' copy was read in full on 2026-12-29 for TRY-IT-OUT.md. The publisher's page (dl.acm.org) was not opened.
confidence:     H
kind:           background
moving_target:  false
scope:          A qualitative study of ten non-experts designing prompts for one chatbot task. Participants over-generalised from single observations and from habits of talking to people, and most declared success after a single instance. Small and qualitative. Cited by TRY-IT-OUT.md only; no page claim rests on it.
```

## src-bucinca-trust

```source
title:          To trust or to think: cognitive forcing functions can reduce overreliance on AI in AI-assisted decision-making
author:         Buçinca, Z., Malaya, M. B., & Gajos, K. Z.
publisher:      arXiv 2102.09692
link:           https://arxiv.org/abs/2102.09692
published:      2021
last_retrieved: 2026-12-29
last_verified:
retrieval_note: The abstract and the first pages were read on 2026-12-29 for TRY-IT-OUT.md; the full paper was not.
confidence:     M
kind:           background
moving_target:  false
scope:          An experiment with 199 participants: designs that force a pause before the AI's suggestion is accepted reduced over-reliance compared with simple explanations, and participants rated those designs least favourably. Cited by TRY-IT-OUT.md only; no page claim rests on it.
```

## src-rosenshine-principles

```source
title:          Principles of instruction: research-based strategies that all teachers should know
author:         Rosenshine, B.
publisher:      American Educator, Spring 2012
link:           https://files.eric.ed.gov/fulltext/EJ971753.pdf
published:      2012
last_retrieved: 2026-12-29
last_verified:
retrieval_note: Principles 2, 4, 5, 6 and 7 were read on 2026-12-29 for TRY-IT-OUT.md; the other principles were not.
confidence:     H
kind:           background
moving_target:  false
scope:          Present new material in small steps with practice after each; provide models and worked examples; guide practice; check for understanding; obtain a high success rate. Cited by TRY-IT-OUT.md only; no page claim rests on it.
```

## src-clark-path

```source
title:          Putting students on the path to learning: the case for fully guided instruction
author:         Clark, R. E., Kirschner, P. A., & Sweller, J.
publisher:      American Educator, Spring 2012
link:           https://files.eric.ed.gov/fulltext/EJ971752.pdf
published:      2012
last_retrieved: 2026-12-29
last_verified:
retrieval_note: The worked-example section was read on 2026-12-29 for TRY-IT-OUT.md; the rest was not. A review written by advocates of guided instruction.
confidence:     H
kind:           background
moving_target:  false
scope:          The worked-example effect: novices learn more from studying a worked example than from solving the same problem unaided. Cited by TRY-IT-OUT.md only; no page claim rests on it.
```

## src-metr-uplift-update

```source
title:          We are changing our developer productivity experiment design
author:         METR
publisher:      METR, metr.org
link:           https://metr.org/blog/2026-02-24-uplift-update/
published:      2026-02-24
last_retrieved: 2026-12-29
last_verified:
retrieval_note: Read on 2026-12-29 for TRY-IT-OUT.md. It revises src-metr-2025; Session 5 does not cite it yet, and a served page that does needs its own chip and used_for line.
confidence:     H
kind:           background
moving_target:  false
scope:          METR's re-run of its 2025 developer trial. For developers returning from the first study the raw estimate moved from 19% slower with AI to about 18% faster, with a confidence interval from 38% faster to 9% slower, and METR describes the new data as unreliable. Cited by TRY-IT-OUT.md only; no page claim rests on it.
```

## src-cfp-7step

```source
title:          Guide to the 7-Step Financial Planning Process: A case study illustration for solo practitioners
author:         CFP Board
publisher:      Certified Financial Planner Board of Standards, Inc.
link:           https://www.cfp.net/-/media/files/cfp-board/standards-and-ethics/compliance-resources/guide-to-financial-planning-process.pdf
published:      2022-01
last_retrieved: 2027-01-02
last_verified:
retrieval_note: Added 2027-01-02. The PDF (29 pages) was fetched and page 2 read: it names the seven steps, in order, in the wording the Session 2 tags use.
confidence:     H
kind:           assigned_reading
moving_target:  false
scope:          Page 2 only: the seven steps of the financial planning process, named and numbered. Assigned before Session 2.
used_for.session-1:the Session 2 reading card (page 2, the seven steps)
used_for.session-2:the names and the order of the seven steps of the financial planning process (sections 03 and 07)
```

## src-ibm-rag-video

```source
title:          What is Retrieval-Augmented Generation (RAG)? (video, about 7 minutes)
author:         IBM Technology
publisher:      YouTube
link:           https://www.youtube.com/watch?v=T-D1OfcDW1M
published:      2023-08-23
last_retrieved: 2027-01-02
last_verified:
retrieval_note: Added 2027-01-02. Title and channel read from YouTube itself (its oEmbed record) the same day; the date and the length were read in a browser on 2027-01-01. The video was not watched in this build.
confidence:     M
kind:           assigned_reading
moving_target:  true
figure_class:   none
recheck_before: the week before the session that assigns it
scope:          Assigned video for Session 3: why a model that fetches documents can answer with current facts, and what it needs for that.
used_for.session-2:the Session 3 reading card (the assigned video on the reading card)
```

## src-sec-recordkeeping-2026

```source
title:          Off-Channel Communications Safe Harbor for Investment Advisers, Broker-Dealers, and others; Investment Adviser Recordkeeping Rule (proposed rule)
author:         U.S. Securities and Exchange Commission
publisher:      Federal Register, 91 FR 82466; File No. S7-2026-42
link:           https://www.federalregister.gov/d/2026-25395
published:      2026-12-14
last_retrieved: 2027-01-02
last_verified:
retrieval_note: Added 2027-01-02. Title, type ("Proposed Rule"), publication date, citation and the comment deadline (2027-02-12) read from the Federal Register's own record of the document the same day. Section II.B.1.d was read in the planning work of 2027-01-01, not again here.
confidence:     H
kind:           assigned_reading
moving_target:  true
figure_class:   regulatory_date
recheck_before: the week before the session that assigns it: a proposal can be adopted, changed or withdrawn
scope:          A proposal, not a rule in force. Assigned for Session 3: section II.B.1.d, on automatic transcripts and summaries of oral communications, pages 82494 to 82495.
used_for.session-2:the Session 3 reading card (one section of the proposal)
```

## src-irc-401a9

```source
title:          26 U.S.C. § 401(a)(9)(C)(v), Applicable age
author:         United States Congress
publisher:      United States Code, 2023 edition, govinfo.gov
link:           https://www.govinfo.gov/content/pkg/USCODE-2023-title26/html/USCODE-2023-title26-subtitleA-chap1-subchapD-partI-subpartA-sec401.htm
published:      2023
last_retrieved: 2027-01-02
last_verified:
retrieval_note: Added 2027-01-02. Read at govinfo.gov the same day. Clause (v) sets 73 for an individual who attains 72 after 2022 and 73 before 2033, and 75 for one who attains 74 after 2032. It names no birth year. The instructor confirmed the wording on 2027-01-02.
confidence:     H
kind:           evidence
moving_target:  false
figure_class:   none
scope:          The applicable age for required minimum distributions, set by the year a person attains an age.
used_for.session-2:the first turn of the chase in section 05: the Code section the model cited names no birth year
```

## src-irs-premium-credit

```source
title:          Questions and answers on the Premium Tax Credit
author:         Internal Revenue Service
publisher:      irs.gov
link:           https://www.irs.gov/affordable-care-act/individuals-and-families/questions-and-answers-on-the-premium-tax-credit
published:      not stated
last_retrieved: 2027-01-02
last_verified:
retrieval_note: Added 2027-01-02. Questions 7 and 8 read through a summarizing tool the same day, which is why this is M. The instructor confirmed the statement it supports on 2027-01-02.
confidence:     M
kind:           evidence
moving_target:  true
figure_class:   none
recheck_before: the week before the session that uses it
scope:          The credit depends on household income, so a year of higher income can reduce or end it.
used_for.session-2:why the missing health insurance fact matters in the section 02 prompt
```

## src-clients

```source
title:          The clients in these lessons
author:         not applicable
publisher:      Constructed for this course, BUS ADM X433.4
link:           not applicable
published:      not applicable
last_retrieved: not applicable
last_verified:  not applicable
confidence:     L
kind:           case
moving_target:  false
disclose_on_page: true
scope:          Entirely synthetic. Every name, figure, document and family fact is invented. Not based on any client, living or dead.
used_for.session-1: the client in this session: her file, the eight boxes, the documents on the desk, the private lines on the postcard and the six tasks in Appendix A9
used_for.session-2: Anita Rao and every exercise built on her file: the email in section 01, the prompt workshop, the seven jobs, the delegation brief and the test clients
used_for.session-3: Dana Ruiz and every exercise built on her file: the ten papers the ranker searches, the meeting excerpt and the note-taker stage outputs written from it, the draft list with its planted mistake and gap in section 01, the seven faults in section 04, the consent items, the said-or-recommended lines, the three prompts in section 05 with the summary they run on and the two examples, the checklist, the illustrative meaning-space map whose coordinates were assigned rather than learned, and the six summary lines in Appendix C6, three of which are written wrong on purpose and labelled so on the page
used_for.session-4: Luis Ortega and every exercise built on his file: the coded file, its key, the vendor paragraph and the breach timeline in section 01, Prompt D and the crowd, the note in Appendix D1, the audit trail, the inbox, the video call and the closing key; and every other prompt, message, record, incident and sample package in this session, all written for this lesson
used_for.session-5: Ellen and James Park and every exercise built on their file: the five-step workflow, the one-page answer and the arithmetic in section 01, and the eight meeting moments in section 04; and the sample meeting-prep package with its six inputs (Appendices E2 to E6 and E8), the firm's tool list in section 02 and the five-session frame, all written for this lesson
```
