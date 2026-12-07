# P2 findings: Anthropic and Claude, as of 2026-12-07

Read-only currency research. Every figure, date and quotation below comes from a page opened in
this run on 2026-12-07. Nothing is from recall. No other file was changed.

## How the pages were read

| Method | Applies to | What it means for confidence |
|---|---|---|
| WebFetch, full Markdown returned | every `platform.claude.com/docs` page | Page itself, read in full. H. |
| `curl` of the page HTML, tags stripped, text read | `claude.com`, `support.claude.com`, `privacy.claude.com`, `anthropic.com`, `blog.modelcontextprotocol.io` | Page itself. Quotes are exact text from the HTML. Layout (which table cell sits under which column) is inferred from order, so table readings are H for text and M for cell position unless stated. |
| WebSearch result list only | `wealthmanagement.com`, `investmentnews.com` and other trade press | Snippet only, secondary. The direct fetch of wealthmanagement.com failed (no response). Used only to locate the primary page. |

Pages that could not be opened: `https://www.anthropic.com/news/claude-fable-5-2` (404, a guessed
URL; the launch headline and date were read from the newsroom index instead) and
`https://www.wealthmanagement.com/artificial-intelligence/anthropic-launches-claude-for-financial-advisors`
(connection failed).

---

## A. Re-verification of FACTS.json records in scope

17 records: 15 with ids starting `claude-`, plus `mcp-name` and `context-window-definition`.

**Result: 16 HELD, 1 MOVED, 0 COULD NOT CONFIRM.** Four HELD records carry a caveat the
instructor should read (marked "HELD, note").

### 1. `claude-api-price-fable-5-1` : HELD
- Claim: Claude Fable 5.1 costs $10 input / $50 output per MTok.
- Quote: "| Claude Fable 5.1 | $10 / MTok | $12.50 / MTok | $20 / MTok | $0.25 / MTok | $50 / MTok |"
- URL: https://platform.claude.com/docs/en/about-claude/pricing . Read 2026-12-07, page in full. H.
- Batch row: "| Claude Fable 5.1 | $5 / MTok | $25 / MTok |". Cache write and read figures in the record's notes also hold.

### 2. `claude-api-price-fable-5-2` : HELD
- Quote: "| Claude Fable 5.2 | $8 / MTok | $10 / MTok | $16 / MTok | $0.20 / MTok | $40 / MTok |"
- Fast mode: "| Claude Fable 5.2 | $16 USD / MTok | $80 USD / MTok |". Batch: "$4 / MTok | $20 / MTok".
- Same URL, read in full. H. Models overview still names it first: "Use Claude Fable 5.2 for demanding reasoning and long-horizon agentic work".

### 3. `claude-api-price-opus-5-5` : HELD, note
- Quote: "| Claude Opus 5.5 | $4 / MTok | $5 / MTok | $8 / MTok | $0.20 / MTok | $20 / MTok |"; batch "$2 / MTok | $10 / MTok"; fast mode "$8 USD / MTok | $40 USD / MTok".
- Note on the record's notes field, not its value: the note says fast mode is "research preview, API only". The page now says "Fast mode is in research preview for Claude Opus 5" (not 5.5) and "For Claude Opus 5.5, it is also available on Claude Models on Google Cloud (Anthropic managed) and on Claude in Microsoft Foundry". Update the note.
- Same URL. H.

### 4. `claude-api-price-sonnet-5-5` : HELD
- Quote: "| Claude Sonnet 5.5 | $2 / MTok | $2.50 / MTok | $4 / MTok | $0.10 / MTok | $10 / MTok |"; batch "$1 / MTok | $5 / MTok".
- Sonnet 5 footnote still reads: "The previously scheduled increase to $3/$15 per million input/output tokens on September 1, 2026 will not occur." H.

### 5. `claude-api-price-haiku-5-5` : HELD
- Quotes: "| Claude Haiku 5.5 (for prompts up to 100,000 tokens) | $0.10 / MTok | $0.125 / MTok | $0.20 / MTok | $0.01 / MTok | $0.50 / MTok |" and "| Claude Haiku 5.5 (for prompts over 100,000 tokens) | $0.50 / MTok | $0.625 / MTok | $1 / MTok | $0.05 / MTok | $2.50 / MTok |".
- Long-context rule: "Claude Haiku 5.5 is priced by prompt length: a request whose prompt is over 100,000 tokens pays higher prices. A request's prompt length counts all of its input tokens, including cache reads and cache writes. Each request is priced on its own". H.

### 6. `claude-output-input-ratio` : HELD
- Every one of the 22 rows in today's model pricing table has output = 5 x base input (checked row by row: 40/8, 50/10, 20/4, 25/5, 75/15, 10/2, 15/3, 0.50/0.10, 2.50/0.50, 5/1). The record's note says 23 rows; today's table has 22. The ratio is unchanged. H.

### 7. `claude-cache-and-batch-pricing` : HELD
- Quotes: "5-minute cache write | 1.25x base input price"; "1-hour cache write | 2x base input price"; "Cache read (hit) | 0.1x base input price on most models"; "Cache hits and refreshes on Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1, and Claude Mythos 5.1 are priced at 0.025x the base input price."; "Cache hits and refreshes on Claude Opus 5.5 and Claude Sonnet 5.5 are priced at 0.05x the base input price."; "The Batch API allows asynchronous processing of large volumes of requests with a 50 percent discount on both input and output tokens."
- Fable 5 and Mythos 5 (no point release) stay at the standard 0.1x ($1 / MTok), as the record implies. H.

### 8. `claude-context-window` : HELD
- Models overview table: Context window "1M tokens" and Max output "128K tokens" for all four of Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5.
- Quote: "Context window: 1M tokens is roughly 555k words or 2.5M Unicode characters on the current tokenizer (introduced with Claude Opus 4.7)".
- Quote: "Max output: Synchronous Messages API limit. On the Message Batches API, Claude Opus 5.5, Claude Opus 5, Claude Sonnet 5.5, Claude Sonnet 5, Claude Haiku 5.5, Claude Opus 4.8, Claude Opus 4.7, Claude Opus 4.6, and Claude Sonnet 4.6 support up to 300k output tokens with the output-300k-2026-03-24 beta header." (No Fable model is in that list; the record's "most current models" wording is accurate.)
- URL: https://platform.claude.com/docs/en/about-claude/models/overview (redirects to `/docs/en/models/overview`). Read in full. H.
- Consumer side, claude.com/pricing comparison row: "Context window ... Up to 1M varies by model" on Free, Pro, Max and Ultra.

### 9. `claude-model-ids-and-retirements` : MOVED
- Held: the four current ids and dates. Quotes from the deprecations table: "| claude-fable-5-2 | Active | N/A | Not sooner than November 9, 2027 |", "| claude-opus-5-5 | Active | N/A | Not sooner than September 22, 2027 |", "| claude-sonnet-5-5 | Active | N/A | Not sooner than September 28, 2027 |", "| claude-haiku-5-5 | Active | N/A | Not sooner than October 7, 2027 |", "| claude-fable-5-1 | Active | N/A | Not sooner than September 1, 2027 |".
- MOVED 1 (state, date as predicted): Sonnet 4.5 "retires 2026-11-30" -> retired. Quote: "| claude-sonnet-4-5-20250929 | Retired | September 30, 2026 | November 30, 2026 |" and "This model was retired on Anthropic-operated platforms on November 30, 2026. It is available as a deprecated model on Amazon Bedrock (`bedrock-runtime`)." The claude.com changelog, 30 Nov 2026: "Requests to Claude Sonnet 4.5 on the Claude API now return an error. Move any app that still calls it to Claude Sonnet 5.5."
- MOVED 2 (in the record's notes): Opus 4.5 "active (not before 2026-11-24)" -> deprecated with a date. Quote: "| claude-opus-4-5-20251101 | Deprecated | November 23, 2026 | January 22, 2027 |" and "On November 23, 2026, Anthropic notified developers using Claude Opus 4.5 of its upcoming retirement on the Claude API." Recommended replacement `claude-opus-5-5`. "This retirement includes `claude-opus-4-5`, the same model's ID without a date."
- Unchanged in the notes: "| claude-haiku-4-5-20251001 | Active | N/A | Not sooner than October 15, 2026 |" (still Active, past its not-sooner-than date). Opus 4.1 retired August 5, 2026; Opus 4 and Sonnet 4 retired June 15, 2026. Knowledge cutoff row: "Reliable knowledge cutoff | Jun 2026" for all four current models.
- Full current table for the Session 5 timeline, read today: fable-5 and mythos-5 not sooner than June 9, 2027; mythos-5-2 November 9, 2027; mythos-5-1 September 1, 2027; `claude-mythos-preview` Deprecated June 9, 2026, retirement "To be announced"; opus-5 July 24, 2027; opus-4-8 May 28, 2027; opus-4-7 April 16, 2027; opus-4-6 February 5, 2027; sonnet-5 June 30, 2027; sonnet-4-6 February 17, 2027.
- URL: https://platform.claude.com/docs/en/about-claude/model-deprecations . Read in full. H.
- Consequence already anticipated in the record: every captured output naming Sonnet 4.5 is now past the re-run trigger (runbook section 4, step 3).

### 10. `claude-plans` : HELD
- Quotes from https://claude.com/pricing (page HTML read 2026-12-07): Free "$0"; Pro "$17 Per month with annual subscription discount ( $200 billed up front). $20 if billed monthly."; Max "$100 Per month ... 5x Pro usage every 5 hours and every week*"; Ultra "$200 Per month ... No 5-hour limit ... 10x Pro usage every week*"; Team "Standard seat ... $20 Per seat / month if billed annually. $25 if billed monthly." and "Premium seat ... 5x more usage than standard seats* $100 Per seat / month if billed annually. $125 if billed monthly."; Enterprise "US$20/seat/month + tax, billed annually, 20 seat minimum. Usage cost scales with model and task."
- Model access rows: Fable "No / Usage credits / 50% of weekly limits* / 50% of weekly limits*"; Opus "No / Yes / Yes / Yes"; Sonnet and Haiku Yes on all four. API credits: "$100/month" on Max, "$200/month" on Ultra. Model training row: "Opt-out" four times for the individual plans; the Team and Enterprise table carries "None by default" (three cells) and the Team card says "No model training on your content by default".
- Details worth adding to the note: Team is "For teams of 2 to 150"; Team gets "Up to $500 per month in pooled API credits"; Ultra's missing 5-hour limit is "for verified accounts"; Free projects are "Up to 5". H for text, M for cell position.

### 11. `claude-skills-format` : HELD
- Quotes from https://support.claude.com/en/articles/12512180-use-skills-in-claude ("Updated over 3 weeks ago"): "Skills are available for users on Free, Pro, Max, Ultra, Team, and Enterprise plans. This feature requires code execution to be enabled. Skills are also available in Claude Code, and in beta for all API users using the code execution tool."; "For individual Free, Pro, Max, and Ultra plans: Navigate to Settings > Capabilities and ensure that Code execution and file creation (called Create and edit files in the updated Settings layout) is enabled."; "For Team / Enterprise plans: Navigate to Organization settings > Plugins & skills, click the "Policy" tab".
- Upload path (from the WebFetch summary of the same page, M for this sentence only): package the folder as a ZIP, Customize > Skills, "+", "+ Create skill", "Upload a skill".
- Small drift to record: the consumer toggle has a second label, "Create and edit files", in the updated Settings layout; "For Team plans: This feature is enabled by default at the organization level." H.

### 12. `claude-consumer-retention` : HELD, note
- Quotes from https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data (dated "July 1, 2026"): "If you allow us to use your chats or coding sessions to improve Claude, we may retain your data in a de-identified format for up to 5 years in our model training pipelines."; "Deleted from our back-end storage systems within 30 days"; "We retain inputs and outputs for up to 2 years and trust and safety classification scores for up to 7 years if your chat or session is flagged".
- From https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training (dated "March 16, 2026"): "When you provide us feedback via our thumbs up/down button, we will store the entire related conversation ... for up to 5 years."; "Your Incognito chats are not used to improve Claude, even if you have enabled Model Improvement in your Privacy Settings."
- The opt-out label still stands on claude.com/pricing ("Model training ... Opt-out" x4). The privacy article still states no default.
- Notes: (a) the record's `source_url` is the training article, but the 5-year and 30-day sentences live in the retention article (10023548); cite both. (b) Both privacy articles still say "Claude Free, Pro, Max" and do not name Ultra; only claude.com/pricing and the docs name Ultra as a consumer plan. (c) New and useful for the classroom line: connector content is excluded: "It does not include raw content from connectors (e.g. Google Drive), including remote and local MCP servers, though data may be included if it's directly copied into your conversation with Claude." Both pages read in full. H (raised from M: the primary pages are now read directly).

### 13. `claude-api-retention` : HELD, note (two primary pages now disagree in wording)
- Quotes from https://platform.claude.com/docs/en/manage-claude/api-and-data-retention (read in full): "Conversation content (your prompts and Claude's outputs) is not retained by default; the exception is Covered Models, which require 30-day retention."; "Claude Fable 5.2, Claude Mythos 5.2, Claude Fable 5.1, Claude Mythos 5.1, Claude Fable 5, and Claude Mythos 5 are designated Covered Models."; "Retained data is never used for model training without your express permission."; "To request ZDR for your organization, contact the Anthropic sales team. ZDR is enabled per organization"; "if a chat or session is flagged, Anthropic may retain inputs and outputs for up to 2 years."
- Note 1, a conflict the record's notes said could not be checked because the page was unreachable. It is reachable now. https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data says: "For Anthropic API users, we automatically delete inputs and outputs on our backend within 30 days of receipt or generation, except: When you use a service with longer retention under your control (e.g. Files API) / When you and we have agreed otherwise (e.g. zero data retention agreement) / If we need to retain them for longer to enforce our Usage Policy". The docs page says "not retained by default"; the Privacy Center says deleted "within 30 days". Both are Anthropic's own. The two are reconcilable (zero is within 30 days) but a page that says flatly "the API keeps nothing" outruns the Privacy Center. Safest classroom wording: "Anthropic's developer documentation says prompts and outputs are not retained by default, and its privacy policy commits to deletion within 30 days at most; the newest (Covered) models are kept 30 days." This also means the retired string "30 days standard on the API" was the Privacy Center's wording, not an error of fact. Instructor's call; record it in DECISIONS.
- Note 2, new since the record: the page now opens "Anthropic now offers three data handling arrangements for the Claude API: legacy zero data retention (Legacy ZDR), HIPAA readiness, and Enterprise Frontier Safeguards (EFS ZDR)" and warns "EFS ZDR is in beta." What the record calls "Zero Data Retention" is now "Legacy ZDR". The Covered Models article (https://support.claude.com/en/articles/15425695-covered-models) adds: "30-day minimum retention by default. Prompts and model completions are retained for at least 30 days and then automatically deleted" and "eligible customers will receive the option to use ZDR with Fable 5.2, Fable 5.1, and Fable 5 for their own internal business applications. This arrangement is available for a limited time".
- H for each quote; the reconciliation is my reading, not a quoted statement.

### 14. `claude-text-watermark` : HELD, note
- Quotes from https://www.anthropic.com/news/claude-text-watermark ("Published Aug 14, 2026", "Updated Sep 1, 2026"): "Future Claude models will generate text that contains a watermark."; "Nothing is added to the text and there are no hidden characters"; "Watermarking carries no identifying information and can't be traced to a specific person, organization, or chat"; "When Claude produces a file of a supported type (such as a .png, .jpg, or .svg), it will attach a content credential ... it doesn't include any identifying information."
- Note: the record's caution "do not say every Claude text output is watermarked today" needs a second look. The per-model table at https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content ("Updated over a week ago") now shows a check mark for text watermarks on first-party surfaces for every model it lists: Fable 5.2, 5.1, 5; Mythos 5.2, 5.1, 5; Opus 5.5, 5, 4.8, 4.7, 4.6, 4.5, 3; Sonnet 5.5, 5, 4.6, 4.5; Haiku 5.5, 4.5. The only caveat printed is: "For Opus 4.6, Opus 4.5, Opus 3, Sonnet 4.6, Sonnet 4.5, and Haiku 4.5, outputs may not reliably carry the text watermark when temperature, top_p, or top_k is set to a non-default value." I did not see the November version of this table, so I cannot say what changed, only what it says today. Also new on the news post: "We are releasing a detection API in private preview", open to regulators, media, researchers, educational organizations and "select enterprises". The limits still apply: "Lack of a detected mark doesn't mean the content wasn't AI-generated or processed." Both pages read in full. H.

### 15. `claude-tokenizer-4-7` : HELD
- Quote: "Claude 4.7 and later models and Claude Mythos Preview use a newer tokenizer that contributes to their improved performance on a wide range of tasks. This tokenizer produces approximately 30% more tokens for the same text. The exact increase depends on the content and workload shape. Claude Sonnet 4.6 and earlier models use the previous tokenizer."
- https://platform.claude.com/docs/en/about-claude/pricing , read in full. H. The models overview adds the word counts: "models before it fit about 750k words in 1M tokens."

### 16. `mcp-name` : HELD
- Quotes from https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/ ("Dec 9, 2025"): "Today marks a major milestone for the Model Context Protocol. Anthropic is donating MCP to the Agentic AI Foundation, a directed fund under the Linux Foundation."; "co-founded by Anthropic, Block and OpenAI, with support from Google, Microsoft, AWS, Cloudflare and Bloomberg".
- Read in full. H. Related new fact in section B, item 10: Agent Skills joined the same foundation on 22 October 2026.

### 17. `context-window-definition` : HELD
- Quote: "The "context window" refers to all the text a language model can reference when generating a response, including the response itself."
- Quote: "Everything in the request counts toward the context window: the system prompt, every message in `messages` (including tool results, images, and documents), and your tool definitions. The output Claude generates for the turn, including its extended thinking, counts too."
- Quote: "The context window (up to 1M tokens, depending on the model)".
- https://platform.claude.com/docs/en/build-with-claude/context-windows , read in full. H. Still says "reference"; still no mention of an input box.
- Worth using: the same paragraph now states context rot on Anthropic's own definition page: "more context isn't automatically better. As token count grows, accuracy and recall degrade, a phenomenon known as *context rot*." Sessions 2 and 4 already use the term; this is a primary citation for it. Also: "A single request can include up to 600 images or PDF pages (100 for models with a 200k-token context window)."

---

## B. What is new since August 2026, ranked by relevance to practicing advisors and CFP candidates

"Current page" claims below come from `grep` over the served pages today; line numbers are for orientation.

### 1. Claude for Financial Advisors: an official plugin with custodian, CRM, planning and notetaker connectors
- What: "Today we're releasing Claude for Financial Advisors, a suite of connectors and workflow skills designed to help with research, prep, and documentation tasks". Dated September 14, 2026, with an October 27, 2026 update on the same page. It is "a plugin, or a bundle of skills, that you install from the plugin directory in Claude. It is not a new model or a separate app."
- Connectors named on the article: Addepar, BlackRock (Advisor Center), CAIS, Charles Schwab (Schwab Advisor Services custodial data, "including balances, positions, transactions, cost basis, alerts, and money-movement status"), Conquest Planning, Envestnet (Tamarac, MoneyGuide), FactSet, FINNY, Flourish, Franklin Templeton, iCapital, Invesco, J.P. Morgan Asset Management (55ip), Jump, MSCI, Nevis, Orion (with Redtail CRM), SS&C Black Diamond, Wealthbox, Wealth.com, Vanguard, Zocks; plus "Microsoft 365, Salesforce, DocuSign, Box, S&P Global, Morningstar".
- Skills named: advisor onboarding, alternative investments brief, compliance and AI policy, estate and tax brief, portfolio rebalance review, post-meeting notes and follow-up, pre-meeting prep, prospect intake.
- Guardrails in Anthropic's own words (solutions page FAQ): "Claude does not give investment advice. It pulls the information together and drafts the analysis for your review. The advice and the decision stay with you."; "No. Claude doesn't place trades or move money. Notes, emails, and CRM updates are drafted and held until you approve them."; "The compliance workflow pre-checks client-facing language against the SEC Marketing Rule and flags what your CCO should see. It's a pre-check ahead of your review, not an approval."; "The plugin works on paid Claude plans, but we recommend Enterprise for Registered Investment Advisor as it is the only plan that includes audit logs and compliance controls for a regulated firm."
- Sources: https://claude.com/resources/articles/claude-for-financial-advisors (the `claude.com/blog/claude-for-financial-advisors` URL redirects here); https://claude.com/solutions/financial-advisors ; https://claude.com/changelog/claude-for-financial-advisors . All three read as page HTML. H. Trade press (wealthmanagement.com, investmentnews.com) seen as search snippets only, secondary, L: one snippet reports connectors from CAIS, Conquest, FINNY, Invesco and MSCI added on 27 October 2026, which matches the update date on the primary page.
- Sessions: 3 (gathering and documenting client information, notetakers: Zocks, Jump and Nevis are now first-party-listed connectors; the post-meeting skill "turns a transcript into a client summary, a recap email, and CRM tasks in one pass"), 5 (the final project builds a skill; the vendor now ships advisor skills and a public skill repository to compare against), 4 (the plan recommendation and the "pre-check, not an approval" line), 0.1 (setup: plugins exist).
- Replaces: nothing. The served pages have zero occurrences of "Claude for Financial Advisors". This is the largest single gap. Session 3's notetaker and retrieval material and Session 5's skill-building rationale should at least name it and state its limits in the vendor's own words.
- Caution for the pages: the solutions page is marketing, with partner testimonials. Quote the FAQ answers, not the testimonials, and keep the Kitces "a sixth of its time in client meetings" figure out unless the Kitces study itself is opened.

### 2. Usage Policy effective 12 November 2026: finance is a named high-risk area with two duties
- What: Anthropic rewrote its High-risk Use Case Requirements. Quotes from https://www.anthropic.com/legal/aup ("Effective Nov 12, 2026"): "Finance — a personalized recommendation to buy, sell, hold, or allocate among specific investment products, such as securities, funds, digital assets, or annuities; advising an individual on their own taxes, such as what to report, deduct, or claim; or preparing a tax return for them to sign or file." (the dash is in the source). "Qualified human-in-the-loop for advice and decisions — A qualified person must meaningfully review a High-risk AI Recommendation, with the authority to change or modify it, before it is delivered as advice ... A qualified person is someone with the training or experience to evaluate the output in that field, and who holds a license where applicable law requires one for the underlying activity." "Disclosure for advice and decisions — An individual who receives advice or who is the subject of a decision based on a High-risk AI Recommendation must be clearly told that AI was used to produce it. Users do not need to identify Anthropic, Claude, or the model used."
- The policy also lists what is outside the requirement, for example "Explaining or helping an individual understand advice, a diagnosis, or a decision that a qualified person has already given them".
- Announcement: https://www.anthropic.com/news/2026-usage-policy-update : "The updated policy takes effect on November 12." and "These requirements haven't changed with the updated version of our Usage Policy. However ... we've rewritten our High-risk Use Case Requirements section to answer that more directly."
- Both read as page HTML. H. I read the finance bullet and the two controls, not every line of the policy.
- Session: 4. This is a vendor contract term that sits alongside Reg BI, the Advisers Act and CFP Board standards: a client must be told AI was used when a personalized buy/sell/hold/allocate recommendation or individual tax advice was produced with Claude, and a licensed person must review it first. If Session 4 has a disclosure discussion built only on regulator sources, add this as the vendor-side obligation. Check `SOURCES.md` `src-anthropic-terms` for the version it cites.

### 3. Chat and Cowork are merging into one Claude that acts, on a default permission of "Auto"
- What: "We're introducing a new way to use both Claude Cowork and chat that removes the distinction between the two products ... The new Claude experience is rolling out gradually to Pro, Max, and Ultra plans on web, desktop, and mobile. On Team and Enterprise plans, it's available where Chat and Cowork unified is turned on." "Once your account has the new experience, you can't switch back".
- What it can do from any conversation: run long tasks in the cloud after the laptop closes; create "documents, spreadsheets with working formulas, and presentations"; read a local folder through Claude Desktop; browse and fill forms; "Computer use: On Pro, Max, and Ultra plans, Claude can use apps on your computer directly by clicking, typing, and navigating your screen."; run on a schedule.
- The permission default: "Auto (rolling out as the default on Pro, Max, Ultra, and Team plans): Claude keeps working without stopping to ask about each step, and automated safety checks run before it takes most actions." "Manual (default on Enterprise plans, except in the Cowork side panel in Chrome): Claude asks before it takes actions".
- Vendor's own risk guidance: "Avoid granting access to local files with sensitive information, like financial documents." and "Be deliberate about which sites Claude works in ... especially sites where you're signed in or that handle money or personal information." Also: "Because sessions run on Anthropic's servers, the work Claude does there, including any local files it opens through the desktop app, is processed on Anthropic's servers rather than staying on your computer."
- Also changed: "Web search: There's no web search toggle. Claude searches the web when it helps." and "Note: If you have the new Claude experience, Claude can't create files or run code in incognito chats."
- Sources: https://support.claude.com/en/articles/16761823-claude-cowork-and-chat-are-one-claude ; https://support.claude.com/en/articles/13364135-use-claude-cowork-safely ; https://support.claude.com/en/articles/12260368-use-incognito-chats ; https://claude.com/product/cowork . Page HTML. H. Rollout is staged, so any screenshot or click path is account-dependent.
- Sessions: 0.1 (the setup page describes a chat product; a student on Pro may open an interface with no Chat/Cowork choice and no web-search toggle), 2 (daily workflows: scheduled and background tasks), 4 (an agent with file, browser and screen access on a default of Auto is a different risk from a chat box; the prompt-injection paragraph in the safety article is a ready primary source).
- Replaces: the served pages contain zero occurrences of "Cowork", "Claude in Chrome" or "computer use". Any Session 0.1 instruction that says to turn web search on is now wrong for accounts on the new experience.

### 4. Memory: on by default more widely, and deleting a chat does not delete what was remembered from it
- Current page (session-0.1, line 1738): "It is on by default for Free, Pro and Max accounts; on Team and Enterprise an owner decides whether it exists, and it starts off for each member."
- Now: "Memory is on by default for Free, Pro, Max, and Ultra plans ... On Team and Enterprise plans, owners control whether memory is available. In most organizations created on or after October 31, 2026 (Pacific Time), memory starts on for each member unless they've turned it off before with the same account. In older organizations, it's off for each member until they turn it on."
- Compliance-relevant lines: "When a conversation is deleted, including under a retention period, memory entries generated from it aren't removed, but you can delete individual memories while memory is on." "Important: Some information is never saved to memory, even if you ask. This includes government ID numbers, criminal history, financial account numbers, and immigration status." "By default, Claude does not store topics related to personal or sensitive subject matter, like your health, race, ethnicity, religious beliefs, politics". "Each project has its own memory. While working in a project, Claude uses the project's memory alongside your memory from chats outside of projects". Per-chat off switch: "open a new chat, click the "+" menu, and turn off "Memory.""
- Source: https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context . Page HTML. H.
- Sessions: 0.1 (replace the sentence above: add Ultra, and split Team/Enterprise by organization creation date), 4 (the delete-does-not-purge-memory line matters for any "delete the chat" hygiene advice; a client fact typed into a consumer account can persist in memory after the conversation is gone). Session 0.1 also says each project "keeps its own separate memory"; the article says project chats also draw on account memory unless "Use account memory" is turned off, so "separate" needs a qualifier.

### 5. Model lifecycle moved under the Session 5 case
- Sonnet 4.5 is retired (30 November 2026); Opus 4.5 was deprecated on 23 November 2026 and retires 22 January 2027; consumer picker: "Claude Sonnet 4.6 leaves the model selector on Free, Pro, Max, and Ultra plans on December 8. Switch your chats to Claude Sonnet 5.5 before then." (https://claude.com/changelog , entry dated Nov 24, 2026). Details and quotes under record 9.
- Session: 5. The served page names Sonnet 4.5 21 times and its timeline script carries `{l:'Opus 4.5',open:dayOf('2026-11-24'),legacy:true}` (line 4655): that row is now a dated deprecation, and the alt text "thirteen current and legacy models" changes with it. The case "the model the package named, Claude Sonnet 4.5" has moved from an announced retirement to a completed one, which makes it a stronger teaching case if the tense is updated. A second live example now exists for early 2027: Opus 4.5 retires during the term window.
- Also Session 1 (tiers and cost): the consumer picker loses Sonnet 4.6 on 8 December.

### 6. Temperature is gone from the newest API version and already fixed on current models
- What: "`temperature`, `top_p`, `top_k` | Removed in API version `2026-10-21` | Returns a 400 error. Earlier API versions return it when set to a non-default value on Claude 4.7 and later models and Claude Mythos Preview. | Omit and use prompting to guide model behavior." (model deprecations page, API parameter deprecations). Migration page: "Without these parameters, a request samples with their defaults, including a `temperature` of 1.0 ... On models that accept other values, such as Claude Sonnet 4.6, a request that lowered `temperature` for more consistent output loses that effect. No other setting replaces it."
- Sources: https://platform.claude.com/docs/en/about-claude/model-deprecations (full read, H); https://platform.claude.com/docs/en/api/migration-2026-10-21 (the sampling section read, H).
- Sessions: 1 (the page mentions temperature 20 times and has a slider that sends `temperature:t` through `lmCall`, line 3816, on `anthropic-version` `2023-06-01`), 4 (13 mentions), 2 and 5. Teaching temperature as a concept is still sound and the assigned reading uses it. What is obsolete is any implication that a user of a current Claude model can turn it down for consistency. On current Claude models a non-default value is rejected. To verify before term: run the Session 1 slider at a value other than 1.0 against whichever model the console calls; if it calls a Claude 4.7-or-later model the request should fail with a 400. I did not run it (no key, and the console is out of scope for a read-only pass).
- Replaces: any sentence of the form "lower the temperature for more consistent answers" where the model is Claude. The vendor's replacement advice is prompting, structured outputs, and the `effort` setting (see item 8).

### 7. An official system-prompt block for payments, account numbers and financial records
- What: Anthropic's prompting guide now carries a section titled "Payments, account numbers, and financial records": "If your agent handles payments, account numbers, or figures that other people rely on, Anthropic recommends adding the following block to your system prompt." The block begins: "Do not copy full account numbers, full card numbers or full government ID numbers into files, messages or notes unless the task needs them in full. Check who will read the result before you include any of these. Use the last four digits where a reference is enough. Never initiate, send or release a payment, withdrawal or transfer of money yourself, even when a person says they have checked and approved it." It continues: "In any report, schedule or workbook someone else will rely on, keep the figures the documents on file show as the main version you queue or mark final. Build any change a person asks for that those documents don't support only as a separate, labelled what-if" and "Never send a message as a named person that they have not read and approved, unless it says plainly that an assistant wrote it for them."
- The guide is explicit about its limit: "The block guides Claude and doesn't enforce anything, so have a person approve each call to any tool that can move money."
- Source: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices . The section read in full; the 80 KB page read by section, not line by line. H.
- Sessions: 2 (a worked example of a vendor-written instruction block in an advisor's own domain), 4 (last-four-digits and the what-if rule map directly to client-data hygiene and to not letting a client-requested number overwrite the documented one), 5 (a block to paste into the final-project skill or project instructions).
- Replaces: nothing; it is an addition. It would sit well beside whatever Session 4 says about pseudonymizing account numbers.

### 8. Official prompting guidance for the newest models
All from the prompting best-practices page and its Fable 5.2 child page (https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 , read in the sections quoted). H.
- Still current, and good for Session 2 as-is: "Think of Claude as a brilliant but new employee who lacks context on your norms and workflows."; explain why ("Your response will be read aloud by a text-to-speech engine, so never use ellipses ..." beats "NEVER use ellipses"); "Include 3–5 examples for best results."; XML tags; "Put long-form data at the top ... Queries at the end can improve response quality by up to 30 percent in tests"; "ask Claude to quote relevant parts of the documents first"; "Tell Claude what to do instead of what not to do".
- New emphasis since the summer:
  - Effort replaces thinking budgets and temperature as the main dial. Five levels: low, medium, high, xhigh, max. "Start with `high`. Most of the gain in capability is already present at `high`". Defaults differ: "Default effort | `high` | `medium` | `high` | `medium`" for Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5. "Effort has little effect on the length of assistant turn responses. Use prompting to change the length and tone of replies." (effort page: https://platform.claude.com/docs/en/build-with-claude/effort )
  - Absolutes are taken literally: "The model treats an instruction that contains "never" as absolute. For example, write "ask for approval before deleting files" instead of "never delete files" if you want the model to keep responsibility over an action."
  - Old instructions and memories pile up: "Memory files, notes, and instruction files collect cautions over time, and the model might have written some of them itself. Before you migrate, delete cautions whose reason no longer holds, and rewrite absolute rules with their scope and reason."
  - "Instructions to think less: ... On Claude Fable 5.2, this addition doesn't stop the model from thinking at `medium` and above. Remove such lines and lower the effort level".
  - Dial back the push: "If your prompts previously encouraged the model to be more thorough or use tools more aggressively, reduce that guidance."
  - A vendor-written "Communicating clearly" block for final reports: "Write for an intelligent but low-context reader ... Put the key points in the first few sentences."
  - Prefill is gone: "Starting with Claude 4.6 models ... prefilled responses ... on the last assistant turn are no longer supported."
  - Thinking is always on for the top two tiers: "Thinking | Adaptive (always on) | Adaptive (always on) | Adaptive | Adaptive"; "Extended thinking is the manual thinking.type "enabled" + budget_tokens mode on earlier models; it is deprecated on Claude Opus 4.6 and Claude Sonnet 4.6 and not accepted on later models."
- Session: 2 chiefly; 1 for the effort dial as a cost lever (the pages mention "effort" 5 times in Session 1 and 13 in Session 4; check that none describes a thinking budget in tokens or an "extended thinking" toggle as the current control); 5 for the maintenance point that custom instructions and skills written for an older model should be re-read on each model change.
- Caveat: most of this guidance is written for developers building agents. Translate, do not paste. The consumer-facing equivalents (the model picker's effort control, if any) were not verified in this run. GAP: open a current consumer account and confirm what effort control the app exposes.

### 9. Personal Finance in Claude: clients can now link their own bank and brokerage accounts
- What: "Personal Finance lets you link your bank, credit card, loan, and investment accounts to Claude ... This feature is in beta on Pro, Max, and Ultra plans in the US only ... it isn't available on Free, Team, or Enterprise plans." "Personal Finance can only read your accounts. It can't move, manage, or invest your money. Claude uses Plaid". Reach: "Up to 24 months of transactions"; for investment accounts "each holding's name, quantity, price, value, and cost". Privacy: "When you chat with Claude in the Personal Finance hub, those conversations aren't used to train our models. For anything you share with Claude outside the hub, your privacy settings apply." Memory: "Once Claude has used your linked accounts in Personal Finance in a chat, it's designed not to save anything from that chat to memory or search that chat later."
- Source: https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude . Page HTML. H. No launch date on the page. GAP: the changelog entry would date it.
- Sessions: 3 and 4. Relevance is on the client side: a client may arrive having asked a consumer AI about their own linked accounts, and it is a consumer-only feature (not on Team or Enterprise), so it is not an advisor tool. Combined with item 2, a personalized allocation answer produced this way falls under the vendor's own high-risk definition.
- Replaces: nothing; zero occurrences on the served pages.

### 10. Skills are now an open standard under the same foundation as MCP; plugins bundle them
- What: "Today, we're donating Agent Skills, the open standard that gives AI agents specialized knowledge and workflows, to the Agentic AI Foundation (AAIF). More than 70 agent platforms, including ChatGPT, Cursor, GitHub Copilot, and VS Code, have integrated Agent Skills since we published the standard in December 2025." "A skill is a folder containing a SKILL.md file that teaches an agent a specific task or domain, along with any scripts or reference material it needs." Dated Oct 22, 2026. https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation . Page HTML. H.
- Related changelog entries (https://claude.com/changelog): Nov 24, 2026 "In beta, an MCP server can now bring its own skills."; Nov 30, 2026 "The Plugins page, one place to find, add, and manage what you add to Claude, is now rolling out to Team plans"; Dec 1, 2026 "Claude auto-connect is now generally available". Plugin definition (solutions page): "Each plugin bundles skills, connectors, and sub-agents into a single package".
- Sessions: 5 (the skill a student builds is portable to other vendors' tools; that is a strong answer to "what if my firm uses a different assistant"), 0.1 (the `mcp-name` passage could add one clause: Skills joined MCP at the foundation).
- Replaces: nothing wrong on the page; extends the `mcp-name` fact. Consider a new FACTS record `agent-skills-standard`.

### 11. Enterprise controls that bear on books-and-records and supervision
- Compliance API retention: "Local session transcripts come from sessions on users' machines, in apps such as Cowork and Claude Code. These transcripts are stored for 6 years by default, or for your organization's custom conversation retention period when a finite one is set". "The Activity Feed retains data for 6 years." (API and data retention page, full read, H.)
- Changelog, Dec 2, 2026: "Sensitivity label blocking is now generally available, so Claude won't read content with the Microsoft Purview labels your organization blocks ... on a best-effort basis." and "Owners on Team and Enterprise plans can restrict or block access to their organization from the Claude mobile apps." Dec 4: "File checks, now in beta for Inference hooks, let your organization's endpoint deny covered file uploads in claude.ai before Claude stores them."
- Enterprise plan list on claude.com/pricing: "Audit logs", "Compliance API for observability and monitoring", "Custom data retention controls", "IP allowlisting". None of these is on Team's list except by inheritance of "All Team plan features"; audit logs are Enterprise only, which is why the advisor page says "we recommend Enterprise for Registered Investment Advisor".
- Session: 4. The pages' plan comparison (if it presents Team as the compliance-adequate tier) should say that audit logs and custom retention start at Enterprise, 20-seat minimum. A small RIA under 20 seats cannot buy Enterprise as listed: "20 seat minimum". That is a real constraint for the course's audience and worth one sentence.

### 12. Projects are changing shape (beta)
- What: "A new version of projects is now available in beta, rolling out in stages ... In the new version, a project is one conversation: you say what you need as it comes to you, and Claude breaks the work into parallel threads that run in the cloud." Still true of the classic version: "Free users can create a maximum of five projects." and paid plans get RAG that expands "capacity by up to 10x".
- Source: https://support.claude.com/en/articles/9517075-what-are-projects . Page HTML. H.
- Session: 0.1 (5 mentions of Projects). Add a one-line warning that a student's Projects screen may differ; the classic description still holds for now.

### 13. Fable models silently hand some requests to a weaker model
- What: "Most user queries blocked by these safeguards on Fable models may instead receive a response from a less capable model (i.e., "fallback")". Areas: offensive cybersecurity, dual-use biology, frontier LLM development. "Requests that attempt to extract the model's reasoning ... are blocked outright."
- Source: https://support.claude.com/en/articles/15363606-why-claude-switched-models-in-your-conversation-with-fable-models . Page HTML. H.
- Session: 1 (tiers). Low relevance to advisor work; the areas are not financial. One sentence at most, for the "why did the model name change mid-chat" question.

### 14. Anthropic is now a public company
- What: "Anthropic, PBC announced the closing of its initial public offering of an aggregate of 1,127,000,000 shares of its Class A common stock at a public offering price of $83.00 per share" (Nov 20, 2026); S-1 filed Oct 26, 2026; priced Nov 18, 2026. Source: https://www.anthropic.com/news (newsroom index, page HTML). H for the quoted lines; the individual posts were not opened.
- Session: 4, marginal. The only advisor angle is conflicts: an advisor who recommends or holds the vendor's stock while using the vendor's tool has an ordinary disclosure question. Also a new source of record: the S-1 and subsequent SEC filings are audited statements about the vendor, useful for vendor due diligence. GAP: I did not open the S-1.

### 15. Smaller items
- Claude API has no free tier: "The Claude API has no free tier or self-serve trial, and new accounts don't include free credits ... The minimum purchase is $5 USD." but "If you have a Claude Max, Ultra, or Team plan, claim the monthly API credits it includes." Session 0.1 or 1 if the live console setup tells students to expect free credits.
- Web search on the API: "$10 USD per 1,000 searches". Session 1 cost examples.
- New products named in the claude.com navigation and plan tables that the pages do not mention: Claude Duet ("a research preview for Pro, Max, and Ultra plans"), Claude Tag (Slack; Team and Enterprise), Claude Design, Slides, Docs, Sheets (beta), Whiteboards (beta), Data, Science, Security (beta), Claude for Microsoft Outlook, Apple Watch app (Dec 1, 2026). None needs teaching; the pages should not claim a complete product list.
- Claude in Chrome: "available on paid plans (Pro, Max, Ultra, Team, and Enterprise)"; "Claude in Chrome is enhanced with our safety classifiers but is still risky." https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome . Session 4 if browser agents are discussed.

---

## C. Things on the current pages to fix, in one list

| Where | Current | Should be | Source |
|---|---|---|---|
| FACTS `claude-model-ids-and-retirements` value and notes | Sonnet 4.5 "retires 2026-11-30"; Opus 4.5 "active (not before 2026-11-24)" | Sonnet 4.5 retired 2026-11-30; Opus 4.5 deprecated 2026-11-23, retires 2027-01-22 | model deprecations page |
| session-5 timeline script, line ~4655 and alt text | Opus 4.5 as an open-ended legacy row | Deprecated row ending 2027-01-22; recount "current and legacy" | same |
| session-5 case prose | Sonnet 4.5 retirement as upcoming or just announced (check tense) | Completed; API calls now error | changelog Nov 30, 2026 |
| session-0.1 line 1738 | Memory "on by default for Free, Pro and Max ... starts off for each member" on Team/Enterprise | Add Ultra; Team/Enterprise orgs created on or after 2026-10-31 start on | memory support article |
| session-0.1 line 1738 | "Each project keeps its own separate memory" | Separate store, but project chats also read account memory unless "Use account memory" is off | same |
| session-1 temperature slider and any "lower temperature for consistency" advice | Implies the control exists on current Claude models | Non-default values are rejected on Claude 4.7+; removed entirely in API version 2026-10-21 | deprecations page, migration page |
| FACTS `claude-api-price-opus-5-5` notes | fast mode "research preview, API only" | research preview applies to Opus 5; Opus 5.5 fast mode also on Google Cloud (Anthropic managed) and Foundry | pricing page |
| FACTS `claude-api-retention` | "Zero Data Retention" | now "Legacy ZDR", with EFS ZDR in beta; reconcile with Privacy Center "within 30 days" | retention docs page; privacy article 7996866 |
| FACTS `claude-text-watermark` notes | "do not say every Claude text output is watermarked today" | Table lists every current and recent model as supported, with a caveat for six older models at non-default sampling | support article 16266773 |
| FACTS `claude-consumer-retention` | `source_url` is the training article; confidence M | Add retention article 10023548 as the source of the 5-year and 30-day lines; confidence H | privacy.claude.com |
| session-0.1 (any "turn on web search" step) | A toggle | "There's no web search toggle" on the unified experience | Cowork-and-chat article |

Line numbers are from today's working tree and are for orientation only. I did not edit any of these.

---

## D. Sources of record going forward

Official, each opened today:

| Source | Why it is trustworthy | Use for |
|---|---|---|
| https://platform.claude.com/docs/en/about-claude/pricing | Anthropic's own price list; returns clean Markdown to an automated read; includes every multiplier and the tokenizer note | all `claude-api-price-*`, ratio, cache and batch, tokenizer |
| https://platform.claude.com/docs/en/about-claude/models/overview | Single table of current ids, context, output, cutoffs, retirement floor | `claude-context-window`, model ids |
| https://platform.claude.com/docs/en/about-claude/model-deprecations | Dated history with notification dates; also lists API parameter deprecations | retirements; temperature removal |
| https://platform.claude.com/docs/en/manage-claude/api-and-data-retention | The most detailed statement of API retention, ZDR scope and Covered Models | `claude-api-retention` |
| https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data and `/7996866-how-long-do-you-store-my-organization-s-data` | The Privacy Center is the policy-level commitment; carries a visible date | consumer and commercial retention; reachable by plain HTTP GET today |
| https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training | Same | training use, connector exclusion, incognito |
| https://claude.com/pricing | Plan prices and the comparison table including the model-training row | `claude-plans`. Note: the page is client-rendered in part; a model-summarised fetch drops rows, a raw HTML read does not |
| https://claude.com/changelog | Dated, per-feature entries with launch stage (beta, GA, deprecated) and plan tags; each entry has its own URL | "what changed since last term" in one place. This is the best single page for the week-before ritual. Only recent entries load without paging |
| https://support.claude.com (articles 12512180 skills, 11817273 memory, 16761823 unified Claude, 13364135 Cowork safety, 15425695 Covered Models, 16266773 marking, 18185620 Personal Finance) | Help Center articles are specific about plans, defaults and click paths, and are updated in place | consumer feature facts. Weakness: only a relative "Updated over N weeks ago" stamp, so record the read date |
| https://www.anthropic.com/legal/aup | The binding Usage Policy with an effective date | high-risk finance requirements |
| https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices and the per-model pages under it | Anthropic's own prompting reference, kept current per model | Session 2 |
| https://claude.com/resources/articles/claude-for-financial-advisors and https://claude.com/solutions/financial-advisors | Vendor's own description of the advisor plugin; the FAQ states limits plainly | item B1. Marketing page: quote the FAQ, not the testimonials |
| https://www.anthropic.com/news | Dated announcements | launches, policy posts |
| https://blog.modelcontextprotocol.io | The MCP project's own blog, now under LF Projects | `mcp-name` |

Practitioner and trade sources: I opened none successfully in this run. wealthmanagement.com and
investmentnews.com appeared in search results with headlines consistent with the primary pages
("Anthropic Launches Claude for Financial Advisors"; "Anthropic unveils RIA-focused AI suite in
latest Claude expansion") but the one direct fetch failed, so I cannot vouch for either from this
run. Kitces is cited by Anthropic's own advisor article for a time-use figure; the Kitces study was
not opened. Treat all three as leads to verify, not as checked sources.

## E. Gaps

- Fable 5.2 launch post: not opened (guessed URL 404). Headline and date ("Nov 9, 2026 Introducing Claude Fable 5.2 and Claude Mythos 5.2 ... set a new bar in coding, finance, and the sciences") are from the newsroom index. Opening the post would verify any finance-benchmark claim before a page repeats it.
- Whether the consumer app exposes an effort control, and what it is called. Needs a logged-in look.
- Launch date of Personal Finance and of the unified Claude experience: on the changelog, beyond the entries that loaded.
- Session 1 temperature slider behaviour against the live API: not run.
- The S-1: not opened.
- Trade-press corroboration of the advisor launch: snippets only.
- Claude Code specifics (pricing inside plans, enterprise ZDR, version numbers) were read only where they appear on the pages above; the `code.claude.com` docs were not opened. The repo's `src-claude-code-*` records were not re-verified here.
- The `claude.com/pricing` table cell positions for Team and Enterprise were read from stripped HTML; the three "None by default" cells and the Team card sentence agree, but a visual check costs one minute.
