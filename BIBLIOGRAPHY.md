# BIBLIOGRAPHY.md

**Generated from `SOURCES.md` by `scripts/build-bibliography.mjs`. Do not edit:
the next run overwrites it.** To change an entry, change `SOURCES.md`. To change
a reference count, change where the corpus cites the source — the counts here are
read off the chips, never typed.

**192 works, 920 references across 10 lessons.** 174 are
cited by at least one claim; 18 are listed by a lesson without carrying a
chip, and the reason each is exempt — or is not — is in the second table.

**24 records carry at least one field this repository could not verify, and
every one of them is printed below as `[UNVERIFIED, needs source]` rather than omitted.** The
rendered footer in a lesson omits an unknown field, because a footer in which
thirty entries shout about a missing publisher helps nobody. This file is where a
reader comes for completeness, so here the gap is the point.


---

## Works cited

### Advisor360

**2026 Connected Wealth Report**  
`src-advisor360-2026` · evidence

| | |
|---|---|
| Author | Advisor360 |
| Publisher | Advisor360, news release on Business Wire |
| Link | <https://www.businesswire.com/news/home/20260113913247/en/> |
| Published | 2026-01-13 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **3** |
| Cited in | S2 `#s9` · S2 `#s12d` · S2 `#s12` |

Advisor360's survey of 300 financial advisors, fielded in fall 2025 and released 13 January 2026: 3% rely on AI-generated financial recommendations. A vendor survey; the figure is directional.

### Almazora, L.

**AI moves from novelty to backbone as advisors reshape their fintech stacks**  
`src-investmentnews-t3-2026` · evidence

| | |
|---|---|
| Author | Almazora, L. |
| Publisher | InvestmentNews, reporting the 2026 T3 / Inside Information Software Survey |
| Link | <https://www.investmentnews.com/fintech/ai-moves-from-novelty-to-backbone-as-advisors-reshape-fintech-stacks/265643> |
| Published | 2026-03-11 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S5 `#s6` |

In the 2026 survey, AI note-taking appeared as a tracked category for the first time, with 14 solutions, and the survey's co-producer called its adoption curve one of the fastest tracked; the survey also found that AI tools had not displaced the established providers in CRM, planning and portfolio software, so advisers were using AI as a supplement to their stack.

### Ang, R.

**Fake Zoom call with PM Wong: police release deepfake footage of scam that caused victim to hand over S$4.9 million**  
`src-sg-deepfake-2026` · evidence

| | |
|---|---|
| Author | Ang, R. |
| Publisher | Mothership.sg |
| Link | <https://mothership.sg/2026/05/pm-wong-zoom-deepfake-scam/> |
| Published | 2026-05-17 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#sDF` · S4 `#sCR` |

"One victim transferred at least S$4.9 million after falling for the scam"; the fake call "featured deepfake versions of PM Wong, President Tharman Shanmugaratnam, Minister Indranee Rajah, and representatives from the Monetary Authority of Singapore (MAS)". The police news release is dated 16 May 2026. The article gives no US dollar figure, no account type and no date of discovery.

### Anthropic

**Pricing**  
`src-pricing` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/about-claude/pricing> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **39** |
| Cited in | case-2 `#built` ×5 · case-3 `#built` ×5 · case-4 `#built` ×5 · case-5 `#built` ×5 · S1 `#s5` ×2 · S1 `#s10` ×2 · S1 `#s11` ×3 · S1 `#s15` ×4 · S2 `#s5` ×2 · S4 `#s3` · S4 `#sCR` ×5 |

Per-token input and output rates by model, cache-hit and batch discounts.

### Anthropic

**Context windows**  
`src-context-windows` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/build-with-claude/context-windows> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **15** |
| Cited in | S0.1 `#s1` ×3 · S0.1 `#s10` · S1 `#s1` ×2 · S1 `#s5` ×3 · S2 `#s3` · S3 `#s1` · S3 `#sRag` ×2 · S4 `#sWS` · S4 `#sCR` |

What the context window contains, how turns accumulate, that all of it is counted as input, and the vendor's statement that accuracy and recall degrade as the token count grows. The page gives the direction of the degradation and no threshold, turn count or rate. Also the history the page and its announcement posts give: 9K tokens in March 2023, 100K in May 2023, 200K in November 2023, one million by default on current models, about 555,000 words; and the sentence "As token count grows, accuracy and recall degrade, a phenomenon known as context rot."

### Anthropic

**Introducing Contextual Retrieval**  
`src-anthropic-ctx` · evidence

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic Engineering |
| Link | <https://www.anthropic.com/research/contextual-retrieval> |
| Published | 2024-09-19 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **7** |
| Cited in | S3 `#sRag` ×2 · S3 `#s6` ×3 · S3 `#s7` · S3 `#s16` |

Top-20-chunk retrieval failure rates — baseline 5.7%, contextual embeddings 3.7%, plus contextual BM25 2.9%, plus reranking 1.9% — and the stated ~200,000-token threshold below which the whole corpus beats retrieval. Vendor-reported benchmarks on codebases, fiction and research papers, not advisory documents.

### Anthropic

**How Claude marks AI-generated content**  
`src-claude-marks` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, support.claude.com article 16266773 |
| Link | <https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **18** |
| Cited in | S4 `#sW1` ×6 · S4 `#sW2` ×6 · S4 `#sCR` ×6 |

Claude models launched in the EU on or after 2 August 2026 mark generated text with an imperceptible watermark at launch, the law gives models launched earlier a transition period and Anthropic is adding marking to them, the page keeps a per-model list of which models and which surfaces mark text, and marking applies "to output from supported models wherever Claude is offered, worldwide". Files Claude makes of a supported type (such as PNG, JPG and SVG) carry signed Content Credentials following the C2PA standard. Text watermark detection is in private preview, "available to eligible organizations as required under EU law (such as regulators, law enforcement, media, fact-checkers, independent researchers, educational organizations, and EU civil society groups)" and to enterprises with their own Article 50 obligations, through a registration form. A detected mark "tells you that the content may have been processed by Claude" and does not confirm full provenance; "Lack of a detected mark doesn't mean the content wasn't AI-generated or processed": heavy editing, paraphrase, translation, very short passages, or metadata stripped "through format conversion, re-saving, screenshots, or other means". The free Claude Content Checker checks a file, in the browser, for a Claude-issued credential; "The tool does not check text." Anthropic signed the EU AI Act Article 50(2) Code of Practice on Transparency of AI-Generated Content. That the mark carries no account or user identifier is stated in the announcement, src-claude-watermark, which is the record to cite for it.

### Anthropic

**Consumer Terms of Service, Commercial Terms of Service and Privacy Policy**  
`src-anthropic-terms` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic, anthropic.com/legal |
| Link | <https://www.anthropic.com/legal/commercial-terms> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **21** |
| Cited in | case-4 `#deliverable` · case-4 `#next` · S0.1 `#s0` · S1 `#(footer)` · S4 `#(footer)` · S4 `#s3` ×6 · S4 `#s4` ×2 · S4 `#sCR` ×7 · S5 `#s6` |

Consumer plans: Anthropic may use chats "including training our models, unless you opt out of training through your account settings"; retention five years if training is allowed, 30 days if not; the Consumer Terms are a contract between the individual and Anthropic. Commercial plans (Team, Enterprise, the API): "Anthropic may not train models on Customer Content from Services" (Section B); the Customer "retains all rights to its Inputs, and owns its Outputs" (Section B); Confidential Information may be used only to exercise rights and perform obligations under the Terms and is destroyed promptly on request (Sections E.2, E.4); the Terms are an agreement between Anthropic and the organisation the signer represents, and nobody may accept for an organisation without legal authority to bind it.

### Anthropic

**Browse skills, connectors, and plugins in one directory**  
`src-directory` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | support.claude.com article 14328846 |
| Link | <https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S0.1 `#s5` |

The sidebar entry ("Click \"Customize\" or \"Plugins\" in the left sidebar") and its three tabs (Skills, Connectors, Plugins), install and enable semantics, "Click \"Connect\" on any service to start the authentication flow", and directory-installed skills being view-only.

### Anthropic

**Change the model, effort, and thinking settings**  
`src-effort` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | support.claude.com article 8664678 |
| Link | <https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **9** |
| Cited in | S0.1 `#s1` · S0.1 `#s10` · S1 `#s1` · S1 `#s12` ×2 · S1 `#s14b` · S4 `#sWS` · S4 `#sCR` ×2 |

The five effort levels, which models carry the effort selector, extended thinking not being disableable in Claude on Opus 5, xhigh requiring Opus 4.7 or newer, the rule that a change applies starting with Claude's next response, and admin role gating of models and effort levels.

### Anthropic

**Use Claude's chat search and memory to build on previous context**  
`src-memory` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | support.claude.com article 11817273 |
| Link | <https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **15** |
| Cited in | S0.1 `#s1` ×2 · S0.1 `#s7` ×2 · S0.1 `#s8` ×5 · S0.1 `#s11` · S1 `#s1` · S2 `#s3` · S4 `#sCR` · S5 `#sE6` ×2 |

Memory "is on by default for Free, Pro, Max, and Ultra plans on the web, Claude Desktop, and Claude Mobile". "On Team and Enterprise plans, owners control whether memory is available. In most organizations created on or after October 31, 2026 (Pacific Time), memory starts on for each member unless they've turned it off before with the same account. In older organizations, it's off for each member until they turn it on." "Owners and Primary Owners can turn memory on or off for the organization in Organization settings > Capabilities. This organization-wide setting is on by default."; "Turning off memory at the organization level doesn't delete existing memory entries." Where it is managed: "Settings > Your Claude (or Settings > Memory in the older Settings layout)"; the legacy experience is under "Settings > Your Claude (or Settings > Capabilities in the older Settings layout)". "Claude saves memory as a set of individual topics as you chat, rather than summarizing conversations after they end"; in the legacy experience the synthesis "is updated every 24 hours". Everything remembered is listed under Topics, each readable, editable and deletable. Project memory: "Each project has its own memory. While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects, but not memory from other projects"; to keep it fully separate, turn off "Use account memory". One chat without memory: the "+" menu, "Memory" off, before the first message; "Unlike an incognito chat, the chat stays in your chat history". Never saved, even on request: government ID numbers, criminal history, financial account numbers, immigration status. "When a conversation is deleted, including under a retention period, memory entries generated from it aren't removed, but you can delete individual memories while memory is on." Pause keeps existing memory and stops using and adding to it; Reset "Permanently deletes all memories including project memories". On Enterprise and Team, incognito chats are included in standard data exports and follow the organization's retention policies (retained for at least 30 days). Past-chat search is on the paid plans (Pro, Max, Ultra, Team, Enterprise), appears as tool calls, is limited to the project inside a project, and is unavailable where an Enterprise organization uses customer-managed encryption keys. Upgraded from M to H by the verified evidence annex, section A; read in full again 2026-10-13 and 2026-12-08.

### Anthropic

**Models overview**  
`src-models` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/models/overview> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **10** |
| Cited in | case-2 `#built` · case-3 `#built` · case-4 `#built` · case-5 `#built` · S0.1 `#s1` · S1 `#s5` · S2 `#s3` · S3 `#sRag` ×2 · S4 `#sCR` |

The four current models (Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5), each with a 1M context window; which models carry adaptive against extended thinking, and effort defaults; that every model ID is a pinned snapshot; about 555,000 words to the million tokens. The comparison table also carries each model's price per MTok and a reliable knowledge cutoff of June 2026; neither figure is quoted from this record in any lesson.

### Anthropic

**Understanding Claude's personalization features**  
`src-personalization` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | support.claude.com article 10185728 |
| Link | <https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **11** |
| Cited in | S0.1 `#s1` ×2 · S0.1 `#s2` ×2 · S0.1 `#s3` · S0.1 `#s11` · S1 `#s1` · S1 `#s14b` ×2 · S2 `#s0` · S2 `#s3` |

Profile instructions applying account-wide, project instructions, skills as a separate mechanism, and five projects on the free plan.

### Anthropic

**When should I use web search, extended thinking, and research?**  
`src-tools3` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | support.claude.com article 11095361 |
| Link | <https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research> |
| Published | 2026-06-02 |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S0.1 `#s4` |

One to two tool calls for web search on a factual query, five or more tool calls over one to three minutes for research, and the combined behaviour of the two.

### Anthropic

**Detecting and countering misuse of AI: September 2026**  
`src-anthropic-threat` · evidence

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic |
| Link | <https://www.anthropic.com/threat-intelligence-report-september-2026> |
| Published | 2026-09 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S4 `#sDF` · S4 `#sCR` ×3 |

Anthropic's fourth threat-intelligence report, covering misuse disrupted between December 2025 and August 2026 across seven harm areas. The case the lesson uses (GTG-20006, assessed as a Russian espionage actor) had AI agents watch security products for detections of its deployed malware and rebuild the malware until it evaded them. The lesson names no group and quotes no tradecraft beyond that sentence.

### Anthropic

**Plans and pricing**  
`src-claude-pricing` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | claude.com |
| Link | <https://claude.com/pricing> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **20** |
| Cited in | case-4 `#deliverable` · case-4 `#built` · case-4 `#next` · S0.1 `#s0` ×7 · S1 `#s10` · S1 `#s11` · S1 `#s14b` · S4 `#(footer)` · S4 `#s3` ×4 · S4 `#sCR` ×2 |

Free $0. Pro $20 a month billed monthly, $17 a month on annual billing. Max $100 a month for five times Pro usage; Ultra $200 a month with no five-hour limit and ten times Pro weekly usage. Team: standard seat $25 a month or $20 annual, premium seat $125 or $100, teams of 2 to 150, with SSO, admin controls, enterprise search and no model training on content by default. Enterprise: $20 a seat a month billed annually plus usage at API rates, minimum 20 seats, adding SSO/SAML and domain capture, role-based access, SCIM, audit logs, a compliance API, custom data retention and a HIPAA-ready offering. API per million tokens, October 2026: from $0.10 in and $0.50 out for the smallest model, for prompts up to 100K tokens, to $10 in and $50 out for the largest (FACTS claude-api-price-haiku-5-5 and claude-api-price-fable-5-1).

### Anthropic

**API and data retention**  
`src-anthropic-retention` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/manage-claude/api-and-data-retention> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **8** |
| Cited in | S1 `#(footer)` · S4 `#(footer)` · S4 `#s3` ×2 · S4 `#s4` · S4 `#sCR` ×3 |

Conversation content sent through the API is not retained by default; the exception is the Covered Models (Fable 5.2, Mythos 5.2, Fable 5.1, Mythos 5.1, Fable 5, Mythos 5), which require 30-day retention; standard retention otherwise is defined in the commercial data retention policy the page links; under a Zero Data Retention arrangement, obtained through sales and applied per organisation, "Anthropic does not store customer prompts or responses at rest after the API response is returned"; the Team and Enterprise chat interfaces are not ZDR-eligible; retained data is never used for training without express permission; a flagged chat may be kept up to two years. The Enterprise custom retention period, 30 days at minimum with an indefinite default, is on Help Center article 10440198, which covers claude.ai chats and not the API.

### Anthropic

**API credits for Max, Ultra, and Team plans**  
`src-anthropic-api-credits` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S1 `#(footer)` · S4 `#(footer)` |

Max plans carry $100 USD a month of Claude API credit, Ultra $200, Team plans a pooled balance capped at $500; the credit is claimed by linking one Claude Console organisation to the plan, arrives each billing cycle and does not roll over. "All usage of the covered products in the linked organization draws from the same balance. To cap spending on a project, give it its own workspace and set that workspace's spend limit." "If the organization has no credits left, API requests stop until your next monthly API credits arrive. Usage is never charged to your Claude plan." The credits cover the Claude API, Managed Agents, the Agent SDK and the playground, and not Claude Code or the Claude apps.

### Anthropic

**TypeScript SDK**  
`src-anthropic-browser-access` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#(footer)` |

Browser use of the SDK is "disabled by default to avoid exposing your secret API credentials" and is enabled only by setting dangerouslyAllowBrowser to true, which the SDK honours by sending the header anthropic-dangerous-direct-browser-access: true on every request; the API answers a browser only when that header is present. The page's own warning: "Any user with access to the browser can potentially inspect, extract, and misuse these credentials."

### Anthropic

**Data Processing Addendum**  
`src-anthropic-dpa` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic, anthropic.com/legal |
| Link | <https://www.anthropic.com/legal/data-processing-addendum> |
| Published | 2025-02-24 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **13** |
| Cited in | case-4 `#built` · case-4 `#next` · S4 `#s3` ×2 · S4 `#s4` ×2 · S4 `#sCR` ×7 |

Section G.1: "Anthropic will notify Customer in writing without undue delay, but in any event within 48 hours, after becoming aware of any Security Breach." Section H.1: within thirty days of termination or expiration, on request, return a copy of all Customer Data or provide self-service functionality to do the same, and delete all copies. Section F.1: "Upon Customer's written request, and subject to the confidentiality obligations set forth in the Agreement, Anthropic will provide Customer with such audit reports or certificates applicable to the Services (e.g., SOC 2 report), to the extent available". Section C.3: reasonable prior notice of a new subprocessor and fifteen days to object. Section B.2: processing only to provide or maintain the Services and on the Customer's documented instructions.

### Anthropic

**What certifications has Anthropic obtained?**  
`src-anthropic-certs` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, support.claude.com article 10015870 |
| Link | <https://support.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#s3` · S4 `#sCR` |

SOC 2 Type I and Type II; ISO 27001:2022; ISO/IEC 42001:2023; a HIPAA-ready configuration with a Business Associate Agreement, available on Enterprise plans and accepted by the organisation's primary owner; compliance documents requested through the Trust Portal.

### Anthropic

**Detecting and countering misuse of AI: August 2025**  
`src-anthropic-threat-aug25` · evidence

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic |
| Link | <https://www.anthropic.com/news/detecting-countering-misuse-aug-2025> |
| Published | 2025-08-27 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#sCR` |

One actor used Claude Code to automate reconnaissance, credential harvesting, intrusion and extortion against at least 17 organisations, including healthcare, emergency services, government and religious institutions, with "ransoms that sometimes exceeded $500,000". Demands, not measured losses.

### Anthropic

**Mitigating prompt injections in browser use**  
`src-anthropic-injection` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic |
| Link | <https://www.anthropic.com/research/prompt-injection-defenses> |
| Published | 2025-11-24 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#s5` |

"A 1% attack success rate—while a significant improvement—still represents meaningful risk."; the computer-use docs now read "In some circumstances, Claude follows commands found in content even when they conflict with your instructions."; the Claude for Chrome article (claude.com/resources/articles/claude-for-chrome): "Action confirmations: Claude asks users before taking high-risk actions like publishing, purchasing, or sharing personal data."

### Anthropic

**Agent Skills**  
`src-agent-skills` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **7** |
| Cited in | S0.1 `#s6` ×4 · S4 `#s7` · S4 `#sWS` · S4 `#sCR` |

A skill is a folder with a SKILL.md file: YAML front matter with a required name (at most 64 characters, lowercase letters, numbers and hyphens) and a required description (non-empty, at most 1,024 characters, saying what the skill does and when to use it), then the instructions in markdown. Custom skills upload in the Claude app's settings on "Pro, Max, Ultra, Team, and Enterprise plans with code execution enabled".

### Anthropic

**Bringing memory to teams**  
`src-claude-memory` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | claude.com blog |
| Link | <https://claude.com/resources/articles/memory> |
| Published | 2025-09-11 |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#sWS` · S4 `#sCR` |

Memory came to Team and Enterprise plans on 11 September 2025 and to Pro and Max on 23 October 2025. The topics design is on the help article, src-memory.

### Anthropic

**Claude 3.7 Sonnet and Claude Code**  
`src-anthropic-thinking` · evidence

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic |
| Link | <https://www.anthropic.com/news/claude-3-7-sonnet> |
| Published | 2025-02-24 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#sWS` · S4 `#sCR` |

"Claude 3.7 Sonnet can produce near-instant responses or extended, step-by-step thinking that is made visible to the user" (published 24 February 2025). The post says nothing about 2026 or about step-by-step prompting as a fallback.

### Anthropic

**Introducing the Model Context Protocol**  
`src-anthropic-mcp` · evidence

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic |
| Link | <https://www.anthropic.com/news/model-context-protocol> |
| Published | 2024-11-25 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S0.1 `#s5` · S4 `#sWS` · S4 `#sCR` · S5 `#s0` |

A standard for connecting assistants to the systems where data lives (November 2024); web search with direct citations in Claude (March 2025); integrations and advanced research across internal and external sources (May 2025): grounding built in rather than a retrieval pipeline you build.

### Anthropic

**Model deprecations**  
`src-anthropic-deprecations` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/about-claude/model-deprecations> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **67** |
| Cited in | case-2 `#deliverable` ×2 · case-2 `#built` ×2 · case-3 `#deliverable` ×5 · case-3 `#built` ×2 · case-4 `#deliverable` ×4 · case-4 `#built` ×3 · case-5 `#brief` ×3 · case-5 `#commit` · case-5 `#deliverable` ×4 · case-5 `#built` ×6 · case-5 `#next` ×3 · S0.1 `#s0` · S1 `#s1` ×2 · S1 `#s8` ×3 · S1 `#s10` · S2 `#s0` · S2 `#s3` ×3 · S4 `#sWS` · S4 `#sCR` · S5 `#sCase` ×3 · S5 `#s1` ×5 · S5 `#sE2` ×2 · S5 `#sE6` ×4 · S5 `#sE5` ×5 |

Anthropic's lifecycle terms (active, legacy, deprecated, retired); that deprecated models get a recommended replacement and a retirement date; that requests to retired models fail; at least 60 days' notice before a publicly released model is retired; the advice to test applications against the replacement well before the retirement date; and the dated table of retirements the §02 calendar draws: Claude 2, 2.1 and Sonnet 3 retired 21 July 2025; Sonnet 3.5 models 28 October 2025; Opus 3 5 January 2026; Sonnet 3.7 and Haiku 3.5 19 February 2026; Haiku 3 20 April 2026; Sonnet 4 and Opus 4 15 June 2026; Opus 4.1 5 August 2026; Sonnet 4.5 deprecated 30 September 2026 and retired 30 November 2026 with Sonnet 5.5 as the replacement; Opus 4.5 deprecated 23 November 2026 with retirement on 22 January 2027; current and legacy models carry a not-sooner-than date: Haiku 4.5 15 October 2026, Opus 4.6 5 February 2027, Sonnet 4.6 17 February 2027, Opus 4.7 16 April 2027, Opus 4.8 28 May 2027, Fable 5 9 June 2027, Sonnet 5 30 June 2027, Opus 5 24 July 2027, Fable 5.1 1 September 2027, Opus 5.5 22 September 2027, Sonnet 5.5 28 September 2027, Haiku 5.5 7 October 2027. Dates are for Anthropic-operated platforms; partner platforms set their own. Since the 2026-10-21 API version the page also carries an API parameter deprecations table: temperature, top_p and top_k are removed in API version 2026-10-21, and a request that sends any of them returns a 400 error on every model; earlier API versions return a 400 when one is set to a non-default value on Claude 4.7 and later models; the recommended replacement is to omit them and guide the model by prompting.

### Anthropic

**Migrating to API version 2026-10-21**  
`src-api-migration-2026-10-21` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/api/migration-2026-10-21> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S1 `#s8` |

Under API version 2026-10-21 the temperature, top_p and top_k request parameters are removed and a request that sends any of them returns a 400 error on every model; a request that relies on a non-default value must either stop sending the parameter or stay on API version 2023-06-01, where Claude 4.6 and earlier models still accept it. The first SDK major versions to send 2026-10-21 by default differ by language (TypeScript and PHP 1.0.0; Python, Go, Ruby and the CLI 2.0.0; Java 3.0.0; C# 13.0.0), so a console that varies temperature has to name the earlier version itself.

### Anthropic

**Extend Claude with skills**  
`src-claude-code-skills` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Code documentation, code.claude.com |
| Link | <https://code.claude.com/docs/en/skills> |
| Published | 2026 |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **5** |
| Cited in | S5 `#s1` ×2 · S5 `#sLib` ×3 |

A skill is a folder holding a SKILL.md file whose frontmatter names the skill and describes what it does and when to use it; the assistant decides from that description when to apply the skill, so a user's ordinary request can trigger it without naming it, and a user can also invoke it by name. Skills live in a personal folder, a project folder, a plugin, or the managed settings directory an organisation deploys, where enterprise skills take precedence. The frontmatter has a model field that sets the model for the turn only when the user runs the skill by name; when the assistant applies the skill on its own, the session keeps its model. The frontmatter can also set tools and effort.

### Anthropic

**Create a marketplace**  
`src-claude-code-marketplace` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Code documentation, code.claude.com |
| Link | <https://code.claude.com/docs/en/plugins/create-marketplace> |
| Published | 2026 |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S5 `#sLib` ×2 |

A plugin marketplace is a directory or repository with a .claude-plugin/marketplace.json file listing plugins and where to fetch each; pushed to a git host, anyone with access registers it with one command and installs plugins from it; the repository can be private; an administrator can require it on every machine. Plugins can hold skills, and a plugin's skills appear under the plugin's name.

### Anthropic

**Manage Claude Code plugins for your organization**  
`src-claude-code-org` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Code documentation, code.claude.com |
| Link | <https://code.claude.com/docs/en/plugins/org> |
| Published | 2026 |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S5 `#sLib` ×3 |

Managed settings (a managed-settings file, an MDM policy, or server-managed settings from the organisation's console) decide which plugins are installed and allowed on every machine, and users cannot override them. extraKnownMarketplaces registers a marketplace on each machine and enabledPlugins names the plugins to install from it; after the settings reach a machine the plugins install at the start of the user's next session. autoUpdate on the marketplace entry keeps it and its plugins refreshing in the background. strictKnownMarketplaces is an allow-list of marketplace sources and blockedMarketplaces a block-list; adding a source outside the list fails with a message containing "is blocked by enterprise policy".

### Anthropic

**Host and maintain a marketplace**  
`src-claude-code-host` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Code documentation, code.claude.com |
| Link | <https://code.claude.com/docs/en/plugins/host-marketplace> |
| Published | 2026 |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S5 `#sLib` |

A marketplace can be hosted on GitHub, another git host, a hosted catalogue URL or a shared directory; users receive changes through background auto-update once it is turned on for the marketplace, or when they run the update command; a user gets a new copy of a plugin only when its version changes, so a release is a version bump or an omitted version that tracks commits. Access to a private repository follows the user's own git credentials.

### Anthropic

**Settings files and precedence**  
`src-claude-code-settings` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Code documentation, code.claude.com |
| Link | <https://code.claude.com/docs/en/settings> |
| Published | 2026 |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S5 `#s1` ×2 · S5 `#sLib` ×2 |

Managed settings sit above every other level (command line, project, shared project, user) and nothing a user sets overrides them, apart from a few security-sensitive exceptions. A managed model sets the model a session starts with; the lock on which models may be used is availableModels, which constrains the model picker, the command-line flag and the model key in a user's own files, and a managed list applies as-is.

### Anthropic

**How Claude's text watermarking works**  
`src-claude-watermark` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic, anthropic.com/news |
| Link | <https://www.anthropic.com/news/claude-text-watermark> |
| Published | 2026-08-14 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S4 `#sW1` ×4 |

Future Claude models generate text that contains a statistical watermark, announced 14 August 2026 and adopted to comply with the EU AI Act. Nothing is added to the text and there are no hidden characters. Watermarking carries no identifying information and cannot be traced to a specific person, organization or chat. Claude's method is a version of the SynthID-Text approach Google DeepMind published in Nature in 2024. When Claude produces a file of a supported type (such as .png, .jpg or .svg) it attaches a C2PA content credential in the file's metadata, which also carries no identifying information.

### Anthropic

**Is my data used for model training?**  
`src-claude-privacy-training` · assigned_reading · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic Privacy Center, article 10023580 |
| Link | <https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S0.1 `#s0` ×2 · S0.1 `#s11` · S4 `#s3` |

Article 10023580 (dated March 16, 2026) covers "our consumer products such as Claude Free, Pro, Max"; it names no Ultra plan and states no default for the setting. The retention figures are on the sibling article 10023548, How long do you store my data? (dated July 1, 2026): "If you allow us to use your chats or coding sessions to improve Claude, we may retain your data in a de-identified format for up to 5 years in our model training pipelines."; a deleted conversation is "Deleted from our back-end storage systems within 30 days", stated for any deleted conversation; "We retain inputs and outputs for up to 2 years and trust and safety classification scores for up to 7 years if your chat or session is flagged"; thumbs feedback keeps the related conversation "for up to 5 years".

### Anthropic

**How long do you store my data?**  
`src-claude-retention` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic Privacy Center, article 10023548 |
| Link | <https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data> |
| Published | 2026-07-01 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **10** |
| Cited in | case-4 `#next` · S0.1 `#s0` · S0.1 `#s8` · S0.1 `#s11` · S4 `#s3` ×3 · S4 `#sCR` ×3 |

"Deleted from our back-end storage systems within 30 days", for any conversation the person deletes; "we may retain your data in a de-identified format for up to 5 years in our model training pipelines" where training is allowed; flagged inputs and outputs "for up to 2 years", safety scores "for up to 7 years"; feedback five years. Consumer plans only.

### Anthropic

**Use skills in Claude**  
`src-claude-skills-use` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, article 12512180 |
| Link | <https://support.claude.com/en/articles/12512180-use-skills-in-claude> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S0.1 `#s6` ×3 · S1 `#s14b` |

How a custom skill is added in Claude (package the skill folder as a ZIP file, then Customize > Skills, the + button, + Create skill, Upload a skill), that skills are available on Free, Pro, Max, Ultra, Team and Enterprise plans, and that they need code execution and file creation: Settings > Capabilities on Free, Pro, Max and Ultra, where the setting is "Code execution and file creation (called Create and edit files in the updated Settings layout)", and an organization policy under Organization settings > Plugins & skills on Team and Enterprise.

### Anthropic

**Enable and use web search**  
`src-claude-web-search` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, article 10684626 |
| Link | <https://support.claude.com/en/articles/10684626-enable-and-use-web-search> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S0.1 `#s4` |

Web search is available on the current Claude models; on the new Claude experience there is no web search toggle and Claude searches the web when it helps; elsewhere it is switched on from the + menu; every response that uses it carries citations; on Team and Enterprise an owner enables it for the workspace first.

### Anthropic

**Use research on Claude**  
`src-claude-research` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, article 11088861 |
| Link | <https://support.claude.com/en/articles/11088861-use-research-on-claude> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S0.1 `#s4` ×3 |

Research is available on the paid plans (Pro, Max, Ultra, Team, Enterprise) on the web, Claude Desktop and Claude Mobile; it is switched on from the + menu and runs only with web search turned on; it is subject to the same usage limits as standard conversations but can use them up faster. With connectors: "During research, Claude can use tools from your connectors automatically, without asking for approval each time."; on Claude Mobile "Claude only searches the web and doesn't use your connectors. You won't see an error or other sign that your connectors were skipped."

### Anthropic

**Use incognito chats**  
`src-claude-incognito` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, article 12260368 |
| Link | <https://support.claude.com/en/articles/12260368-use-incognito-chats> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **9** |
| Cited in | S0.1 `#s7` ×6 · S0.1 `#s8` ×2 · S1 `#s1` |

Incognito chats are temporary conversations not saved to chat history or to memory, available on all plans, opened from the ghost icon outside a project, and not used for training; they are retained for 30 days by default, or longer under an organization's custom retention setting; on Team and Enterprise plans they are included in organizational data exports available to owners.

### Anthropic

**How can I create and manage projects?**  
`src-claude-projects` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, article 9519177 |
| Link | <https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **6** |
| Cited in | S0.1 `#s1` · S0.1 `#s2` ×4 · S0.1 `#s11` |

Projects are available to all users including Free, which can create five; a project is created from the Projects page with + New Project; Claude does not see a project's name or description; Set project instructions saves instructions that Claude uses for all the chats within the project; context is not shared across chats in a project unless it is added to project knowledge; "If you see Project coordinator, turn it off to create a classic project." (findings/P5-batch-1.md, read 2026-12-08).

### Anthropic

**Use connectors to extend Claude's capabilities**  
`src-claude-connectors` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, article 11176164 |
| Link | <https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities> |
| Published | *not applicable* |
| Last retrieved | 2026-10-27 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S0.1 `#s5` ×2 · S0.1 `#s11` · S1 `#s1` |

Connectors let Claude access a user's apps and services, retrieve data and take actions in them; Claude inherits each person's permissions from the connected service; connecting grants Claude permission to access and potentially modify data in the service; on Team and Enterprise plans an owner must enable a connector for the organization first.

### Anthropic

**Usage Policy**  
`src-anthropic-aup` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic |
| Link | <https://www.anthropic.com/legal/aup> |
| Published | 2026-12-08 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **5** |
| Cited in | S1 `#s14c` ×2 · S1 `#s15` · S4 `#s1` · S4 `#sCR` |

The High-risk Use Case Requirements as rewritten for 12 November 2026 and in the version effective 8 December 2026: finance is named (personalized recommendations on specific investment products, individual tax advice, return preparation), with two duties, review by a qualified person before the output is delivered as advice and disclosure that AI was used. A vendor contract term, not a regulation.

### Anthropic

**Claude for Financial Advisors**  
`src-claude-financial-advisors` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | claude.com |
| Link | <https://claude.com/resources/articles/claude-for-financial-advisors> |
| Published | 2026-09-14 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **5** |
| Cited in | S2 `#s12` · S3 `#sOff` · S5 `#s7` · S5 `#s6` ×2 |

What the plugin is in the vendor's words: a bundle of connectors and workflow skills installed from the plugin directory, not a model or an app; it drafts and holds notes, emails and CRM updates for approval, places no trades and gives no investment advice. The connector list changes.

### Anthropic

**Prompting best practices**  
`src-anthropic-prompting` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **6** |
| Cited in | S2 `#s9` · S2 `#s12` ×5 |

Anthropic's general prompting guide. Used for: soften emphasis written for older models; explain why instead of bare commands; a one-sentence role sets focus and tone; examples steer format, tone and structure; and the system-prompt block "Payments, account numbers, and financial records" ("Never initiate, send or release a payment, withdrawal or transfer of money yourself ... Prepare the payment request and leave the release to a person"; "The block guides Claude and doesn't enforce anything, so have a person approve each call to any tool that can move money.").

### Anthropic

**Prompting Claude Fable 5.2**  
`src-anthropic-prompting-newest` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **5** |
| Cited in | S1 `#s12` · S2 `#sDel` · S2 `#s12` ×3 |

The vendor's prompting page for its newest model; the title and link change with each release, so name the model on a page only through a FACTS chip. Used for: prefer general instructions over prescriptive steps; an instruction containing "never" is treated as absolute; stale cautions build up through memory and instruction files; most of the capability gain arrives by high effort; write the final report "for an intelligent but low-context reader"; approve specifically ("Yes, run the migration on the staging database") instead of "continue".

### Anthropic

**Claude in Chrome permissions guide**  
`src-anthropic-chrome-permissions` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, support.claude.com article 12902446 |
| Link | <https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#s5` ×2 |

The approval modes and what each checks: "Manually approve (Manual), formerly \"Ask before acting.\""; "Skip all approvals (Skip), formerly \"Act without asking.\" Claude doesn't pause to ask and nothing checks its actions automatically."; "no defense is perfect and no mode replaces your judgment." Mode names have changed once already (FACTS claude-approval-modes). The Session 2 design asks for this page as src-anthropic-permissions; this is that record.

### Anthropic

**Use Claude in Chrome safely**  
`src-anthropic-chrome-safely` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, support.claude.com article 12902428 |
| Link | <https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S2 `#s9` · S4 `#s5` ×2 |

The vendor's own account of browser-agent risk: "You remain responsible for all browser actions taken by Claude performed on your behalf."; it advises against use for "Managing financial accounts or investments"; Claude is prohibited from "Engaging in stock trading or investment transactions"; "Important: The risk is not zero."; attack success "less than 0.08% against our internal testing" (the vendor's internal figure, not an independent one); whatever is visible in a tab can be captured in screenshots.

### Anthropic

**Use Claude Cowork safely**  
`src-anthropic-cowork-safely` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, support.claude.com article 13364135 |
| Link | <https://support.claude.com/en/articles/13364135-use-claude-cowork-safely> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **5** |
| Cited in | S0.1 `#s5` · S4 `#s5` ×3 · S4 `#sCR` |

The vendor's definition of when prompt injection can succeed: "two things must be true at the same time: Claude can read information outside your trusted boundary, and can perform actions that could compromise the user."; "Avoid granting access to local files with sensitive information, like financial documents."; "Connector tools you've set to \"Always allow\" aren't screened, unless the connector marks the tool as destructive."

### Anthropic

**Skill authoring best practices**  
`src-anthropic-skills-best-practices` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Platform Docs |
| Link | <https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **3** |
| Cited in | S5 `#sE2` ×3 |

How the vendor says to build and test a skill: "Create evaluations BEFORE writing extensive documentation."; build three scenarios, run them, compare against a baseline, refine; "Test your Skill with all the models you plan to use it with."

### Anthropic

**Donating Agent Skills to the Agentic AI Foundation**  
`src-agent-skills-aaif` · evidence

| | |
|---|---|
| Author | Anthropic |
| Publisher | Anthropic |
| Link | <https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation> |
| Published | 2026-10-22 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S5 `#sLib` ×2 · S5 `#sE5` |

Agent Skills became an open standard under the Linux Foundation's Agentic AI Foundation, the same home as MCP; the post's definition of a skill and its count of adopting platforms are quoted in FACTS agent-skills-standard.

### Anthropic

**One Plugins page in Claude**  
`src-claude-plugins-page` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | claude.com changelog |
| Link | <https://claude.com/changelog/plugins-page> |
| Published | 2026-11-20 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S0.1 `#s5` · S0.1 `#s6` |

The click path changed: "One Plugins page now replaces the separate Skills, Connectors, and Plugins tabs, and Customize in the sidebar becomes Plugins." Free, Pro, Max and Ultra from 20 November 2026; Team from 30 November 2026; Enterprise to follow. A learner on a plan not yet moved still sees the old tabs.

### Anthropic

**What are projects?**  
`src-claude-projects-what` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, support.claude.com article 9517075 |
| Link | <https://support.claude.com/en/articles/9517075-what-are-projects> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S0.1 `#s2` ×2 |

"Note: A new version of projects is now available in beta, rolling out in stages. We've started moving existing projects for some Pro, Max, and Ultra users to the new version."; "In the new version, a project is one conversation". Still stated for the classic version: "Projects are available to all users, including those with free Claude accounts. Free users can create a maximum of five projects."

### Anthropic

**Use Personal Finance in Claude**  
`src-claude-personal-finance` · evidence · **moving target**

| | |
|---|---|
| Author | Anthropic |
| Publisher | Claude Help Center, support.claude.com article 18185620 |
| Link | <https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S5 `#s6` ×2 |

A consumer feature, in beta on Pro, Max and Ultra in the US only, that links a person's bank, card, loan and investment accounts read-only through Plaid. It is not on Team or Enterprise, so it is what a client may bring to a meeting, not an adviser tool. Quotations in FACTS claude-personal-finance.

### Anthropic (Moran, H., & Ryan, C.)

**Prompting 101, Code w/ Claude (video, about 25 minutes)**  
`src-anthropic-prompting-101` · assigned_reading · **moving target**

| | |
|---|---|
| Author | Anthropic (Moran, H., & Ryan, C.) |
| Publisher | YouTube |
| Link | <https://www.youtube.com/watch?v=ysPbXH0LpIE> |
| Published | 2025-07-31 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S1 `#s15` |

Assigned optional video for Session 2 (watch before class): prompt structure as Anthropic teaches it.

### Anthropic (the page credits "Erik S. and Barry Zhang")

**Building effective agents**  
`src-anthropic-agents` · evidence

| | |
|---|---|
| Author | Anthropic (the page credits "Erik S. and Barry Zhang") |
| Publisher | Anthropic Engineering |
| Link | <https://www.anthropic.com/research/building-effective-agents> |
| Published | 2024-12-19 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S4 `#sWS` · S4 `#sCR` ×2 |

Agents "are typically just LLMs using tools based on environmental feedback in a loop". The phrases "gather context, take action, verify work, repeat" and "agentic loop" are not on this page.

### Arena

**Text leaderboard**  
`src-arena-board` · evidence · **moving target**

| | |
|---|---|
| Author | Arena |
| Publisher | arena.ai |
| Link | <https://arena.ai/leaderboard/chat/text> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S1 `#s10` ×2 |

What Arena measures, human pairwise preference votes converted to a Bradley-Terry (Elo-style) score, and the top of its text leaderboard as dated 22 November 2026.

### Arena

**LMArena is now Arena**  
`src-arena-rename` · evidence

| | |
|---|---|
| Author | Arena |
| Publisher | arena.ai |
| Link | <https://arena.ai/blog/lmarena-is-now-arena> |
| Published | 2026-01-28 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S1 `#s10` |

The leaderboard formerly called LMArena, and before that Chatbot Arena, has been Arena, at arena.ai, since 28 January 2026.

### Arman, D.

**Writing an effective AI prompt for an audit**  
`src-joa-prompt` · assigned_reading

| | |
|---|---|
| Author | Arman, D. |
| Publisher | Journal of Accountancy, A&A Focus newsletter (AICPA) |
| Link | <https://www.journalofaccountancy.com/newsletters/a-a-focus/writing-an-effective-ai-prompt-for-an-audit/> |
| Published | 2025-11-17 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S4 `#s7` ×2 |

The assigned reading for §04, from the Journal of Accountancy's A&A Focus series on AI in audit work. Its content is not characterised anywhere in the lesson.

### artefact2

**LLM sampling visualiser**  
`src-sampling` · evidence

| | |
|---|---|
| Author | artefact2 |
| Publisher | GitHub Pages |
| Link | <https://artefact2.github.io/llm-sampling/> |
| Published | 2024-07 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S1 `#s8` |

The nine sampler controls and their interaction. Behaviour reimplemented in Appendix A6, not embedded; no code or asset is loaded from it.

### Artificial Analysis

**Artificial Analysis Intelligence Index and cost-per-task figures**  
`src-aa` · evidence · **moving target**

| | |
|---|---|
| Author | Artificial Analysis |
| Publisher | Artificial Analysis |
| Link | <https://artificialanalysis.ai/models> |
| Published | *not applicable* |
| Last retrieved | 2026-08-13 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S4 `#sWS` |

A live leaderboard of capability index scores and cost per index task. Every figure drawn from it is a moving target and none of them is stable between terms.

### Artificial Analysis

**Language model leaderboard, Intelligence Index**  
`src-aa-leaderboard` · evidence · **moving target**

| | |
|---|---|
| Author | Artificial Analysis |
| Publisher | Artificial Analysis |
| Link | <https://artificialanalysis.ai/leaderboards/models> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **7** |
| Cited in | S1 `#s10` ×4 · S1 `#s12` · S2 `#s5` ×2 |

The current Intelligence Index scores of the leading models at a stated effort setting. A live leaderboard: every figure drawn from it is a moving target.

### Artificial Analysis

**Intelligence Index methodology**  
`src-aa-index` · evidence · **moving target**

| | |
|---|---|
| Author | Artificial Analysis |
| Publisher | Artificial Analysis |
| Link | <https://artificialanalysis.ai/methodology/intelligence-benchmarking> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S1 `#s10` |

What the Intelligence Index measures: a weighted average of 9 evaluations in four categories, scaled 0 to 100, at version 5.0.2.

### Becker, J., Rush, N., Barnes, E., & Rein, D. (METR)

**Measuring the impact of early-2025 AI on experienced open-source developer productivity**  
`src-metr-2025` · evidence

| | |
|---|---|
| Author | Becker, J., Rush, N., Barnes, E., & Rein, D. (METR) |
| Publisher | METR, blog |
| Link | <https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/> |
| Published | 2025-07-10 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S5 `#s5` ×3 |

A randomised trial with 16 experienced open-source developers, each years into the repository they worked on, on 246 real tasks from those repositories (bug fixes, features, refactors), each task randomly assigned to AI allowed or not (mainly Cursor Pro with Claude 3.5 and 3.7 Sonnet, early 2025). With AI the tasks took 19% longer. Before the study the developers expected to be 24% faster; afterwards they believed they had been about 20% faster. The perception gap, not the coding, is what the page teaches. The authors' own caveat, on the page since February 2026: "We believe these historical results no longer reflect the current impact of AI models on open-source developer productivity." The follow-up of 24 February 2026 reports, for developers from the first study who took part again, "a speedup of -18% with a confidence interval between -38% and +9%", and for newly recruited developers -4% (between -15% and +9%), and says the newer data give "an unreliable signal" because of selection effects.

### Bouman, A.

**Meta AI's discover feed is full of revealing personal info: here's how to protect your privacy**  
`src-meta-feed` · evidence

| | |
|---|---|
| Author | Bouman, A. |
| Publisher | Tom's Guide |
| Link | <https://www.tomsguide.com/computing/online-security/meta-ais-discover-feed-is-full-of-revealing-personal-info-heres-how-to-protect-your-privacy> |
| Published | 2025-06-13 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S4 `#s3` · S4 `#sCR` |

The Meta AI app's Discover feed showed conversations people had shared with a Share button, many of them plainly private (medical, legal, financial, tied to real names), with little warning that sharing meant publishing. The lesson uses it as the "uncovered features" leak: a feature nobody's policy covered.

### Brewster, T.

**Fraudsters cloned company director's voice in $35 million heist, police find**  
`src-uae-voice` · evidence

| | |
|---|---|
| Author | Brewster, T. |
| Publisher | Forbes |
| Link | <https://www.forbes.com/sites/thomasbrewster/2021/10/14/huge-bank-fraud-uses-deep-fake-voice-tech-to-steal-millions/> |
| Published | 2021-10-14 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#sDF` · S4 `#sCR` |

In early 2020 a branch manager of a Japanese company in Hong Kong received a call from a voice he recognised as the director of his parent business; criminals had "cloned the voice of a company director in the U.A.E. to steal as much as $35 million", backed by emails from the director and a hired lawyer about an acquisition; the figure is an upper bound from a court document in which the UAE sought US investigators' help.

### Brynjolfsson, E., Li, D., & Raymond, L.

**Generative AI at work**  
`src-brynjolfsson` · evidence

| | |
|---|---|
| Author | Brynjolfsson, E., Li, D., & Raymond, L. |
| Publisher | NBER Working Paper 31161, April 2023. Published, with a revised sample, as The Quarterly Journal of Economics 140(2), 889 to 942, 2025; doi 10.1093/qje/qjae044 |
| Link | <https://www.nber.org/papers/w31161> |
| Published | 2023 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S5 `#s5` ×2 |

5,179 customer-support agents doing live text-chat support for a Fortune 500 software firm's small-business customers, with a generative-AI assistant that suggested replies and documentation links (which the agent could use or ignore) rolled out in stages. Issues resolved per hour rose 14% on average, 34% for the least experienced and least skilled agents, with little measurable effect on the most experienced; the authors read the tool as spreading the practices of the best workers. A support-centre trial, stated as such on the page.

### Carnduff, B.

**Ways advisors can optimize for AI search (AI SEO)**  
`src-kitces-aisearch` · evidence

| | |
|---|---|
| Author | Carnduff, B. |
| Publisher | Kitces.com, Nerd's Eye View |
| Link | <https://www.kitces.com/blog/artificial-intelligence-ai-search-engine-optimization-seo-financial-advisor-marketing-content-strategy/> |
| Published | 2025-11-17 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S5 `#s6` ×2 |

A guest post on how advisers can be found through AI search tools. The page carries one recommendation from it: establish a who-what-where (name and firm, niche or specialty, location or service area) and repeat it consistently across platforms, because models and search engines rely on recognisable, repeated patterns.

### CFP Board

**Generative AI Ethics Guide: A Checklist for Upholding the Code and Standards**  
`src-cfp-genai` · assigned_reading

| | |
|---|---|
| Author | CFP Board |
| Publisher | Certified Financial Planner Board of Standards, Inc. |
| Link | <https://www.cfp.net/ethics/compliance-resources/2025/02/generative-ai-ethics-guide> |
| Published | 2025-02-25 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **7** |
| Cited in | case-4 `#built` · case-4 `#next` · S3 `#s16` · S4 `#s1` ×2 · S4 `#sAnon` ×2 |

A checklist for CFP professionals using generative AI: safeguard confidentiality, including using pseudonyms and anonymisation to remove confidential information before uploading; verify the accuracy of output; confirm the platform stores output in compliance with recordkeeping rules; confirm the vendor commits to notice of data breaches; and keep professional judgment with the professional.

### CFP Board

**Code of Ethics and Standards of Conduct**  
`src-cfp-code` · evidence

| | |
|---|---|
| Author | CFP Board |
| Publisher | Certified Financial Planner Board of Standards, Inc. |
| Link | <https://www.cfp.net/ethics/code-of-ethics-and-standards-of-conduct> |
| Published | 2019-10-01 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S3 `#s12` · S4 `#s4` ×2 |

Standard A.14, Duties When Selecting, Using, and Recommending Technology: a CFP professional must exercise reasonable care and judgment when selecting, using or recommending technology in providing professional services. Standard A.9, Confidentiality and Privacy.

### CFP Board

**Principal Knowledge Topics**  
`src-cfp-psychology` · evidence

| | |
|---|---|
| Author | CFP Board |
| Publisher | CFP Board, published March 2021 (PDF, 7 pages); the change was reported by Longo, T., Financial Advisor, 30 March 2021, carried on cfp.net In the News |
| Link | <https://www.cfp.net/-/media/files/cfp-board/cfp-certification/2021-practice-analysis/2021-principal-knowledge-topics.pdf> |
| Published | 2021-03 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S5 `#s7` ×2 · S5 `#sE5` |

"The following Principal Knowledge Topics are based on the results of CFP Board's 2021 Practice Analysis Study. The Principal Knowledge Domains will serve as the blueprint for the March 2022 CFP® Certification Examination and subsequent administrations of the exam." Domain H, the last of eight, is "Psychology of Financial Planning (7%)": client and planner attitudes, values, biases; behavioral finance; sources of money conflict; principles of counseling; general principles of effective communication; crisis events with severe consequences.

### Charlotin, D.

**AI Hallucination Cases database**  
`src-charlotin` · evidence · **moving target**

| | |
|---|---|
| Author | Charlotin, D. |
| Publisher | Damien Charlotin |
| Link | <https://www.damiencharlotin.com/hallucinations/> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S2 `#s10` |

A running count of court cases in which fabricated citations were filed. Cumulative counts as reported through a secondary tracker; the number only ever rises.

### Claude Help Center

**Retrieval augmented generation (RAG) for projects; What are projects?**  
`src-claude-projects-rag` · assigned_reading · **moving target**

| | |
|---|---|
| Author | Claude Help Center |
| Publisher | support.claude.com |
| Link | <https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S2 `#s12` |

Assigned reading for Session 3: how project knowledge is retrieved once it exceeds the context window, the product behind the retrieval sections.

### Colorado Department of Law, Office of the Attorney General

**Artificial Intelligence (the Colorado Attorney General's page on Senate Bill 26-189 and its rules)**  
`src-colorado-ag-ai` · evidence · **moving target**

| | |
|---|---|
| Author | Colorado Department of Law, Office of the Attorney General |
| Publisher | Colorado Attorney General |
| Link | <https://coag.gov/ai/> |
| Published | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#sCR` |

The attorney general's own summary of the act and of where its rules stand: "Senate Bill 26-189 was signed into law May 2026 and repeals and reenacts those provisions with new requirements regarding the use of automated decision-making technology in consequential decisions."; "This new law and its provisions go into effect January 1, 2027."; it "creates certain requirements for both developers of ADMT that is used to materially influence a consequential decision and deployers who use ADMT."; "On November 19, 2026, the Department adopted the ADMT & Chatbot Safety Act Rules"; the rules "will become final twenty days after publication" following an Attorney General Opinion, so as read they were adopted and not yet final. The page does not say whether an investment adviser's use of a tool makes it a deployer.

### Colorado General Assembly

**Senate Bill 26-189, Automated Decision-Making Technology (Session Laws of Colorado 2026, chapter 131)**  
`src-colorado-sb26-189` · authority

| | |
|---|---|
| Author | Colorado General Assembly |
| Publisher | Colorado General Assembly |
| Link | <https://leg.colorado.gov/bills/sb26-189> |
| Published | 2026-05-14 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#s1` · S4 `#sCR` |

The signed act. Section 5: the act takes effect 1 January 2027, except the rulemaking subsections and housekeeping sections, which took effect on passage; it applies to consequential decisions made on or after 1 January 2027. The bill page's "Effective Date 05/14/2026" is the date of the on-passage sections, not of the duties. Quotation in FACTS colorado-sb26-189. Whether the act reaches an adviser's use is a legal characterization the instructor verifies (PEDAGOGY 1.3).

### Dahl, M., Magesh, V., Suzgun, M., & Ho, D. E.

**Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models**  
`src-dahl-fictions` · evidence

| | |
|---|---|
| Author | Dahl, M., Magesh, V., Suzgun, M., & Ho, D. E. |
| Publisher | Journal of Legal Analysis, 16(1), 64-93 |
| Link | <https://academic.oup.com/jla/article/16/1/64/7699227> |
| Published | 2024 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S2 `#s10` ×2 |

General-purpose models over more than 800,000 verifiable legal questions, 58-88% hallucination; GPT-4 58%, GPT-3.5 69%, Llama 2 88%. Those three model names are a HISTORICAL FIXTURE: the finding is about those models and updating them to current names would falsify it.

### Dakan, R., Feller, J., & Anthropic

**AI Fluency: Framework and foundations**  
`src-anthropic-fluency` · assigned_reading

| | |
|---|---|
| Author | Dakan, R., Feller, J., & Anthropic |
| Publisher | Anthropic Academy |
| Link | <https://academy.claude.com/courses/ai-fluency-framework-foundations> |
| Published | 2025 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S1 `#s15` |

The Delegation, Description, Discernment, Diligence framing. Assigned reading; no page claim rests on it.

### Daly, B., Director, Division of Investment Management

**Artificial Intelligence and the Future of Investment Management**  
`src-daly` · evidence

| | |
|---|---|
| Author | Daly, B., Director, Division of Investment Management |
| Publisher | SEC (speech delivered at the ICI Winter Board Meeting) |
| Link | <https://www.sec.gov/newsroom/speeches-statements/daly-020326-artificial-intelligence-future-investment-management-remarks-investment-company-institute-ici-winter> |
| Published | 2026-02-03 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S4 `#s1` ×2 · S4 `#s9` |

NARROW. Speaking of a hypothetical "fund- or adviser-provided AI agent" that answers investors' questions, the Director says "Yes, there are liability questions." and "Yes, there are also regulatory questions: Would the model be considered marketing?" "Would it require registration as an investment adviser?" "How would we supervise it?" "These are real questions." He also says "These are not insurmountable challenges." and calls the speech "a request for engagement"; no comment period is opened. The supervision question is the regulator's ("we"), not a statement about a firm's supervision. The words "responsible" and "responsibility" do not occur. It says NOTHING about watermarking, SynthID, benchmark scores or model token counts. Scope corrected 2026-12-09 from findings/P5-batch-2.md (page read 2026-12-07).

### Dell'Acqua, F., McFowland III, E., Mollick, E., Lifshitz-Assaf, H., Kellogg, K., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K.

**Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality**  
`src-dellacqua` · evidence

| | |
|---|---|
| Author | Dell'Acqua, F., McFowland III, E., Mollick, E., Lifshitz-Assaf, H., Kellogg, K., Rajendran, S., Krayer, L., Candelon, F., & Lakhani, K. |
| Publisher | Harvard Business School Working Paper 24-013, September 2023; SSRN 4573321; published in Organization Science, March to April 2026 issue |
| Link | <https://www.hbs.edu/faculty/Pages/item.aspx?num=64700> |
| Published | 2023-09 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **4** |
| Cited in | S5 `#s5` ×3 · S5 `#sE5` |

758 Boston Consulting Group consultants, about 7% of the firm's individual contributors, randomised to no AI, GPT-4, or GPT-4 with a prompting overview, on 18 realistic consulting tasks. The 18 inside-the-frontier tasks were built around a new footwear product (idea generation, market segmentation, a memo, marketing copy); the outside-the-frontier task was a brand recommendation that required interview notes and a spreadsheet to be read together. Inside the model's capability frontier the AI group completed 12.2% more tasks, 25.1% faster, at more than 40% higher rated quality, with below-average consultants gaining 43% in quality and above-average 17%. On a task chosen to be outside the frontier, the abstract says subjects using AI were "19% less likely to produce correct solutions compared with those without AI". The jagged-frontier framing: tasks that look alike to a person can sit on opposite sides of what the model can do.

### Department of the Treasury, Internal Revenue Service

**Required Minimum Distributions, T.D. 10001, 89 FR 58886 (final regulations under IRC § 401(a)(9))**  
`src-td10001` · authority

| | |
|---|---|
| Author | Department of the Treasury, Internal Revenue Service |
| Publisher | Federal Register |
| Link | <https://www.govinfo.gov/content/pkg/FR-2024-07-19/html/2024-14542.htm> |
| Published | 2024-07-19 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **10** |
| Cited in | case-2 `#brief` · case-2 `#deliverable` ×3 · case-2 `#built` ×2 · case-2 `#next` · S2 `#s6b` · S2 `#s12` ×2 |

The 2024 final regulations on required minimum distributions, Treas. Reg. §§ 1.401(a)(9)-1 to -9; named as a citation inside the session-2 citation-triage items.

### European Parliament and Council

**Regulation (EU) 2024/1689 (the Artificial Intelligence Act), Article 50, transparency obligations**  
`src-eu-ai-act` · authority

| | |
|---|---|
| Author | European Parliament and Council |
| Publisher | Official Journal of the European Union, EUR-Lex |
| Link | <https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng> |
| Published | 2024-07-12 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#sW1` ×2 |

Providers of AI systems that generate synthetic audio, image, video or text must ensure the output is marked in a machine-readable format and detectable as artificially generated; deployers of deepfakes must disclose them; the obligations apply from 2 August 2026, with providers of systems already on the market before that date given until 2 December 2026 to comply with Article 50(2) (Article 111(4), added by Regulation (EU) 2026/1744), and bind providers placing systems on the EU market and deployers in the EU.

### Executive Office of the President

**Executive Order 14434: Inaugurating the Era of Super Intelligence**  
`src-eo-14434` · evidence

| | |
|---|---|
| Author | Executive Office of the President |
| Publisher | The White House, Presidential Actions |
| Link | <https://www.whitehouse.gov/presidential-actions/2026/09/inaugurating-the-era-of-super-intelligence/> |
| Published | 2026-09-29 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#s1` ×2 |

The order that tells executive departments and agencies to write Super Intelligence and SI where they wrote Artificial Intelligence and AI, in non-statutory documents, and that defines the new term as what the statute already calls artificial intelligence. A legislative definition was due within 60 days and may change the meaning.

### Federal Bureau of Investigation

**Cryptocurrency and AI scams bilk Americans of billions: 2025 Internet Crime Report**  
`src-fbi-ic3-2025` · evidence

| | |
|---|---|
| Author | Federal Bureau of Investigation |
| Publisher | FBI, Internet Crime Complaint Center |
| Link | <https://www.fbi.gov/news/press-releases/cryptocurrency-and-ai-scams-bilk-americans-of-billions> |
| Published | 2026-04-06 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S4 `#sDF` ×2 · S4 `#sCR` |

For 2025: 1,008,597 complaints and $20.877 billion in reported losses (the release says "nearly $21 billion"); business email compromise $3.05 billion from 24,768 complaints; the AI section "accounts for 22,364 complaints, costing Americans nearly $893 million." Neither the release nor the report calls the AI figure an undercount or a floor.

### Figueroa, M.

**Phishing for Gemini**  
`src-0din-gemini` · evidence

| | |
|---|---|
| Author | Figueroa, M. |
| Publisher | Mozilla 0Din |
| Link | <https://0din.ai/blog/phishing-for-gemini> |
| Published | 2025-07-10 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#sCR` |

An email styled with HTML and CSS to set the font size to zero and the colour to white carried an instruction that Gemini for Workspace followed when the recipient asked it to summarise the email.

### Financial Industry Regulatory Authority

**Regulatory Notice 24-09**  
`src-finra2409` · evidence

| | |
|---|---|
| Author | Financial Industry Regulatory Authority |
| Publisher | FINRA |
| Link | <https://www.finra.org/rules-guidance/notices/24-09> |
| Published | 2024-06-27 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **8** |
| Cited in | S1 `#s14` ×2 · S1 `#s14c` · S4 `#s1` ×2 · S4 `#s7` · S4 `#sCR` ×2 |

FINRA's position that existing rules reach generative AI and that supervision is not suspended by the technology. Creates no new obligations.

### Financial Industry Regulatory Authority

**Regulatory Notice 26-14: FINRA requests comment on proposed changes to modernize Rule 2210 (Communications with the Public)**  
`src-finra2614` · evidence

| | |
|---|---|
| Author | Financial Industry Regulatory Authority |
| Publisher | FINRA |
| Link | <https://www.finra.org/rules-guidance/notices/26-14> |
| Published | 2026-07-09 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S3 `#sPol` · S4 `#s1` |

FINRA's July 2026 request for comment on modernising Rule 2210. A proposal, creating no obligation; it restates that members are responsible for their communications whether a human or AI generated them.

### Financial Industry Regulatory Authority

**Regulatory Notice 25-07 (request for comment, 14 April 2025)**  
`src-finra2507` · evidence · **moving target**

| | |
|---|---|
| Author | Financial Industry Regulatory Authority |
| Publisher | FINRA |
| Link | <https://www.finra.org/rules-guidance/notices/25-07> |
| Published | 2025-04-14 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S3 `#sPol` ×2 |

FINRA's April 2025 request for comment, which asks members about recordkeeping for AI-generated communications and names AI-generated transcripts and summaries of meetings. A question, not an answer: FINRA had published no rule or guidance settling it in its notices index through Notice 26-25 (30 November 2026).

### Financial Industry Regulatory Authority

**Regulatory Notice 24-10: FINRA reminds members that recording of calls with FINRA staff is not permitted**  
`src-finra2410` · authority

| | |
|---|---|
| Author | Financial Industry Regulatory Authority |
| Publisher | FINRA |
| Link | <https://www.finra.org/rules-guidance/notices/24-10> |
| Published | 2024-07-30 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S3 `#s12` |

Recording conversations with FINRA staff.

### Financial Industry Regulatory Authority

**2026 FINRA Annual Regulatory Oversight Report**  
`src-finra2026` · assigned_reading

| | |
|---|---|
| Author | Financial Industry Regulatory Authority |
| Publisher | FINRA |
| Link | <https://www.finra.org/rules-guidance/guidance/reports/2026-finra-annual-regulatory-oversight-report> |
| Published | 2025-12-09 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S3 `#s16` · S4 `#s7` ×2 |

FINRA's first standalone generative-AI section: things firms "may want to consider" (enterprise-level supervisory processes; testing for accuracy and bias; cybersecurity and threat-actor use; monitoring that "may include storing prompt and output logs") and, for AI agents that take action, things firms "may wish to consider" (including "how to track agent actions and decisions"). The report says it creates no new legal or regulatory requirement.

### Financial Industry Regulatory Authority

**Understanding Generative AI and Prompt Injection Fundamentals**  
`src-finra-inj` · evidence

| | |
|---|---|
| Author | Financial Industry Regulatory Authority |
| Publisher | FINRA |
| Link | <https://www.finra.org/rules-guidance/key-topics/artificial-intelligence/understanding-generative-ai-and-prompt-injection-fundamentals> |
| Published | 2026-03-06 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S4 `#s5` ×2 · S4 `#sDF` · S4 `#sCR` |

A self-regulatory organisation publishing a standalone primer on an attack technique, which is the evidence for the claim that prompt injection has left the research literature.

### Financial Industry Regulatory Authority

**Cybersecurity Alert: Salesloft Drift AI Supply Chain Attack**  
`src-drift` · evidence

| | |
|---|---|
| Author | Financial Industry Regulatory Authority |
| Publisher | FINRA |
| Link | <https://www.finra.org/rules-guidance/guidance/salesloft-drift-AI-supply-chain-attack> |
| Published | 2025-09-10 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#sCR` |

"In August 2025, Salesloft experienced a supply chain breach through its Drift chatbot integration that impacted more than 700 organizations." "Threat actors stole OAuth authentication tokens that allowed them to impersonate the trusted Drift application"; "the threat actors bypassed traditional multi-factor authentication"; unauthorized access "between Aug. 8, 2025, and Aug. 18, 2025". The alert gives no token-revocation date and prints no publication date.

### Financial Industry Regulatory Authority

**FINRA Rule 4511, General Requirements, and Exchange Act Rule 17a-4**  
`src-finra-4511` · authority

| | |
|---|---|
| Author | Financial Industry Regulatory Authority |
| Publisher | FINRA Rulebook |
| Link | <https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol4/pdf/CFR-2024-title17-vol4-sec240-17a-4.pdf> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#s7` |

Members must make and preserve books and records under FINRA rules, the Exchange Act and its rules, in a format consistent with Exchange Act Rule 17a-4; records with no stated period are kept at least six years; correspondence under Rule 17a-4(b)(4) for three years, the first two in an easily accessible place.

### Financial Industry Regulatory Authority

**2027 FINRA Annual Regulatory Oversight Report: Artificial Intelligence, continuing and emerging trends**  
`src-finra2027` · evidence

| | |
|---|---|
| Author | Financial Industry Regulatory Authority |
| Publisher | FINRA |
| Link | <https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai> |
| Published | 2026-12-07 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **15** |
| Cited in | S1 `#s14` ×2 · S1 `#s15` · S3 `#sPol` ×2 · S4 `#s1` · S4 `#s7` ×2 · S4 `#sAud` ×2 · S4 `#s5` ×2 · S4 `#s9` · S4 `#sCR` ×2 |

The AI topic of FINRA's 2027 report: a quarter of member firms report using generative AI; effective practices for privacy, hallucination, vendor AI and AI agents; Notice 24-09 listed as a current resource. FINRA regulates broker-dealers, so for an RIA-only adviser this is a practice reference.

### Google

**Prompting guide 101: A quick-start handbook for effective prompts**  
`src-google-ptcf` · evidence

| | |
|---|---|
| Author | Google |
| Publisher | Google |
| Link | <https://web.archive.org/web/20260120054653/https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf> |
| Published | 2024-10 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **5** |
| Cited in | S2 `#s0` · S2 `#s6` · S5 `#s0` · S5 `#s2` ×2 |

The Persona-Task-Context-Format framework that session-2 Appendix B1 teaches and §02 scores against.

### Google

**SynthID: Tools for watermarking and detecting LLM-generated Text**  
`src-synthid-text` · evidence · **moving target**

| | |
|---|---|
| Author | Google |
| Publisher | Google (Responsible Generative AI Toolkit) |
| Link | <https://web.archive.org/web/20251228175004/https://ai.google.dev/responsible/docs/safeguards/synthid> |
| Published | 2025-04-09 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **5** |
| Cited in | S4 `#sW1` ×2 · S4 `#sW2` ×3 |

TEXT WATERMARKING ONLY. The boundary is load-bearing, because the sibling record `src-synthid` is cited for image, video and audio claims that this page does not reach. What it substantiates, and nothing outside this list: detection is probabilistic and returns watermarked, not watermarked, or uncertain, against two tunable thresholds; the signal survives cropping, changing a few words, and mild paraphrase; detector confidence is greatly reduced by thorough rewriting or by translation; watermarking is less effective on factual responses, because there is less opportunity to augment generation without decreasing accuracy; detector exposure is a three-way deployer choice between fully-private, semi-private and public; the scheme is not designed to stop motivated adversaries; and the underlying technical description is Dathathri et al., Scalable watermarking for identifying large language model outputs, Nature 634:818-823 (2024), https://www.nature.com/articles/s41586-024-08025-4. IT SUBSTANTIATES NO ADOPTION FIGURE AND NO MARKET-SHARE CLAIM, which is the fact that keeps session-4's scale paragraph open rather than closing it.

### Google

**Gemini Apps Privacy Hub**  
`src-gemini-privacy` · evidence · **moving target**

| | |
|---|---|
| Author | Google |
| Publisher | Gemini Apps Help, answer 13594961 |
| Link | <https://support.google.com/gemini/answer/13594961> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **6** |
| Cited in | case-4 `#next` · S4 `#s3` ×4 · S4 `#sCR` |

The control is named "Gemini History". Help answer 13278892: "If you're 18 or over, History is on by default." and "Gemini history older than 18 months is auto-deleted by default."; the hub: "You can change your auto-delete setting in Gemini History from the default of 18 months to 3 months, 36 months, or indefinite." With History off: "future chats will still be saved for around 2 months". "If History is off and you don't submit feedback, Google also does not use your future chats to train generative AI models." Reviewed chats "are retained for up to three years". The hub warns: "Please don't enter confidential information that you wouldn't want a reviewer to see or Google to use to improve our services".

### Google

**Generative AI in Google Workspace Privacy Hub**  
`src-gemini-workspace` · evidence · **moving target**

| | |
|---|---|
| Author | Google |
| Publisher | Google Workspace Help, answer 15706919 |
| Link | <https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | case-4 `#next` · S4 `#s3` ×2 |

"Your content is not human reviewed or otherwise used for Generative AI model training outside your domain without permission."; "Workspace does not use customer data for training models without customer's prior permission or instruction."; "User prompts are considered customer data under the Cloud Data Processing Addendum."

### Google

**Gemini subscriptions**  
`src-gemini-plans` · evidence · **moving target**

| | |
|---|---|
| Author | Google |
| Publisher | gemini.google |
| Link | <https://gemini.google/subscriptions/> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | case-4 `#next` · S1 `#s10` |

Google AI consumer plan prices: Google AI Plus $4.99, Google AI Pro $19.99, Google AI Ultra $99.99 (5x) or $199.99 (20x) a month. Training and retention terms for these plans are not in the register.

### Google

**Gemini API Additional Terms of Service**  
`src-gemini-api-terms` · evidence · **moving target**

| | |
|---|---|
| Author | Google |
| Publisher | Google AI for Developers, ai.google.dev |
| Link | <https://ai.google.dev/gemini-api/terms> |
| Published | *not applicable* |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S4 `#(footer)` |

On the unpaid services (Google AI Studio and the free API quota), Google uses submitted content and generated responses "to provide, improve, and develop Google products and services and machine learning technologies", and "human reviewers may read, annotate, and process your API input and output"; on the paid services, prompts and responses are not used to improve products.

### Google

**Rate limits**  
`src-gemini-ratelimits` · evidence · **moving target**

| | |
|---|---|
| Author | Google |
| Publisher | Google AI for Developers, ai.google.dev |
| Link | <https://ai.google.dev/gemini-api/docs/rate-limits> |
| Published | *not applicable* |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | L |
| **Total references** | **1** |
| Cited in | S4 `#(footer)` |

The free tier's request limits are small, were cut in December 2025, and are now set per project; the only reliable figure is the one in your own AI Studio console.

### Google

**Gemini models**  
`src-gemini-models` · evidence · **moving target**

| | |
|---|---|
| Author | Google |
| Publisher | Google AI for Developers |
| Link | <https://ai.google.dev/gemini-api/docs/models> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S1 `#s10` |

The Gemini 4 model names and ids, and the deprecation of Gemini 4 Argon effective 15 December 2026.

### Google DeepMind

**SynthID**  
`src-synthid` · evidence · **moving target**

| | |
|---|---|
| Author | Google DeepMind |
| Publisher | Google DeepMind |
| Link | <https://deepmind.google/models/synthid/> |
| Published | **[UNVERIFIED, needs source]** |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **5** |
| Cited in | S4 `#sW1` ×2 · S4 `#sCR` ×3 |

Read in full 2026-12-08: "SynthID embeds digital watermarks directly into AI-generated images, audio, text or video."; for images and video, "an invisible digital watermark", "designed to stand up to modifications like cropping, adding filters, changing frame rates, or lossy compression"; audio from Lyria and NotebookLM; text "generated by the Gemini app and web experience"; "Gemini, Search and Chrome will check for a SynthID watermark, and let you know if it finds one." The page does not mention pixels, screenshots, tournament sampling, Imagen or a frequency-domain method.

### Google Threat Intelligence Group

**GTIG AI Threat Tracker: Advances in threat actor usage of AI tools**  
`src-gtig-ai` · evidence

| | |
|---|---|
| Author | Google Threat Intelligence Group |
| Publisher | Google |
| Link | <https://cloud.google.com/blog/topics/threat-intelligence/threat-actor-usage-of-ai-tools> |
| Published | 2025-11-05 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S4 `#sDF` · S4 `#sCR` |

PROMPTFLUX, a VBScript dropper that called the Gemini API to request obfuscated rewrites of its own source code, described as experimental and not yet able to do real damage; PROMPTSTEAL, which generated commands through a hosted model; and the report's statement that, for the first time, malware families used large language models during execution. Google disabled the associated API access.

### Henry-Moreland, B.

**The Latest in Financial AdvisorTech, AdvisorTech columns, August 2026 and November 2025**  
`src-kitces-advisortech` · background · **moving target**

| | |
|---|---|
| Author | Henry-Moreland, B. |
| Publisher | Kitces.com |
| Link | <https://www.kitces.com/blog/the-latest-in-financial-advisortech-august-2026-ycharts-zephyr-hadrius-greenboard-feathery/> |
| Published | 2026-08-03 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **4** |
| Cited in | S3 `#s10` ×2 · S3 `#s11` ×2 |

Note-taker adoption shares and category consolidation.

### IBM

**IBM study: one in four malicious breaches are AI-enabled, costing companies $6 million on average**  
`src-ibm-breach-2026` · evidence · **moving target**

| | |
|---|---|
| Author | IBM |
| Publisher | IBM Newsroom |
| Link | <https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average> |
| Published | 2026-07-29 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#sCR` |

IBM's release on the Cost of a Data Breach Report 2026: 602 organisations, breaches March 2025 to February 2026; global average breach cost $4.99 million; one in four malicious breaches AI-enabled, up 56%, at $6 million on average; financial services breaches $6.3 million on average. The release does not carry a US average or a shadow-AI share; those are in the full report, which was not read.

### Illinois Department of Revenue

**Publication 120, Retirement Income**  
`src-idor-pub120` · authority

| | |
|---|---|
| Author | Illinois Department of Revenue |
| Publisher | Illinois Department of Revenue |
| Link | <https://tax.illinois.gov/research/publications/pubs/retirement-income.html> |
| Published | 2025-12 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | case-2 `#deliverable` · case-2 `#next` |

Which retirement income Illinois subtracts, by the Department's own description.

### Illinois General Assembly

**Personal Information Protection Act, 815 ILCS 530/10**  
`src-il-pipa` · authority

| | |
|---|---|
| Author | Illinois General Assembly |
| Publisher | Illinois Compiled Statutes |
| Link | <https://www.ilga.gov/Documents/legislation/ilcs/documents/081505300K10.htm> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | case-4 `#built` |

Notice to affected Illinois residents "in the most expedient time possible and without unreasonable delay"; notice to the Attorney General when a single breach requires notice to more than 500 Illinois residents, 815 ILCS 530/10(e)(2).

### Illinois General Assembly

**Illinois Income Tax Act, 35 ILCS 5/203(a)(2)(F): the subtraction for federally taxed retirement income**  
`src-il-retirement-subtraction` · authority

| | |
|---|---|
| Author | Illinois General Assembly |
| Publisher | Illinois Compiled Statutes |
| Link | <https://www.ilga.gov/Documents/legislation/ilcs/documents/003500050K203.htm> |
| Published | *not applicable* |
| Last retrieved | 2026-10-12 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **3** |
| Cited in | case-2 `#brief` · case-2 `#deliverable` · case-2 `#next` |

The Illinois provision behind CASE.md E.3's treatment of a Roth conversion as federally taxed and subtracted on the Illinois return; named as a citation inside the session-2 citation-triage items and the case-2 verification log, evidencing no page claim of its own.

### Internal Revenue Service

**Late portability elections under Rev. Proc. 2022-32 (IRB 2022-30)**  
`src-rp-2022-32` · evidence

| | |
|---|---|
| Author | Internal Revenue Service |
| Publisher | Internal Revenue Bulletin |
| Link | <https://www.irs.gov/pub/irs-drop/rp-22-32.pdf> |
| Published | 2022-07-08 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S2 `#s7` |

The simplified method for a late portability election: an estate not required to file under IRC 6018(a) may elect portability on a complete Form 706 filed on or before the fifth anniversary of death, which supersedes the second anniversary in Rev. Proc. 2017-34; later relief only by private letter ruling under Treas. Reg. 301.9100-3.

### Internal Revenue Service

**Publication 590-B, Distributions from Individual Retirement Arrangements (IRAs)**  
`src-irs-590b` · authority · **moving target**

| | |
|---|---|
| Author | Internal Revenue Service |
| Publisher | Internal Revenue Service |
| Link | <https://www.irs.gov/publications/p590b> |
| Published | annual |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | case-2 `#brief` · case-2 `#deliverable` · S2 `#s6b` |

The IRS publication on IRA distributions, including required minimum distributions and Roth IRA distribution rules; named as a citation inside the session-2 citation-triage items.

### Internal Revenue Service

**Notice 2010-84, Guidance on In-Plan Roth Rollovers, Internal Revenue Bulletin 2010-51**  
`src-notice-2010-84` · authority

| | |
|---|---|
| Author | Internal Revenue Service |
| Publisher | Internal Revenue Service |
| Link | <https://www.irs.gov/irb/2010-51_IRB> |
| Published | 2010-12-20 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | case-2 `#deliverable` · case-2 `#check` · case-2 `#next` |

Whether an in-plan Roth rollover can be undone, and how it is taxed.

### Internal Revenue Service

**Internal Revenue Manual 4.10.7, Issue Resolution**  
`src-irm-4-10-7` · authority

| | |
|---|---|
| Author | Internal Revenue Service |
| Publisher | Internal Revenue Service |
| Link | <https://www.irs.gov/irm/part4/irm_04-010-007> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S2 `#s0` |

The weight of authority the IRS gives statutes, regulations and its own publications.

### Internal Revenue Service

**Understanding IRS guidance: a brief primer**  
`src-irs-guidance-primer` · assigned_reading · **moving target**

| | |
|---|---|
| Author | Internal Revenue Service |
| Publisher | IRS newsroom |
| Link | <https://www.irs.gov/newsroom/understanding-irs-guidance-a-brief-primer> |
| Published | not stated |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S1 `#s15` |

Assigned reading for Session 2: the kinds of IRS guidance and what authority each carries, the frame for the citation-verification work.

### Internal Revenue Service

**Rev. Proc. 2026-35**  
`src-rp-2026-35` · evidence

| | |
|---|---|
| Author | Internal Revenue Service |
| Publisher | Internal Revenue Service |
| Link | <https://www.irs.gov/pub/irs-drop/rp-26-35.pdf> |
| Published | 2026 |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **7** |
| Cited in | S1 `#s1` · S1 `#sCase` · S1 `#s9` · S1 `#s13` · S2 `#sCase` ×2 · S2 `#s12` |

The inflation-adjusted amounts for 2027. Section 3.01 sets the income tax brackets. Section 3.44 sets the basic exclusion amount for estate tax, section 3.46 the yearly gift amount, section 3.15 the standard deduction.

### Internal Revenue Service

**Instructions for Form 706 (Rev. July 2026)**  
`src-i706` · evidence · **moving target**

| | |
|---|---|
| Author | Internal Revenue Service |
| Publisher | Internal Revenue Service |
| Link | <https://www.irs.gov/instructions/i706> |
| Published | 2026-07 |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S1 `#sCase` · S1 `#s13` |

How the federal estate tax is computed, with the unified rate schedule in Table A, whose top rate is 40%.

### Internal Revenue Service

**Estate and gift tax FAQs**  
`src-irs-estate-faq` · evidence · **moving target**

| | |
|---|---|
| Author | Internal Revenue Service |
| Publisher | Internal Revenue Service |
| Link | <https://www.irs.gov/newsroom/estate-and-gift-tax-faqs> |
| Published | 2026-09-14 |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S1 `#s1` · S1 `#sCase` · S1 `#s9` |

The page still describes the 2017 law, under which the exemption was due in 2026 to go back to $5 million as adjusted for inflation. That law was replaced in 2025; see Rev. Proc. 2026-35 for the current figure.

### Internal Revenue Service

**Internal Revenue Manual 5.5.2, Probate Proceedings**  
`src-irm-5-5-2` · evidence · **moving target**

| | |
|---|---|
| Author | Internal Revenue Service |
| Publisher | Internal Revenue Service |
| Link | <https://www.irs.gov/irm/part5/irm_05-005-002> |
| Published | 2011-02-01 |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S1 `#sCase` |

Section 5.5.2.8: an asset that has a beneficiary designation, such as a retirement account, is not controlled by a will, and beneficiary designations take precedence over the will.

### Iskowitz, Craig

**AI notetakers and compliance in wealth management: What firms need to know**  
`src-iskowitz` · assigned_reading

| | |
|---|---|
| Author | Iskowitz, Craig |
| Publisher | WealthTech Today |
| Link | <https://wealthtechtoday.com/2025/07/29/ai-notetakers-and-compliance-in-wealth-management-what-firms-need-to-know/> |
| Published | 2025-07-29 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **3** |
| Cited in | S3 `#s12` · S3 `#sPol` ×2 |

The compliance framing around note-takers: that an AI summary is a firm record however it is stored, the three things examiners are reported to ask for (written AI-use policies, review of output before it becomes the record, vendor risk assessment), the human-review and edit-trail practices, the retention and high-stakes-meeting rules, and the ACA Group 2024 figure of 12%. A trade publication relaying the SEC and FINRA positions rather than quoting rule text, which is why the chip is M and why session-3 quotes no rule text from it.

### ISS Market Intelligence

**AI Adoption Set to Rise Amongst Advisors**  
`src-iss-ai-policy` · evidence

| | |
|---|---|
| Author | ISS Market Intelligence |
| Publisher | ISS Market Intelligence, Advisor Pulse; summarised by PLANADVISER, Advisers Using AI, by the Numbers |
| Link | <https://www.issmarketintelligence.com/resources/ai-adoption-set-to-rise-amongst-advisors/> |
| Published | 2025-07 |
| Last retrieved | 2026-10-11 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S4 `#s9` ×2 |

ISS survey, n = 466, fielded June 2025: 48% of U.S. advisors use AI in their workflows; 78% of RIAs say their firm has no written AI policy, against 35% at regional, independent and bank firms.

### Kalai, A. T., Nachum, O., Vempala, S. S., & Zhang, E.

**Why language models hallucinate**  
`src-kalai` · assigned_reading

| | |
|---|---|
| Author | Kalai, A. T., Nachum, O., Vempala, S. S., & Zhang, E. |
| Publisher | arXiv:2509.04664, §1 and §1.2 |
| Link | <https://arxiv.org/abs/2509.04664> |
| Published | 2025-09-04 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **7** |
| Cited in | S1 `#s9` ×2 · S2 `#s0` · S5 `#sE3` ×2 · S5 `#s3` ×2 |

Why a model guesses rather than abstains, and the two scoring rules. The model tested was DeepSeek-V3 on 11 May 2025 — a historical fixture; the finding is about that model on that date.

### Karpathy, A.

**[1hr Talk] Intro to Large Language Models, the segment 45:43 to 58:37 (video)**  
`src-karpathy-intro` · assigned_reading · **moving target**

| | |
|---|---|
| Author | Karpathy, A. |
| Publisher | YouTube |
| Link | <https://www.youtube.com/watch?v=zjkBMFhNj_g> |
| Published | 2023-11-22 |
| Last retrieved | 2026-10-13 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S3 `#s16` |

Assigned video segment for Session 4 (watch before class): jailbreaks, prompt injection and data poisoning, the attack classes Session 4 teaches.

### Kinniry, F. M., Jaconetti, C. M., DiJoseph, M. A., Walker, D. J., & Quinn, M. C.

**Putting a value on your value: Quantifying Vanguard Advisor's Alpha**  
`src-vanguard-alpha` · evidence

| | |
|---|---|
| Author | Kinniry, F. M., Jaconetti, C. M., DiJoseph, M. A., Walker, D. J., & Quinn, M. C. |
| Publisher | The Vanguard Group, research paper (2022 update) |
| Link | **[UNVERIFIED, needs source]** |
| Published | 2022-07 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **3** |
| Cited in | S5 `#s7` · S5 `#sE5` ×2 |

Vanguard's framework attributes about 3 percentage points a year of potential net value to an adviser following its best practices; behavioural coaching, keeping clients to their plan in fearful or greedy markets, is one of its modules. The share coaching makes up differs by edition (about 150 basis points in the 2014 to 2020 editions; a range in the 2022 edition by search result) and is on no page.

### Kitces, M.

**Best AI notetakers for financial advisor meetings: Adoption, satisfaction, and trends**  
`src-kitces-notetakers` · assigned_reading

| | |
|---|---|
| Author | Kitces, M. |
| Publisher | Kitces.com |
| Link | <https://www.kitces.com/blog/ai-notetakers-client-meeting-for-financial-advisors-adoption-satisfaction-trends-research-productivity/> |
| Published | 2025-03-17 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **8** |
| Cited in | S2 `#s12` · S3 `#s9` · S3 `#s10` ×2 · S3 `#s11` ×4 |

Drawing on Kitces Research on Advisor Productivity, fielded autumn 2024: the greater-than-1:1 prep-and-follow-up ratio, the solo-versus-team adoption pattern, the UHNW drop-off, and the roughly fourfold rate for most-extensive against most-targeted plans.

### Labotka, D., & Lamas, S.

**Why do investors break up with their financial advisor?**  
`src-morningstar-fired` · evidence

| | |
|---|---|
| Author | Labotka, D., & Lamas, S. |
| Publisher | Morningstar, behavioural research |
| Link | <https://www.morningstar.com/financial-advisors/why-do-investors-break-up-with-their-financial-advisor> |
| Published | 2023-04-12 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **5** |
| Cited in | S5 `#s7` ×2 · S5 `#sE5` ×3 |

Three Morningstar surveys in 2021 and 2022, 3,003 responses, of which 184 investors had fired an advisor. Reasons, as shares of responses: quality of advice and services 32%, quality of the relationship 21%, cost 17%, returns 11%, comfort handling finances alone 10%, communication 9%. The authors' reading: the top two reasons are the advice and the relationship, not performance or fees.

### Lalchand, S., Srinivas, V., Maggiore, B., & Henderson, J.

**Generative AI is expected to magnify the risk of deepfakes and other fraud in banking**  
`src-deloitte` · evidence

| | |
|---|---|
| Author | Lalchand, S., Srinivas, V., Maggiore, B., & Henderson, J. |
| Publisher | Deloitte Insights, Deloitte Center for Financial Services |
| Link | <https://www.deloitte.com/us/en/insights/industry/financial-services/deepfake-banking-fraud-risk-on-the-rise.html> |
| Published | 2024-05-29 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S4 `#sCR` |

US GenAI-enabled fraud losses projected from $12.3bn (2023) to $40bn (2027). A PROJECTION, NOT A MEASUREMENT, and the page says so.

### Lee, H.-P., Sarkar, A., Tankelevitch, L., Drosos, I., Rintel, S., Banks, R., & Wilson, N.

**The impact of generative AI on critical thinking: Self-reported reductions in cognitive effort and confidence effects from a survey of knowledge workers**  
`src-lee-cognitive` · assigned_reading

| | |
|---|---|
| Author | Lee, H.-P., Sarkar, A., Tankelevitch, L., Drosos, I., Rintel, S., Banks, R., & Wilson, N. |
| Publisher | Proceedings of the CHI Conference on Human Factors in Computing Systems (CHI '25), ACM, Yokohama, 26 April to 1 May 2025, 23 pages; doi 10.1145/3706598.3713778. Author's version hosted by Microsoft Research |
| Link | <https://www.microsoft.com/en-us/research/wp-content/uploads/2025/01/lee_2025_ai_critical_thinking_survey.pdf> |
| Published | 2025-04 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **9** |
| Cited in | S3 `#s15` · S4 `#s9` · S5 `#s5` ×4 · S5 `#sE5` ×3 |

A survey of 319 knowledge workers who shared 936 first-hand examples of using a generative AI tool at work (374 creation, 303 information, 259 advice; 309 of 319 used ChatGPT). Critical thinking was self-reported as enacted in 555 of the 936 examples (59.29%). In the mixed-effects models, confidence in the tool predicted less enacted critical thinking (coefficient -0.69, p < 0.001) and less perceived effort in five of six Bloom activities; confidence in oneself predicted more (0.26, p = 0.026) and more effort in applying and evaluating. Examples reporting less effort with the tool: 72% knowledge, 79% comprehension, 69% application, 72% analysis, 76% synthesis, 55% evaluation. Three qualitative shifts: from information gathering to information verification, from problem-solving to response integration, from task execution to task stewardship. Self-reported, cross-sectional, not a measure of accuracy.

### LiveBench

**LiveBench leaderboard and question releases**  
`src-livebench` · evidence · **moving target**

| | |
|---|---|
| Author | LiveBench |
| Publisher | livebench.ai |
| Link | <https://livebench.ai/> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S1 `#s10` ×2 |

What LiveBench 2.0 measures, its release dates, and the top of the 2026-11-06 release as the board renders it.

### Magesh, V., Surani, F., Dahl, M., Suzgun, M., Manning, C. D., & Ho, D. E.

**Hallucination-free? Assessing the reliability of leading AI legal research tools**  
`src-magesh` · evidence

| | |
|---|---|
| Author | Magesh, V., Surani, F., Dahl, M., Suzgun, M., Manning, C. D., & Ho, D. E. |
| Publisher | Journal of Empirical Legal Studies, 22(2), 216-242 |
| Link | <https://onlinelibrary.wiley.com/doi/10.1111/jels.12413> |
| Published | 2025 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **14** |
| Cited in | S2 `#s10` ×2 · S3 `#s1` · S3 `#s6` ×3 · S3 `#s15` · S3 `#s16` ×2 · S4 `#s6` ×3 · S4 `#sCR` · S5 `#sE3` |

Over 200 preregistered legal queries, expert hand-scored, against Lexis+ AI, Westlaw AI-Assisted Research and GPT-4. Lexis+ AI, Ask Practical Law AI and GPT-4 were run between 22 March and 22 April 2024 and Westlaw AI-Assisted Research between 23 and 27 May 2024: a historical fixture. The measured rates belong to the tools as they were on that date and must never be "updated".

### Microsoft

**Privacy FAQ for Microsoft Copilot**  
`src-ms-copilot` · evidence · **moving target**

| | |
|---|---|
| Author | Microsoft |
| Publisher | Microsoft Support |
| Link | <https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **5** |
| Cited in | S4 `#s3` ×4 · S4 `#sCR` |

The FAQ now says its Model Training section "applies only to the older version of the Microsoft Copilot app": "An updated version of the Microsoft Copilot app for web, desktop, and mobile devices is available as of August 18, 2026." For the older app: "Except for certain categories of users or users who have opted out, Microsoft uses data from Bing, MSN, Copilot, and interactions with ads on Microsoft for AI training." and "By default, we store conversation activity for 18 months." For the current app, Microsoft's privacy pages (support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history and /privacy-controls): "Prompts, responses, and your file contents when using the Microsoft Copilot app aren't used to train foundation models."; the controls page lists no model-training switch; no retention period is given on the pages read.

### Microsoft

**Enterprise data protection in Microsoft Copilot and Microsoft Copilot Chat**  
`src-ms-copilot-edp` · evidence · **moving target**

| | |
|---|---|
| Author | Microsoft |
| Publisher | Microsoft Learn |
| Link | <https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S4 `#s3` ×2 |

For Microsoft Copilot and Microsoft Copilot Chat "as used by organizations", covered by the Microsoft Products and Services Data Protection Addendum: "prompts and responses are protected by the same contractual terms and commitments widely trusted by our customers for their emails in Exchange and their files in SharePoint"; "encryption at rest and in transit"; "the prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation models." The page does not use the words "work or school account"; "work account" on the lesson page is the lesson's gloss.

### Microsoft Security Response Center

**CVE-2025-32711 (EchoLeak, CVSS 9.3)**  
`src-cve` · evidence

| | |
|---|---|
| Author | Microsoft Security Response Center |
| Publisher | Microsoft Security Update Guide |
| Link | <https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-32711> |
| Published | 2025-06-11 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **7** |
| Cited in | S4 `#s3` · S4 `#sDF` ×2 · S4 `#sCR` ×3 · S5 `#sE3` |

Microsoft's record: "Ai command injection in M365 Copilot allows an unauthorized attacker to disclose information over a network"; CVSS 9.3; no user interaction; "This vulnerability has already been fully mitigated by Microsoft"; listed as not publicly disclosed and not exploited; acknowledgement to Aim Labs. The name EchoLeak and the one-email mechanism are not on this page; they come from the researchers' write-up, which no build has read.

### Nagli, G. (Wiz Research)

**Wiz Research uncovers exposed DeepSeek database leaking sensitive information, including chat history**  
`src-deepseek` · evidence

| | |
|---|---|
| Author | Nagli, G. (Wiz Research) |
| Publisher | Wiz blog |
| Link | <https://www.wiz.io/blog/wiz-research-uncovers-exposed-deepseek-database-leak> |
| Published | 2025-01-29 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S4 `#s3` · S4 `#sCR` |

A publicly reachable ClickHouse database belonging to DeepSeek held over a million lines of log streams, including chat history, API keys and back-end details, with no authentication. Wiz disclosed it and DeepSeek secured it promptly. The lesson uses it as the "logs" leak: the vendor's own record of what was typed.

### Noy, S., & Zhang, W.

**Experimental evidence on the productivity effects of generative artificial intelligence**  
`src-noy-zhang` · evidence

| | |
|---|---|
| Author | Noy, S., & Zhang, W. |
| Publisher | Science, 381(6654), 187-192 |
| Link | <https://www.science.org/doi/10.1126/science.adh2586> |
| Published | 2023-07 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S5 `#s5` ×2 |

453 college-educated professionals (marketers, grant writers, consultants, data analysts, human-resource professionals, managers) given two occupation-specific, incentivised, mid-level professional writing tasks (a press release, a short report, an analysis plan, a delicate email), half randomly given access to ChatGPT for the second. Average time fell about 40% and output quality, graded blind by professionals in the same occupations, rose about 18%; the gap between weaker and stronger writers narrowed. A writing-task trial, not a planning one; stated as such on the page.

### Onweller, H., Lumer, E., Huber, A., Ramchandani, P., Subbiah, V. K., & Feld, C.

**Cited but not verified: Parsing and evaluating source attribution in LLM deep research agents**  
`src-onweller-2026` · evidence

| | |
|---|---|
| Author | Onweller, H., Lumer, E., Huber, A., Ramchandani, P., Subbiah, V. K., & Feld, C. |
| Publisher | arXiv preprint 2605.06635 |
| Link | <https://arxiv.org/abs/2605.06635> |
| Published | 2026-05-07 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S2 `#s10` · S2 `#s12` |

Preprint, abstract only: "even the strongest frontier models maintain link validity above 94% and relevance above 80%, yet achieve only 39-77% factual accuracy"; accuracy falls as tool calls rise from 2 to 150. Not peer reviewed; an LLM-as-judge method; the models tested are earlier than the December 2026 flagships. Label it a preprint wherever it is cited.

### OpenAI

**How your data is used to improve model performance**  
`src-openai-data` · evidence · **moving target**

| | |
|---|---|
| Author | OpenAI |
| Publisher | OpenAI Help Center, article 5722486 |
| Link | <https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **6** |
| Cited in | case-4 `#next` · S1 `#s10` · S4 `#s3` ×3 · S4 `#sCR` |

Article 5722486: "When you use our services for individuals (Free, Plus, Pro), we may use your content to train our models. You can choose whether your conversations help improve our models. To opt out, turn off Improve the model for everyone under Settings > Data controls in ChatGPT"; "By default, we don't use inputs or outputs from ChatGPT Business, ChatGPT Enterprise, ChatGPT Edu, or our API to improve our models." The article does not use the words "on by default". Retention is on article 8983778, Chat and file retention in ChatGPT: "Regular and archived chats remain saved to your account until you delete them or an applicable workspace retention policy removes them."; a deleted chat is scheduled "for permanent deletion from its systems within 30 days", with stated exceptions; a temporary chat may be kept "for up to 30 days for safety purposes". Every one of these is a term the vendor can change without notice.

### OpenAI

**Chat and file retention in ChatGPT**  
`src-openai-retention` · evidence · **moving target**

| | |
|---|---|
| Author | OpenAI |
| Publisher | OpenAI Help Center, article 8983778 |
| Link | <https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S4 `#s3` ×3 · S4 `#sCR` |

"Regular and archived chats remain saved to your account until you delete them or an applicable workspace retention policy removes them."; a deleted chat is scheduled "for permanent deletion from its systems within 30 days", with stated exceptions; a temporary chat may be kept "for up to 30 days for safety purposes".

### OpenAI

**Provenance signals in content processed by OpenAI tools**  
`src-openai-provenance` · evidence · **moving target**

| | |
|---|---|
| Author | OpenAI |
| Publisher | OpenAI Help Center, article 8912793 |
| Link | <https://help.openai.com/en/articles/8912793-provenance-signals-in-content-processed-by-openai-tools> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S4 `#sW1` ×2 |

"Images generated with ChatGPT or the OpenAI API include both signals" (Content Credentials and SynthID watermarks); "In the EU, ChatGPT-generated text includes an invisible change to the randomness used in the model's word choices to comply with the EU AI Act"; "API customers globally can turn on text watermarks". The article does not name Codex.

### OpenAI

**Why language models hallucinate**  
`src-openai-hallucinate-post` · assigned_reading

| | |
|---|---|
| Author | OpenAI |
| Publisher | OpenAI; a summary of Kalai, Nachum, Vempala and Zhang, arXiv:2509.04664 |
| Link | <https://openai.com/index/why-language-models-hallucinate/> |
| Published | 2025-09-05 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S0.1 `#s11` |

OpenAI's short account of why training and evaluation reward guessing over acknowledging uncertainty. The assigned ten-minute reading; the paper behind it is src-kalai.

### OpenAI

**ChatGPT pricing**  
`src-chatgpt-pricing` · evidence · **moving target**

| | |
|---|---|
| Author | OpenAI |
| Publisher | chatgpt.com |
| Link | <https://chatgpt.com/pricing/> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S1 `#s10` |

ChatGPT individual plan prices (Free, Go, Plus, Pro) and the Business seat prices, as the pricing page rendered them on 8 December 2026.

### OpenAI

**Deprecations**  
`src-openai-deprecations` · evidence · **moving target**

| | |
|---|---|
| Author | OpenAI |
| Publisher | OpenAI Platform |
| Link | <https://developers.openai.com/api/docs/deprecations> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **6** |
| Cited in | S5 `#sCase` · S5 `#s1` ×4 · S5 `#sE5` |

Shutdown date, notice date and named replacement for each retiring OpenAI API model; three groups fall between 11 December 2026 and 26 February 2027.

### OpenAI

**Using GPT-6.2**  
`src-openai-prompt-guidance` · evidence · **moving target**

| | |
|---|---|
| Author | OpenAI |
| Publisher | OpenAI API docs |
| Link | <https://developers.openai.com/api/docs/guides/prompt-guidance> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S1 `#s1` · S1 `#s8` |

OpenAI's guide for its newest API models (GPT-6.2 Astra and Sol). Used for: "specify the outcome the model should complete and which decisions need the user's input"; revisit "be concise"; "Treat your final answer as the user's first look at your work"; and the unsupported sampling parameters (FACTS openai-sampling-params-unsupported). The longer GPT-5.6 guide (developers.openai.com/api/docs/guides/prompt-guidance-gpt-5p6, also read in full) carries "Describe the destination rather than prescribing every step" and "Avoid unnecessary absolute rules"; the current page does not repeat those lines.

### OpenAI

**A model guide for the GPT-6 family**  
`src-openai-model-guide-gpt6` · evidence

| | |
|---|---|
| Author | OpenAI |
| Publisher | OpenAI |
| Link | <https://openai.com/index/practical-guide-building-gpt-6/> |
| Published | 2026-10-02 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S2 `#s6b` · S2 `#sDel` |

OpenAI's plain-language guide. Used for the four parts of a clear assignment ("the result you want, who it's for, the relevant context and constraints, and what counts as done") and for decision boundaries ("State which actions can proceed independently and which require approval, replacing blanket \"always ask\" rules with clear boundaries.").

### OpenAI

**Finances in ChatGPT**  
`src-chatgpt-finances` · evidence · **moving target**

| | |
|---|---|
| Author | OpenAI |
| Publisher | OpenAI Help Center, article 20001222 |
| Link | <https://help.openai.com/en/articles/20001222> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S5 `#s6` ×2 |

A consumer feature, "available in the U.S. to Free, Go, Plus, and Pro users", that connects accounts through Plaid and credit reports through Experian. The page says ChatGPT "is not a fiduciary, registered investment adviser, broker-dealer, tax preparer, or law firm." Quotations in FACTS chatgpt-finances.

### Palo Alto Networks Unit 42

**Fooling AI agents: web-based indirect prompt injection observed in the wild**  
`src-unit42-ipi` · evidence

| | |
|---|---|
| Author | Palo Alto Networks Unit 42 |
| Publisher | Palo Alto Networks |
| Link | <https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/> |
| Published | 2026-03-03 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#sCR` |

"Our research identified 22 distinct techniques attackers used in the wild to put together payloads"; delivery "often concealed through techniques like zero-sizing, CSS suppression, obfuscation". Off-screen text, payloads that assemble at runtime and the authority-override framing were not located in the passages read on 2026-12-08 and are not used on a page.

### Pew Research Center

**Do people click on links in Google AI summaries?**  
`src-pew-ai-summaries` · evidence

| | |
|---|---|
| Author | Pew Research Center |
| Publisher | Pew Research Center, short read, 22 July 2025 |
| Link | <https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/> |
| Published | 2025-07-22 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S5 `#s6` |

Google searches in March 2025 by 900 US adults who agreed to share their online browsing activity. Users clicked a traditional result on 8% of visits when an AI summary appeared and 15% when it did not; a link inside the summary itself was clicked on 1% of such visits; users ended their session on 26% of pages with a summary against 16% without.

### Prakash, P.

**A deepfake ‘CFO’ tricked British design firm Arup in $25 million fraud**  
`src-arup` · evidence

| | |
|---|---|
| Author | Prakash, P. |
| Publisher | Fortune |
| Link | <https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/> |
| Published | 2024-05-17 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S4 `#sDF` ×2 · S4 `#sCR` ×2 |

Fortune, relaying CNN Business: an employee in Arup's Hong Kong office joined a video call "with deepfakes of Arup's CFO and other staff members" and "later transferred $25.6 million (200 million Hong Kong dollars) to the fraudsters over 15 transactions." The headline rounds to $25 million. The one deepfake figure the course endorses putting in front of a client.

### Rajasekaran, P., Dixon, E., Ryan, C., & Hadfield, J.

**Effective context engineering for AI agents**  
`src-anthropic-ctx-eng` · evidence

| | |
|---|---|
| Author | Rajasekaran, P., Dixon, E., Ryan, C., & Hadfield, J. |
| Publisher | Anthropic Engineering |
| Link | <https://www.anthropic.com/research/effective-context-engineering-for-ai-agents> |
| Published | 2025-09-29 |
| Last retrieved | 2026-11-29 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S3 `#sRag` ×2 · S4 `#sWS` · S4 `#sCR` |

"Context engineering refers to the set of strategies for curating and maintaining the optimal set of tokens (information) during LLM inference": what the model sees, its tools, its notes and what it retrieves, rather than the wording of one prompt.

### Rehberger, J.

**Microsoft Copilot: From Prompt Injection to Exfiltration of Personal Information**  
`src-ascii-smuggling` · evidence

| | |
|---|---|
| Author | Rehberger, J. |
| Publisher | Embrace The Red |
| Link | <https://embracethered.com/blog/posts/2024/m365-copilot-prompt-injection-tool-invocation-and-data-exfil-using-ascii-smuggling/> |
| Published | 2024-08-26 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#sCR` |

Unicode tag characters carry letters the screen never draws, so an instruction can sit inside ordinary-looking text invisibly; used to make Microsoft 365 Copilot exfiltrate email content until Microsoft fixed it.

### Rohrer, D., Dedrick, R. F., & Stershic, S.

**Interleaved practice improves mathematics learning**  
`src-rohrer` · evidence

| | |
|---|---|
| Author | Rohrer, D., Dedrick, R. F., & Stershic, S. |
| Publisher | Journal of Educational Psychology, 107(3), 900–908 |
| Link | <https://doi.org/10.1037/edu0000001> |
| Published | 2015 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S1 `#s13` |

Cited ONLY for the design claim that interleaving categories during classification practice beats blocking them, which is what the section 04 deck order does. Bibliographic identity confirmed 2026-08-29 against three independent listings — the ERIC index record EJ1071568, the publisher's abstract page for doi 10.1037/edu0000001, and the author's own publication list at uweb.cas.usf.edu/~drohrer, which hosts the full text. The full text was not pulled into this build environment, so no figure or effect size from it appears anywhere in the corpus.

### Sanderson, G. (3Blue1Brown)

**Large Language Models explained briefly (video, about 8 minutes)**  
`src-3b1b-llm` · assigned_reading · **moving target**

| | |
|---|---|
| Author | Sanderson, G. (3Blue1Brown) |
| Publisher | YouTube |
| Link | <https://www.youtube.com/watch?v=LPZh9BOjkQs> |
| Published | 2024-11-20 |
| Last retrieved | 2026-10-13 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **1** |
| Cited in | S0.1 `#s11` |

Assigned video for Session 1 (watch before class): what a large language model is, in eight minutes.

### State of California; United States Congress

**Cal. Penal Code §§ 632 and 637.2(a)(1), (c); 18 U.S.C. § 2511(2)(d)**  
`src-wiretap` · evidence

| | |
|---|---|
| Author | State of California; United States Congress |
| Publisher | Statutory text |
| Link | <https://www.govinfo.gov/link/uscode/18/2511?link-type=html> |
| Published | *not applicable* |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S3 `#s12` ×3 |

The two-party consent exposure behind the recording-consent section: the California private right of action and the federal wiretap statute.

### TechCrunch

**Your public ChatGPT queries are getting indexed by Google and other search engines**  
`src-chatgpt-index` · evidence

| | |
|---|---|
| Author | TechCrunch |
| Publisher | TechCrunch |
| Link | <https://techcrunch.com/2025/07/31/your-public-chatgpt-queries-are-getting-indexed-by-google-and-other-search-engines> |
| Published | 2025-07-31 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **2** |
| Cited in | S4 `#s3` · S4 `#sCR` |

Conversations shared from ChatGPT with the "make this chat discoverable" box ticked appeared in Google search results in late July 2025; OpenAI removed the option within days. The lesson uses it as the "caches" leak: a copy a search engine has made is the search engine's, whatever the vendor does next. The count of indexed chats (reported as about 4,500) is not stated on the page.

### The clients in these lessons

**The clients in these lessons**  
`src-clients` · case

| | |
|---|---|
| Author | *not applicable* |
| Publisher | Constructed for this course, BUS ADM X433.4 |
| Link | *not applicable* |
| Published | *not applicable* |
| Last retrieved | *not applicable* |
| Last verified by the instructor | *not applicable* |
| Confidence | L |
| **Total references** | **78** |
| Cited in | S1 `#sCase` · S2 `#sCase` · S2 `#s6b` · S2 `#sZ` · S2 `#s9` · S2 `#sDel` · S3 `#sCase` · S3 `#s2` · S3 `#s4` ×2 · S3 `#sRag` · S3 `#s6` · S3 `#sPrep` ×2 · S3 `#s7` ×2 · S3 `#s9` · S3 `#s10` ×2 · S3 `#sChk` · S3 `#sOff` ×2 · S3 `#s12` · S3 `#s13` · S3 `#s16` · S4 `#s0` · S4 `#sCase` · S4 `#s1` ×2 · S4 `#sAnon` ×2 · S4 `#s3` · S4 `#s4` · S4 `#sRSP` ×2 · S4 `#s7` · S4 `#s6` · S4 `#sWS` · S4 `#sAud` · S4 `#sW1` · S4 `#sW2` · S4 `#s5` ×2 · S4 `#sDF` · S4 `#sD` · S4 `#s9` · S4 `#sCR` ×5 · S5 `#s0` · S5 `#sCase` · S5 `#s1` ×3 · S5 `#sE3` · S5 `#sE4` ×2 · S5 `#s2` ×3 · S5 `#s3` ×2 · S5 `#s4` · S5 `#sE2` ×2 · S5 `#sE6` ×3 · S5 `#sE1` · S5 `#s5` · S5 `#s7` · S5 `#s6` · S5 `#sLib` ×2 · S5 `#sE5` ×2 |

Entirely synthetic. Every name, figure, document and family fact is invented. Not based on any client, living or dead.

### The Cole household

**The Cole household**  
`src-case` · case

| | |
|---|---|
| Author | *not applicable* |
| Publisher | Constructed for this course as a classroom anchor, BUS ADM X433.4 |
| Link | *not applicable* |
| Published | *not applicable* |
| Last retrieved | *not applicable* |
| Last verified by the instructor | *not applicable* |
| Confidence | L |
| **Total references** | **21** |
| Cited in | case-2 `#brief` ×2 · case-2 `#commit` · case-2 `#deliverable` ×2 · case-2 `#built` · case-3 `#brief` · case-3 `#commit` · case-3 `#deliverable` · case-3 `#built` · case-4 `#brief` · case-4 `#commit` · case-4 `#deliverable` · case-4 `#built` · case-4 `#next` · case-5 `#brief` · case-5 `#commit` · case-5 `#deliverable` ×2 · case-5 `#built` · case-5 `#next` |

Entirely synthetic. Every figure, document and family fact is invented, including the 2011 wills, the 2009 beneficiary form and the 2024 Roth conversion memorandum. Not based on any client, living or dead.

### The risks of AI meeting notetakers: Evaluating accuracy

**The risks of AI meeting notetakers: Evaluating accuracy**  
`src-kitces-notetaker-risks` · evidence

| | |
|---|---|
| Author | **[UNVERIFIED, needs source]** |
| Publisher | Kitces.com |
| Link | <https://www.kitces.com/blog/artificial-intelligence-ai-meeting-notetakers-note-tools-client-communication-accuracy-domentation/> |
| Published | 2025-08-27 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **4** |
| Cited in | S3 `#s10` ×2 · S3 `#s11` ×2 |

"The 2024 Kitces Research on Advisor Productivity found that around 18% of advisory teams use some type of AI meeting notes tool." Also an Oasis Group test of six adviser notetakers, reported second hand: key data points captured with about 85% to 96% accuracy and action items 62% to 87%.

### Trail of Bits

**Weaponizing image scaling against production AI systems**  
`src-trailofbits-image` · evidence

| | |
|---|---|
| Author | Trail of Bits |
| Publisher | Trail of Bits blog |
| Link | <https://blog.trailofbits.com/2025/08/21/weaponizing-image-scaling-against-production-ai-systems/> |
| Published | 2025-08-21 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#sCR` |

Images that look benign at full size reveal an instruction once the AI platform downscales them, so a multimodal model reads text the human never saw; the authors recommend explicit confirmation for sensitive tool actions when embedded text is detected.

### U.S. Securities and Exchange Commission

**Regulation S-P: Privacy of consumer financial information and safeguarding customer information, 2024 amendments**  
`src-regsp` · evidence

| | |
|---|---|
| Author | U.S. Securities and Exchange Commission |
| Publisher | SEC, Release Nos. 34-100155; IA-6604; IC-35193 (File No. S7-05-23) |
| Link | <https://www.federalregister.gov/documents/2024/06/03/2024-11116/regulation-s-p-privacy-of-consumer-financial-information-and-safeguarding-customer-information> |
| Published | 2024-05-16 |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **32** |
| Cited in | case-4 `#deliverable` ×2 · case-4 `#built` · case-4 `#next` ×2 · case-5 `#built` ×2 · S1 `#s1` · S1 `#s13` · S3 `#sPol` ×2 · S4 `#s0` · S4 `#s1` ×3 · S4 `#s4` ×2 · S4 `#sRSP` ×4 · S4 `#s9` ×2 · S4 `#sCR` ×8 · S5 `#s6` |

The 2024 amendments, read in the Federal Register (89 FR 47688, published 3 June 2024) and the codified text: a written incident response program with three procedures, 17 CFR 248.30(a)(3); customer notice "as soon as practicable, but not later than 30 days, after becoming aware that unauthorized access to or use of customer information has occurred or is reasonably likely to have occurred", 248.30(a)(4)(iii); written policies and procedures reasonably designed to require oversight of service providers and to ensure they notify the covered institution "as soon as possible, but no later than 72 hours after becoming aware that a breach in security has occurred resulting in unauthorized access to a customer information system maintained by the service provider", 248.30(a)(5)(i); recordkeeping. The definition and scope limits of nonpublic personal information at 17 CFR 248.3. The release gives compliance periods of 18 and 24 months after publication; the calendar dates 3 December 2025 and 3 June 2026 are from the SEC compliance guide (src-regsp-guide).

### U.S. Securities and Exchange Commission

**Enforcement actions against Delphia (USA) Inc. and Global Predictions, Inc.**  
`src-sec-ai` · evidence

| | |
|---|---|
| Author | U.S. Securities and Exchange Commission |
| Publisher | SEC |
| Link | <https://www.sec.gov/newsroom/press-releases/2024-36> |
| Published | 2024-03-18 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | S1 `#s14` ×2 · S4 `#s1` ×2 |

The two AI-washing settlements and their penalty amounts. Penalty figures are reported at two values across sources; the page states the majority figure.

### U.S. Securities and Exchange Commission

**Withdrawal of proposed regulatory actions, including Conflicts of Interest Associated with the Use of Predictive Data Analytics (S7-12-23)**  
`src-sec-withdraw` · evidence

| | |
|---|---|
| Author | U.S. Securities and Exchange Commission |
| Publisher | SEC, Release Nos. 33-11377; 34-103247; IA-6885; IC-35635 |
| Link | <https://www.sec.gov/rules-regulations/2025/06/s7-12-23> |
| Published | 2025-06-12 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#s1` ×2 |

That the SEC withdrew its 2023 proposal on conflicts of interest from predictive data analytics used by broker-dealers and investment advisers, on 12 June 2025, together with thirteen other proposals; any future rule would need a new proposal.

### U.S. Securities and Exchange Commission

**Books and records to be maintained by investment advisers, 17 CFR 275.204-2**  
`src-advisers-204-2` · authority

| | |
|---|---|
| Author | U.S. Securities and Exchange Commission |
| Publisher | Code of Federal Regulations |
| Link | <https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol5/pdf/CFR-2024-title17-vol5-sec275-204-2.pdf> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S3 `#sPol` · S4 `#s7` |

Paragraph (a)(7): originals of written communications received and copies of those sent relating to any recommendation made or proposed or any advice given or proposed; paragraph (e)(1): kept for not less than five years from the end of the fiscal year of the last entry, the first two years in an appropriate office of the adviser.

### U.S. Securities and Exchange Commission

**Proposed amendments to the adviser and broker-dealer recordkeeping rules, Release No. 34-107098, 91 FR 82466**  
`src-sec-34-107098` · authority · **moving target**

| | |
|---|---|
| Author | U.S. Securities and Exchange Commission |
| Publisher | Federal Register |
| Link | <https://www.federalregister.gov/d/2026-25395> |
| Published | 2026-12-14 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S3 `#sPol` |

The SEC's December 2026 proposal on what written communications an adviser must keep.

### U.S. Securities and Exchange Commission

**Commission Interpretation Regarding Standard of Conduct for Investment Advisers, Release IA-5248**  
`src-advisers-fiduciary` · authority

| | |
|---|---|
| Author | U.S. Securities and Exchange Commission |
| Publisher | SEC |
| Link | <https://www.govinfo.gov/content/pkg/FR-2019-07-12/html/2019-12208.htm> |
| Published | 2019-06-05 |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S1 `#s14c` · S4 `#s7` ×2 |

The fiduciary duty of care under the Advisers Act includes a duty to provide advice that is in the client's best interest, resting on a reasonable inquiry into the client and a reasonable belief that the advice is in the client's best interest, which is why the source behind an AI-assisted answer belongs in the file.

### U.S. Securities and Exchange Commission

**Compliance procedures and practices, 17 CFR 275.206(4)-7**  
`src-advisers-206-4-7` · authority

| | |
|---|---|
| Author | U.S. Securities and Exchange Commission |
| Publisher | Code of Federal Regulations |
| Link | <https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.206(4)-7> |
| Published | *not applicable* |
| Last retrieved | 2026-12-08 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | S4 `#s7` |

A registered adviser must adopt and implement written policies and procedures reasonably designed to prevent violations, review them no less than annually, and designate a chief compliance officer; the compliance policies, including any AI-use policy adopted under them, and the record of their annual review are required records under Rule 204-2(a)(17).

### U.S. Securities and Exchange Commission

**Enhancements to Regulation S-P: A Small Entity Compliance Guide**  
`src-regsp-guide` · evidence

| | |
|---|---|
| Author | U.S. Securities and Exchange Commission |
| Publisher | SEC |
| Link | <https://www.sec.gov/files/rules/final/2024/regulation-s-p-small-entity-compliance-guide.pdf> |
| Published | 2024 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | M |
| **Total references** | **15** |
| Cited in | case-4 `#deliverable` ×2 · case-4 `#built` · case-4 `#next` · S3 `#sPol` ×2 · S4 `#s1` · S4 `#s4` ×2 · S4 `#sRSP` ×3 · S4 `#sCR` ×3 |

The compliance dates of the 2024 amendments, 3 December 2025 for larger entities and 3 June 2026 for smaller entities; the written incident response program; customer notice as soon as practicable and no later than 30 days after the firm becomes aware of unauthorized access to or use of customer information; and the 72-hour notice a service provider owes the firm.

### U.S. Securities and Exchange Commission, Division of Examinations

**Examination priorities: Fiscal year 2027, §VII**  
`src-secpri` · evidence

| | |
|---|---|
| Author | U.S. Securities and Exchange Commission, Division of Examinations |
| Publisher | SEC |
| Link | <https://www.sec.gov/files/2027-exam-priorities.pdf> |
| Published | 2026-10-23 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **16** |
| Cited in | case-5 `#built` · S1 `#s13` · S3 `#sPol` · S3 `#s16` · S4 `#s1` ×3 · S4 `#s7` · S4 `#sAud` ×2 · S4 `#sDF` · S4 `#s9` ×2 · S4 `#sCR` ×3 |

§VII, Risk Areas Impacting Various Market Participants. A.1 cybersecurity, including ransomware, data loss prevention, incident response and third-party service providers; A.2 emerging financial technology, where the document calls AI "super intelligence (SI)": preparation for SI-related cyberattacks such as SI-generated phishing and synthetic or deepfake voice and video, policies and procedures relating to monitoring SI, and whether representations are fair and accurate; A.3 Regulation S-ID and Regulation S-P, including customer notification procedures and oversight of service providers under the amended rule. The disclaimer page states the document "has no legal force or effect".

### United States Congress

**SECURE 2.0 Act of 2022, section 107 (increase in age for required beginning date)**  
`src-secure2-107` · authority

| | |
|---|---|
| Author | United States Congress |
| Publisher | Division T of the Consolidated Appropriations Act, 2023, Pub. L. 117-328 |
| Link | <https://www.govinfo.gov/content/pkg/PLAW-117publ328/html/PLAW-117publ328.htm> |
| Published | 2022-12-29 |
| Last retrieved | 2026-10-12 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **4** |
| Cited in | case-2 `#brief` · case-2 `#deliverable` ×3 |

The statutory source of the applicable age for required minimum distributions; named as a citation inside the session-2 citation-triage items, evidencing no page claim.

### United States Congress

**42 U.S.C. § 402, Old-age and survivors insurance benefit payments**  
`src-usc-42-402` · authority

| | |
|---|---|
| Author | United States Congress |
| Publisher | United States Code (govinfo.gov) |
| Link | <https://www.govinfo.gov/link/uscode/42/402> |
| Published | *not applicable* |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S5 `#sCase` ×3 |

That after the first death a couple's two benefits do not both continue: the household keeps the larger amount.

### United States Congress

**26 U.S.C. § 2512, Valuation of gifts**  
`src-irc-2512` · authority

| | |
|---|---|
| Author | United States Congress |
| Publisher | United States Code (govinfo.gov) |
| Link | <https://www.govinfo.gov/link/uscode/26/2512> |
| Published | *not applicable* |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S4 `#sCase` ×2 |

That a sale for less than full value counts partly as a gift.

### United States Congress

**26 U.S.C. § 408A, Roth IRAs**  
`src-irc-408a` · authority

| | |
|---|---|
| Author | United States Congress |
| Publisher | United States Code (govinfo.gov) |
| Link | <https://www.govinfo.gov/link/uscode/26/408A> |
| Published | *not applicable* |
| Last retrieved | 2026-12-28 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **2** |
| Cited in | S2 `#s0` · S2 `#s12` |

How a conversion from a traditional IRA to a Roth IRA is taxed, and that it cannot be undone.

### United States Congress

**26 U.S.C. § 402A, Optional treatment of elective deferrals as Roth contributions**  
`src-irc-402a` · authority

| | |
|---|---|
| Author | United States Congress |
| Publisher | United States Code (govinfo.gov) |
| Link | <https://www.govinfo.gov/link/uscode/26/402A> |
| Published | *not applicable* |
| Last retrieved | 2026-12-25 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **1** |
| Cited in | case-2 `#deliverable` |

The income-tax treatment of a rollover into a designated Roth account inside the same employer plan.

### Veres, B., & Bruckenstein, J.

**2026 T3/Inside Information Software Survey**  
`src-t3-survey` · evidence

| | |
|---|---|
| Author | Veres, B., & Bruckenstein, J. |
| Publisher | T3 Technology Hub and Inside Information; summarised in Kitces.com Weekend Reading, 14 to 15 March 2026 |
| Link | <https://t3technologyhub.com/wp-content/uploads/2026/03/2026-T3_Inside-Information-Software-Survey.pdf> |
| Published | 2026-03 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **7** |
| Cited in | S2 `#s9` · S2 `#s12d` · S3 `#s11` ×3 · S5 `#s6` ×2 |

n = 2,906 advisors, 95% at fee-only RIA or dually registered firms. 52.2% using AI search and generative language, 42.9% using AI notetaking.

### Wolfram, S.

**What is ChatGPT doing … and why does it work?**  
`src-wolfram` · assigned_reading

| | |
|---|---|
| Author | Wolfram, S. |
| Publisher | Stephen Wolfram Writings |
| Link | <https://writings.stephenwolfram.com/2023/02/what-is-chatgpt-doing-and-why-does-it-work/> |
| Published | 2023-02-14 |
| Last retrieved | 2026-12-07 |
| Last verified by the instructor | **2026-08-23** |
| Confidence | H |
| **Total references** | **31** |
| Cited in | S0.1 `#s11` · S1 `#s2` · S1 `#s3` ×3 · S1 `#s5` · S1 `#s4` · S1 `#s15` · S2 `#s0` · S2 `#s1` ×2 · S2 `#s2` ×2 · S2 `#s3` ×2 · S2 `#s4` ×2 · S2 `#s12` ×2 · S3 `#s2` ×4 · S3 `#s7` ×2 · S3 `#s16` · S4 `#sWS` · S4 `#s9` · S4 `#sCR` · S5 `#sE3` ×2 |

The mechanism of next-token prediction, the temperature passage, tokenisation and the GPT-2 token values, embeddings and vector lengths, the parenthesis-counting limit, and the brain-scale comparison. A February 2023 essay describing a 2020-era model; three of its structural claims are stale and session-4 Appendix D5 is about exactly that.

### Zheng, M., Pei, J., Logeswaran, L., Lee, M., & Jurgens, D.

**When "A Helpful Assistant" Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models**  
`src-zheng-persona` · evidence

| | |
|---|---|
| Author | Zheng, M., Pei, J., Logeswaran, L., Lee, M., & Jurgens, D. |
| Publisher | Findings of the Association for Computational Linguistics: EMNLP 2024, 15126-15154 |
| Link | <https://aclanthology.org/2024.findings-emnlp.888/> |
| Published | 2024 |
| Last retrieved | **[UNVERIFIED, needs source]** |
| Last verified by the instructor | **EMPTY** — no evidence in the repo that a human read it |
| Confidence | H |
| **Total references** | **3** |
| Cited in | S2 `#s6` · S2 `#s12` ×2 |

The study design and its null result: adding a persona to a system prompt did not improve measured performance.


---

## Listed but not cited by any claim

A source a lesson lists without chipping. Three kinds are exempt by
construction — an authority travelling with the case, background reading,
and a deliberately fabricated citation, which may never carry a chip.
**Anything else in this table is a finding**: either a missing chip, or a
source that does not belong in that lesson's footer.

| Source | Kind | Listed by | Exempt? |
|---|---|---|---|
| `src-anthropic-deprecation-commitments` | evidence |  | **NO — finding** |
| `src-anthropic-models-overview` | evidence |  | **NO — finding** |
| `src-bostrom-superintelligence` | evidence |  | **NO — finding** |
| `src-capitalone` | background |  | yes, by kind |
| `src-finra-agents-2026` | evidence |  | **NO — finding** |
| `src-hallowell` | fabricated | S4 | yes, by kind |
| `src-irs-8606` | authority | S2, case-2 | yes, by kind |
| `src-kessler` | fabricated | S2 | yes, by kind |
| `src-kitces-productivity` | evidence |  | **NO — finding** |
| `src-morningstar` | background | S2 | yes, by kind |
| `src-laplace` | background | S2 | yes, by kind |
| `src-openai-pricing` | evidence |  | **NO — finding** |
| `src-openai-retire-4o` | evidence |  | **NO — finding** |
| `src-owasp` | evidence |  | **NO — finding** |
| `src-rao-2026` | evidence |  | **NO — finding** |
| `src-rightcapital-iris` | evidence |  | **NO — finding** |
| `src-equifax` | background |  | yes, by kind |
| `src-irmaa-1395r` | authority |  | yes, by kind |

**Cited elsewhere, listed without a chip here.** The corpus-wide count
above hides these, because the source is genuinely used — just not in the
lesson whose footer names it.

| Source | Listed by | Cited in |
|---|---|---|
| `src-secure2-107` | S2 | case-2 |
| `src-claude-retention` | S5 | case-4, S0.1, S4 |
