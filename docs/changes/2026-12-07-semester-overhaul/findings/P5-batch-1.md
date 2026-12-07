# P5 batch 1: source re-read (28 records)

Read-only re-read of 28 `SOURCES.md` records on 2026-12-08. Each record's link was opened
(the fetch tool, and a plain HTTP GET of the same URL so that quotations are exact); the
`scope`, `used_for` and `figures` lines were checked against the page text; the served pages
were searched for chips (`data-src="<key>"`, 197 occurrences across the 28 keys) and each
chip's sentence compared with the source. Every quotation below is copied from the page
text fetched in this pass. Nothing is confirmed from memory.

Network: this session's egress allowlist refuses many hosts outright (the fetch tool answers
`getaddrinfo ENOTFOUND`, a plain GET gets no connection). Thirteen records could not be read
for that reason or for an HTTP 403; each section says what was tried and what would verify it.
Hosts that would have to be allowed: doi.org, psycnet.apa.org, eric.ed.gov, wealthtechtoday.com,
anthropic.skilljar.com, academy.claude.com, fortune.com, techcrunch.com,
journalofaccountancy.com, mothership.sg, 0din.ai, ecfr.gov, science.org, accessnewswire.com,
rightcapital.com, ilga.gov, tax.illinois.gov, youtube.com. businesswire.com and arena.ai
resolve but answer 403 (a bot wall); they need a person at a browser.

## Summary

| Key | Verdict | Confidence earned | Note |
|---|---|---|---|
| src-aa | CORRECT THE PAGE | M holds (live page read; the July and August pulls cannot be re-read) | Page defines a task per item, Session 2 says one pass through the whole set is the task; "turns per task" is not on the linked page |
| src-rohrer | UNREADABLE | H not earned by any reading on record | doi.org, psycnet.apa.org, eric.ed.gov all refused; chip in S1 shows M against a record at H |
| src-iskowitz | UNREADABLE | M at most; the 12% figure has never been read | wealthtechtoday.com refused |
| src-anthropic-fluency | UNREADABLE (and CORRECT THE RECORD: redirect moved) | H not earned (never read) | anthropic.com/ai-fluency now 307s to academy.claude.com, not Skilljar |
| src-advisor360-2026 | UNREADABLE (release); report read on the publisher's site | M not earned for the 3% figure | 300 advisors and the fielding dates confirmed; "3%" NOT FOUND in the report text or landing page |
| src-finra-inj | CONFIRMED | H earned | One chip (S4 line 8624) shows M against the record's H |
| src-arup | UNREADABLE | H not earned by a reading (rests on search results) | fortune.com refused; page-internal faults stand (FT named in the source line, two figures) |
| src-anthropic-terms | CORRECT THE PAGE | H earned | All quoted clauses verbatim; "Ultra" and "Help improve Claude" are on none of the four pages; "start with the switch on" is stronger than the terms |
| src-personalization | CONFIRMED | H earned | Page dated October 23, 2026; every claimed sentence found |
| src-ms-copilot-edp | CORRECT THE RECORD | H now earned (read in full for the first time) | URL redirects to /copilot/plan/…; title no longer says "Microsoft 365"; "work or school account" not on the page |
| src-chatgpt-index | UNREADABLE | M stands unverified | techcrunch.com refused |
| src-joa-prompt | UNREADABLE | M stands unverified | journalofaccountancy.com refused; no claim rests on it |
| src-anthropic-certs | CONFIRMED | H earned | List matches; page date is now October 30, 2026 |
| src-sg-deepfake-2026 | UNREADABLE | H not earned by a reading | mothership.sg refused; page says "ministers", record says the President and a minister |
| src-0din-gemini | UNREADABLE | H not earned (never read) | 0din.ai refused |
| src-anthropic-injection | CORRECT THE RECORD | H earned | Two of the three scope quotations are not the current text (punctuation; "will follow" is now "follows", with a qualifier) |
| src-anthropic-ctx-eng | CORRECT THE PAGE (minor) | H earned | Definition verbatim; "A role still sets tone, not accuracy" is not in this article |
| src-advisers-204-2 | CORRECT THE RECORD | H earned for the 1 April 2025 annual edition; currency since then unread | Rule text read on govinfo.gov; record still says NOT RETRIEVED |
| src-anthropic-deprecations | CORRECT THE PAGE and CORRECT THE RECORD | H earned | Quoted sentence is no longer on the page; Sonnet 4.5 is Retired; Opus 4.5 is Deprecated; replacement for temperature is prompting |
| src-noy-zhang | UNREADABLE | M stands unverified | science.org refused; record's own note contradicts its volume and page line |
| src-rightcapital-iris | UNREADABLE | M stands unverified | accessnewswire.com and rightcapital.com refused |
| src-claude-code-skills | CORRECT THE PAGE and CORRECT THE RECORD | H earned | The `model` field applies only when the user runs the skill by name; "names the model it runs on" outruns it |
| src-claude-code-settings | CORRECT THE RECORD (minor) | H earned | Precedence and as-is list confirmed; the picker / flag / model-key sentence is on model-config, not this page |
| src-irs-8606 | CORRECT THE PAGE | M can rise to H for what the form covers | Form 8606 covers IRA-to-Roth-IRA conversions; the row it verifies is an in-plan 401(k) conversion |
| src-arena-board | UNREADABLE | L is right | HTTP 403 (bot wall); one chip shows M against the record's L |
| src-il-retirement-subtraction | UNREADABLE | M stands unverified | ilga.gov and tax.illinois.gov refused |
| src-claude-projects | CONFIRMED | H earned | Every claimed sentence found; the beta notice has been reworded since 7 December |
| src-anthropic-prompting-101 | UNREADABLE | L is right | youtube.com refused; the page prints a date the record itself calls unconfirmed |

Counts: CONFIRMED 4; CORRECT THE PAGE 6 (two of them also CORRECT THE RECORD); CORRECT THE
RECORD only 4; UNREADABLE 14 (one of them with a record correction, src-anthropic-fluency).

Chip letters that disagree with the record (found mechanically, all 197 chips compared):
`session-1/index.html` line 2065 src-arena-board chip M, record L; `session-1/index.html`
line 2196 src-rohrer chip M, record H; `session-2/index.html` line 2103 src-aa chip H,
record M; `session-4/index.html` line 8624 src-finra-inj chip M, record H.

---

## src-aa

- Opened: https://artificialanalysis.ai/models, HTTP 200, no redirect. Page title:
  "Comparison of AI Models across Intelligence, Performance, and Price | Artificial Analysis".
- Bibliographic line: title in the record is a description, not the page title; author,
  publisher and URL correct.
- Index version now: "Artificial Analysis Intelligence Index v5.0.2 incorporates 9 evaluations:
  AA-Briefcase v1.1, AutomationBench-AA, Terminal-Bench 4.1, FrontierCode-AA 2.0,
  AA-Omniscience v1.1, GDP.pdf, HLE-Diamond, CritPt v2 (Hard Subset), and
  Terminal-Bench-Science 0.1". (FACTS aa-index-definition's note names Terminal-Bench 4.0 and
  Terminal-Bench-Science 0.1.0 from v5.0.1; the page now reads 4.1 and 0.1.)
- Scope, "capability index scores and cost per index task": SUPPORTED. "Weighted average cost
  (USD) per Intelligence Index task · Lower is better".
- used_for.session-2, "how the cost per index task is measured": the page says
  "Weighted average cost per Intelligence Index task. Each evaluation’s cost is calculated
  from input, cache hit, cache write, reasoning, and answer token prices, divided by task
  count, and weighted by its Intelligence Index weight." A separate measure covers the whole
  run: "Cost to Run Artificial Analysis Intelligence Index ... The cost to run the evaluations
  in the Artificial Analysis Intelligence Index, calculated using the model's input, cache
  hit, cache write, reasoning, and answer token prices and the number of tokens used across
  evaluations (excluding repeats)."
- figures (July and August pulls: Opus 5, Fable 5, Sol, Opus 4.8, Sonnet 5): NOT FOUND ON
  PAGE as rendered rows. Those models survive only in the page's embedded data, marked
  `"deprecated":true` (for example `"slug":"claude-opus-4-8","name":"Claude Opus 4.8","deprecated":true`).
  The historical scores and costs cannot be re-read; they stand on the earlier pulls.
- Current leaders, for reference: "The top AI models by Intelligence Index are: 1. Claude
  Fable 5.2 (Max, Default Fallback) (65), 2. Claude Fable 5.2 (Xhigh, Default Fallback) (62),
  3. GPT-6.2 Astra (Max) (62) ..."; "There are 52 open weights models out of 130 total evaluated."
- used_for.session-4, "tokens and turns per task": tokens SUPPORTED ("Output Tokens per
  Intelligence Index Task · Weighted average number of output tokens used to run one task in
  the Artificial Analysis Intelligence Index"). "Turns per task": NOT FOUND ON PAGE (no
  measure of turns is displayed on /models).

Chips:
- CORRECT THE PAGE, `session-2/index.html` line 2082: "Cost, not time, is what the chart
  plots: every token the model read and wrote across the run, added up and priced at that
  model’s published rates. One pass through the whole set is the task." The page divides by
  task count ("divided by task count"), so a task is one item and the cost per task is an
  average per item; the whole-run figure is the page's separate "Cost to Run" measure. What
  the source supports: the cost per task is the weighted average cost of one index task,
  computed from the tokens priced at the model's rates.
- CORRECT THE PAGE, `session-4/index.html` line 4588 (source line): "Artificial Analysis,
  tokens and turns per task as reported measures". Tokens per task is on the page; turns per
  task is not. Supported: "tokens per task" (and time and cost per task).
- `session-2/index.html` line 2103: the chip on "Index scores and per-task costs for Opus 5,
  Fable 5, Sol, Opus 4.8 and Sonnet 5" shows H; the record is M, and the figures can no
  longer be read on the live page.
- `session-1/index.html` line 2100 ("scatter data pulled 17 and 24 July 2026 ... cost per
  index task unpublished, not estimated"): a dated statement about an earlier pull; not
  checkable on today's page; says no more than the record.

Verdict: CORRECT THE PAGE. Confidence M is still the right letter: the live page is read, the
plotted pulls are not re-readable.

## src-rohrer

- Tried: https://doi.org/10.1037/edu0000001 (fetch tool: `getaddrinfo ENOTFOUND doi.org`;
  GET: no connection), retried once; then https://psycnet.apa.org/doi/10.1037/edu0000001
  (ENOTFOUND) and https://eric.ed.gov/?id=EJ1071568 (ENOTFOUND).
- Nothing in the record could be checked. The record says the full text was never pulled.
- Chip: `session-1/index.html` line 2196, "Deck order interleaves the two categories rather
  than blocking them: Rohrer, Dedrick & Stershic (2015), interleaved practice against blocked
  practice." It attributes no figure. The chip shows M; the record and the footer show H.

Verdict: UNREADABLE. What would verify it: doi.org and psycnet.apa.org allowed, or the PDF
from the author's page. H is not earned by a reading: no audit note records the abstract or
the paper being read, only listings. M (as the chip already shows) is the earned letter.

## src-iskowitz

- Tried: the record's URL twice (ENOTFOUND wealthtechtoday.com; GET no connection). There is
  no second host for a trade blog post.
- Not checked: the three examiner requests, the human-review and edit-trail practices, the
  retention rules, and the ACA Group 12% figure.
- Chip at risk, `session-3/index.html` line 2568: "A 2024 ACA Group survey of
  financial-services firms using AI found 12% had implemented any formal risk-management
  framework for it". The record's own 2026-10-27 audit calls this figure "unclear from
  results". It has never been read on the page by any pass.

Verdict: UNREADABLE. What would verify it: wealthtechtoday.com allowed, or the article saved
as a PDF by the instructor. M is the most the record can carry; the 12% sentence is the one
to read first.

## src-anthropic-fluency

- Tried: https://anthropic.skilljar.com/ai-fluency-framework-foundations (ENOTFOUND, twice).
  Alternative on the publisher's domain: https://www.anthropic.com/ai-fluency answered
  "307 Temporary Redirect" with Location
  `https://academy.claude.com/courses/ai-fluency-framework-foundations`; that host is also
  refused (ENOTFOUND academy.claude.com).
- CORRECT THE RECORD (observed): the retrieval note says anthropic.com/ai-fluency "redirects
  (307) to the Skilljar course". Today it redirects to academy.claude.com. The Skilljar URL
  in `link` may be superseded; this pass could open neither.
- Not checked: the title, the 2025 date, the four-D framing, "About 20 min", the "Delegation
  and Description modules" named on the reading card (`session-1/index.html` line 2348).

Verdict: UNREADABLE. What would verify it: academy.claude.com allowed (or a browser). H is not
earned: no pass has read the page; the reading card's module names and duration rest on nothing read.

## src-advisor360-2026

- Tried: https://www.businesswire.com/news/home/20260113913247/en/ : HTTP 403 (fetch tool and
  GET, both). Alternative on the author's own domain, read:
  https://www.advisor360.com/connected-wealth-report-2026 (HTTP 200) and the report PDF
  https://www.advisor360.com/hubfs/Website/Connected%20Wealth%20Report/2026%20CWR/2026-CWR-Advisors-and-AI.pdf
  (HTTP 200, 2.9 MB, text extracted).
- "survey of 300 financial advisors": SUPPORTED. PDF: "Advisor360° surveyed 300 financial
  advisors at independent registered investment advisor (RIA) firms, broker-dealers and
  banks across the U.S."
- "fielded in fall 2025": SUPPORTED. Landing page: "The email-based survey was fielded in
  Fall 2025 by FUSE Research Network on behalf of Advisor360°." PDF: "The email-based survey
  was fielded in September and October 2025 by FUSE Research Network on behalf of Advisor360°."
- "released 13 January 2026": NOT FOUND on either page (the landing page carries only
  "© 2026 Advisor360°, LLC"); it is the Business Wire date, unread.
- "3% rely on AI-generated financial recommendations": NOT FOUND ON PAGE. The PDF text layer
  has no "3%" and no "rely"; the nearest items are the chart title "Figure 1.2: What do you
  use AI-generated recommendations for?" (its values are drawn, not text), "Only 8% would
  allow AI to rebalance", and "Disagree .3%" under "Figure 2.1: I want to control final
  decisions and advice when using AI tools" (0.3%, a different question). The landing page
  has no 3% either.
- Title: the landing page is headed "Rethinking the Advisor Experience in the Age of AI";
  the PDF is the "2026 Connected Wealth Report".

Chips (`session-2/index.html` lines 2025 and 2341): "roughly 3% report relying on a model’s
recommendation, a directional figure" and "Roughly 3% rely on the recommendation". Neither
sentence can be supported from anything read. Not contradicted either.

Verdict: UNREADABLE for the release; the publisher's report was read and does not carry the
figure in text. What would verify it: a browser on the Business Wire release, or reading
Figure 1.2 in the PDF by eye. M is not earned for the 3% figure (it rests on one search
snippet); L until it is read. The sample size and fielding window are now H.

## src-finra-inj

- Opened: the record's URL, HTTP 200, no redirect. Title "Understanding Generative AI and
  Prompt Injection Fundamentals | FINRA.org". Date on the page, in the listing of the
  resource: "Guidance / Understanding Generative AI and Prompt Injection Fundamentals /
  March 06, 2026". Bibliographic line correct.
- Scope, a standalone primer on the technique: the page describes itself as "This resource
  provides foundational information on GenAI, firm-size considerations related to prompt
  injection, and definitions of key terms." ("Primer" is the record's word, not FINRA's.)
- Quotation used on the page (`session-4/index.html` line 8625, "FINRA: it “cannot reliably
  distinguish” the two"): SUPPORTED. "A prompt injection is a cyberattack technique where
  malicious instructions are provided to and processed by a GenAI system. The GenAI system
  cannot reliably distinguish between legitimate operational instructions and these hidden
  malicious commands."
- `session-4/index.html` line 4507, "FINRA published a primer on this attack, prompt
  injection, in March 2026": SUPPORTED by the date above. Line 9122 the same.
- The chip at line 8624/8625 shows M; the record is H.

Verdict: CONFIRMED. H is earned.

## src-arup

- Tried: the record's Fortune URL twice (ENOTFOUND fortune.com; GET no connection). No
  alternative on the publisher's domain.
- Not checked: the headline, the byline (the record has none), "$25 million", "15
  transfers", HK$200 million, Arup's confirmation.
- Page faults that stand regardless of the reading (the record's 2026-12-07 note already
  names them; confirmed still present): `session-4/index.html` line 4512 names "Financial
  Times reporting on Arup, May 2024" on a chip whose record is Fortune; one chip carries two
  figures, "about $25 million" (lines 4509, 9132) and "US$25.6M" / "$25.6 million on one
  call" (lines 8968, 9132). "Fifteen transfers went out" (line 8968) and "the finance chief
  and every colleague on it a deepfake" are unverified here.

Verdict: UNREADABLE. What would verify it: fortune.com allowed or a browser. H is not earned
by a reading; it rests on search-index agreement, which the record says plainly.

## src-anthropic-terms

Opened, all HTTP 200, no redirects:
https://www.anthropic.com/legal/commercial-terms ("Effective Jun 17, 2025");
https://www.anthropic.com/legal/consumer-terms ("Effective Oct 8, 2025");
https://www.anthropic.com/legal/privacy ("Effective Sep 10, 2026");
https://www.anthropic.com/news/updates-to-our-consumer-terms ("Published Aug 28, 2025").
All four dates match the record.

Scope, clause by clause (primary text):
- Consumer training: "We may use Materials to provide, maintain, and improve the Services
  and to develop other products and services, including training our models, unless you opt
  out of training through your account settings." (Consumer Terms). SUPPORTED, verbatim.
  The same clause continues: "Even if you opt out, we will use Materials for model training
  when: (1) you provide Feedback to us regarding any Materials, or (2) your Materials are
  flagged for safety review ...".
- Retention: "We are also extending data retention to five years, if you allow us to use your
  data for model training. ... If you do not choose to provide your data for model training,
  you’ll continue with our existing 30-day data retention period." (news post). SUPPORTED.
- "a contract between the individual and Anthropic": "These Terms are a contract between you
  and Anthropic, PBC ("Anthropic") (and not our Providers)". SUPPORTED.
- "Anthropic may not train models on Customer Content from Services." SUPPORTED, verbatim
  (Section B).
- "retains all rights to its Inputs, and owns its Outputs": "Anthropic agrees that Customer
  (a) retains all rights to its Inputs, and (b) owns its Outputs." SUPPORTED.
- E.2: "The receiving party ("Recipient") may only use Confidential Information of the
  disclosing party ("Discloser") to exercise its rights and perform its obligations under
  these Terms." SUPPORTED. E.4: "Recipient will destroy Discloser’s Confidential Information
  promptly upon request, except where retained to comply with law or copies in Recipient’s
  automated back-up systems". SUPPORTED (the record omits the exception).
- Agreement with the organisation and authority: "These Commercial Terms of Service
  (“Terms”) are an agreement between Anthropic and you or the organization, company, or other
  entity that you represent (“Customer”)." and "You may not enter into these Terms on behalf
  of an organization, company, or other entity unless you have the legal authority to bind
  that entity." SUPPORTED.
- figures.session-0.1: "You can change your choice in your Privacy Settings at any time."
  and "These updates apply to users on our Claude Free, Pro, and Max plans ... They do not
  apply to services under our Commercial Terms, including Claude for Work, Claude for
  Government, Claude for Education, or API use". SUPPORTED.

Chips (25):
- CORRECT THE PAGE, `session-0.1/index.html` line 1447: "Free, Pro, Max and Ultra accounts
  carry a setting called Help improve Claude. It decides whether Anthropic may use your chats
  and coding sessions to train future models." [chip: src-anthropic-terms]. "Ultra" appears
  on none of the four pages (the post says "Claude Free, Pro, and Max plans"), and the name
  "Help improve Claude" appears on none of them (the post says "the model training setting").
  Supported by this source: Free, Pro and Max accounts have a model training setting, changed
  in Privacy Settings. Ultra and the setting's name need a different chip (FACTS claude-plans
  records the pricing table labelling Ultra "Opt-out"; that is src-claude-pricing, not read here).
- CORRECT THE PAGE (wording), `session-4/index.html` line 4200: "Personal plans start with
  the switch on at all four: Claude’s training switch" [chip: src-anthropic-terms]. The
  Consumer Terms say training may happen "unless you opt out"; the news post says "After
  October 8, you’ll need to make your selection on the model training setting in order to
  continue using Claude" and, for new users, "you'll see this decision as part of the signup
  flow". No page read here says the switch starts on. Supported: training is permitted
  unless the user opts out in account settings. The same applies to line 7913 ("Personal
  plans are opt-out, so it is on until you turn it off").
- `session-1/index.html` line 1430 and `session-4/index.html` line 3729, "A Claude API key
  runs under Anthropic’s Commercial Terms instead, which exclude training": SUPPORTED ("They
  govern Customer’s use of Anthropic API keys"; "Anthropic may not train models on Customer
  Content from Services").
- `session-4/index.html` line 4201, "Business plans exclude training ... Claude Team,
  Enterprise and the API": SUPPORTED by the post's list of what the Commercial Terms cover.
- `session-4/index.html` line 4206, "Consumer Terms, effective 8 October 2025, and Commercial
  Terms, effective 17 June 2025": SUPPORTED.
- `session-4/index.html` lines 8483 to 8488 (contract sentences): the opening-paragraph
  paraphrase, the verbatim Section B sentence and the Inputs/Outputs paraphrase are SUPPORTED
  as labelled.
- The remaining chips are source lines and footers; none says more than the record.

Verdict: CORRECT THE PAGE (two sentences). H is earned for the record.

## src-personalization

- Opened: the record's URL, HTTP 200. Title "Understanding Claude's personalization
  features | Claude Help Center". Dated on the page "October 23, 2026".
- "Any instructions you add here will be applied to all of your conversations with Claude."
  SUPPORTED. "Instructions are account-wide settings ...". SUPPORTED.
- "Project instructions help Claude understand the specific context and requirements for a
  particular project. These instructions only apply to chats within that project." SUPPORTED.
- "Projects are available to all users, including those with free Claude accounts. Free
  users can create a maximum of five projects." SUPPORTED.
- Skills as a separate mechanism: "Skills add specific behaviors or capabilities to your
  conversations with Claude." SUPPORTED. Styles are not on the page.
- The page contradicts itself once, which a learner may meet: "Use project instructions when
  you need specific guidance or context for a particular project (paid plans only)."
- Setting name: the page now reads "Under "Instructions" (or "Instructions for Claude" in
  the older Settings layout)". `session-0.1/index.html` line 1547 says "Claude calls them
  Instructions for Claude"; that is the older layout's label, with "Instructions" under
  Settings, "Your Claude" as the current one. Not wrong, but dated.

Chips (10): `session-0.1/index.html` lines 1510, 1522, 1523, 1547, 1561 to 1563 and
`session-2/index.html` line 1912 each say no more than the sentences quoted above.

Verdict: CONFIRMED (one wording note for Session 0.1 line 1547). H is earned.

## src-ms-copilot-edp

- Opened: the record's URL. It redirects to
  https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection (HTTP 200; the
  page's canonical link is the same). Title now: "Enterprise data protection in Microsoft
  Copilot and Microsoft Copilot Chat | Microsoft Learn". "Last updated on 2026-11-04".
- CORRECT THE RECORD: `link` (final URL above), `title` (no longer "Microsoft 365 Copilot and
  Microsoft 365 Copilot Chat"), and the retrieval note (the page is now read in full; the
  2026-11-29 guess that it had moved to /copilot/plan/privacy-and-protections is wrong).
- "the same contractual terms as Exchange mail and SharePoint files": SUPPORTED. "With EDP,
  prompts and responses are protected by the same contractual terms and commitments widely
  trusted by our customers for their emails in Exchange and their files in SharePoint."
- "encrypted at rest and in transit": SUPPORTED. "We help protect your data with encryption
  at rest and in transit, rigorous physical security controls, and data isolation between tenants."
- "not used to train the underlying foundation models": SUPPORTED. "Consistent with our
  other Copilot offers, the prompts, responses, and data accessed through Microsoft Graph
  aren't used to train foundation models."
- "Signed in with a work or school account": NOT FOUND ON PAGE. The page's condition is "The
  use of Microsoft Copilot and Microsoft Copilot Chat, as used by organizations, is covered
  by the terms of the Microsoft Products and Services Data Protection Addendum (DPA) and
  Microsoft Product Terms, with Microsoft acting as a data processor."
- New on the page and relevant to a vendor lesson: "Claude models from Anthropic are
  currently excluded from the EU Data Boundary and when applicable, in-country processing commitments."

Chips: `session-4/index.html` line 4201, "Microsoft 365 Copilot with a work account" (training
excluded): the substance is supported; the product name on the page is now "Microsoft Copilot
and Microsoft Copilot Chat" and "work account" is the lesson's gloss for "as used by
organizations". Line 4206 and the footer (line 5087) print the old title.

Verdict: CORRECT THE RECORD (link, title, the work-account clause in scope). The page was read
in full for the first time, so H is now earned; the chips show M.

## src-chatgpt-index

- Tried: the record's URL twice (ENOTFOUND techcrunch.com; GET no connection).
- Not checked: the headline, the date, the "discoverable" box, the withdrawal, and whether
  the article gives a count.
- Chip: `session-4/index.html` line 7613, "ChatGPT, July 2025: chats shared with a
  “discoverable” box ticked appeared in Google search results. The option was withdrawn".
  Unverified here; it says no more than the record's scope.

Verdict: UNREADABLE. What would verify it: techcrunch.com allowed. M stands, unverified.

## src-joa-prompt

- Tried: the record's URL twice (ENOTFOUND www.journalofaccountancy.com).
- Not checked: title, byline, the 17 November 2025 date.
- Chips (`session-4/index.html` lines 4430, 4433): the lesson names it as the reading and
  characterises nothing. No sentence outruns anything.

Verdict: UNREADABLE. What would verify it: journalofaccountancy.com allowed. M stands,
unverified; the author stays unknown.

## src-anthropic-certs

- Opened: the record's URL, HTTP 200. Title "What Certifications has Anthropic obtained? |
  Claude Help Center". Dated on the page "October 30, 2026" (the record's note says 16 March
  2026: the page has been updated since).
- List: "HIPAA-ready configuration (BAA available) / ISO 27001:2022 (Information Security
  Management) / ISO/IEC 42001:2023 (AI Management Systems) / SOC 2 Type I & Type II".
  SUPPORTED, all four.
- Trust Portal: "For more information and to request copies of our compliance documentation,
  please visit our Trust Portal." SUPPORTED.
- Enterprise and primary owner (supplement, article 13296973, HTTP 200, "Updated this
  week"): "This feature is available for Enterprise plans only (both self-serve and
  sales-assisted)." and "Only the Primary Owner of the organization can accept the BAA and
  enable HIPAA." SUPPORTED. New detail: "The Business Associate Agreement (BAA) is included
  in the flow as click-to-accept".
- The page limits itself: "This article is about our commercial products such as Claude for
  Work and the Anthropic API."

Chips: `session-4/index.html` line 7934, "a SOC 2 report on written request; SOC 2 Type II,
ISO 27001 and ISO 42001 held" (two chips, this one and the DPA): the certifications are
supported; "on written request" is the DPA's, not this page's (this page says the Trust Portal).

Verdict: CONFIRMED. H is earned. Record housekeeping: the page date in the note.

## src-sg-deepfake-2026

- Tried: the record's URL twice (ENOTFOUND mothership.sg). No second host on the publisher's domain.
- Not checked: S$4.9 million, US$3.8 million, who was deepfaked, 14 May and 16 May 2026.
- Page and record disagree with each other: `session-4/index.html` line 8970 says "deepfakes
  of the Prime Minister and ministers"; the record's scope says "the Prime Minister, the
  President and a minister". One of them is wrong; neither could be read against the article.

Verdict: UNREADABLE. What would verify it: mothership.sg allowed, or the Singapore Police
Force release. H is not earned by a reading (the record says NOT RETRIEVED and rests on
snippets); M until read.

## src-0din-gemini

- Tried: https://0din.ai/blog/phishing-for-gemini twice (ENOTFOUND 0din.ai).
- Not checked: author, date, the font-size-zero and white-text mechanism, Gemini for Workspace.
- Chip: `session-4/index.html` line 8613, "In 2025 white, zero-size text in one email made
  Gemini’s summary follow it". Unverified here.

Verdict: UNREADABLE. What would verify it: 0din.ai allowed. H is not earned: the record says
NOT RETRIEVED in every pass. M until read.

## src-anthropic-injection

- Opened: https://www.anthropic.com/research/prompt-injection-defenses, HTTP 200, canonical
  link the same. "Published Nov 24, 2025". The browser title is "Mitigating prompt injections
  in browser use \ Anthropic"; the heading printed on the page is "Mitigating the risk of
  prompt injections in browser use". Bibliographic line correct.
- Quotation 1, CORRECT THE RECORD (punctuation): the record has "A 1% attack success rate,
  while a significant improvement, still represents meaningful risk"; the page has "A 1%
  attack success rate—while a significant improvement—still represents meaningful risk." The
  words are the page's; the commas are not. Inside quotation marks the source's punctuation
  stands or the quotation is recast as a paraphrase.
- Quotation 2, CORRECT THE RECORD: the record has "Claude will follow commands found in
  content even when they conflict with your instructions". The platform docs
  (platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool, HTTP 200) now
  read: "In some circumstances, Claude follows commands found in content even when they
  conflict with your instructions. For example, instructions on webpages or contained in
  images might override your instructions or cause Claude to make mistakes." The record's
  wording is not the current text, and the current text is qualified ("In some circumstances").
- Quotation 3, SUPPORTED, verbatim, at a moved address: claude.com/blog/claude-for-chrome
  redirects to https://claude.com/resources/articles/claude-for-chrome, which reads "Action
  confirmations: Claude asks users before taking high-risk actions like publishing,
  purchasing, or sharing personal data."

Chips: `session-4/index.html` line 8625, "Claude for Chrome asks before publishing, purchasing
or sharing personal data": SUPPORTED by the Claude for Chrome article (not by the record's
`link` itself; the record's note says so).

Verdict: CORRECT THE RECORD (two quotations in `scope`; the supplement URL). H is earned.

## src-anthropic-ctx-eng

- Opened: the record's URL, HTTP 200, canonical the same. "Published Sep 29, 2025". Authors:
  "Written by Anthropic's Applied AI team: Prithvi Rajasekaran, Ethan Dixon, Carly Ryan, and
  Jeremy Hadfield, with contributions from team members Rafi Ayub, Hannah Moran, Cal Rueb,
  and Connor Jennings." Bibliographic line correct (the URL sits under /research; "Anthropic
  Engineering" is the record's publisher label).
- Quotation, SUPPORTED: "Context engineering refers to the set of strategies for curating and
  maintaining the optimal set of tokens (information) during LLM inference, including all the
  other information that may land there outside of the prompts." The record's quotation stops
  at "inference", which is fair.
- Tools, notes, retrieval: the article has sections on tools, on structured note-taking and on
  "just in time" retrieval. SUPPORTED as a characterisation.

Chips:
- CORRECT THE PAGE (minor), `session-4/index.html` line 10599: "Context engineering: curate
  everything the model sees, its tools, its notes, what it retrieves. A role still sets tone,
  not accuracy." [single chip: src-anthropic-ctx-eng]. The first sentence is supported. The
  second is NOT FOUND ON PAGE: the article does not discuss roles (the word "role" does not
  occur in that sense). The record's note attributes it to "the current prompting
  best-practices page, which still says a role in the system prompt focuses behaviour and
  tone"; "not accuracy" is in neither as quoted. It needs its own chip or to lose the claim.

Verdict: CORRECT THE PAGE (one sentence). H is earned for what the record claims.

## src-advisers-204-2

- Tried: the record's eCFR URL twice (ENOTFOUND www.ecfr.gov); law.cornell.edu (ENOTFOUND).
  Read instead, on a government host: govinfo.gov's link service for 17 CFR 275.204-2, which
  resolved to
  https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol5/xml/CFR-2025-title17-vol5-sec275-204-2.xml
  (HTTP 200). This is the annual edition dated 2025-04-01, not eCFR's current text.
- Heading: "§ 275.204-2 Books and records to be maintained by investment advisers." Title correct.
- Paragraph (a)(7), primary text: "(7) Originals of all written communications received and
  copies of all written communications sent by such investment adviser relating to: (i) Any
  recommendation made or proposed to be made and any advice given or proposed to be given;".
  The record's scope matches.
- Paragraph (e)(1), primary text: "(e)(1) All books and records required to be made under
  the provisions of paragraphs (a) to (c)(1)(i), inclusive, and (c)(2) of this section
  (except for books and records required to be made under the provisions of paragraphs
  (a)(11), (a)(12)(i), (a)(12)(iii), (a)(13)(ii), (a)(13)(iii), (a)(16), and (a)(17)(i) of
  this section), shall be maintained and preserved in an easily accessible place for a period
  of not less than five years from the end of the fiscal year during which the last entry was
  made on such record, the first two years in an appropriate office of the investment
  adviser." The record's scope matches.

Chips: `session-4/index.html` line 4428, "written communications relating to advice, kept
five years under Advisers Act Rule 204-2", and line 10753, "originals and copies of written
communications relating to any recommendation made or advice given, kept five years, the
first two in an appropriate office of the adviser". Both are within the text; the rule's
period is "not less than five years from the end of the fiscal year during which the last
entry was made", which "kept five years" shortens without contradicting.

Verdict: CORRECT THE RECORD: the retrieval note still says NOT RETRIEVED and "from the
maintainer's knowledge"; the wording is now read from the 2025 annual edition (URL above).
H is earned for the text as of 1 April 2025. Whether the section has been amended since is
not read (eCFR refused); a browser on ecfr.gov closes that.

## src-anthropic-deprecations

- Opened: the record's URL, HTTP 200, and the page's own markdown
  (…/model-deprecations.md, HTTP 200), read in full. Title "Model deprecations". Bibliographic
  line: the record's `published: 2026-09-30` is defined as the most recent deprecation
  announcement; the most recent is now "### 2026-11-23: Claude Opus 4.5 model".
- Lifecycle terms, SUPPORTED: "Active: The model is fully supported and recommended for
  use. / Legacy: The model will no longer receive updates and might be deprecated in the
  future. / Deprecated: The model is still functional but no longer recommended. Anthropic
  provides a recommended replacement and assigns a retirement date. / Retired: The model is
  no longer available for use. Requests to retired models fail."
- 60 days, SUPPORTED: "For publicly released models, Anthropic gives at least 60 days’ notice
  before retirement."
- Testing advice, SUPPORTED, verbatim: "To help measure the performance of replacement models
  on your tasks, consider thorough testing of your applications with the new models well
  before the retirement date."
- Anthropic-operated platforms, SUPPORTED: "The dates on this page apply to
  Anthropic-operated platforms ... Partner-operated platforms, Claude Models on Google Cloud
  (Google managed) and Amazon Bedrock, set their own retirement schedules".
- Retired rows, all SUPPORTED: Claude 2, 2.1, Sonnet 3 "July 21, 2025"; Sonnet 3.5 "October
  28, 2025"; Opus 3 "January 5, 2026"; Sonnet 3.7 and Haiku 3.5 "February 19, 2026"; Haiku 3
  "April 20, 2026"; Sonnet 4 and Opus 4 "June 15, 2026"; Opus 4.1 "August 5, 2026".
- Not-sooner-than rows, all SUPPORTED: Haiku 4.5 "Not sooner than October 15, 2026"; Opus 4.6
  February 5, 2027; Sonnet 4.6 February 17, 2027; Opus 4.7 April 16, 2027; Opus 4.8 May 28,
  2027; Fable 5 June 9, 2027; Sonnet 5 June 30, 2027; Opus 5 July 24, 2027; Fable 5.1
  September 1, 2027; Opus 5.5 September 22, 2027; Sonnet 5.5 September 28, 2027; Haiku 5.5
  October 7, 2027; Fable 5.2 November 9, 2027.
- CONTRADICTED (scope): "Opus 4.5 24 November 2026" as a not-sooner-than date. The page:
  "| claude-opus-4-5-20251101 | Deprecated | November 23, 2026 | January 22, 2027 |" and "On
  November 23, 2026, Anthropic notified developers using Claude Opus 4.5 of its upcoming
  retirement on the Claude API." Replacement `claude-opus-5-5`.
- CONTRADICTED in tense (scope): "Sonnet 4.5 deprecated 30 September 2026 with retirement on
  30 November 2026". The page: "| claude-sonnet-4-5-20250929 | Retired | September 30, 2026 |
  November 30, 2026 |" and "This model was retired on Anthropic-operated platforms on
  November 30, 2026. It is available as a deprecated model on Amazon Bedrock
  (`bedrock-runtime`)." Replacement `claude-sonnet-5-5`: SUPPORTED.
- Parameters, SUPPORTED: "| `temperature`, `top_p`, `top_k` | Removed in API version
  `2026-10-21` | Returns a 400 error. Earlier API versions return it when set to a
  non-default value on Claude 4.7 and later models and Claude Mythos Preview. | Omit and use
  prompting to guide model behavior. |"
- The table calls every unretired, undeprecated row "Active", including Opus 4.6 to Fable
  5.1; it marks none "Legacy". Retired requests: "On the Claude API, the Messages API returns
  a 404 `not_found_error`."

Chips (83). The model-id chips (claude-sonnet-5-5 "is a current model id", "earliest
retirement date of 2027-09-28", case-5 tier-table dates 7 October, 28 September, 22 September
2027) are all SUPPORTED. The ones that outrun the page today:

- CORRECT THE PAGE (quotation): the words "requests to retired models will fail" are printed
  inside quotation marks at `cases/case-5.html` lines 1653 ("Anthropic’s page says “requests
  to retired models will fail”") and 1781, and `session-5/index.html` lines 4555, 4728 and
  4789 (`FAILQ='“Requests to retired models will fail”'`); unquoted at case-5 line 1880. The
  page now reads "Requests to retired models fail." and "Once the model is retired, requests
  to it fail." The quoted wording is not on the page.
- CORRECT THE PAGE (tense): `session-5/index.html` line 2995 and `cases/case-5.html` line
  1399, "which Anthropic deprecated on 30 September 2026 and lists to retire on 30 November
  2026"; `session-5/index.html` line 3057 and `cases/case-5.html` line 1475, "Anthropic’s
  page lists claude-sonnet-4-5-20250929 as deprecated on 30 September 2026 and retiring on 30
  November 2026"; `session-5/index.html` line 4555 and case-5 lines 1781 and 1880, "retires
  on 30 November 2026". The page lists it as Retired on that date.
- CORRECT THE PAGE (calendar): `session-5/index.html` near line 4660, the row
  `{l:'Opus 4.5',open:dayOf('2026-11-24'),legacy:true}`. The page: Deprecated 23 November
  2026, retirement 22 January 2027. The neighbouring rows flagged `legacy:true` (Opus 4.6 to
  Fable 5.1) are "Active" in this page's table; "legacy" for them is not this page's word,
  so line 3211's "older models stay served as legacy until their own dates" rests on the
  models-overview chip beside it, not on this one.
- CORRECT THE PAGE, `session-4/index.html` line 10595 (flip card): "No dial. Temperature is
  deprecated; effort and adaptive thinking replace it." [chips: this record and src-effort].
  This page says the parameters are "Removed", not deprecated, and its recommended
  replacement is "Omit and use prompting to guide model behavior." Effort and adaptive
  thinking as the replacement is not this page's statement.
- CORRECT THE PAGE (wording), `session-1/index.html` line 1974: "Claude models from Opus 4.7
  on no longer take a temperature at all". The page: on API version 2026-10-21 the parameter
  returns a 400 on every model; on earlier API versions the 400 comes "when set to a
  non-default value on Claude 4.7 and later models". "At all" is true only on the new API
  version, where it is true of every model and not only of 4.7 onward.
- `session-2/index.html` line 1938, "current Claude models no longer accept it in the API
  either": supported on API version 2026-10-21; same qualification as above.
- `session-0.1/index.html` line 1440, "The four current models are Fable 5.2, Opus 5.5,
  Sonnet 5.5 and Haiku 5.5" and `session-2/index.html` line 2103, "The four Claude models
  current in October 2026 are Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5": this page shows
  sixteen Active rows and names no set of four; all the ids named are Active. "Four current
  models" belongs to the models-overview source.
- `session-5/index.html` line 3339, the testing quotation: verbatim, SUPPORTED. Lines 3069
  and case-5 1487 ("before 28 September 2027, the earliest date Anthropic lists
  claude-sonnet-5-5 to retire"): SUPPORTED.
- Footers on every page print "(2026, September 30)" as the page's date.

Verdict: CORRECT THE PAGE (five items above) and CORRECT THE RECORD (`published` to
2026-11-23; the scope's Opus 4.5 and Sonnet 4.5 clauses; the scope's "requests to retired
models fail" is already right). H is earned.

## src-noy-zhang

- Tried: https://www.science.org/doi/10.1126/science.adh2586 twice (ENOTFOUND
  www.science.org). No working-paper address is recorded in the record to try; one guessed
  NBER number returned a different paper and is discarded.
- Not checked: 453 participants, the occupations and tasks, 40% and 18%, the narrowing gap,
  the 14 July 2023 date, volume 381(6654), pages 187-192.
- The record contradicts itself: the retrieval note says "Volume and page numbers are not
  recorded because they were not read off the article", while `publisher` gives "Science,
  381(6654), 187-192" and the footer (`session-5/index.html` line 3919) prints it.

Verdict: UNREADABLE. What would verify it: science.org allowed, or the PDF from the
instructor. M stands, unverified; the suggested raise to H should wait for a reading.

## src-rightcapital-iris

- Tried: the ACCESS Newswire URL twice (ENOTFOUND www.accessnewswire.com); rightcapital.com (ENOTFOUND).
- Not checked: the headline, 23 June 2026, what Iris does, Premium and Platinum at no added
  cost, the 70% claim.
- Chips: `session-5/index.html` line 3737 names it only as "RightCapital (2026), as reported";
  no sentence carries a figure on this chip.

Verdict: UNREADABLE. What would verify it: accessnewswire.com or rightcapital.com allowed.
M stands, unverified.

## src-claude-code-skills

- Opened: https://code.claude.com/docs/en/skills (HTTP 200) and its markdown (…/skills.md,
  HTTP 200). Title "Extend Claude with skills". Bibliographic line correct.
- A skill is a folder with SKILL.md, SUPPORTED: "Every skill needs a `SKILL.md` file with two
  parts: YAML frontmatter between `---` markers that tells Claude when to use the skill, and
  markdown content with the instructions Claude follows when the skill runs."
- The description triggers it, SUPPORTED: "| `description` | Recommended | What the skill
  does and when to use it. Claude uses this to decide when to apply the skill." and "All
  fields are optional. Only `description` is recommended so Claude knows when to use the skill."
- Invoked without naming it, or by name, SUPPORTED: "Claude uses skills when relevant, or you
  can invoke one directly with `/skill-name`."
- Where skills live and enterprise precedence, SUPPORTED: the table rows Enterprise ("in the
  managed settings directory | All users on machines where your organization deploys it"),
  Personal, Project, Plugin; and "Enterprise over personal, and personal over project."
- The model field, CORRECT THE RECORD: the scope says "The frontmatter can pin or restrict
  the model a skill runs on (the model field)". The page: "| `model` | No | Model for the
  turn when you run this skill with `/name`. Accepts `/model` values, or `inherit` for the
  active model. When Claude runs the skill, the session keeps its model. The same can happen
  in plan mode, in auto mode, or under model restrictions." So the field sets the model only
  when the user runs the skill by name; when the assistant applies the skill from its
  description, the session's model stays. "effort": "Effort level for the rest of the current
  turn." "tools": `allowed-tools` and `disallowed-tools` exist. SUPPORTED.

Chips:
- CORRECT THE PAGE, `session-5/index.html` line 3213: "A gate is a rule in the skill. A skill
  file can name the model it runs on, and a firm can lock the list of models any session may
  use." Supported: a skill file can name a model for the turn when the user runs the skill by
  name; when the assistant triggers the skill itself, "the session keeps its model". The same
  qualification reaches line 4555 and `cases/case-5.html` line 1781 ("Run the prompt on the
  model the skill file names ... Breaks first"), which assume the named model always runs,
  and it sits awkwardly beside line 3785's "Skills trigger on words, not names", the very
  route on which the field does not apply.
- `session-5/index.html` line 3785, "A skill is a folder with one file that says what it does
  and when to use it; the assistant reads that description and applies the skill when the
  question matches": SUPPORTED.

Verdict: CORRECT THE PAGE (one sentence, two dependants) and CORRECT THE RECORD (the model
clause of `scope`). H is earned.

## src-claude-code-settings

- Opened: https://code.claude.com/docs/en/settings (HTTP 200) and its markdown. Title
  "Settings files and precedence". Bibliographic line correct.
- Precedence, SUPPORTED: "Settings precedence, highest first: managed settings, command line,
  project local, shared project, user. A key set at a higher level overrides the same key set
  lower down." and "Nothing in your own settings files or `--settings` overrides a managed
  key. For the managed keys a flag such as `--model` can change for one session, see What a
  developer can change."
- Exceptions, SUPPORTED: "For a few security-sensitive keys, Claude Code honors a stricter
  value from a lower level over a managed value".
- Managed list as-is, SUPPORTED: "`availableModels`: when the managed settings Claude Code
  applies define it, Claude Code applies that list as-is and ignores entries you add in user,
  project, or local settings, unless an app that embeds Claude Code supplies its own model list".
- "which constrains the model picker, the command-line flag and the model key in a user's own
  files": NOT FOUND ON THIS PAGE. It is on the linked model-config page
  (code.claude.com/docs/en/model-config, HTTP 200): "When `availableModels` is set, the
  allowlist applies everywhere a user can specify a model: Main session model: `/model`, the
  `--model` flag, the `ANTHROPIC_MODEL` environment variable, the `model` setting ... Skill
  and command models: the `model` frontmatter in skills and commands". Supported there.
- "A managed model sets the model a session starts with": the page's own sentence is general
  ("which model it starts with") and notes a `--model` flag can change a managed `model` for
  one session; consistent with the scope.

Chips: `session-5/index.html` line 3213 ("a firm can lock the list of models any session may
use") and line 3787 ("Managed settings outrank every other setting ... the list of models a
session may use is locked the same way"): SUPPORTED, with the page's stated exceptions (a few
security-sensitive keys; an embedding app that supplies its own model list).

Verdict: CORRECT THE RECORD (minor: name model-config as the supplement for the picker / flag
/ model-key clause). H is earned.

## src-irs-8606

- Opened: https://www.irs.gov/forms-pubs/about-form-8606 (HTTP 200), title "About Form 8606,
  Nondeductible IRAs | Internal Revenue Service", and the instructions it links,
  https://www.irs.gov/instructions/i8606 (HTTP 200), "Instructions for Form 8606 (2025)".
  Bibliographic line correct; the current revision is 2025.
- What the form is for, primary text (About page): "Use Form 8606 to report: Nondeductible
  contributions you made to traditional IRAs. Distributions from traditional, SEP, or SIMPLE
  IRAs, if you have ever made nondeductible contributions to traditional IRAs. Conversions
  from traditional, SEP, or SIMPLE IRAs to Roth IRAs. Distributions from Roth IRAs."
  Instructions: "Use Form 8606 to report: Nondeductible contributions you made to traditional
  IRAs; Distributions from traditional IRAs, if you have a basis in these IRAs; Conversions
  from traditional IRAs to Roth IRAs; and Distributions from Roth IRAs."
- Scope, "The form on which a Roth conversion and any IRA basis are reported": SUPPORTED for
  a conversion from an IRA to a Roth IRA.
- An in-plan conversion: NOT FOUND ON PAGE. The instructions contain no "in-plan" and no
  "designated Roth" text. The nearest passage is about IRAs: "No recharacterizations of
  conversions made in 2018 or later. A conversion of a traditional IRA to a Roth IRA, and a
  rollover from any other eligible retirement plan to a Roth IRA, made in tax years beginning
  after December 31, 2017, cannot be recharacterized as having been made to a traditional IRA."

Chips:
- CORRECT THE PAGE, `session-2/index.html` line 1695 and `cases/case-2.html` line 1481
  (statement B of the citation log): "B. The converted amount is taxable income in the year
  of the conversion, and an in-plan conversion cannot be undone. | IRC §408A(d)(3) and
  §402A(c)(4) | www.irs.gov/forms-pubs/about-form-8606 | IRS Form 8606 and its instructions |
  ✓ Y | ... The linked page is the IRS form and its instructions, which apply the rule".
  Statement A makes the conversion one "inside the 401(k)". The linked form and instructions
  report IRA conversions and say nothing about a conversion inside an employer plan, so they
  do not "apply the rule" to this conversion, and the Verified ✓ Y is not earned by this
  link. What the source supports: Form 8606 is where a conversion from a traditional IRA to a
  Roth IRA is reported, and such a conversion made after 2017 cannot be recharacterized. The
  row's own caveat ("the two sections themselves are still to be opened") is right; the
  primary-source link is the wrong document for an in-plan conversion.

Verdict: CORRECT THE PAGE. M can rise to H for what the form covers (page and instructions
read in full); the record's note that irs.gov is unreachable is out of date.

## src-arena-board

- Tried: https://arena.ai/leaderboard/chat/text : HTTP 403 from the fetch tool; the GET
  returned a bot-wall page titled "Just a moment...". No further path tried (the record notes
  four paths answer the same).
- Not checked: the two scores, the positions, the Bradley-Terry description.
- Chips: `session-1/index.html` line 2065. The measure description chip shows M against the
  record's L; the snapshot sentence ("Snapshot dated 8 October 2026, from a secondary roundup:
  Gemini 4 Argon 1,525 (preliminary) first, Claude Opus 5.5 1,507 second") is honestly
  labelled L. The record's own 2026-10-27 audit says second place at 1,507 was not corroborated.

Verdict: UNREADABLE. What would verify it: a person opening the board in a browser. L is right.

## src-il-retirement-subtraction

- Tried: the ilga.gov URL twice (ENOTFOUND www.ilga.gov); tax.illinois.gov (ENOTFOUND).
- Not checked: any statutory text. No characterisation of the law is offered here.
- Chips: `session-2/index.html` line 1696 and `cases/case-2.html` line 1482 (statement C, "C.
  Illinois does not tax the converted amount. | 35 ILCS 5/203(a)(2)(F) | ✓ Y statute
  unread"). The row says the statute is unread and that the advisor reads it before the email
  goes; that is accurate to the record. A Verified ✓ beside "statute unread" is the page's
  own tension.

Verdict: UNREADABLE. What would verify it: ilga.gov allowed (the statute) and
tax.illinois.gov (the Department's publications). M stands, unverified against primary text.

## src-claude-projects

- Opened: the record's URL, HTTP 200. Title "How can I create and manage projects? | Claude
  Help Center". "Updated in the last hour" at the time of reading; no publication date.
- "Projects are available to all users, including those with free Claude accounts. Free users
  can create a maximum of five projects." SUPPORTED.
- "Click "+ New Project" in the upper right corner." SUPPORTED. Reached by: "Hover over the
  left side of your account and click “Projects,” or navigate directly to this section:
  claude.ai/projects."
- Name and description: "Give your project a name and description (note that Claude will not
  have access to these details). If you see Project coordinator, turn it off to create a
  classic project." SUPPORTED.
- "Click on "Set project instructions."" / "Add instructions for how you'd like Claude to
  behave and respond and click "Save instructions."" / "Claude will use these instructions
  for all the chats within the project." SUPPORTED.
- "Note: Context is not shared across chats within a project unless the information is added
  into the project knowledge base." SUPPORTED.
- Changed since the 2026-12-07 note: the beta notice now reads "This article describes
  classic projects. On Team and Enterprise plans where an owner turned on the new version of
  projects (beta), you can create either kind." The sentences quoted in the 7 December note
  ("rolling out in stages ... a project is one conversation") are no longer on this page. A
  learner on Free or Pro sees classic projects; one new step may appear ("If you see Project
  coordinator, turn it off").

Chips (`session-0.1/index.html` lines 1523, 1524, 1532): each is within the sentences above.

Verdict: CONFIRMED. H is earned. Record housekeeping: the 7 December note's quotation has moved.

## src-anthropic-prompting-101

- Tried: https://www.youtube.com/watch?v=ysPbXH0LpIE twice (ENOTFOUND www.youtube.com).
- Not checked: title, speakers, duration, upload date.
- Chip: `session-1/index.html` line 2349 prints "Anthropic, 2025-07-31. About 25 min". The
  record's own 2026-10-27 audit says the talk was presented 22 May 2025 and "the 2025-07-31
  upload date is not confirmed from YouTube". The page prints the unconfirmed date as fact.

Verdict: UNREADABLE. What would verify it: youtube.com allowed, or a person opening the video.
L is right.
