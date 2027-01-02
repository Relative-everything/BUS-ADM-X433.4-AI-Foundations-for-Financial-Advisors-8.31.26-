# DATA-PULL.md — the live-data register

**Generated from `SOURCES.md` by `scripts/build-bibliography.mjs`. Do not edit.**

**This is fields on the source record, not a parallel list**, and that is the
whole design: *"update all live data points"* has to resolve to a concrete edit
set rather than a reconciliation between two files that will drift the way the
appendix index drifted. Every row below is derived from a `moving_target` record
in `SOURCES.md` and from the chips the corpus actually carries.

**96 of 207 works are moving targets, feeding 384 of
797 references.**


---

## The ordering rule

> **`last_retrieved` ascending implies `index_version` non-descending.**

It runs on `last_retrieved` and never on `last_verified`. One records when a
machine fetched the source; the other records that the instructor read it.
Only the first can order two pulls of the same work.

**Precondition — every registered retrieval carries a full date.** A month
cannot be ordered against a day, which is where the `src-aa` incoherence hid.

**Precondition holds.** Every registered retrieval carries a full date.


**Holds across every registered retrieval.**


---

## Moving targets

### `src-anthropic-deprecations` — Model deprecations

| | |
|---|---|
| Figure class | `vendor lifecycle schedule` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | each teaching of Session 5 |
| References | 32 |
| Feeds | S0.1 `#s0` · S1 `#s1` ×2 · S1 `#s8` ×3 · S1 `#s10` · S2 `#s0` · S2 `#s3` ×3 · S4 `#sWS` · S4 `#sCR` · S5 `#sCase` ×3 · S5 `#s1` ×5 · S5 `#sE2` ×2 · S5 `#sE6` ×4 · S5 `#sE5` ×5 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| ANTHROPIC-DEPRECATIONS-001 | S1 | 2026-11-14 | **[UNVERIFIED, needs source]** | model names Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 (FACTS claude-model-ids-and-retirements, read in full 2026-11-14) |
| ANTHROPIC-DEPRECATIONS-002 | S2 | 2026-12-07 | **[UNVERIFIED, needs source]** | none |
| ANTHROPIC-DEPRECATIONS-003 | S5 | 2026-12-07 | **[UNVERIFIED, needs source]** | Sonnet 4.5 deprecated 30 September 2026 and retired 30 November 2026 with Sonnet 5.5 as the replacement; Opus 4.5 deprecated 23 November 2026, retiring 22 January 2027; the rows of the lifecycle table the §02 calendar draws from 1 June 2026 on; at least 60 days of notice (FACTS claude-model-lifecycle-table-2026-12, claude-model-ids-and-retirements and claude-opus-4-5-retirement, page read in full 2026-12-07, findings/P2-anthropic.md) |
| ANTHROPIC-DEPRECATIONS-004 | S0.1 | 2026-12-07 | **[UNVERIFIED, needs source]** | model names Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 (FACTS claude-model-ids-and-retirements, read in full 2026-11-14) |

### `src-pricing` — Pricing

| | |
|---|---|
| Figure class | `price` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A2, Appendix A7 and Appendix A8 |
| References | 19 |
| Feeds | S1 `#s5` ×2 · S1 `#s10` ×2 · S1 `#s11` ×3 · S1 `#apx` ×4 · S2 `#s5` ×2 · S4 `#s3` · S4 `#sCR` ×5 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| PRICING-001 | S4 | 2026-10-11 | **[UNVERIFIED, needs source]** | input $0.10 and output $0.50 per million tokens for prompts up to 100K tokens, output at five times input (FACTS claude-api-price-haiku-5-5 and claude-output-input-ratio, read in full 2026-10-11) |
| PRICING-002 | S1 | 2026-11-14 | **[UNVERIFIED, needs source]** | per-token input and output rates for Haiku 5.5 (tiered at 100K tokens), Sonnet 5.5, Opus 5.5 and Fable 5.2 ($8 in, $40 out); output at five times input on every listed model; cache-read multipliers (0.1x default, 0.05x Opus 5.5 and Sonnet 5.5, 0.025x Fable 5.2), cache-write multipliers and the 50% Batch API discount; all from FACTS claude-api-price-* , claude-output-input-ratio and claude-cache-and-batch-pricing, read in full 2026-10-11 |
| PRICING-003 | S2 | 2026-11-14 | **[UNVERIFIED, needs source]** | the Sonnet 5.5, Opus 5.5 and Fable 5.2 input and output rates in the Appendix B8 cost estimator, $2 / $10, $4 / $20 and $8 / $40 per million tokens (FACTS claude-api-price-sonnet-5-5, claude-api-price-opus-5-5 and claude-api-price-fable-5-2; the estimator moved to Fable 5.2 on the 2026-11-14 full read) |

### `src-anthropic-terms` — Consumer Terms of Service, Commercial Terms of Service and Privacy Policy

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 19 |
| Feeds | S0.1 `#s0` · S1 `#s9` · S4 `#(footer)` · S4 `#s3` ×6 · S4 `#s4` ×2 · S4 `#sCR` ×7 · S5 `#s6` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| ANTHROPIC-TERMS-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | training "unless you opt out of training through your account settings" (Consumer Terms) and "You can change your choice in your Privacy Settings at any time." (the 28 August 2025 news post), both read in full 2026-12-08 (findings/P5-batch-1.md); the plan list and the setting's name are cited to src-claude-pricing and FACTS claude-consumer-retention, not to this record; no default stated |

### `src-claude-marks` — How Claude marks AI-generated content

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendices D7 and D8 |
| References | 18 |
| Feeds | S4 `#sW1` ×6 · S4 `#sW2` ×6 · S4 `#sCR` ×6 |

### `src-claude-pricing` — Plans and pricing

| | |
|---|---|
| Figure class | `vendor_pricing` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 17 |
| Feeds | S0.1 `#s0` ×7 · S1 `#s10` · S1 `#s11` · S1 `#s14b` · S4 `#(footer)` · S4 `#s3` ×4 · S4 `#sCR` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-PRICING-001 | S4 | 2026-10-11 | **[UNVERIFIED, needs source]** | Pro $20 a month or $17 a month on annual billing; Team and Enterprise from $20 a seat a month billed annually (FACTS claude-plans, read in full 2026-10-11) |
| CLAUDE-PRICING-002 | S1 | 2026-11-14 | **[UNVERIFIED, needs source]** | Pro $20 per month billed monthly; Max $100 and Ultra $200 (FACTS claude-plans, read in full 2026-11-14) |
| CLAUDE-PRICING-003 | S0.1 | 2026-12-07 | **[UNVERIFIED, needs source]** | Free $0; Pro $20 a month or $17 a month billed annually; Max $100 and Ultra $200; Team Standard $25 ($20 annual) and Premium $125 ($100 annual); Enterprise $20 per seat billed annually plus usage; Free includes Sonnet and Haiku, Pro adds Opus with Fable through usage credits, Max, Ultra and Team Premium include Fable (FACTS claude-plans, page HTML read 2026-12-07) |

### `src-context-windows` — Context windows

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-2 Appendix B4 |
| References | 15 |
| Feeds | S0.1 `#s1` ×3 · S0.1 `#s10` · S1 `#s1` ×2 · S1 `#s5` ×3 · S2 `#s3` · S3 `#s1` · S3 `#sRag` ×2 · S4 `#sWS` · S4 `#sCR` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CONTEXT-WINDOWS-001 | S1 | 2026-10-11 | **[UNVERIFIED, needs source]** | none typed; the definition paraphrases the page's first sentence (FACTS context-window-definition, read in full 2026-10-11) |
| CONTEXT-WINDOWS-002 | S2 | 2026-12-07 | **[UNVERIFIED, needs source]** | none typed; Appendix B4 paraphrases the page's sentence on what the window contains: earlier turns, an attached file and a tool result (FACTS context-window-definition, read in full 2026-12-07) |
| CONTEXT-WINDOWS-003 | S0.1 | 2026-12-07 | **[UNVERIFIED, needs source]** | none typed; the definition paraphrases the page's first sentence (FACTS context-window-definition, read in full 2026-10-11) |
| CONTEXT-WINDOWS-004 | S3 | 2026-12-25 | **[UNVERIFIED, needs source]** | none typed; the C2 bullet and the glossary row paraphrase the page's first sentence and its sentence on what counts (FACTS context-window-definition, read in full 2026-10-11) |

### `src-memory` — Use Claude's chat search and memory to build on previous context

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-0.1 |
| References | 15 |
| Feeds | S0.1 `#s1` ×2 · S0.1 `#s7` ×2 · S0.1 `#s8` ×5 · S0.1 `#s11` · S1 `#s1` · S2 `#s3` · S4 `#sCR` · S5 `#sE6` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| MEMORY-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | memory on by default for Free, Pro, Max and Ultra; on Team and Enterprise most organizations created on or after 31 October 2026 start with it on for each member and older ones with it off until the member turns it on; managed under Settings > Your Claude (Settings > Memory in the older layout); never saved: government ID numbers, criminal history, financial account numbers, immigration status; deleting a chat does not delete the memory made from it (read in full 2026-12-08, findings/P5-batch-4.md) |

### `src-anthropic-dpa` — Data Processing Addendum

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D3 |
| References | 11 |
| Feeds | S4 `#s3` ×2 · S4 `#s4` ×2 · S4 `#sCR` ×7 |

### `src-personalization` — Understanding Claude's personalization features

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-0.1 |
| References | 10 |
| Feeds | S0.1 `#s1` ×2 · S0.1 `#s2` ×2 · S0.1 `#s3` · S0.1 `#s11` · S1 `#s1` · S1 `#s14b` ×2 · S2 `#s3` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| PERSONALIZATION-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | instructions "will be applied to all of your conversations with Claude", under "Instructions" (or "Instructions for Claude" in the older Settings layout); project instructions "only apply to chats within that project"; Free accounts can create five projects (read in full 2026-12-08, findings/P5-batch-1.md) |

### `src-effort` — Change the model, effort, and thinking settings

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-0.1 |
| References | 9 |
| Feeds | S0.1 `#s1` · S0.1 `#s10` · S1 `#s1` · S1 `#s12` ×2 · S1 `#s14b` · S4 `#sWS` · S4 `#sCR` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| EFFORT-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | three settings in the model menu; no level is named on the page (FACTS claude-effort-menu; read in full 2026-12-08, findings/P5-batch-3.md) |

### `src-claude-retention` — How long do you store my data?

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 9 |
| Feeds | S0.1 `#s0` · S0.1 `#s8` · S0.1 `#s11` · S4 `#s3` ×3 · S4 `#sCR` ×3 |

### `src-claude-incognito` — Use incognito chats

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the start of each term |
| References | 9 |
| Feeds | S0.1 `#s7` ×6 · S0.1 `#s8` ×2 · S1 `#s1` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-INCOGNITO-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | 30 days default retention (read in full 2026-10-13) |

### `src-anthropic-retention` — API and data retention

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 8 |
| Feeds | S1 `#s9` · S4 `#(footer)` · S4 `#s3` ×2 · S4 `#s4` · S4 `#sCR` ×3 |

### `src-models` — Models overview

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-0.1 |
| References | 7 |
| Feeds | S0.1 `#s1` · S1 `#s5` · S1 `#s14b` · S2 `#s3` · S3 `#sRag` ×2 · S4 `#sCR` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| MODELS-001 | S2 | 2026-10-11 | **[UNVERIFIED, needs source]** | none typed; the version item paraphrases the page's statement that every model ID is a pinned snapshot |
| MODELS-002 | S1 | 2026-10-11 | **[UNVERIFIED, needs source]** | context window of 1M tokens on Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5 (FACTS claude-context-window, read in full 2026-10-11) |
| MODELS-003 | S4 | 2026-10-11 | **[UNVERIFIED, needs source]** | 1M tokens of context on the current Claude models, about 555,000 words (FACTS claude-context-window, read in full 2026-10-11) |
| MODELS-004 | S0.1 | 2026-12-07 | **[UNVERIFIED, needs source]** | 1M tokens of context on the current Claude models (FACTS claude-context-window, read in full 2026-10-11) |
| MODELS-005 | S3 | 2026-12-25 | **[UNVERIFIED, needs source]** | 1M tokens of context on the current Claude models (FACTS claude-context-window, read in full 2026-10-11) |

### `src-agent-skills` — Agent Skills

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 §04 |
| References | 7 |
| Feeds | S0.1 `#s6` ×4 · S4 `#s7` · S4 `#sWS` · S4 `#sCR` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| AGENT-SKILLS-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | name: lowercase letters, numbers and hyphens, 64 characters at most; description: what the skill does and when to use it (read in full 2026-10-13) |

### `src-aa-leaderboard` — Language model leaderboard, Intelligence Index

| | |
|---|---|
| Figure class | `benchmark_index` |
| Index version | v5.0.1 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A7 |
| References | 7 |
| Feeds | S1 `#s10` ×4 · S1 `#s12` · S2 `#s5` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| AA-LEADERBOARD-001 | S2 | 2026-12-07 | **[UNVERIFIED, needs source]** | — |
| AA-LEADERBOARD-002 | S1 | 2026-12-08 | v5.0.1 | four index scores with their effort settings, 2026-11-14 (FACTS leaderboard-snapshot-aa) |

### `src-claude-projects` — How can I create and manage projects?

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the start of each term |
| References | 6 |
| Feeds | S0.1 `#s1` · S0.1 `#s2` ×4 · S0.1 `#s11` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-PROJECTS-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | five projects on Free; "If you see Project coordinator, turn it off to create a classic project." (read in full 2026-12-08, findings/P5-batch-1.md) |

### `src-openai-deprecations` — Deprecations

| | |
|---|---|
| Figure class | `regulatory_date` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 5 section 00 |
| References | 6 |
| Feeds | S5 `#sCase` · S5 `#s1` ×4 · S5 `#sE5` |

### `src-synthid` — SynthID

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendices D7 and D8 |
| References | 5 |
| Feeds | S4 `#sW1` ×2 · S4 `#sCR` ×3 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| SYNTHID-001 | S4 | 2026-12-08 | **[UNVERIFIED, needs source]** | what SynthID embeds and the four listed modifications (page read in full 2026-12-08, findings/P5-batch-2.md; FACTS google-synthid) |

### `src-synthid-text` — SynthID: Tools for watermarking and detecting LLM-generated Text

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendices D7 and D8 |
| References | 5 |
| Feeds | S4 `#sW1` ×2 · S4 `#sW2` ×3 |

### `src-openai-data` — How your data is used to improve model performance

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 5 |
| Feeds | S1 `#s10` · S4 `#s3` ×3 · S4 `#sCR` |

### `src-ms-copilot` — Privacy FAQ for Microsoft Copilot

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 5 |
| Feeds | S4 `#s3` ×4 · S4 `#sCR` |

### `src-gemini-privacy` — Gemini Apps Privacy Hub

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 5 |
| Feeds | S4 `#s3` ×4 · S4 `#sCR` |

### `src-claude-code-skills` — Extend Claude with skills

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | each teaching of Session 5 |
| References | 5 |
| Feeds | S5 `#s1` ×2 · S5 `#sLib` ×3 |

### `src-anthropic-aup` — Usage Policy

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of the Session 1 disclosure discussion and Session 4 section 01 |
| References | 5 |
| Feeds | S1 `#s14c` ×2 · S1 `#apx` · S4 `#s1` · S4 `#sCR` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| ANTHROPIC-AUP-001 | S4 | 2026-12-25 | **[UNVERIFIED, needs source]** | — |

### `src-anthropic-prompting-newest` — Prompting Claude Fable 5.2

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 2; the page is replaced when a newer model ships |
| References | 5 |
| Feeds | S1 `#s12` · S2 `#sDel` ×2 · S2 `#apx` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| ANTHROPIC-PROMPTING-NEWEST-001 | S2 | 2026-12-07 | **[UNVERIFIED, needs source]** | — |

### `src-anthropic-cowork-safely` — Use Claude Cowork safely

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 4 and of Session 0.1 section 05 |
| References | 5 |
| Feeds | S0.1 `#s5` · S4 `#s5` ×3 · S4 `#sCR` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| ANTHROPIC-COWORK-SAFELY-001 | S4 | 2026-12-07 | **[UNVERIFIED, needs source]** | — |

### `src-kitces-advisortech` — The Latest in Financial AdvisorTech, AdvisorTech columns, August 2026 and November 2025

| | |
|---|---|
| Figure class | `cumulative_counter` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-3 Appendix C7 |
| References | 4 |
| Feeds | S3 `#s10` ×2 · S3 `#s11` ×2 |

### `src-openai-retention` — Chat and file retention in ChatGPT

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 4 |
| Feeds | S4 `#s3` ×3 · S4 `#sCR` |

### `src-claude-code-settings` — Settings files and precedence

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | each teaching of Session 5 |
| References | 4 |
| Feeds | S5 `#s1` ×2 · S5 `#sLib` ×2 |

### `src-claude-watermark` — How Claude's text watermarking works

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendices D7 and D8 |
| References | 4 |
| Feeds | S4 `#sW1` ×4 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-WATERMARK-001 | S4 | 2026-10-11 | **[UNVERIFIED, needs source]** | the 14 August 2026 announcement date and the statement that the mark identifies no user (FACTS claude-text-watermark, read in full 2026-10-11) |

### `src-claude-privacy-training` — Is my data used for model training?

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 4 |
| Feeds | S0.1 `#s0` ×2 · S0.1 `#s11` · S4 `#s3` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-PRIVACY-TRAINING-001 | S4 | 2026-12-08 | **[UNVERIFIED, needs source]** | — |
| CLAUDE-PRIVACY-TRAINING-002 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | — |

### `src-claude-skills-use` — Use skills in Claude

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the start of each term |
| References | 4 |
| Feeds | S0.1 `#s6` ×3 · S1 `#s14b` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-SKILLS-USE-001 | S0.1 | 2026-12-07 | **[UNVERIFIED, needs source]** | none typed; the upload steps and the plan list restate the page (FACTS claude-skills-format, read in full 2026-10-11 and again 2026-10-13) |

### `src-claude-connectors` — Use connectors to extend Claude's capabilities

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the start of each term |
| References | 4 |
| Feeds | S0.1 `#s5` ×2 · S0.1 `#s11` · S1 `#s1` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-CONNECTORS-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | none typed |

### `src-claude-financial-advisors` — Claude for Financial Advisors

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of the Session 3 and Session 5 sections that name the plugin |
| References | 4 |
| Feeds | S3 `#sOff` · S5 `#s7` · S5 `#s6` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-FINANCIAL-ADVISORS-001 | S3 | 2026-12-07 | **[UNVERIFIED, needs source]** | — |

### `src-claude-code-org` — Manage Claude Code plugins for your organization

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | each teaching of Session 5 |
| References | 3 |
| Feeds | S5 `#sLib` ×3 |

### `src-claude-research` — Use research on Claude

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the start of each term |
| References | 3 |
| Feeds | S0.1 `#s4` ×3 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-RESEARCH-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | none typed |

### `src-anthropic-prompting` — Prompting best practices

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 2 sections 01 and the delegation section |
| References | 3 |
| Feeds | S2 `#s6b` · S2 `#s9` · S2 `#apx` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| ANTHROPIC-PROMPTING-001 | S2 | 2026-12-07 | **[UNVERIFIED, needs source]** | — |

### `src-anthropic-chrome-safely` — Use Claude in Chrome safely

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 4 |
| References | 3 |
| Feeds | S2 `#s9` · S4 `#s5` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| ANTHROPIC-CHROME-SAFELY-001 | S2 | 2026-12-07 | **[UNVERIFIED, needs source]** | — |
| ANTHROPIC-CHROME-SAFELY-002 | S4 | 2026-12-07 | **[UNVERIFIED, needs source]** | — |

### `src-anthropic-skills-best-practices` — Skill authoring best practices

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 5 and of the Session 0.1 skill exercise |
| References | 3 |
| Feeds | S5 `#sE2` ×3 |

### `src-irs-estate-faq` — Estate and gift tax FAQs

| | |
|---|---|
| Figure class | `regulatory_limit` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 |
| References | 3 |
| Feeds | S1 `#s1` · S1 `#sCase` · S1 `#s9` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| IRS-ESTATE-FAQ-001 | S1 | 2026-12-28 | **[UNVERIFIED, needs source]** | $5 million, adjusted for inflation, in 2026 under the old law |

### `src-finra2507` — Regulatory Notice 25-07 (request for comment, 14 April 2025)

| | |
|---|---|
| Figure class | `regulatory_date` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-3 Appendix C9 |
| References | 2 |
| Feeds | S3 `#sPol` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| FINRA2507-001 | S3 | 2026-12-07 | **[UNVERIFIED, needs source]** | — |

### `src-ms-copilot-edp` — Enterprise data protection in Microsoft Copilot and Microsoft Copilot Chat

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 2 |
| Feeds | S4 `#s3` ×2 |

### `src-gemini-workspace` — Generative AI in Google Workspace Privacy Hub

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D2 |
| References | 2 |
| Feeds | S4 `#s3` ×2 |

### `src-anthropic-api-credits` — API credits for Max, Ultra, and Team plans

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 and session-4 |
| References | 2 |
| Feeds | S1 `#s9` · S4 `#(footer)` |

### `src-anthropic-certs` — What certifications has Anthropic obtained?

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendices D2 and D3 |
| References | 2 |
| Feeds | S4 `#s3` · S4 `#sCR` |

### `src-claude-memory` — Bringing memory to teams

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D5 |
| References | 2 |
| Feeds | S4 `#sWS` · S4 `#sCR` |

### `src-claude-code-marketplace` — Create a marketplace

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | each teaching of Session 5 |
| References | 2 |
| Feeds | S5 `#sLib` ×2 |

### `src-irs-traditional-iras` — Traditional IRAs

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | any teaching of session-2 §05 |
| References | 2 |
| Feeds | S2 `#s10` · S2 `#apx` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| IRS-TRADITIONAL-IRAS-001 | S2 | 2026-12-28 | **[UNVERIFIED, needs source]** | none |

### `src-irs-roth-iras` — Roth IRAs

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | any teaching of session-2 §05 |
| References | 2 |
| Feeds | S2 `#s10` · S2 `#apx` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| IRS-ROTH-IRAS-001 | S2 | 2026-12-28 | **[UNVERIFIED, needs source]** | none |

### `src-livebench` — LiveBench leaderboard and question releases

| | |
|---|---|
| Figure class | `benchmark_index` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A7 |
| References | 2 |
| Feeds | S1 `#s10` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| LIVEBENCH-001 | S1 | 2026-12-08 | **[UNVERIFIED, needs source]** | LiveBench 2.0, long-horizon work graded on what the model hands back; last release read on the earlier board LiveBench-2026-06-25 (FACTS aa-index-definition and livebench-last-release) |

### `src-arena-board` — Text leaderboard

| | |
|---|---|
| Figure class | `leaderboard_position` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A7 |
| References | 2 |
| Feeds | S1 `#s10` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| ARENA-BOARD-001 | S1 | 2026-12-08 | **[UNVERIFIED, needs source]** | four scores and the board date (FACTS leaderboard-snapshot-arena, board read in a browser 2026-12-08); the measure description is FACTS aa-index-definition, confirmed on the methodology page the same day |

### `src-openai-provenance` — Provenance signals in content processed by OpenAI tools

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendices D7 and D8 |
| References | 2 |
| Feeds | S4 `#sW1` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| OPENAI-PROVENANCE-001 | S4 | 2026-12-08 | **[UNVERIFIED, needs source]** | the image marks and the EU-only text watermark, read on the article 2026-12-08 (semester overhaul, Phase 5 batch 3) |

### `src-irs-guidance-primer` — Understanding IRS guidance: a brief primer

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the week before the session that assigns it |
| References | 2 |
| Feeds | S1 `#s15` · S2 `#s10` |

### `src-openai-prompt-guidance` — Using GPT-6.2

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 2; the page is replaced when a newer model ships |
| References | 2 |
| Feeds | S1 `#s1` · S1 `#s8` |

### `src-anthropic-chrome-permissions` — Claude in Chrome permissions guide

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 4 and of the Session 2 delegation section |
| References | 2 |
| Feeds | S4 `#s5` ×2 |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| ANTHROPIC-CHROME-PERMISSIONS-001 | S4 | 2026-12-07 | **[UNVERIFIED, needs source]** | — |

### `src-claude-plugins-page` — One Plugins page in Claude

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 0.1 sections 05 and 06 |
| References | 2 |
| Feeds | S0.1 `#s5` · S0.1 `#s6` |

### `src-claude-projects-what` — What are projects?

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 0.1 section 02 |
| References | 2 |
| Feeds | S0.1 `#s2` ×2 |

### `src-claude-personal-finance` — Use Personal Finance in Claude

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of the Session 3 and Session 5 sections that name it |
| References | 2 |
| Feeds | S5 `#s6` ×2 |

### `src-chatgpt-finances` — Finances in ChatGPT

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of the Session 5 section that names it |
| References | 2 |
| Feeds | S5 `#s6` ×2 |

### `src-i706` — Instructions for Form 706 (Rev. July 2026)

| | |
|---|---|
| Figure class | `regulatory_limit` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 |
| References | 2 |
| Feeds | S1 `#sCase` · S1 `#s13` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| I706-001 | S1 | 2026-12-28 | **[UNVERIFIED, needs source]** | 40% (Table A, top rate) |

### `src-aa` — Artificial Analysis Intelligence Index and cost-per-task figures

| | |
|---|---|
| Figure class | `benchmark_index` |
| Index version | divergent, see the three pulls below |
| Last retrieved | 2026-08-13 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A7, session-2 Appendix B8 and session-4 Appendix D5 |
| References | 1 |
| Feeds | S4 `#sWS` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| AA-001 | S4 | 2026-08-13 | v4.1 | none typed since 2026-09-25; the frontier and divergence charts left the page with the rebuild |

### `src-charlotin` — AI Hallucination Cases database

| | |
|---|---|
| Figure class | `cumulative_counter` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-2 §05 |
| References | 1 |
| Feeds | S2 `#s10` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CHARLOTIN-001 | S2 | 2026-12-07 | **[UNVERIFIED, needs source]** | the cumulative count the page states as of 9 June 2026; the database showed 2,417 cases on 2026-12-07 |

### `src-directory` — Browse skills, connectors, and plugins in one directory

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-0.1 |
| References | 1 |
| Feeds | S0.1 `#s5` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| DIRECTORY-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | the sidebar entry reads Customize or Plugins; tabs Skills, Connectors and Plugins; Connect on a service starts the authentication flow (read in full 2026-12-08, findings/P5-batch-2.md) |

### `src-tools3` — When should I use web search, extended thinking, and research?

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-0.1 |
| References | 1 |
| Feeds | S0.1 `#s4` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| TOOLS3-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | web search for plain factual queries that take one or two tool calls; research for five or more tool calls over one to three minutes (the page is dated 2 June 2026, read in full 2026-10-13) |

### `src-gemini-plans` — Gemini subscriptions

| | |
|---|---|
| Figure class | `vendor_pricing` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A7 |
| References | 1 |
| Feeds | S1 `#s10` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| GEMINI-PLANS-001 | S1 | 2026-12-07 | **[UNVERIFIED, needs source]** | Google AI Plus $4.99; Google AI Pro $19.99; Google AI Ultra $99.99 (5x) or $199.99 (20x) a month (FACTS gemini-plans, primary-domain snippets read 2026-10-11) |

### `src-anthropic-browser-access` — TypeScript SDK

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 |
| References | 1 |
| Feeds | S4 `#(footer)` |

### `src-gemini-api-terms` — Gemini API Additional Terms of Service

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 |
| References | 1 |
| Feeds | S4 `#(footer)` |

### `src-gemini-ratelimits` — Rate limits

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 |
| References | 1 |
| Feeds | S4 `#(footer)` |

### `src-ibm-breach-2026` — IBM study: one in four malicious breaches are AI-enabled, costing companies $6 million on average

| | |
|---|---|
| Figure class | `survey` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D9 |
| References | 1 |
| Feeds | S4 `#sCR` |

### `src-anthropic-injection` — Mitigating prompt injections in browser use

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-4 Appendix D9 |
| References | 1 |
| Feeds | S4 `#s5` |

### `src-sec-34-107098` — Proposed amendments to the adviser and broker-dealer recordkeeping rules, Release No. 34-107098, 91 FR 82466

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | any teaching of session-3 Appendix C9 |
| References | 1 |
| Feeds | S3 `#sPol` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| SEC-34-107098-001 | S3 | 2026-12-25 | **[UNVERIFIED, needs source]** | none |

### `src-api-migration-2026-10-21` — Migrating to API version 2026-10-21

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A6 |
| References | 1 |
| Feeds | S1 `#s8` |

### `src-claude-code-host` — Host and maintain a marketplace

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | each teaching of Session 5 |
| References | 1 |
| Feeds | S5 `#sLib` |

### `src-aa-index` — Intelligence Index methodology

| | |
|---|---|
| Figure class | `benchmark_index` |
| Index version | v5.0.1 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A7 |
| References | 1 |
| Feeds | S1 `#s10` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| AA-INDEX-001 | S1 | 2026-12-08 | v5.0.1 | 9 evaluations; Knowledge Work, Coding, Science and General at 25% each; scale 0 to 100 (FACTS aa-index-definition) |

### `src-claude-web-search` — Enable and use web search

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the start of each term |
| References | 1 |
| Feeds | S0.1 `#s4` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CLAUDE-WEB-SEARCH-001 | S0.1 | 2026-12-08 | **[UNVERIFIED, needs source]** | none typed |

### `src-3b1b-llm` — Large Language Models explained briefly (video, about 8 minutes)

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-13 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the week before the session that assigns it |
| References | 1 |
| Feeds | S0.1 `#s11` |

### `src-claude-projects-rag` — Retrieval augmented generation (RAG) for projects; What are projects?

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the week before the session that assigns it |
| References | 1 |
| Feeds | S2 `#s12` |

### `src-karpathy-intro` — [1hr Talk] Intro to Large Language Models, the segment 45:43 to 58:37 (video)

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-13 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the week before the session that assigns it |
| References | 1 |
| Feeds | S3 `#s16` |

### `src-chatgpt-pricing` — ChatGPT pricing

| | |
|---|---|
| Figure class | `price` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A7 |
| References | 1 |
| Feeds | S1 `#s10` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| CHATGPT-PRICING-001 | S1 | 2026-12-08 | **[UNVERIFIED, needs source]** | Free $0, Go $8, Plus $20, Pro from $100 a month (FACTS openai-models-and-plans; read in a browser 2026-12-08) |

### `src-gemini-models` — Gemini models

| | |
|---|---|
| Figure class | `vendor_policy` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 Appendix A7 |
| References | 1 |
| Feeds | S1 `#s10` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| GEMINI-MODELS-001 | S1 | 2026-12-08 | **[UNVERIFIED, needs source]** | the deprecation date and the routing to Gemini 4 Carbon (FACTS gemini-4-model-ids; read in a browser 2026-12-08) |

### `src-colorado-ag-ai` — Artificial Intelligence (the Colorado Attorney General's page on Senate Bill 26-189 and its rules)

| | |
|---|---|
| Figure class | `regulator_page` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of Session 4 |
| References | 1 |
| Feeds | S4 `#sCR` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| COLORADO-AG-AI-001 | S4 | 2026-12-08 | **[UNVERIFIED, needs source]** | — |

### `src-irm-5-5-2` — Internal Revenue Manual 5.5.2, Probate Proceedings

| | |
|---|---|
| Figure class | `regulatory_date` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-1 |
| References | 1 |
| Feeds | S1 `#sCase` |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| IRM-5-5-2-001 | S1 | 2026-12-28 | **[UNVERIFIED, needs source]** | none |

### `src-ibm-rag-video` — What is Retrieval-Augmented Generation (RAG)? (video, about 7 minutes)

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2027-01-02 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the week before the session that assigns it |
| References | 1 |
| Feeds | S2 `#s12` |

### `src-sec-recordkeeping-2026` — Off-Channel Communications Safe Harbor for Investment Advisers, Broker-Dealers, and others; Investment Adviser Recordkeeping Rule (proposed rule)

| | |
|---|---|
| Figure class | `regulatory_date` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2027-01-02 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the week before the session that assigns it: a proposal can be adopted, changed or withdrawn |
| References | 1 |
| Feeds | S2 `#s12` |

### `src-irs-premium-credit` — Questions and answers on the Premium Tax Credit

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2027-01-02 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the week before the session that uses it |
| References | 1 |
| Feeds | S2 `#s6b` |

### `src-openai-pricing` — API pricing

| | |
|---|---|
| Figure class | `price` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** |
| Re-check before | every teaching of session-2 Appendix B8 |
| References | 0 |
| Feeds | *nothing on the page* |

### `src-owasp` — OWASP GenAI LLM Top 10 2026 and OWASP Top 10 for Agentic Applications 2026

| | |
|---|---|
| Figure class | `leaderboard_position` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | session-4 Appendix D9 cites this record (three chips); the link points at the 2025 archive and the 2026 edition's URL is confirmed from a browser (term-start checklist item 11) |
| References | 0 |
| Feeds | *nothing on the page* |

### `src-openai-retire-4o` — Retiring GPT-4o and other ChatGPT models

| | |
|---|---|
| Figure class | `vendor lifecycle schedule` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** |
| Re-check before | each teaching of Session 5 |
| References | 0 |
| Feeds | *nothing on the page* |

### `src-rightcapital-iris` — RightCapital launches Iris, the first planning-focused AI agent designed to transform the financial planning process

| | |
|---|---|
| Figure class | `vendor product claim` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** |
| Re-check before | each teaching of Session 5 |
| References | 0 |
| Feeds | *nothing on the page* |

### `src-anthropic-models-overview` — Models overview

| | |
|---|---|
| Figure class | `vendor model lineup` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | each teaching of Session 5 |
| References | 0 |
| Feeds | *nothing on the page* |

### `src-irs-590b` — Publication 590-B, Distributions from Individual Retirement Arrangements (IRAs)

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | any teaching of session-2 §05 |
| References | 0 |
| Feeds | *nothing on the page* |

**Registered retrievals**

| Pull | Lesson | Retrieved | Index version | Figures it landed in |
|---|---|---|---|---|
| IRS-590B-001 | S2 | 2026-12-28 | **[UNVERIFIED, needs source]** | $100,000, 24.6, $4,065, age 73 |

### `src-irs-8606` — Form 8606, Nondeductible IRAs, and its instructions

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-10-12 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | any teaching of session-2 §05 |
| References | 0 |
| Feeds | *nothing on the page* |

### `src-anthropic-prompting-101` — Prompting 101, Code w/ Claude (video, about 25 minutes)

| | |
|---|---|
| Figure class | `none` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the week before the session that assigns it |
| References | 0 |
| Feeds | *nothing on the page* |

### `src-anthropic-reduce-hallucinations` — Reduce hallucinations

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-29 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | any rebuild that leans on a row of TRY-IT-OUT.md citing it |
| References | 0 |
| Feeds | *nothing on the page* |

### `src-claude-skills-what` — What are skills?

| | |
|---|---|
| Figure class | `vendor product documentation` |
| Index version | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-29 |
| Last verified by the instructor | **EMPTY** |
| Re-check before | the rebuild of the setup page's skill step |
| References | 0 |
| Feeds | *nothing on the page* |


---

## Historical fixtures — never update these

A model named because a cited finding was measured on it is **evidence**,
not a roster entry. Updating it to a current model name falsifies the
finding it supports. A register that treated both as `moving_target` would
silently rewrite the evidence, which is why `figure_class: model_version`
is not used for either of these.

| Source | The fixture |
|---|---|
| `src-magesh` | Over 200 preregistered legal queries, expert hand-scored, against Lexis+ AI, Westlaw AI-Assisted Research and GPT-4. Lexis+ AI, Ask Practical Law AI and GPT-4 were run between 22 March and 22 April 2024 and Westlaw AI-Assisted Research between 23 and 27 May 2024: a historical fixture. The measured rates belong to the tools as they were on that date and must never be "updated". |
| `src-kalai` | Why a model guesses rather than abstains, and the two scoring rules. The model tested was DeepSeek-V3 on 11 May 2025 — a historical fixture; the finding is about that model on that date. |
| `src-dahl-fictions` | General-purpose models over more than 800,000 verifiable legal questions, 58-88% hallucination; GPT-4 58%, GPT-3.5 69%, Llama 2 88%. Those three model names are a HISTORICAL FIXTURE: the finding is about those models and updating them to current names would falsify it. |


---

## Model references, and the standing requirement

**No `Opus 5` reference may still be standing when this course is
retaught.** Model names in prose are a live roster: they date the material
faster than any other figure in it, and unlike a price they do not look
wrong when they go stale.

| Lesson | Distinct model names in prose | Occurrences |
|---|---|---|
| S0.1 | `Fable 5`, `Opus 5`, `Sonnet 5` | 3 |
| S1 | `Fable 5`, `Luna`, `Opus 4.7`, `Opus 5`, `Sol`, `Sonnet 5`, `Terra` | 68 |
| S2 | `Fable 5`, `Opus 5`, `Sol`, `Sonnet 5`, `Terra` | 24 |
| S3 | — | 0 |
| S4 | `Fable 5`, `Opus 4.7`, `Opus 5`, `Sonnet 5` | 8 |
| S5 | `Fable 5`, `Haiku 4.5`, `Opus 4.7`, `Opus 4.8`, `Opus 5`, `Sonnet 5` | 29 |

**132 occurrences across 6 lessons.** This count is read off
the corpus on every run, so it cannot go stale the way a typed one would.


---

## NOT RESOLVED — the session-1 §05 price attribution

**Surfaced with the evidence both ways. This is the instructor's, and it is
the first entry this register exists for.**

| | |
|---|---|
| The instructor described the session-1 §05 price data as | **livebench.ai** |
| The corpus attributes it to | **Artificial Analysis**, in five places: the body note, the chart label, the footer entry, the `src-aa` key, and both §05 chips |
| Prices are separately attributed to | Anthropic's Claude Platform Docs |
| `grep -rniI "livebench"` repo-wide | **0 matches** |

The file is unambiguous about what it says and cannot say what was actually
pulled: a build that fetched livebench and was written up as Artificial
Analysis would look identical from here. **Logged as
`[UNVERIFIED, needs source]` and not resolved.**

**And the versioning incoherence underneath it is worse than the attribution
question**, because that part is measurable — see the ordering rule above.
Fixing the attribution without fixing the versioning leaves the same defect
behind a tidier label.
