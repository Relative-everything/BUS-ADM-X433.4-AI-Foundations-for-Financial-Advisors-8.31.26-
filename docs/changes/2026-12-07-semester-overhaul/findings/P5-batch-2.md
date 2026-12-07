# P5 batch 2: source re-read (2026-12-08)

Read 2026-12-08, batch 2 of the Phase 5 source re-read: 28 records. Read-only; no repository file other than this one was changed.

Counts: CONFIRMED 6 · CORRECT THE RECORD 13 (of which 7 also CORRECT THE PAGE) · CORRECT THE PAGE only 1 · UNREADABLE 8. Three of the 13 (src-magesh, src-fbi-ic3-2025, src-secure2-107) had an unreadable record link and were checked against the authors' preprint, the report PDF and the GPO statute text instead.

| Key | Verdict | Confidence earned | Note |
|---|---|---|---|
| src-magesh | CORRECT THE RECORD + PAGE (journal link UNREADABLE; read arXiv v1) | M today (H only if the journal article was read earlier) | 17/33/43%, 202 queries, misgrounded all match preprint; "tested May 2024" true only of Westlaw (others 22 Mar to 22 Apr 2024) |
| src-sampling | UNREADABLE | not re-earned (page chip already M) | github.io blocked; repo page confirms author and purpose only; "nine controls", 2024-07 unverified |
| src-laplace | UNREADABLE | not re-earned | gutenberg.org blocked; no chips, no measured claim |
| src-dahl-fictions | CORRECT THE RECORD | H for 58–88%; M for 69% | Four models tested (PaLM 2 omitted from record); "69%" not in article text, only Figure 6 image |
| src-eo-14434 | CONFIRMED | H | Sec. 2(a), 3(a), 3(b) quoted; "legislative definition due" is really proposed language due to the President |
| src-daly | CORRECT THE RECORD + PAGE | H once wording follows the speech | Speech says "liability questions", "How would we supervise it?", "request for engagement"; not "responsibility", not "comment" |
| src-synthid | CORRECT THE RECORD + PAGE | M | Page supports images/video/audio/Gemini text and detection only; no pixels, screenshot, tournament sampling, Imagen |
| src-directory | CONFIRMED | H | Sidebar entry now "Customize" or "Plugins" |
| src-tools3 | CONFIRMED | H | Dated June 2, 2026; "(each search or page read is one)" is the page's gloss |
| src-gemini-privacy | CORRECT THE RECORD + PAGE | H for corrected figures; M not earned for 72 hours | Updated 2 Dec 2026: setting is "Gemini History"; off-state "around 2 months", not 72 hours |
| src-meta-feed | UNREADABLE | not re-earned | tomsguide.com blocked |
| src-anthropic-api-credits | CORRECT THE RECORD | H | Title now "...Max, Ultra, and Team plans"; $200 tier is Ultra; first quotation reworded on the page |
| src-gemini-api-terms | UNREADABLE + CORRECT THE RECORD (link) | not re-earned | 301 to aistudio.google.com/docs/terms, host blocked |
| src-fbi-ic3-2025 | CORRECT THE RECORD + PAGE (press release UNREADABLE; read report PDF) | H for figures | All five figures match the report; "undercount" / "a floor" not found in the report |
| src-unit42-ipi | UNREADABLE | not re-earned | unit42.paloaltonetworks.com blocked |
| src-agent-skills | CORRECT THE RECORD (minor) | H | Limits match; plans now "Pro, Max, Ultra, Team, and Enterprise ... with code execution enabled" |
| src-anthropic-thinking | CORRECT THE RECORD + PAGE | H for the date only | Feb 24, 2025 visible thinking confirmed; "fallback when thinking is off" not on the page |
| src-finra-4511 | CORRECT THE RECORD (minor) | H (both texts read) | 4511(a)-(c) quoted; three-year figure is 17 CFR 240.17a-4(b)(4), read on govinfo; add that link |
| src-api-migration-2026-10-21 | CORRECT THE RECORD | H | 400 on temperature/top_p/top_k confirmed; "SDKs from major version 1.0" wrong (Python 2.0.0, Java 3.0.0, C# 13.0.0 ...) |
| src-dellacqua | UNREADABLE | not re-earned | ssrn.com and hbs.edu blocked; session-5:3640 says more than the record |
| src-pew-ai-summaries | UNREADABLE | not re-earned | pewresearch.org blocked |
| src-claude-code-marketplace | CONFIRMED | H | `published: 2026` not on page |
| src-secure2-107 | CORRECT THE RECORD (minor; congress.gov UNREADABLE, read GPO text) | H | Sec. 107(c) quoted in full; two chips do rest a cohort claim on it; session-2 and case-2 state the cohort differently |
| src-aa-leaderboard | CORRECT THE PAGE | M (live) | Snapshot 65/62/60/59 matches today; "Opus 5.5 54 at High against 58 at Max" does not (52/59) |
| src-claude-privacy-training | CORRECT THE RECORD + PAGE | M as recorded; H with both articles | 5-year, 30-day, 2- and 7-year figures are on article 10023548, not 10023580; no "Ultra", no default on either |
| src-claude-web-search | CONFIRMED | H | All four scope points quoted |
| src-claude-connectors | CONFIRMED | H | All four scope points quoted |
| src-karpathy-intro | UNREADABLE | not re-earned | youtube.com blocked |

Method note. Pages were fetched on 2026-12-08 from this container with curl through the agent proxy (HTTP status and final URL recorded per record) and the returned HTML was read as text; where curl was refused, WebFetch was tried. Quotations below are copied from the fetched page text. Nothing is from memory.

## src-directory

- Fetch: HTTP 200, no redirect, https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory. Page shows "Updated this week"; no publication date (record's "not applicable" stands).
- Title: "Browse skills, connectors, and plugins in one directory" — matches.
- Customize sidebar and three tabs: "Click "Customize" or "Plugins" in the left sidebar. On the web, you can also go to the Customize page ( claude.ai/customize )." / "Click on the tab you want to view: Skills, Connectors, or Plugins." Supported, with one drift: the sidebar entry is now "Customize" **or "Plugins"**, and a fourth step "Open the Discover tab." follows.
- Install and enable: "Once installed, the skill appears in Customize > Skills and is enabled by default ... You can toggle it off at any time".
- View-only: "Skills you install from the directory are view-only. You can use them, but you can't edit their contents."
- Connect: "The connectors tab shows the same catalog of services you can connect Claude to, now in the unified view. Click "Connect" on any service to start the authentication flow."
- Chips (session-0.1:1641 "Click Customize in the left sidebar and open the Connectors tab."; :1936 footer): within the source. Note for the page owner, not a correction: a learner whose sidebar reads "Plugins" rather than "Customize" is covered by the source's "or" but not by the page's sentence.
- Verdict: CONFIRMED. Confidence H earned (primary page read in full).

## src-tools3

- Fetch: HTTP 200, no redirect. Page dated "June 2, 2026" — matches `published`.
- Web search: "Web search is best for straightforward, factual queries that can be answered with one or two tool calls, such as checking the weather ..." — matches.
- Research: "Research is optimal for comprehensive information gathering requiring five or more tool calls over 1-3 minutes, creating in-depth reports by synthesizing information from multiple sources across the web and your integrations." — matches.
- Combined behaviour: the page's combined section is "Use research and extended thinking together" ("Combining extended thinking with research allows Claude to both plan its approach thoughtfully and execute comprehensive information gathering"). The record's scope says "the combined behaviour of the two" after naming web search and research; the page combines research with extended thinking, not with web search. Minor wording slip in `scope`; no page sentence depends on it.
- Chips: session-0.1:1586 "Web search suits a plain factual question that one or two searches can answer. Research suits a broad question: it makes five or more tool calls (each search or page read is one) over one to three minutes and writes a longer report from many sources." Supported ("produces a longer final report"). The parenthesis "(each search or page read is one)" is the page's own gloss: NOT FOUND ON PAGE, the source does not define a tool call. The page says "one or two searches" where the source says "one or two tool calls"; small. :1599/:1600 feedback lines are within the source.
- Verdict: CONFIRMED (one scope wording slip, one unsourced gloss noted). Confidence H earned.

## src-claude-privacy-training

- Fetch: HTTP 200, no redirect, https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training. Page dated "March 16, 2026". Title "Is my data used for model training?" matches. (The record's retrieval note says the host was unreachable and the figures came from search snippets; it is reachable today and was read in full.)
- What article 10023580 says: "This article is about our consumer products such as Claude Free, Pro, Max and when accounts from those plans use Claude Code. For our commercial products such as Claude for Work and the Anthropic API, see here." / "We will use your chats and coding sessions (including to improve our models) if: You choose to allow us to use your chats and coding sessions to improve Claude ... Your conversations are flagged for safety review ... By otherwise explicitly opting in to training". / Feedback: "When you provide us feedback via our thumbs up/down button, we will store the entire related conversation ... in our secured back-end for up to 5 years."
- **"up to five years in training pipelines": NOT FOUND ON PAGE 10023580.** It is on the sibling article 10023548 "How long do you store my data?" (HTTP 200, same host, read in full): "If you allow us to use your chats or coding sessions to improve Claude, we may retain your data in a de-identified format for up to 5 years in our model training pipelines. This retention period only applies to new or resumed chats after the model training setting has been enabled."
- **"removed from back-end storage within 30 days": NOT FOUND ON PAGE 10023580.** On 10023548: "You control your chats with Claude and can delete your conversations at any time. When you delete a conversation it's: Removed from your chat history immediately / Deleted from our back-end storage systems within 30 days". Note the source states this as the standard rule for any deleted conversation; it does not make it conditional on the training setting being off.
- **"flagged content up to 2 years, safety classifier scores up to 7 years": NOT FOUND ON PAGE 10023580.** On 10023548: "We retain inputs and outputs for up to 2 years and trust and safety classification scores for up to 7 years if your chat or session is flagged by our automated trust and safety systems as violating our Usage Policy."
- Thumbs feedback 5 years, whole conversation: on 10023580 (quoted above) and on 10023548 ("we retain data associated with that submission for 5 years").
- "Applies to Free, Pro and Max accounts, not to Team, Enterprise or the API": supported by the first quotation (the page says "Claude for Work and the Anthropic API", not "Team, Enterprise"). **"Ultra" does not appear on either article** as fetched.
- The name "Help improve Claude": NOT FOUND ON either page; they say "improve Claude", "Model Improvement in your Privacy Settings" and "the model training setting". (The name may be the label in the product; these two pages do not carry it.)
- Default state: neither page says whether the setting starts on or off. Neither page contains "opt-out" or "on unless you turn it off".
- Chips:
  - session-0.1:1447–1461, session-4:4202/4206/7578/7920, session-5:2985, cases/case-1.html:1670, cases/case-4.html (CH.ret): every five-year / 30-day / two-year / seven-year figure chipped to this key is real but sits on article 10023548, not on the cited article. The numbers are right; the citation points at the wrong article.
  - session-0.1:1447: "Free, Pro, Max and Ultra accounts carry a setting called Help improve Claude." and "Model training on these plans is opt-out: it is on unless you turn it off." carry H chips to other keys, not this one; this source supports neither "Ultra" nor a default. The same passage later says "This page does not say which way your account starts", which contradicts the page's own "it is on unless you turn it off" two sentences earlier. Flag for the owner of those other chips.
  - cases/case-1.html:1670 "removal of a deleted conversation within 30 days when it is off" and session-4:7920 "30 days if training is off, five years if it is on": the source gives 30 days for any deleted conversation and five years for de-identified data when the setting is on; "30 days when it is off" is a fair reading only for a conversation the person deletes. session-4:7920 "30 days if training is off" drops the "deleted" condition: the source does not say undeleted chats go after 30 days.
- Verdict: CORRECT THE RECORD — either add article 10023548 as the source of the retention figures (title "How long do you store my data?", link https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data; FACTS claude-consumer-retention already names it as source_url) or repoint the link; replace the "primary-domain snippets" retrieval note with a full read (2026-12-08); `published` can be "2026-03-16" for 10023580. Also CORRECT THE PAGE for session-4:7920 (see list). Confidence: with both articles read in full the figures now earn H; as the record stands (figures attributed to a page that does not carry them) M is right.

## src-anthropic-api-credits

- Fetch: HTTP 200, no redirect. **Title is now "API credits for Max, Ultra, and Team plans"** (record: "API credits for Max and Team plans").
- Amounts: "Monthly amount: $100 USD (Max), $200 USD (Ultra), up to $500 USD (Team, pooled*)". Record's "Max 5x ... $100, Max 20x $200": CONTRADICTED as worded; the page has no "5x" or "20x"; the $200 tier is called Ultra. Team: "credits for all seats are pooled into one monthly balance, capped at $500 USD" — matches.
- Claim by linking: "To claim them, you link a Claude Console organization to your plan. Credits then arrive in that organization each billing cycle (or monthly for annual plans)". "Each plan links to one Console organization". No rollover: "Unused credits expire at the end of each billing cycle (or monthly for annual plans) and don't roll over."
- Record's first quotation "Every API key and workspace in the linked organization draws from the same balance.": NOT FOUND ON PAGE verbatim. The page now reads: "Sharing. All usage of the covered products in the linked organization draws from the same balance. To cap spending on a project, give it its own workspace and set that workspace's spend limit."
- Second quotation: found verbatim: "If the organization has no credits left, API requests stop until your next monthly API credits arrive. Usage is never charged to your Claude plan." The page continues: "To keep building, purchase credits or turn on auto-reload on the Billing page".
- Covers: "Claude API, Claude Managed Agents, the Claude Agent SDK, and playground"; doesn't cover "Claude Code, extra usage in the Claude apps" — matches.
- Chips (session-1 and session-4 console boxes): "a key your instructor issued from the course workspace draws on a class balance that stops when it is spent, and nothing is charged to you". The source supports "draws from the same balance" and "API requests stop" when no credits are left, and "Usage is never charged to your Claude plan". "Nothing is charged to you" holds for a student who holds only a key; the source adds that requests stop only if the organisation has not bought credits or turned on auto-reload ("Included credits are spent first, then any credits you've purchased"). That is a condition on the instructor's organisation, not stated on the page. Within tolerance; noted.
- Verdict: CORRECT THE RECORD (title; "Max 5x / Max 20x" to "Max / Ultra"; the first quotation to the page's current wording). Confidence H earned (primary read in full).

## src-claude-web-search

- Fetch: HTTP 200, no redirect. "Updated this week". Title matches.
- Models: "You can have Claude search the internet ... when using the following models: Fable 5.2, Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.1, Opus 5, Sonnet 5, Fable 5, Opus 4.8, Opus 4.7, Sonnet 4.6, Opus 4.6, Haiku 4.5".
- No toggle: "Note: If you have the new Claude experience, there's no web search toggle. Claude searches the web when it helps."
- + menu: "Click on the "+" button in the lower left corner of the chat window. Find "Web search" in the dropdown and click on it."
- Citations: "Every response includes citations, so you can easily verify sources yourself."
- Owner step: "An Owner or Primary Owner must first enable web search for the entire workspace in Organization settings > Capabilities."
- Chip session-0.1 (section 04) "If your screen has a Web search switch (in the + menu on many screens), turn it on. On the newer layout there is no switch: Claude searches the web when it helps." Within the source.
- Verdict: CONFIRMED. Confidence H earned.

## src-claude-connectors

- Fetch: HTTP 200, no redirect. "Updated today". Title matches.
- "Connectors let Claude access your apps and services, retrieve your data, and take actions within connected services. Claude inherits each person's permissions from the connected service. If someone can't access a specific file, channel, or record in the source system, the connector can't reach it from Claude either. Custom connectors that use a shared credential reach whatever that credential can access."
- "Important: When connecting to a service, you're granting Claude permission to access and potentially modify data within that service based on your account permissions."
- "Before members of Team and Enterprise plans can use connectors, an Owner or Primary Owner needs to enable them for the organization."
- Chips (session-0.1 section 05, five body chips): each sentence matches the quotations above. The page's "a connector reaches what you can reach" omits the source's shared-credential exception ("Custom connectors that use a shared credential reach whatever that credential can access"); an omission, not an overstatement for the directory connectors the page is about.
- Verdict: CONFIRMED. Confidence H earned.

## src-agent-skills

- Fetch: HTTP 200, no redirect, platform.claude.com/docs/en/agents-and-tools/agent-skills/overview. Title "Agent Skills" (page heading; matches).
- "Every Skill requires a SKILL.md file with YAML frontmatter" / "Required fields: name and description" / name: "Maximum 64 characters", "Must contain only lowercase letters, numbers, and hyphens" (also "Cannot contain XML tags", "Cannot contain reserved words: anthropic, claude") / description: "Must be non-empty", "Maximum 1,024 characters" / "The description must include both what the Skill does and when Claude should use it."
- Plans: "Custom Skills: Upload your own Skills as zip files. Available on Pro, Max, Ultra, Team, and Enterprise plans with code execution enabled." Record says "Pro, Max, Team and Enterprise": the page now adds **Ultra** and the condition "with code execution enabled"; and "add them in claude.ai settings".
- Chips: session-0.1 section 06 sentence matches. session-4 §05 "a name, a description of what it does and when to use it, then the instructions, which the model loads when needed": supported ("until a Skill is triggered, only its name and description occupy context"). session-4 Appendix D6 deck: "Agent Skills (October 2025)": the date October 2025 is NOT FOUND ON this page (the page as fetched carries no launch date); the card has two chips, so the date may rest on the other key. Flag only.
- Verdict: CORRECT THE RECORD (minor: plan list now "Pro, Max, Ultra, Team, and Enterprise plans with code execution enabled"). Confidence H earned.

## src-api-migration-2026-10-21

- Fetch: HTTP 200, no redirect. Title "Migrating to API version 2026-10-21" matches.
- "In 2026-10-21, a request that sends temperature, top_p, or top_k returns a 400 error, even at the parameter's default value." (The record's "on every model" is the record's phrase; the page says "even at the parameter's default value" and states no model exception.)
- "Models that already accept only the defaults, such as Claude 4.7 and later models, sample as before. On models that accept other values, such as Claude Sonnet 4.6, a request that lowered temperature for more consistent output loses that effect. No other setting replaces it. If a request relies on a non-default value, either stop sending the parameter, or keep that request on 2023-06-01."
- SDK default: "If you use an SDK, your requests use the API version that was current when your SDK's major version was released. The versions shown for your language are the first to use 2026-10-21". The versions shown: Python `anthropic` 2.0.0; TypeScript `@anthropic-ai/sdk` 1.0.0; Java 3.0.0; Go 2.0.0; Ruby gem 2.0.0; C# `Anthropic` 13.0.0; PHP 1.0.0; `ant` CLI 2.0.0. **Record's "SDKs from major version 1.0 send 2026-10-21 by default" is CONTRADICTED for every language except TypeScript and PHP.**
- Record's "where Claude 4.6 and earlier models still accept it": the page names "Claude Sonnet 4.6" as an example of a model that accepts other values and "Claude 4.7 and later" as accepting only defaults; "4.6 and earlier" as a class is an inference, consistent with the page.
- Chip session-1 Appendix A6: "with a Claude key this panel runs on the newest model your key reaches that still does, on the API version that still carries the setting" — within the source.
- Verdict: CORRECT THE RECORD (SDK version sentence: "the first SDK major versions to send 2026-10-21 differ by language: TypeScript and PHP 1.0.0, Python, Go, Ruby and the CLI 2.0.0, Java 3.0.0, C# 13.0.0"). Confidence H earned.

## src-claude-code-marketplace

- Fetch: HTTP 200, no redirect, code.claude.com/docs/en/plugins/create-marketplace. Title "Create a marketplace" matches. No date on the page: `published: 2026` is NOT FOUND ON PAGE (should read "not applicable").
- "A plugin marketplace is a directory or repository with a .claude-plugin/marketplace.json file that lists your plugins and where to fetch each one. You push the directory to a git host, and anyone with access registers it in Claude Code with one command and installs your plugins from it."
- "The repository can be private, it can list as many plugins as you like, and an administrator can require it on every machine."
- Skills under the plugin's name: "To run the skill, start a session and enter /my-first-plugin:hello ... The command has the plugin's name as a prefix, as every plugin skill's name does."
- Chips (session-5 Appendix E11): "A marketplace is a git repository with one catalogue file." Supported (the source says "a directory or repository"). The rest of that sentence ("names it and its plugins once in the managed settings; every machine installs them at its next session start and refreshes them in the background") is not on this page beyond "an administrator can require it on every machine"; it carries a second chip to another key.
- Verdict: CONFIRMED (one metadata nit: `published`). Confidence H earned.

## src-anthropic-thinking

- Fetch: HTTP 200, no redirect, https://www.anthropic.com/news/claude-3-7-sonnet. Title on page "Claude 3.7 Sonnet and Claude Code" (browser title); "Published Feb 24, 2025" — matches.
- Visible extended thinking, 24 February 2025: "Today, we're announcing Claude 3.7 Sonnet, our most intelligent model to date and the first hybrid reasoning model on the market. Claude 3.7 Sonnet can produce near-instant responses or extended, step-by-step thinking that is made visible to the user." Also: "Extended thinking mode is available on all surfaces except the free Claude tier."
- "by 2026 thinking is built in and adaptive, and "think step by step" is a fallback when it is off": NOT FOUND ON PAGE. The words "adaptive", "fallback" and "think step by step" do not occur in the post. A February 2025 announcement cannot carry a 2026 state of affairs.
- Chips (session-4 Appendix D6): "thinking, built in since February 2025" — supported as to date. Deck card: "Reasoning is built in, since February 2025. Manual step-by-step prompting is a fallback for when thinking is off." The first sentence is supported; the second is NOT FOUND ON PAGE and is chipped H to this source alone.
- Verdict: CORRECT THE RECORD (scope's second half is not from this page; it needs its own source, for example Anthropic's extended/adaptive thinking documentation or prompting guidance, or the chip should cover the date only) and CORRECT THE PAGE (see list). Confidence: H for the February 2025 date; the "fallback" sentence is unsourced.

## src-finra-4511

- Fetch: HTTP 200, no redirect, https://www.finra.org/rules-guidance/rulebooks/finra-rules/4511. Title "4511. General Requirements". Page: "Adopted by SR-FINRA-2010-052 eff. Dec. 5, 2011."
- Primary text, FINRA Rule 4511: "(a) Members shall make and preserve books and records as required under the FINRA rules, the Exchange Act and the applicable Exchange Act rules." / "(b) Members shall preserve for a period of at least six years those FINRA books and records for which there is no specified period under the FINRA rules or applicable Exchange Act rules." / "(c) All books and records required to be made pursuant to the FINRA rules shall be preserved in a format and media that complies with SEA Rule 17a-4."
- "correspondence under Rule 17a-4(b)(4) for three years, the first two in an easily accessible place": NOT FOUND ON the FINRA page (4511 does not state it). Read instead from the regulation itself, 17 CFR 240.17a-4, govinfo.gov annual edition revised 2025-04-01 (HTTP 200, https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol4/xml/CFR-2025-title17-vol4-sec240-17a-4.xml; ecfr.gov and law.cornell.edu are refused by the proxy): "(b) Every member, broker or dealer subject to § 240.17a-3 must preserve for a period of not less than three years, the first two years in an easily accessible place: ... (4) Originals of all communications received and copies of all communications sent (and any approvals thereof) by the member, broker or dealer (including inter-office memoranda and communications) relating to its business as such, including all communications which are subject to rules of a self-regulatory organization of which the member, broker or dealer is a member regarding communications with the public." Not checked against amendments after 1 April 2025.
- Chips (session-4 §05, two): "three years for a broker-dealer's correspondence under FINRA Rule 4511 and Exchange Act Rule 17a-4" / "A broker-dealer keeps correspondence three years under FINRA Rule 4511 and Exchange Act Rule 17a-4". Supported by the two texts read together; the three years come from 17a-4(b)(4), which speaks of "communications ... relating to its business as such", and Rule 4511 only points to it. The page's "correspondence" is a narrower word than the rule's; not an overstatement.
- Verdict: CORRECT THE RECORD (small: the record has one link and two rules; add the 17a-4 link, for example the govinfo or eCFR section, so the three-year figure has a readable source). Confidence: both primary texts now read, so H is earned for the figures; M as recorded is conservative and acceptable (the CFR text read is the April 2025 edition).

## src-eo-14434

- Fetch: HTTP 200, no redirect, whitehouse.gov. Heading "INAUGURATING THE ERA OF SUPER INTELLIGENCE", "Executive Orders", "September 29, 2026", "Executive Order 14434"; signed "DONALD J. TRUMP / THE WHITE HOUSE, September 29, 2026." Bibliographic line matches.
- Sec. 2(a): "To the maximum extent permitted by law, executive departments and agencies (agencies) shall use "Super Intelligence" and "SI" in place of "Artificial Intelligence" and "AI" in official correspondence, public communications, websites, reports, policy documents, and other non-statutory documents within the executive branch." Sec. 2(b): "Nothing in this section requires the alteration of previously issued regulations, Presidential actions, contracts, grants, or other historical documents."
- Sec. 3(a): "For purposes of this order, and except where otherwise provided by law, the terms "Super Intelligence" and "SI" mean the technologies and systems encompassed by the term "artificial intelligence" as defined in section 9401(3) of title 15, United States Code. This definition shall govern the implementation of this order unless and until superseded by subsequent Presidential action consistent with applicable law or by an Act of Congress."
- Sec. 3(b): "Within 60 days of the date of this order, the Assistant to the President for Science and Technology (APST) ... shall submit to the President proposed legislative language to establish a Federal definition of "Super Intelligence" and "SI" that reflects the capabilities described in section 1 of this order." The record's "A legislative definition was due within 60 days" is loose: what was due is proposed legislative language submitted to the President, not a definition in law.
- used_for "why the SEC's fiscal 2027 examination priorities say super intelligence (SI)": the order does not name the SEC; the causal link is the course's inference. The served sentence does not assert the cause; it sets the two facts side by side.
- Chip (session-4:4041): "Executive Order 14434, signed 29 September 2026, tells executive departments and agencies to use "Super Intelligence" and "SI" in place of "Artificial Intelligence" and "AI" in non-statutory documents, and defines the new term as the technologies the statute already calls artificial intelligence." Says no more than Sec. 2(a) and 3(a).
- Verdict: CONFIRMED (tighten "A legislative definition was due" to "proposed legislative language was due to the President" when the record is next touched). Confidence H earned (primary text read in full).

## src-synthid

- Fetch: HTTP 200, no redirect, https://deepmind.google/models/synthid/. Page title "Google SynthID — Google DeepMind"; heading "Google SynthID: A tool to watermark and identify content generated through AI". No date on the page.
- What the page says: "SynthID embeds digital watermarks directly into AI-generated images, audio, text or video. The watermarks are embedded across generative AI consumer products, and are imperceptible to humans – but can be detected by SynthID's technology." / image and video: "SynthID adds an invisible digital watermark to an AI-generated image (or video segment). The watermark doesn't change the image or video quality. It's added the moment content is created, and designed to stand up to modifications like cropping, adding filters, changing frame rates, or lossy compression." / audio: "SynthID embeds a watermark into any audio generated or published through our AI music generation model Lyria or the podcast generation feature of Notebook LM. It's inaudible to the human ear, and can't be altered by common modifications like adding noise, MP3 compression, or changing the speed of the track" / text: "We've expanded SynthID to watermarking and identifying text generated by the Gemini app and web experience. ... SynthID adjusts these probability scores to generate a watermark." / detection: "Gemini, Search and Chrome will check for a SynthID watermark, and let you know if it finds one."
- Scope claims: "Tournament sampling in text" NOT FOUND ON PAGE (page: "adjusts these probability scores"). "perturbation in image and video" NOT FOUND. "frequency-domain approach in audio" NOT FOUND. "Imagen" and "Veo" as the marked products: NOT FOUND in the body (the words "pixel", "screenshot", "tournament", "frequency", "Imagen" occur nowhere in the fetched HTML; "Veo" only in the site menu). Lyria, NotebookLM, Gemini text, and detection in Gemini, Search and Chrome: found.
- used_for "the pixel-level image watermark that survives a screenshot": NOT FOUND ON PAGE. The page lists "cropping, adding filters, changing frame rates, or lossy compression"; it does not mention screenshots or pixels.
- Chips (session-4 Appendix D8/D9):
  - "Google. SynthID marks images, video, audio and Gemini text" and "Google's SynthID puts imperceptible watermarks in images, video, audio and Gemini text": supported.
  - Source line "including a change to the pixels of an image that the eye cannot see" and the simulator's "On: a change to the pixels that the eye cannot see, the way Google's SynthID marks an image": the page says "invisible digital watermark" that "doesn't change the image or video quality"; "pixels" is the course's mechanism, not the page's word.
  - Simulator: "Still there: a screenshot copies the pixels, and the mark is in the pixels" [chip]: outruns the source; screenshots are not on the page.
  - Simulator: "Still there: it is in the pixels, and the pixels remain" [chip] (crop and compression states): cropping and lossy compression are on the page ("designed to stand up to"); "designed to stand up to" is weaker than "still there".
- Verdict: CORRECT THE RECORD (strike or re-source "tournament sampling", "perturbation", "frequency-domain", "Imagen", "Veo", "pixel-level", "survives a screenshot"; these need the Nature paper, the SynthID image announcement or the ai.google.dev SynthID docs as a separate source) and CORRECT THE PAGE (see list). Confidence M is right: one vendor page read in full, and it supports only the breadth claim.

## src-gemini-privacy

- Fetch: HTTP 200, no redirect, https://support.google.com/gemini/answer/13594961. Title "Gemini Apps Privacy Hub". **"Last updated: December 2, 2026"**, after the record's last audit.
- The setting has been renamed. "Keep Activity" and "Gemini Apps Activity" occur nowhere on the page; it says "Gemini History" / "the History setting" (38 occurrences), plus a separate control "whether your data is used to train generative AI models".
- 18 months, 3 or 36: "You can change your auto-delete setting in Gemini History from the default of 18 months to 3 months, 36 months, or indefinite." Record omits "indefinite".
- Reviewed chats: "Chats reviewed by human reviewers (and related data like your language, device type, location info, or feedback) are not deleted when you delete your history. Instead, they are retained for up to three years."
- Human review and the warning: "Human reviewers (including trained reviewers from our service providers) review some of the data we collect for these purposes. Please don't enter confidential information that you wouldn't want a reviewer to see or Google to use to improve our services, including machine-learning technologies."
- **72 hours with the setting off: CONTRADICTED.** "Even if Gemini History is turned off, future chats will still be saved for around 2 months and used to respond to you, process your feedback, and protect Google, its users, and the public, with help from human reviewers." And: "Temporary chats and chats you have when your History setting is off are retained with your account for around two months". "72 hours" occurs nowhere on the page.
- "not used to train models unless the person sends feedback": "If History is off and you don't submit feedback, Google also does not use your future chats to train generative AI models." Supported; but note also "Future chats will be reviewed and used to improve Google services in other ways" and "Reviewed chats are saved for up to 3 years, even if you delete them."
- "on by default": NOT FOUND ON PAGE as fetched. The page gives the 18-month auto-delete as the default and says "Depending on your settings, Google also uses your history to train generative AI models"; it does not say in so many words that History starts on.
- Chips:
  - session-4:4200 "Gemini's Keep Activity [M]. Off is a setting you change." — the name is no longer the page's.
  - session-4:4202 "18 months at Copilot and at Gemini, or 72 hours once Gemini's switch is off." — CONTRADICTED on 72 hours (chipped to another key in that sentence, but this is the source of the figure).
  - session-4:7596–7599 (plan calendar data): `sw:'Keep Activity'`, `off:{sq:1,lab:'72 HOURS',say:'Kept 72 hours; not used to train.'}` — CONTRADICTED; the on-state "Kept 18 months by default (3 or 36 to choose); used to improve models, and people may read chats. A chat a reviewer read is kept up to three years." is supported.
  - cases/case-4.html:2065 (vendor table): "Gemini Apps Activity starts on and auto-deletes after 18 months; with it off, chats are kept up to 72 hours" — setting name out of date, "starts on" not on the page, 72 hours CONTRADICTED.
  - Footers session-4:5075 and cases/case-4.html:1827 repeat "Keep Activity" / "Gemini Apps Activity" and "72 hours" (generated from the record).
- Verdict: CORRECT THE RECORD (setting name "Gemini History"; off-state "around 2 months", not 72 hours; add "indefinite"; "on by default" unsupported by this page) and CORRECT THE PAGE (see list). Confidence: the page was read in full today, so the corrected figures earn H as a vendor primary; the record as written does not earn M for the 72-hour figure.

## src-aa-leaderboard

- Fetch: HTTP 200, no redirect, https://artificialanalysis.ai/leaderboards/models. Title "LLM Leaderboard - Comparison of AI models from OpenAI, Anthropic, Google, Meta & others" (record's "Language model leaderboard, Intelligence Index" is a description, not the page's title). The page labels the index "Artificial Analysis Intelligence Index v5.0.2".
- Today's values (2026-12-08), from the rendered table and the page's own data: "Claude Fable 5.2 Max, Default Fallback 65"; "Gemini 4 Carbon High 60"; "Claude Opus 5.5 Max, Default Fallback 59"; FAQ: "The top models by Intelligence Index are: 1. Claude Fable 5.2 (Max, Default Fallback) (65), 2. Claude Fable 5.2 (Xhigh, Default Fallback) (62), 3. GPT-6.2 Astra (Max) (62), 4. Claude Fable 5.2 (High, Default Fallback) (62), 5. GPT-6.2 Astra (Xhigh) (62)." The four figures the record and the page give for 14 November 2026 (65, 62, 60, 59) are the same four values the page shows today. The 14 November reading itself cannot be re-read (live page); today's agrees.
- The snapshot is selective: between Fable 5.2 (High) 62 and Gemini 4 Carbon (High) 60 the page today lists "GPT-6.2 Astra Max 62" and "Gemini 4 Neon Xhigh 62". The served row lists four models and does not say they are the top four, so it does not overstate, but a reader may take it as the top of the table.
- Chips (session-1 Appendix A7):
  - :2063 snapshot row — matches today's page (see above); the version label in the same row, "Version 5.0.1", is chipped to another key; today's page says v5.0.2.
  - :2068 "The effort setting moves a score too: Claude Opus 5.5 scores 54 at High against 58 at Max." [M, this key]: today's page data give Claude Opus 5.5 (High, Default Fallback) intelligenceIndex 51.79 and (Max, Default Fallback) 59.12, that is 52 against 59. The sentence is undated and its two numbers match neither today's page nor the 59 in the row five lines above it (FACTS notes "Opus 5.5 (Max) 58 on 2026-10-07" under index v4.3.2, so the pair is an October reading under an older index version). CONTRADICTED as a present-tense statement.
  - :2068 "one is a weighted composite of ten evaluations": NOT FOUND ON this page (the leaderboard page does not give the count); the row above says "9 evaluations" on another key. The two served numbers disagree with each other.
- Verdict: CORRECT THE PAGE (see list); record itself is sound apart from the title. Confidence M is right for a live leaderboard (H for today's reading, which will move).

## src-magesh

- Record link https://onlinelibrary.wiley.com/doi/10.1111/jels.12413: UNREADABLE from here (curl: proxy refuses the host; WebFetch: "getaddrinfo ENOTFOUND onlinelibrary.wiley.com", twice). The journal line (Journal of Empirical Legal Studies 22(2), 216-242, 2025) could not be checked against the publisher.
- Alternative read: the authors' arXiv preprint, https://arxiv.org/abs/2405.20362 (abstract page via WebFetch; PDF arXiv:2405.20362v1, 30 May 2024, downloaded and read as text). Title "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools"; authors Varun Magesh, Faiz Surani, Matthew Dahl, Mirac Suzgun, Christopher D. Manning, Daniel E. Ho — match. The arXiv page lists no journal reference. **Everything below is from the preprint v1, not the published article; the published figures may differ and were not read.**
- Rates: abstract: "we find that the AI research tools made by LexisNexis (Lexis+ AI) and Thomson Reuters (Westlaw AI-Assisted Research and Ask Practical Law AI) each hallucinate between 17% and 33% of the time." §6.1: "Over 1 in 6 of our queries caused Lexis+ AI and Ask Practical Law AI to respond with misleading or false information. And Westlaw hallucinated substantially more—one-third of its responses contained a hallucination." Figure 4 labels: 17%, 17%, 33%, 43% (GPT-4). "these systems are less prone to hallucination than GPT-4".
- Queries: "we manually construct a preregistered dataset of over 200 legal queries"; "the sample size of 202 queries". Hand-scored: "we relied on our expert domain knowledge in law to hand-score each model response".
- Unsupported citations: "A response is misgrounded if key factual propositions are cited but misinterpret the source or reference an inapplicable source." / "A response is considered hallucinated if it is either incorrect or misgrounded. In other words, if a model makes a false statement or falsely asserts that a source supports a statement, that constitutes a hallucination."
- Test dates: "The dataset was preregistered on March 22, 2024 and all queries on Lexis+ AI, Ask Practical Law AI, and GPT-4 were run between March 22 and April 22, 2024. Queries on Westlaw's AI-AR system were run between May 23–27, 2024." **The record's and the pages' "tools tested May 2024" is right only for Westlaw AI-Assisted Research; Lexis+ AI and GPT-4 were run 22 March to 22 April 2024.**
- Vendors' claims overstated: "We demonstrate that the providers' claims are overstated."
- Chips:
  - session-3:1751 "Lexis+ AI above 17%, Westlaw AI-Assisted Research about 33%, GPT-4 43%, tested May 2024" and session-3:2953 "tools tested May 2024": the date outruns the source for two of the three rows (see above). The numbers match the preprint.
  - session-2:2199 "Purpose-built legal research products from LexisNexis and Thomson Reuters, marketed as retrieval-grounded, hallucinated on 17 to 33 percent of the same kind of question": "the same kind of question" as the Dahl study is the page's bridge; the two studies used different query sets (Dahl: generated queries about federal cases; Magesh: 202 hand-built research queries). The session-3 caption already says "cross-study comparison is illustrative"; the session-2 sentence does not.
  - session-2:2207 "Figures reflect model and tool versions available in 2023–2024": consistent with the dates read.
  - session-3:1746, session-4:4548 "unsupported answers on 17% to 33% of questions, against 43% with no documents": in the source the rate is "incorrect or misgrounded", so "unsupported answers" understates it slightly (it also counts plainly wrong answers); the 43% is GPT-4. Acceptable.
  - session-3:2175 and session-5:3249: supported by the misgrounded definition.
- Verdict: UNREADABLE for the record's own link; claims CONFIRMED against the authors' preprint with one correction: CORRECT THE RECORD and CORRECT THE PAGE on "tested May 2024" (see list). To verify the journal version: a browser on Wiley, or the article PDF from the instructor; onlinelibrary.wiley.com must be allowed in the session's network settings. Confidence: H is not earned today for the journal article as cited (not read); the preprint read supports M-to-H for the figures. Keep H only if the earlier audit read the published article in full.

## src-dahl-fictions

- Fetch: curl 403 (Cloudflare "Just a moment..."); WebFetch read https://academic.oup.com/jla/article/16/1/64/7699227 (first 100,000 of 186,088 characters, then the remainder searched). Quotations are those WebFetch returned.
- Bibliographic: "Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models"; Matthew Dahl, Varun Magesh, Mirac Suzgun, Daniel E Ho; "Journal of Legal Analysis, Volume 16, Issue 1, 2024, Pages 64–93"; "Published: 26 June 2024". Matches.
- 58–88%: "LLMs hallucinate between 58% (ChatGPT 4) and 88% (Llama 2) of the time" ("when asked a direct, verifiable question about a randomly selected federal court case"). Abstract: "Using OpenAI's ChatGPT 4 and other public models, we show that LLMs hallucinate at least 58% of the time".
- **"GPT-3.5 69%": NOT FOUND ON PAGE in text.** No "69%" occurs in the article text read; the per-model pooled rates are in Figure 6 (an image: "Hallucination rates by LLM, all reference-based tasks pooled."), which could not be read. The only "0.69x" strings are unrelated table cells.
- "more than 800,000 verifiable legal questions": the page says "In total, we execute more than 800,000 queries—200,000+ per LLM". "Verifiable" is the paper's word for the question type, not attached to the 800,000 count; minor.
- Models: "four popular LLMs: OpenAI's ChatGPT 4, OpenAI's ChatGPT 3.5, Google's PaLM 2, and Meta's Llama 2". The record's "Those three model names are a HISTORICAL FIXTURE" omits PaLM 2: the study tested four models, and the paper's names are "ChatGPT 4" and "ChatGPT 3.5".
- Chips: session-2:2199 "General-purpose models tested on verifiable legal questions hallucinated on between 58 and 88 percent of them" — supported. session-2:2207 source line "GPT-4 58%, GPT-3.5 69%, Llama 2 88%" — 58 and 88 supported in text; 69 not verifiable from text.
- Verdict: CORRECT THE RECORD (four models, not three; the 69% figure needs a locator, "Figure 6", and a human look at the figure, or should be dropped from scope and from the session-2 source line). Confidence H earned for 58–88%; the 69% is M until the figure is read.

## src-daly

- Fetch: curl 403 ("SEC.gov | Request Rate Threshold Exceeded"); WebFetch read the page three times. Quotations are those WebFetch returned (short consecutive excerpts).
- Bibliographic: "Artificial Intelligence and the Future of Investment Management"; Brian Daly, Director, Division of Investment Management; Feb. 3, 2026; ICI Winter Board Meeting. Matches. Disclaimer on the page: remarks "do not necessarily reflect the views of the Commission, the Commissioners, or other members of the staff."
- The open questions, in the speech's words, about a hypothetical "fund- or adviser-provided AI agent" that answers investors' questions: "Yes, there are liability questions." / "But there are also liability questions for the AI systems used by surgeons, law firms, and logistics firms moving critical goods around the world." / "These are not insurmountable challenges." / "Yes, there are also regulatory questions: Would the model be considered marketing?" / "Would it require registration as an investment adviser?" / "How would we supervise it?" / "These are real questions."
- Elsewhere: "We hear that the greatest impediment to a more widespread adoption of AI is liability concerns." / "Many advisers are afraid that using AI creates exposure if (when) there are losses." / "But liability concerns should not be insurmountable obstacles."
- "asks for comment": NOT FOUND. The speech says "So this is a request for engagement." and "please reach out"; the word "comment" does not occur in the remarks in that sense, and no comment period is opened.
- "who is responsible when output is wrong": the words "responsible", "responsibility", "error" and "hallucinat-" do not occur in the speech (per the fetch). The speech speaks of "liability questions" and of "exposure if (when) there are losses".
- "how it is supervised": the speech's question is "How would we supervise it?", "we" being the regulator and "it" the AI agent; it is not a statement about a firm's supervision of AI output.
- Says nothing about watermarking, SynthID or token counts: confirmed (not mentioned). "Benchmarks" occurs once, as a sample investor question.
- Chips (session-4:4040): "Some questions are open: in February 2026 the SEC's Director of Investment Management called responsibility and supervision for wrong AI output unsettled." This outruns the speech in three ways: "responsibility ... for wrong AI output" stands in for "liability questions"; "supervision" in the speech is the regulator asking how it would supervise an AI agent; and "unsettled" is the page's word where the speech says "These are real questions" and "not insurmountable challenges". The chip is H.
- Verdict: CORRECT THE RECORD (scope: "liability questions" not "who is responsible when output is wrong"; "request for engagement" not "asks for comment"; the supervision question is the regulator's) and CORRECT THE PAGE (see list). Confidence H earned (primary read), once the wording follows the speech.

## src-fbi-ic3-2025

- Record link (fbi.gov press release): UNREADABLE. curl HTTP 403 (Cloudflare challenge), WebFetch "HTTP 403 Forbidden". The headline, the 7 April 2026 date and anything the release says in prose could not be checked.
- Alternative read, the report itself: https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf (HTTP 200 via WebFetch, 3.2 MB PDF, text extracted and read). Title on the cover: "2025 IC3 ANNUAL REPORT", Federal Bureau of Investigation.
- "2025 complaint highlights: 1,008,597 complaints; $20.877 billion in losses; 26% increase in losses from 2024; $20,699 Average Loss." — matches (the 26% is the increase in losses).
- BEC: complaints table "BEC 24,768"; losses "BEC $3,046,598,558" — matches "$3.05 billion from 24,768 complaints".
- AI: "Artificial Intelligence (AI) Used in Cybercrime ... 22,364 Complaints ... $893,346,472 Losses"; "In 2025, IC3 received more than 22,000 complaints reporting AI-related information. Adjusted losses of these complaints exceed $893 million."
- "the report's first AI section": not stated in those words; the three-year comparison tables mark the row "* Crime Type or Descriptor was not captured in these years." Partial support only.
- "which the FBI calls an undercount because victims must recognise AI to report it": NOT FOUND in the report text (no "undercount", "underreport", or equivalent in the AI section). It may be in the press release, which could not be read.
- Chips: session-4:4489 "FBI, 2025: reported internet crime cost $20.9 billion; 22,364 complaints named AI" — supported. session-4:9133 "The FBI counted $893 million in AI-named losses in 2025, a floor [H measured]" — the figure is supported ("exceed $893 million"); "a floor" rests on the undercount statement that was not found in the report.
- Verdict: figures CONFIRMED against the report; the record's own link UNREADABLE; one claim ("undercount", and the page's "a floor") NOT FOUND and needs the press release read in a browser, or should be re-sourced. Suggest adding the report PDF as the link for the figures. Confidence H earned for the five figures (primary report read); the undercount characterisation is unverified.

## src-secure2-107

- Record link (congress.gov bill page): UNREADABLE: curl 403 (Cloudflare), WebFetch "HTTP 403 Forbidden".
- Alternative read, the enrolled statute at the Government Publishing Office: https://www.govinfo.gov/content/pkg/PLAW-117publ328/html/PLAW-117publ328.htm (HTTP 200, 5.9 MB, read as text). "[117th Congress Public Law 328]", "Public Law 117-328", 136 Stat. 4459. Division T is headed "DIVISION T--SECURE 2.0 ACT OF 2022". The record's date 2022-12-29 was not located in the text read (not searched for).
- Primary text: "SEC. 107. INCREASE IN AGE FOR REQUIRED BEGINNING DATE FOR MANDATORY DISTRIBUTIONS. (a) In General.--Section 401(a)(9)(C)(i)(I) is amended by striking "age 72" and inserting "the applicable age". ... (c) Applicable Age.--Section 401(a)(9)(C) is amended by adding at the end the following new clause: "(v) Applicable age.-- (I) In the case of an individual who attains age 72 after December 31, 2022, and age 73 before January 1, 2033, the applicable age is 73. (II) In the case of an individual who attains age 74 after December 31, 2032, the applicable age is 75." ... (e) Effective Date.--The amendments made by this section shall apply to distributions required to be made after December 31, 2022, with respect to individuals who attain age 72 after such date."
- Chips: session-2:1697/1698 and cases/case-2.html:1483/1484 name the section as a citation and give "www.congress.gov/bill/117th-congress/house-bill/2617"; the section exists and is on point. session-2:3704: "Age 73 is the applicable age for people born from 1951 to 1959; for anyone born in 1960 or later it is 75" and cases/case-2.html:1790: "born from 1951 to 1958 (the final regulations leave 1959 open); for anyone born in 1960 or later it is 75". The statute gives attained ages and dates, not birth years; both readings are derivations. The two pages state the 73 cohort differently (1951–1959 against 1951–1958); read literally, a person born in 1959 satisfies clause (I) (72 after 2022, 73 before 2033) and also clause (II) (74 after 2032), which is the overlap case-2 flags. Not an overstatement of the statute, but the two served sentences should agree; case-2's is the more careful.
- The record says the key evidences "no page claim" (`figure_class: none`), yet session-2:3704 and case-2:1790 put an M chip to this key on the cohort sentence. The claim is supported by the text quoted above.
- Verdict: record's link UNREADABLE; the statute CONFIRMED from govinfo. CORRECT THE RECORD (small): add the govinfo link so the cited text is readable, and note that two chips do rest a claim on it. With the primary text read in full, H is earned (record carries M).

## src-gemini-api-terms

- Fetch: https://ai.google.dev/gemini-api/terms now answers **301 Moved Permanently to https://aistudio.google.com/docs/terms**. The target is UNREADABLE from here: curl refused by the proxy, WebFetch "getaddrinfo ENOTFOUND aistudio.google.com". One alternative on the publisher's domain, ai.google.dev/gemini-api/docs/pricing, also redirects (301) to aistudio.google.com/docs/pricing.
- Nothing in the record's scope (the two quotations, the unpaid/paid distinction) could be checked today.
- Chip session-4:3728: "Google's terms for the free tier let it use what you submit to improve its products, and let human reviewers read it." Unverified today; it is a paraphrase of the two quotations the record carries.
- Verdict: UNREADABLE, plus CORRECT THE RECORD for the link (note the redirect; final URL https://aistudio.google.com/docs/terms). To verify: a browser, or aistudio.google.com allowed in the session's network settings. Confidence M stands only on the earlier read; not re-earned today.

## src-sampling

- Record link https://artefact2.github.io/llm-sampling/: UNREADABLE (curl refused by proxy; WebFetch "getaddrinfo ENOTFOUND artefact2.github.io").
- Alternative read: the repository page https://github.com/artefact2/llm-sampling (WebFetch, 200): owner Artefact2; description "A very simple interactive demo to understand the common LLM samplers."; Apache-2.0; gh-pages branch, 14 commits. The README names no sampler and the page shows no date. So "nine sampler controls" and "2024-07" are NOT VERIFIED.
- Chip session-1:1990: "Algorithms follow the sampler definitions published in artefact2's LLM sampling visualiser (artefact2.github.io/llm-sampling), reimplemented here against an illustrative distribution. Worth running live — it uses recorded distributions from real models." [chip reads M on the page; the record carries H]. "recorded distributions from real models" and the count of nine could not be checked. That sentence also contains an em dash (EDITORIAL D1 is about new ones; noted only).
- Verdict: UNREADABLE (existence and authorship confirmed from the repository page only). To verify: a browser on the page; artefact2.github.io allowed in network settings. Confidence: H not re-earned; the served chip already says M, and M is the honest level until the page is opened.

## src-laplace

- Record link https://www.gutenberg.org/ebooks/58881: UNREADABLE (curl refused; WebFetch "getaddrinfo ENOTFOUND www.gutenberg.org"; mirror gutenberg.pglaf.org likewise).
- No chips on served pages; session-2's reference list carries the entry ("no measured claim rests on it").
- Verdict: UNREADABLE. To verify: a browser (the ebook page gives title, translators Truscott and Emory, and the 1902 Wiley edition). Confidence H is not re-earned today; nothing measured depends on it.

## src-dellacqua

- Record link https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321: UNREADABLE (curl refused; WebFetch "getaddrinfo ENOTFOUND papers.ssrn.com"). Alternative https://www.hbs.edu/faculty/Pages/item.aspx?num=64700: "getaddrinfo ENOTFOUND www.hbs.edu". The Organization Science version was not attempted (no DOI in the record).
- Nothing checked: 758 consultants, 7%, 18 tasks, 12.2%, 25.1%, more than 40%, 43% / 17%, 19 percentage points, and "published in Organization Science, 11 March 2026".
- Chips to check when readable: session-5:3640 "The same consultants who gained 25% inside the model's reach were 19 points worse outside it, and could not tell which side they were on." Two things to test against the paper: whether the inside and outside tasks were done by the same consultants or by separate randomised groups, and whether the paper says participants "could not tell which side they were on". The record's scope does not carry either claim, so this sentence says more than the record does.
- Verdict: UNREADABLE. To verify: the paper PDF from the instructor, or papers.ssrn.com / hbs.edu / pubsonline.informs.org allowed. Confidence M stands as recorded (not read in full); not re-earned.

## src-pew-ai-summaries

- Record link: UNREADABLE (curl refused; WebFetch "getaddrinfo ENOTFOUND www.pewresearch.org"). No alternative host tried: the short read lives only on that domain.
- Nothing checked: 68,879 searches, 900 adults, March 2025, 8% against 15%, 1%, 26% against 16%.
- Chips: session-5:3737 names the source only; the tool card in Appendix E10 carries the 8% and 15%.
- Verdict: UNREADABLE. To verify: a browser; www.pewresearch.org allowed. Confidence M not re-earned.

## src-unit42-ipi

- Record link: UNREADABLE (curl refused; WebFetch "getaddrinfo ENOTFOUND unit42.paloaltonetworks.com").
- Nothing checked: the title, 3 March 2026, "twenty-two payload techniques", zero-size fonts, off-screen text, runtime-assembled payloads, authority-override framing.
- Chip session-4:8614: "In 2026 Unit 42 counted 22 payload techniques in the wild, from zero-size fonts to off-screen text." [H] Unverified today.
- Verdict: UNREADABLE. To verify: a browser; unit42.paloaltonetworks.com allowed. Confidence H not re-earned today.

## src-meta-feed

- Record link: UNREADABLE (curl refused; WebFetch "getaddrinfo ENOTFOUND www.tomsguide.com").
- Nothing checked: headline, author Bouman, 13 June 2025, the Share button, the kinds of private material, the lack of warning.
- Chip session-4:7617: "Meta AI app, June 2025: a Share button posted private chats to a public feed, and many people had not realised their chats were public." Unverified today.
- Verdict: UNREADABLE. To verify: a browser; www.tomsguide.com allowed. Confidence M not re-earned.

## src-karpathy-intro

- Record link: UNREADABLE (curl refused; WebFetch "getaddrinfo ENOTFOUND www.youtube.com"). The record's own notes say the page has never been fetched from a build container.
- Nothing checked: title, upload date 2023-11-22, the 45:43 to 58:37 segment and its chapters.
- Chip session-3:2213 (reading card): "[1hr Talk] Intro to Large Language Models, the segment 45:43 to 58:37 only. Karpathy, A., 2023-11-22. About 13 min". 58:37 minus 45:43 is 12 min 54 s, so "about 13 min" is arithmetic-consistent. The record's own audit note says an aggregator shows the upload as 23 November 2023, one day off the `published` date; unresolved.
- Verdict: UNREADABLE. To verify: a browser on the video page (title, date, chapter list). Confidence M not re-earned.

## Hosts that must be allowed (or opened in a browser) to finish this batch

onlinelibrary.wiley.com, artefact2.github.io, www.gutenberg.org, papers.ssrn.com (or www.hbs.edu), www.pewresearch.org, unit42.paloaltonetworks.com, www.tomsguide.com, www.youtube.com, aistudio.google.com. Cloudflare-blocked for automated clients and needing a browser: www.fbi.gov, www.congress.gov (both covered here by ic3.gov and govinfo.gov).

## CORRECT THE PAGE items

1. session-4/index.html:7599 (plan calendar, Gemini off-state) `lab:'72 HOURS',say:'Kept 72 hours; not used to train.'` and :4202 "or 72 hours once Gemini's switch is off": Google's page (updated 2 Dec 2026) says "Even if Gemini History is turned off, future chats will still be saved for around 2 months".
2. cases/case-4.html:2065 "Gemini Apps Activity starts on and auto-deletes after 18 months; with it off, chats are kept up to 72 hours": source supports the 18-month default auto-delete under "Gemini History"; "around 2 months" with it off; does not state that it starts on.
3. session-4/index.html:4200 and :7596 "Keep Activity" as the name of Gemini's switch: the source now calls it "Gemini History" (the History setting).
4. session-4/index.html:4040 "the SEC's Director of Investment Management called responsibility and supervision for wrong AI output unsettled": the speech says "Yes, there are liability questions" and "regulatory questions: Would the model be considered marketing? Would it require registration as an investment adviser? How would we supervise it? These are real questions."
5. session-4/index.html (Appendix D8 image simulator, chip src-synthid) "Still there: a screenshot copies the pixels, and the mark is in the pixels": the SynthID page lists only "cropping, adding filters, changing frame rates, or lossy compression"; no screenshot, no "pixels".
6. session-4/index.html (Appendix D8 source line and simulator) "a change to the pixels of an image that the eye cannot see ... the way Google's SynthID marks an image": the page supports "an invisible digital watermark" that "doesn't change the image or video quality"; "pixels" is not the source's.
7. session-4/index.html (Appendix D6 deck, chip src-anthropic-thinking) "Manual step-by-step prompting is a fallback for when thinking is off.": not in the February 2025 post; only "extended, step-by-step thinking that is made visible to the user" on 24 Feb 2025 is.
8. session-1/index.html:2068 "Claude Opus 5.5 scores 54 at High against 58 at Max.": today's leaderboard (index v5.0.2) gives 52 (51.79) at High and 59 (59.12) at Max; the sentence is undated and disagrees with the 59 in the snapshot row above it.
9. session-1/index.html:2068 "one is a weighted composite of ten evaluations" against :2063 "a weighted average of 9 evaluations": the two served counts disagree; the leaderboard page gives neither.
10. session-4/index.html:7920 "30 days if training is off, five years if it is on.": Anthropic's page says a conversation the person deletes is "Deleted from our back-end storage systems within 30 days" and de-identified data may be kept "up to 5 years in our model training pipelines"; it does not say undeleted chats are kept only 30 days.
11. session-3/index.html:1751 and :2953 "tested May 2024" (Magesh): the preprint says Lexis+ AI, Ask Practical Law AI and GPT-4 "were run between March 22 and April 22, 2024"; only Westlaw AI-AR "between May 23–27, 2024".
12. session-2/index.html:2199 "hallucinated on 17 to 33 percent of the same kind of question": the two studies used different query sets; the source supports "17% to 33%" on its own 202 legal research queries.
13. session-4/index.html:9133 "$893 million in AI-named losses in 2025, a floor": the report supports "exceed $893 million"; the undercount reading was not found in the report (press release unread).
14. session-2/index.html:3704 "born from 1951 to 1959" against cases/case-2.html:1790 "born from 1951 to 1958 (the final regulations leave 1959 open)": the statute supports case-2's caution; the two should agree.
15. session-0.1/index.html:1447 (chips to other keys, found while reading this source) "Free, Pro, Max and Ultra accounts carry a setting called Help improve Claude" and "it is on unless you turn it off", followed at :1461 by "This page does not say which way your account starts": neither privacy article read names Ultra or a default, and the passage contradicts itself.
