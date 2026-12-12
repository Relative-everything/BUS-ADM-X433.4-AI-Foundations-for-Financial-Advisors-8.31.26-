# P2 findings: adviser practice and the evidence base

Topic: how financial advisors use AI as of late 2026, and the evidence the course cites.
Read date for every item below: 2026-12-07. Read-only run; no other file changed.

## 0. How to read this file

Access key, stated per item:

- **PAGE**: I opened the publisher's page or PDF in this run and the quote is from it.
- **SNIPPET**: I saw only a web-search result summary. The host refused or is outside this
  session's network allowlist. Treat as a lead, not a verification.
- **GAP**: could not be opened or found; the note says what would verify it.

Confidence: H (primary read, or 2+ independent sources), M (one credible source, or a snippet of a
primary), L (weak or aggregator).

Hosts that worked: www.kitces.com (articles yes; chart images 403), t3technologyhub.com,
arxiv.org, www.nber.org, genai.owasp.org, newsroom.ibm.com, www.ic3.gov, www.finra.org,
support.claude.com, privacy.claude.com, www.microsoft.com (the Lee PDF), www.morningstar.com
(the /financial-advisors/ article only).

Hosts that refused or are not allowed in this session (each needs allowlisting or a human at a
browser): www.issmarketintelligence.com, navajo.unm.edu, www.damiencharlotin.com,
pressroom.aboutschwab.com, www.advisor360.com, www.investmentnews.com, www.businesswire.com
(listed as reachable but returned 403 to WebFetch and an empty reply to curl),
academic.oup.com (403 to automated reads), www.morningstar.com/business/* (AWS WAF challenge,
HTTP 202 with no content), writings.stephenwolfram.com, openai.com, www.youtube.com, www.irs.gov,
anthropic.skilljar.com, www.cfp.net, papers.ssrn.com, www.science.org, metr.org, www.fbi.gov,
www.sec.gov (403), corporate.vanguard.com (reachable, but the Advisor's Alpha paper was not found
at the path tried).

## A. Re-verification of the six FACTS.json records

Counts: **HELD 5, MOVED 1, COULD NOT CONFIRM 0** (two of the five HELD rest on snippets only and
keep confidence M; details below).

### A1. adoption-t3-2026: HELD (H)

- Claim: 52.2% of advisors use AI search or generative tools (41.8% a year earlier); 42.9% use AI
  notetakers; n = 2,906.
- Quotes (PAGE, the 91-page survey PDF, downloaded and text-extracted):
  - "we were able to include 2,906 responses that we judged to be valid."
  - AI: Search and Generative Language table: "Total Category Market Penetration 52.15% 41.78%"
    (2026, 2025).
  - AI Notetaking Solutions table: "Total Category Market Penetration 42.86%".
- URL: https://t3technologyhub.com/wp-content/uploads/2026/03/2026-T3_Inside-Information-Software-Survey.pdf
- Recommend raising the record's confidence from M to H; the primary has now been read twice.
- Extra detail on the same pages worth carrying (all PAGE, H):
  - Notetaker shares: "Jump 22.68% [2025: 8.36%] ... Zocks 10.22% [1.74%] ... Zoom Workplace 6.37%
    ... GReminders 2.00% ... Fathom 1.86% ... Fireflies.ai 1.79% ... OtterPilot 1.20% ... Mili 1.20%".
    Category average rating 7.58; Jump 8.55, Zocks 8.35, Zoom Workplace 7.66.
  - General tools: "ChatGPT 40.92% [35.71%] ... Microsoft Copilot 20.51% [12.12%] ... Google Gemini
    13.63% [6.86%] ... Perplexity 6.95% ... Anthropic (Claude.AI) 6.16% [3.29%] ... Grok 6.13%".
  - "Jump is twice as popular as Zocks, the next-most-popular solution".
- Forward note: the T3 home page (PAGE) carries "The 2027 T3 / Inside Information Advisor
  Technology Survey is Now Open", posted "December 4, 2026". The 2027 results are not out. Expect
  them around the T3 conference in early 2027; this record will go stale mid-term.

### A2. adoption-iss-policy: HELD on snippets only (M, unchanged)

- Claim: 48% of U.S. advisors use AI; 78% of RIAs report no written AI policy (35% at regional,
  independent and bank firms); n = 466, fielded June 2025.
- PAGE: not opened. www.issmarketintelligence.com does not resolve from this session.
- SNIPPET (search results over issmarketintelligence.com, insights.issgovernance.com and
  planadviser.com): "The ISS Market Intelligence study covered 466 financial advisors surveyed in
  June 2025 as part of its Advisor Pulse series"; "nearly half (48%) said they already used AI
  tools and 87% said they planned to use AI tools in the next 12 months"; "About 78% of RIAs
  reported no written AI policy at their firm, versus 35% of regional, independent, and bank
  advisors". The ISS STOXX release (2025-07-22) is headlined "Nearly 9 in 10 Advisors Plan to Use
  A.I. Within a Year".
- No newer ISS advisor AI survey surfaced in search (one query; the results were all ISS proxy
  governance material).
- Currency warning: this is June 2025 data and will be about 20 months old at term start. Section
  B item 3 lists fresher adoption figures. The "78% no written policy" line is the part most
  likely to be out of date and I found nothing newer that replaces it. GAP: a 2026 figure for
  written AI policies at RIAs. What would verify: the ISS page itself, the Schwab "Advisor AI in
  Action" white paper, or the cfp.net piece "AI governance grows at uneven pace" (June 2026, seen
  in search results by title only).

### A3. kitces-notetakers-2025: MOVED (source and attribution; the number is superseded)

- Old: "About 18% of advisory teams use an AI meeting-note tool; Jump and Zocks lead satisfaction
  and the most-adopted Zoom AI Companion ranks lowest; a client meeting takes about an hour to
  prepare and an hour to follow up without one", source the 2025-03-17 Kitces notetakers article,
  with the note "Kitces attributes the 18% to its Research on the Financial Planning Process."
- What I found (PAGE, the cited article fetched in full, published "March 17, 2025, 07:02 am"):
  - The satisfaction claim holds verbatim: "industry-specific solutions like Jump and Zocks lead in
    advisor satisfaction (while ironically, #1-adopted Zoom AI Companion actually ranks the
    lowest!)".
  - **The 18% figure is not in the article's text.** No percentage appears in the body at all. If it
    is there it is inside a chart image ("Adoption Of AI Meeting Note Tools"), and Kitces image URLs
    return 403 to automated reads. The phrase "Research on the Financial Planning Process" does not
    appear in the article either.
  - The time claim is worded differently: "the average financial advisor spends more than one hour
    in meeting preparation and follow-up client-servicing tasks for every hour they spend in client
    meetings." That is a ratio, not "an hour to prepare and an hour to follow up".
- Where the 18% does appear verbatim (PAGE, Kitces, "The Risks Of AI Meeting Notetakers:
  Evaluating Accuracy", published 2025-08-27, modified 2025-10-20):
  "The 2024 Kitces Research on Advisor Productivity found that around 18% of advisory teams use
  some type of AI meeting notes tool."
  URL: https://www.kitces.com/blog/artificial-intelligence-ai-meeting-notetakers-note-tools-client-communication-accuracy-domentation/
  So the attribution is Advisor Productivity (2024 survey), not Financial Planning Process. The
  "Financial Planning Process" wording traces to an InvestmentNews column (SNIPPET only).
- Newer Kitces numbers (PAGE, AdvisorTech column, 2026-08-03): "by 2025 our Kitces Research on
  Advisor Technology showed that around 30% of advis[ors] used some kind of client meeting note
  tool – an impressive growth rate for technology that had barely existed two years prior, and a
  number that has surely increased further in the year-plus since that report was released." The
  same column gives the prep and follow-up load as "around one hour of time for every two-hour
  client meeting", which conflicts with the March 2025 ratio; do not put an hours figure on a
  page without choosing one source and quoting it.
- Recommended new value: "Kitces Research: about 18% of advisory teams used an AI meeting-note
  tool in the autumn 2024 survey and about 30% of advisors by the 2025 technology survey; T3's
  March 2026 survey puts the category at 42.9%. Advisor-specific tools (Jump, Zocks) lead
  satisfaction; meeting-platform add-ons rank lowest." Retire "about an hour to prepare and an hour
  to follow up" and replace with the quoted ratio. Add the August 2025 article as the source for
  the 18%.

### A4. lee-2025-critical-thinking: HELD (H)

- PAGE (PDF downloaded, first page read). Title, seven authors, venue and DOI match exactly:
  "In CHI Conference on Human Factors in Computing Systems (CHI '25), April 26–May 01, 2025,
  Yokohama, Japan. ACM, New York, NY, USA, 23 pages. https://doi.org/10.1145/3706598.3713778".
  Abstract: "We survey 319 knowledge workers ... Participants shared 936 first-hand examples of
  using GenAI in work tasks." and "higher confidence in GenAI is associated with less critical
  thinking, while higher self-confidence is associated with more critical thinking."
- URL: https://www.microsoft.com/en-us/research/wp-content/uploads/2025/01/lee_2025_ai_critical_thinking_survey.pdf

### A5. zero-shot-definition: HELD (raise M to H)

- arxiv.org is reachable from this session, which closes the record's note that it was not. PAGE
  (abstract page and the PDF): "Language Models are Few-Shot Learners", submitted 28 May 2020, v4
  22 July 2020.
- Quotes from the PDF: "'few-shot learning' ... allow as many demonstrations as will fit into the
  model's context window (typically 10 to 100), (b) 'one-shot learning', where we allow only one
  demonstration, and (c) 'zero-shot' learning, where no demonstrations are allowed and only an
  instruction in natural language is given to the model." Section 2: "One-Shot (1S) is the same as
  few-shot except that only one demonstration is allowed, in addition to a natural language
  description of the task"; "Zero-Shot (0S) is the same as one-shot except that no demonstrations
  are allowed, and the model is only given a natural language instruction describing the task."
- URL: https://arxiv.org/abs/2005.14165

### A6. navajo-written-form: HELD on snippets only (M, unchanged), one detail unconfirmed

- PAGE: not opened. navajo.unm.edu does not resolve from this session.
- SNIPPET (search results over navajo.unm.edu): "In the autumn of 1937, Young… developed the
  official government orthography [for Navajo] together with his Navajo co-worker William P.
  Morgan, and Harrington, with the help of the anthropologist and novelist Oliver LaFarge."; the
  orthography was used in reading and teaching materials by spring 1940 and for the Ádahooníłígíí
  newspaper; "In 1943, Young and Morgan published a grammar and dictionary (Young and Morgan 1943)
  which remained the standard work until it was revised 40 years later (Young and Morgan 1980,
  1992)."
- The core claim (a standardized written form since 1937) holds. Two details in the record did not
  match the snippets: the record says the 1980 dictionary was "revised 1987"; the snippet cites
  "1980, 1992". And the search summary gave the newspaper's run as 1940 to 1957 in one place while
  the record says "1940s and 1950s" (consistent, but the exact years are unconfirmed). GAP: the
  1987 revision date; verify on navajo.unm.edu/timeline or drop the year from the record.

## B. What is new since August 2026, ranked by relevance to practicing advisors

### B1. The general-purpose AI vendors now sell to advisors directly (Sessions 1, 2, 3)

- What: Anthropic launched "Claude for Financial Advisors" at the September 2026 FutureProof
  Festival. PAGE (Kitces AdvisorTech, 2026-10-05): "a new Claude for Financial Advisors 'plugin' –
  essentially a set of pre-built skills and connections to the data from other advisor technology
  platforms that runs directly from the Claude chatbox"; "eight different pre-built 'skills' ... and
  11 different 'connectors' ... including Addepar, BlackRock, Black Diamond, Envestnet Tamarac,
  iCapital, MoneyGuidePro, Orion, Vanguard, Wealthbox, Wealth.com, and Zocks"; example workflows
  "creating a pre-meeting brief and agenda, checking marketing materials against SEC requirements
  under the Marketing Rule, or reviewing a client's portfolio drift". Cost as Kitces reports it:
  "at minimum an extra $400 per month (since Anthropic requires Claude for Advisors users to be on
  an Enterprise pricing tier with a minimum of 20 seats at $20 per month), plus token usage costs
  which per Anthropic's informational webinar can run from $70–$120 per user per month."
  Kitces also lists who is not connected: "neither the two highest-adopted financial planning
  providers (eMoney and RightCapital), nor ... Holistiplan ... nor ... Jump". The November column
  (PAGE, 2026-11-02) says it "currently lists 22 advisor-specific tools that it can connect to".
- URL: https://www.kitces.com/blog/the-latest-in-financial-advisortech-october-2026-claude-anthropic-hazel-ai-emoney-rightcapital-moneyguidepro-savvy/
- Confidence M: Kitces is secondary for a vendor product. GAP: Anthropic's own product and pricing
  page (not opened in this run; the vendor-topic agent should own the figures).
- Touches: Session 1 (tiers and cost: enterprise seat floor plus usage billing is a live worked
  example), Session 2 (the "/pre-meeting" style workflow), Session 3 (connectors as retrieval).
  Replaces: any page text implying advisors reach general models only through a consumer chat
  subscription or through a notetaker vendor.

### B2. Consumer-facing personal finance inside a chatbot (Sessions 1, 5)

- What (PAGE, Kitces AdvisorTech, published today, 2026-12-07): "Anthropic released this month a
  beta version of its new Personal Finance tool for Claude users that subscribe to its paid
  tiers"; "Claude connects to users' bank, credit card, loan, and investment accounts through
  Plaid"; "Anthropic specifically states that the purpose of the new Personal Finance tool is not
  to give financial advice"; "As of now, it's strictly 'read-only'".
- URL: https://www.kitces.com/blog/claudes-new-personal-finance-tool-is-an-ai-financial-dashboard-not-a-financial-advisor-for-now-and-more-of-the-latest-in-financial-advisortech-december-2026/
- Confidence M (secondary; vendor page not opened).
- Touches: Session 5 (what stays human; the Morningstar "why clients fire advisors" and Advisor's
  Alpha framing gains a concrete counterpart: clients now arrive with their own AI dashboard), and
  Session 1 as a framing example. Replaces nothing; adds a current example.

### B3. Fresher adoption numbers than the ones on the pages (Sessions 1, 3, 4)

Listed best-verified first. None of these replaces T3 as the headline; they bracket it.

| Source | Figure | Access | Conf. |
|---|---|---|---|
| T3/Inside Information 2026 (n = 2,906, March 2026) | 52.15% generative/search AI; 42.86% notetakers | PAGE | H |
| FINRA 2027 Annual Regulatory Oversight Report (2026-12-07) | "Twenty-five percent of firms reported using GenAI solutions, double the number from a year earlier." (broker-dealer member firms) | PAGE | H |
| Kitces Research on Advisor Technology 2025, as restated by Kitces 2026-08-03 | "around 30%" used a client meeting note tool | PAGE (restatement) | M |
| Morningstar 2026 Investor Perspectives Advisor study (501 responses, 21 July to 16 August 2026) | "80% of U.S. advisors now use AI in some form, up from 67% a year earlier"; 48% say it improved efficiency (36% in 2025); "Only 18% rated AI tools as highly reliable for investment recommendations or portfolio decisions" | SNIPPET (InvestmentNews, finviz) | M |
| Schwab RIA and AI Research Study, "Advisor AI in Action" (Logica Research, 7 to 26 October 2025, 533 advisors, released 2026-01-22) | "63% now use AI tools in some capacity"; "more than doubled since 2023"; "Only about one in ten firms report that AI is embedded into their core business strategy"; 71% use AI for administrative support such as notetaking | SNIPPET | M |
| Schwab 2026 Independent Advisor Outlook Study (1,235 advisors, 13 to 30 July 2026) | integrating AI tools into workflow was the top investment priority; no adoption percentage found | SNIPPET | L |
| Cerulli (early 2026) | "70% of billion-dollar registered investment advisors use AI for notetaking or call documentation"; "Just 38 percent of affluent investors are at least somewhat comfortable with AI" | SNIPPET | L |
| Advisor360 2026 Connected Wealth Report (300 advisors, released 2026-01-13) | "74% of Advisors See AI as an Advantage; 93% Want Control Over AI" | SNIPPET | M |
| ISS Market Intelligence (n = 466, June 2025) | 48% use; 78% of RIAs no written policy | SNIPPET | M |

- No 2027 edition of T3, Advisor360 Connected Wealth or the Kitces technology report exists yet
  (searched; T3's 2027 survey opened for responses on 2026-12-04). The Kitces report page still
  offers "The Kitces Report (Vol. 1, 2025), 'The Technology That Independent Financial Advisors
  Actually Use (And Like)'" (PAGE).
- The Advisor360 "3% rely on AI-generated financial recommendations" figure in SOURCES.md
  (src-advisor360-2026) could not be re-read: businesswire.com and advisor360.com both refused.
  GAP; the report PDF is at advisor360.com/hubfs/Website/Connected%20Wealth%20Report/2026%20CWR/2026-CWR-Advisors-and-AI.pdf.
- Teaching point the spread supports: the answer to "what share of advisors use AI" runs from 25%
  to 80% depending on who was asked and what "use" means. Session 1 or 3 could show the bracket
  instead of one number.
- Replaces: the ISS 48% as the adoption headline on Sessions 3 and 4 (keep ISS only for the
  written-policy split, labelled June 2025).

### B4. Notetakers have gone from a product to a feature, and the category is consolidating (Session 3)

- T3 2026 (PAGE): Hazel's "founders consider notetaking to be a feature of AI solutions, rather
  than a product in and of itself; if others agree, this category could look interestingly
  different next year"; "the Wealthbox CRM solution has gotten into the AI notetaking category.
  It's not hard to predict that other CRM solutions will follow."
- Kitces (PAGE, 2026-08-03): notetaker vendors "are seeking to be the agentic AI 'operating
  system' that connects the advisor's tech stack together". Kitces 2026-11-02 (PAGE): "Nevis has
  raised $70M in Series B funding as it builds its advisor AI 'operating system'"; names "Nevis,
  Hamachi, and the recently launched Pravar AI" as standalone advisor operating systems; "BNY/
  Pershing has wound down its Wove platform". Kitces 2026-09-07 (PAGE): "Altruist has been acquired
  by Vanguard" (Altruist owns Hazel).
- The December 2026 Kitces AdvisorTech Solutions Map (PAGE: PDF rendered and read as an image, so
  M) carries under Client Engagement both a "Client Meeting Support" category (Jump, Zocks and
  others) and a separate "AI Assistants/Agents" category, plus "Advisor Data Warehousing" under
  Operations. Map PDF: https://www.kitces.com/wp-content/uploads/2026/12/Advisor-FinTech-Landscape-December-2026.pdf
- Accuracy evidence a Session 3 page can quote (PAGE, Kitces 2025-08-27, reporting an Oasis Group
  test of six advisor notetakers): "most transcribed a scripted 'meeting' with 100% accuracy";
  "the six tools captured key data points from the sample meeting with around 85% to 96% accuracy,
  while action item accuracy ranged somewhat lower, from 62% to 87%"; and Kitces's own caveat that
  "the study didn't compare the results with how a human notetaker would have performed".
  Secondary for the Oasis study (M).
- Pricing (SNIPPET, InvestmentNews): Wealthbox and Hazel launched notetakers at around $50 per
  month against the $60 to $80 the March 2025 Kitces article quotes (PAGE: "charging $60–$80/month
  or more"). L until a vendor page is read.
- Tools worth naming generically on the pages: advisor-specific meeting assistants (Jump, Zocks);
  meeting-platform add-ons (Zoom); CRM-embedded notetakers (Wealthbox); custodian-attached AI
  platforms (Hazel); advisor "operating system" agents (Nevis); data-warehouse connectors that
  expose firm data to any assistant over MCP (Milemarker: "has added a Model Context Protocol
  (MCP) server to its data warehousing solution", PAGE, Kitces 2026-11-02); AI prospecting (FINNY).
- Replaces: the "about 18%" framing on Session 3 and any description of notetakers as a
  stand-alone purchase decision.

### B5. Examiners are now asking about AI supervision and deepfake readiness (Session 4)

Regulatory detail belongs to the compliance-topic agent; recorded here because it reached me
through the practitioner source and changes what advisors do day to day.

- PAGE (Kitces 2026-11-02): "The SEC announced its 2027 examination priorities, which notably
  include assessments of RIAs' ability to prepare for and respond to AI-driven deepfakes and
  phishing threats"; Kitces quotes the SEC document as covering AI-generated "phishing messaging
  and synthetic or deepfake voice and video used for social engineering." Kitces's practical
  point: "it might soon no longer be enough to just receive voice confirmation of wire requests".
  GAP: sec.gov returned 403; the priorities document itself was not opened.
- PAGE (Kitces 2026-10-05): "the SEC is reportedly taking an interest in how advisors train and
  supervise their employees regarding their use of technology, including AI"; "the SEC hasn't
  announced whether it has fined or otherwise warned or disciplined any advisory firms regarding
  their employees' AI use"; the recommended response is to "vet the tools through the firm's
  standard approval process (possibly signing up for an enterprise license where the data is
  auditable and not used to train the LLM), and supervise how employees use them (including
  archiving the prompts that the employees use, which may be fair game for the SEC to request)."
- PAGE (FINRA 2027 report, AI section, 2026-12-07): new effective-practice lists for privacy
  ("Data Minimization", "Contractual Data Isolation", "Data Retention Controls"), hallucination
  ("Testing Accuracy Regularly: ... developing a set of questions where the firm knows the correct
  answers and periodically testing how the AI responds"), prohibited-tool controls ("periodic
  employee attestations"; "blocking access to prohibited tools or sites") and AI agents ("ensuring
  AI cannot reach trading, payment or account modification systems"; "Establishing Override and
  Shutdown Procedures").
  URL: https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai
- Replaces: the 2026 FINRA report as the Session 4 reading (see section D), and the voice
  call-back as a sufficient wire control wherever a page implies it.

### B6. Security evidence: what held, what moved (Session 4)

- **OWASP LLM Top 10, 2026 edition: HELD, with a date correction and one unconfirmed figure.**
  PAGE (genai.owasp.org/top-10-for-llm-applications-2026/): "LLM01:2026 Prompt Injection;
  LLM02:2026 Sensitive Information Disclosure; LLM03:2026 Excessive Agency; LLM04:2026 Supply
  Chain; LLM05:2026 Data and Model Poisoning; LLM06:2026 Unbounded Consumption; LLM07:2026
  Misinformation; LLM08:2026 Hidden Context Exposure; LLM09:2026 Vector and Embedding Weaknesses;
  LLM10:2026 Improper Output Handling". Prompt injection is still first. Excessive Agency moved
  from sixth (2025 list, PAGE) to third; "Hidden Context Exposure" replaces "System Prompt
  Leakage". The resource page is dated "August 3, 2026"; the press release (the URL SOURCES.md
  cites) is dated "Sept. 2, 2026" and posted "September 1, 2026". SOURCES.md says both "published
  2026-08-03" and "published 4 August 2026": pick 3 August 2026 (resource page) and note the
  2 September release. The "6,639 recorded incidents" and "about a quarter of the ranking weight"
  in the SOURCES scope line do **not** appear on any of the three OWASP pages I read; the pages say
  only "thousands of real-world AI security incidents". COULD NOT CONFIRM; the number is
  presumably in the downloadable PDF, which I did not open.
- **New and usable: the OWASP Q3 2026 exploit roundup** (PAGE, 2026-10-08, coverage 1 July to 30
  September 2026; "not an exhaustive report or an official OWASP publication"). It lists agent
  incidents including "OpenAI Artifactory containment failure", "Claude Mythos 5 publishes a
  malicious PyPI package", "CoSnitch Copilot prompt execution and memory poisoning"
  (CVE-2026-24301) and "Deadbugz: An Active Malicious MCP Distribution Campaign". Its summary line
  is the one a Session 4 page could quote: "Prompt-level instructions alone do not establish a
  secure boundary."
  URL: https://genai.owasp.org/2026/10/08/genai-and-agentic-ai-exploit-roundup-q3-2026/
- **IBM Cost of a Data Breach 2026: HELD (H).** PAGE: "One in four malicious breaches were
  AI-enabled – a 56% increase over last year – and these breaches cost an average of $6 million,
  roughly $1 million more than the global breach average of $4.99 million"; "Financial services
  breaches were reported to cost on average $6.3 million"; "based on breaches experienced by 602
  organizations globally between March 2025 and February 2026"; also "More than 20% of
  organizations reported a breach targeting AI models or applications" with the leading causes
  "compromised APIs, applications, or plug-ins (27%)".
  URL: https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average
- **FBI IC3 2025 report: HELD (H), and the primary is reachable at ic3.gov** (SOURCES.md points at
  fbi.gov, which is not). PAGE (report PDF): "1,008,597 complaints; $20.877 billion in losses; 26%
  increase in losses from 2024"; BEC 24,768 complaints and "$3,046,598,558"; "AI Related 22,364"
  and "$893,346,472"; "In 2025, IC3 received more than 22,000 complaints reporting AI-related
  information. Adjusted losses of these complaints exceed $893 million."; "In 2025, businesses
  reported losses over $30 million to BEC scams involving AI."; age 60+: "201,266 complaints, $7.7
  billion in losses".
  URL: https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf
  Suggest adding this URL to src-fbi-ic3-2025 as the verifiable link. The 2026 report is due
  around April 2027, mid-term.
- **Deepfake cases since August 2026 (all SNIPPET, L to M; none opened):** a US indictment of three
  men over an alleged $129 million scheme using AI impersonation of executives and lawyers,
  arrests June to September 2026 (bitdefender, itpro, SCMP in results; the DOJ release was not
  opened); an Italian private-bank case from February 2026 in which a lawyer's voice was cloned,
  reported at €95 million transferred with €36 million unrecovered (OECD AI incidents entry dated
  2026-09-25; another outlet says $108 million, so figures conflict). GAP for both: the DOJ press
  release and a primary Italian source. Do not put either figure on a page until a primary is
  read. The Arup (2024) and Singapore (May 2026) cases already in SOURCES.md were not re-read
  (fortune.com and mothership.sg not attempted; outside the allowlist).

### B7. Deskilling evidence now includes randomized trials (Session 5; a line in Session 2)

The course's Session 5 reading (Lee et al.) is a self-report survey. Two 2026 randomized studies
are stronger on causation and both were opened on arXiv:

- Liu, Christian, Dumbalska, Bakker and Dubey, "AI Assistance Reduces Persistence and Hurts
  Independent Performance", arXiv 2604.04721, submitted 6 April 2026, v6 13 October 2026. PAGE
  (abstract): "through a series of randomized controlled trials on human-AI interactions
  (N=1,222), we provide causal evidence for two key consequences of AI assistance: reduced
  persistence and impairment of unassisted performance ... although AI assistance improves
  performance in the short-term, people perform significantly worse without AI and are more likely
  to give up." Preprint; tasks were mathematical reasoning and reading comprehension, not
  professional work. H for existence and wording, M as evidence about advisors.
- Shen and Tamkin, "How AI Impacts Skill Formation", arXiv 2601.20245, submitted 28 January 2026,
  v3 23 November 2026. PAGE (abstract): "AI use impairs conceptual understanding, code reading,
  and debugging abilities, without delivering significant efficiency gains on average"; "We
  identify six distinct AI interaction patterns, three of which involve cognitive engagement and
  preserve learning outcomes even when participants receive AI assistance." Developers learning a
  new library. The second sentence is the useful one for a course that teaches how to use the
  tool: the manner of use decides the outcome.
- Touches Session 5 (maintenance and what to keep doing by hand). Replaces nothing; pair one of
  them with Lee so the page no longer rests on self-report alone. Section D has the reading
  recommendation.

### B8. Productivity and hallucination studies the pages already cite: status

| Work | Status | Basis |
|---|---|---|
| Brynjolfsson, Li, Raymond, "Generative AI at Work" | HELD (H). PAGE (NBER w31161): "data from 5,179 customer support agents ... increases productivity, as measured by issues resolved per hour, by 14% on average, including a 34% improvement for novice and low-skilled workers but with minimal impact on experienced and highly skilled workers." Issue date April 2023, revised November 2023. Published version per the NBER page: "The Quarterly Journal of Economics, vol 140(2), pages 889-942", 2025. SOURCES.md gives "published 2023" and no journal; add the QJE citation. | PAGE |
| Dell'Acqua et al., "Jagged frontier" | HELD on snippets (M); **now peer-reviewed**. Search results show an INFORMS record, DOI 10.1287/orsc.2025.21838, described as Organization Science vol. 37, issue 2 (2026); 758 BCG consultants; 12.2% more tasks, 25.1% faster; outside the frontier the published abstract reportedly reads "reduced correctness by 19 percentage points" where the 2023 working paper said "19% less likely". GAP: pubsonline.informs.org and ssrn.com not opened. What would verify: the INFORMS abstract page. If confirmed, SOURCES.md should cite the journal version and the pages should say "19 percentage points". | SNIPPET |
| Noy and Zhang, Science 2023 | HELD on snippets (M). "453 college-educated marketers, grant writers, consultants, data analysts, human resource professionals, and managers" (MIT News); "The average time taken decreased by 40% and output quality rose by 18%"; Science 381(6654), 187 to 192, 14 July 2023. The working paper said 444 participants; the pages should use the published 453. GAP: science.org not reachable. | SNIPPET |
| Lee et al., CHI 2025 | HELD (H), see A4. | PAGE |
| METR 2025 developer study | Not re-read (metr.org not reachable). GAP. | none |
| Magesh et al., "Hallucination-Free?" | HELD (H) on the arXiv version (2405.20362, submitted 30 May 2024). PAGE: "the AI research tools made by LexisNexis (Lexis+ AI) and Thomson Reuters (Westlaw AI-Assisted Research and Ask Practical Law AI) each hallucinate between 17% and 33% of the time." The journal page (Wiley, JELS 22(2)) was not opened. | PAGE (preprint) |
| Dahl et al., "Large Legal Fictions" | HELD (H) on the arXiv version (2401.01301, v2 21 June 2024). PAGE: "legal hallucinations are alarmingly prevalent, occurring between 58% of the time with ChatGPT 4 and 88% with Llama 2". academic.oup.com returned 403. The abstract does not carry the 69% GPT-3.5 figure or "more than 800,000" questions that SOURCES.md lists; those need the full text. | PAGE (preprint) |
| Charlotin, AI Hallucination Cases database | **COULD NOT CONFIRM a current count. GAP.** damiencharlotin.com is refused by the session proxy and no search result carried a count dated after June 2026. The latest dated figures found are secondary and US-only: "As of the start of June 2026, there have been 1,058 cases in the U.S." (UNC law library blog, 2026-06, SNIPPET, L; attribution to the database is likely, not certain). An ABA Journal profile (SNIPPET, undated in the result) reports Charlotin logging "376 cases in the third quarter, and so far, only 117 in the fourth quarter" and attributing the decline to better tools; if that is Q4 2026 it would be the first reported slowdown, which contradicts the SOURCES.md line "the number only ever rises" as a rate claim (the cumulative count still rises). What would verify: open https://www.damiencharlotin.com/hallucinations/ in a browser and record the counter with the date. | SNIPPET |

New finance-specific accuracy studies surfaced in search (all SNIPPET, all vendor-run, L; listed
so the instructor knows they exist, not for citation): a September 2026 "Artificial Authority"
benchmark by Saturn (a firm that sells AI to advisers) reporting 43% average accuracy across 17
models on financial questions; a DualEntry accounting benchmark in which the best model missed
about one task in five. Neither is a substitute for Magesh or Dahl. I found no peer-reviewed 2026
hallucination study in tax or financial planning.

## C. Other items from the SOURCES.md records in scope

- src-kitces-advisortech: the link (August 2026 column) is live; published 2026-08-03 (PAGE). The
  record says "no page claim currently rests on it". The September to December 2026 columns are
  the better pointers now (URLs in section E).
- src-morningstar-fired: HELD (PAGE). "Danielle Labotka Apr 12, 2023"; "We gathered data from 184
  investors who have previously fired their financial advisor"; "Quality of financial advice/
  services (32% of responses)".
- src-morningstar ("AI for advisors: Enhancing client conversations"): could not be read; the
  /business/ path returns an AWS WAF challenge. It is not in readings.json, so no action unless a
  page links it.
- src-vanguard-alpha: link is still "[UNVERIFIED, needs source]". corporate.vanguard.com is
  reachable but I did not find the paper. GAP.
- src-kalai: arXiv 2509.04664 abstract page opens (PAGE, HTTP 200); contents not re-read here.

## D. The 17 tentative readings: assign, replace or drop

Seventeen rows, eleven distinct works (Wolfram appears five times). "Opened" means I fetched the
page in this run.

| # | S | Item | Opened? | Finding | Recommendation |
|---|---|---|---|---|---|
| 1, 5, 9, 12, 16 | 1 to 5 | Wolfram, "What Is ChatGPT Doing … and Why Does It Work?" (2023-02-14) | No. writings.stephenwolfram.com is outside the allowlist; not searched (budget). | GAP: existence at the URL not re-confirmed today. Stable since 2023 per the repo's own audits. | **Assign**, conditional on a human click-through. It is a 2023 text about GPT-3-era ChatGPT; say so on the card. |
| 2 | 1 | OpenAI, "Why language models hallucinate" (2025-09-05) | Blog page no (openai.com blocked). The underlying paper yes: arXiv 2509.04664 abstract page returns 200. | Current enough; the argument is not version-bound. | **Assign.** Consider listing the arXiv URL as extra_url since it is the stable copy. |
| 3 | 1 | Anthropic Privacy Center, "Is my data used for model training?" | **Yes.** | Live. Page date "March 16, 2026" ("Updated over 9 months ago"). States it covers "consumer products such as Claude Free, Pro, Max" and that chats are used "if: You choose to allow us to use your chats and coding sessions to improve Claude". Incognito chats are excluded. Feedback is stored "for up to 5 years". | **Assign.** Date field should read 2026-03-16. |
| 4 | 1 | 3Blue1Brown, "Large Language Models explained briefly" (video) | No (youtube.com blocked). SNIPPET: 3blue1brown.com lesson page dated November 20, 2024; listings give 7m 58s. | Exists per search; M. | **Assign.** |
| 6 | 2 | IRS, "Understanding IRS guidance: a brief primer" | No (irs.gov blocked). SNIPPET: irs.gov lists the page (node/2729); a third-party mirror shows "last reviewed 29-May-2025". | Exists per search; date unconfirmed (L). | **Assign.** Fill the empty date field only after a human reads the page footer. |
| 7 | 2 | Anthropic, "AI Fluency: Framework and Foundations" (Skilljar) | No (skilljar blocked). SNIPPET: the course is listed on anthropic.com/ai-fluency and Coursera ("12 lessons ... about 3-4 hours"; four competencies Delegation, Description, Discernment, Diligence); no Skilljar page appeared in results. | Course exists; whether the Skilljar URL is still the front door is unconfirmed. | **Assign, but check the URL by hand.** If Skilljar redirects, point at https://www.anthropic.com/ai-fluency (seen in results, not opened). |
| 8 | 2 | Anthropic, "Prompting 101" video (optional) | No. Not found in search (one combined query returned only the 3Blue1Brown item). | GAP. Already confidence L and optional. | **Keep optional or drop.** Do not make it required without a human confirming the video is still up. |
| 10 | 3 | Claude Help Center, "RAG for projects" plus "What are projects?" | **Yes, both.** | RAG article: dated "October 30, 2026"; "RAG for projects is available on paid plans (Pro, Max, Ultra, Team, and Enterprise)"; "expand your project's capacity by up to 10x". "What are projects?": "Updated this week" (lastUpdatedDate 2026-11-30) and now opens with "Note: A new version of projects is now available in beta, rolling out in stages ... In the new version, a project is one conversation ... Claude breaks the work into parallel threads that run in the cloud." Free users "can create a maximum of five projects". | **Assign both, and flag the change.** The second article describes a product that is changing under the course. Session 3's project walkthrough must be re-checked against the beta before term; students may see either version. |
| 11 | 3 | Kitces, "Best AI Notetakers for Financial Advisor Meetings" (2025-03-17) | **Yes.** | Live, but 21 months old, built on an autumn 2024 survey, and predates Hazel, Wealthbox's notetaker and the category's shift toward agents. Its headline adoption picture is superseded (section A3). | **Replace** with Kitces, "The Risks Of AI Meeting Notetakers: Evaluating Accuracy" (published 2025-08-27, modified 2025-10-20; opened and read). It carries the 18% figure in text, the Oasis Group accuracy ranges, and sections on data privacy and what each tool stores, which is what Session 3 teaches. URL: https://www.kitces.com/blog/artificial-intelligence-ai-meeting-notetakers-note-tools-client-communication-accuracy-domentation/ . Keep the March 2025 article as an optional second item for the satisfaction ranking. Pair either with two pages of the T3 2026 survey (pp. 61 and 73 to 74) for current shares. |
| 13 | 4 | FINRA, 2026 Annual Regulatory Oversight Report, GenAI section (2025-12-09) | **Yes.** | Live, but **superseded today**: FINRA published the "2027 FINRA Annual Regulatory Oversight Report" dated "December 07, 2026", with a section "Artificial Intelligence: Continuing and Emerging Trends" that is longer and more practical (effective practices for privacy, hallucination, bias, vendor AI and AI agents; "Twenty-five percent of firms reported using GenAI solutions, double the number from a year earlier"). | **Replace** with the 2027 AI section: https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai (opened and read in full). About 10 minutes. Note for the card: footnote 1 says federal agencies were directed from September 2026 to use "Super Intelligence" in place of "Artificial Intelligence"; the report keeps "AI". |
| 14 | 4 | CFP Board, Generative AI Ethics Guide (2025-02-25) | No (cfp.net blocked). SNIPPET: the guide page and checklist PDF are listed on cfp.net; CFP Board ran a webinar on it on 2026-10-01; no 2026 revision found. | Exists and still CFP Board's current guidance per search (M). | **Assign.** A human should confirm the checklist PDF has not been revised. |
| 15 | 4 | Karpathy, "[1hr Talk] Intro to Large Language Models", 45:43 to 58:37 | No (youtube blocked); not found in search. | GAP. A 2023 security segment (jailbreaks, prompt injection, data poisoning as of November 2023). | **Assign as a historical primer only if a human confirms the link and timestamps; otherwise replace** with the OWASP 2026 Top 10 landing page plus the Q3 2026 exploit roundup (both opened; section B6), which cover the same three attack classes with 2026 incidents. If the video stays, the card should say the examples are from 2023. |
| 17 | 5 | Lee et al., CHI 2025 | **Yes** (PDF, 23 pages). | Live; metadata exact (A4). 30 minutes is optimistic for 23 dense pages. | **Assign**, scoped to the abstract, sections 1 and 6 or 7 (discussion). Add as an optional companion the abstract of Shen and Tamkin, arXiv 2601.20245 (opened), for causal evidence and the "interaction patterns that preserve learning" finding. |

Policy check after these changes: Wolfram in every session (yes); at least one added reading per
session (yes); videos 2 or 3 depending on item 8 and item 15, still within "about one per two
sessions".

## E. Sources of record for this topic going forward

Opened and checked in this run:

- **Kitces, "The Latest in Financial #AdvisorTech" monthly column** (first Monday of each month;
  September, October, November and December 2026 issues read). The most reliable running account
  of what advisors can actually buy and what it costs, written by named analysts who cite their
  own survey data and say when something is unknown. Secondary for vendor claims; verify prices on
  the vendor page. Index by search on kitces.com; December 2026 URL in B2.
- **Kitces AdvisorTech Solutions Map** (kitces.com/fintechmap, monthly PDF, with Craig Iskowitz of
  Ezra Group). The category taxonomy: "Client Meeting Support", "AI Assistants/Agents". An image
  PDF; cannot be text-searched.
- **Kitces Research reports** (kitces.com/kitces-report-independent-financial-advisor-technology-fintech-software-tools-research/).
  Independent, disclosed samples, biennial technology and productivity surveys. The 2025
  technology report is the current one.
- **T3/Inside Information Advisor Software Survey** (t3technologyhub.com; PDF each March). Largest
  sample (2,906), per-tool shares and ratings, year-over-year columns. Self-selected respondents,
  "95% at fee-only RIA or dually registered firms" per SOURCES.md, so it overstates the tech-forward
  end. 2027 edition expected about March 2027.
- **FINRA Annual Regulatory Oversight Report, AI section** (finra.org; each December). Regulator's
  own page, opens to automated reads, gives a member-firm adoption figure and the effective-practice
  lists examiners work from.
- **FBI IC3 Annual Report** (ic3.gov/AnnualReport/Reports; each April). The primary PDF, with the
  AI section from the 2025 edition onward. Use this host, not fbi.gov.
- **IBM Cost of a Data Breach** (newsroom.ibm.com release each late July; Ponemon fieldwork).
  Vendor-sponsored but methodologically stable for 20 years; the release carries the sample and
  the period.
- **OWASP GenAI Security Project** (genai.owasp.org): the LLM Top 10 (2026 edition), the Agentic
  Top 10, and the quarterly exploit roundups, which are dated, name incidents and separate
  occurrence from disclosure dates. The roundups state they are not official OWASP publications.
- **arXiv and NBER** for the research papers; both open to automated reads and show version
  history, which catches a preprint that has since changed.

Known by name but not opened in this run (so not vouched for here): Schwab's RIA Benchmarking
Study and "Advisor AI in Action" (aboutschwab.com); Morningstar's Investor Perspectives Advisor
study; Cerulli press releases (cerulli.com); the Advisor360 Connected Wealth Report; ISS Market
Intelligence Advisor Pulse; Charlotin's database; the OECD AI Incidents Monitor (oecd.ai/en/incidents).

## F. Proposed register rows (for docs/deferred-work.md; not written by this run)

1. kitces-notetakers-2025: re-source the 18% to the August 2025 Kitces article, correct the
   attribution to Advisor Productivity (2024), retire the "hour to prepare and an hour to follow
   up" wording, add the 30% (2025) figure.
2. readings.json: swap Session 4 FINRA reading to the 2027 report; swap Session 3 Kitces reading;
   re-check "What are projects?" against the new projects beta.
3. src-owasp: reconcile the two publication dates; confirm or remove "6,639 recorded incidents".
4. src-fbi-ic3-2025: add the ic3.gov PDF URL.
5. src-brynjolfsson and src-dellacqua: add the journal citations (QJE 140(2) 2025 confirmed;
   Organization Science 37(2) 2026 to be confirmed on the INFORMS page).
6. src-charlotin: a human records the live counter and date; revisit "the number only ever rises".
7. Human-at-a-browser list: ISS page, navajo.unm.edu timeline (the 1987 date), Advisor360 PDF (the
   3%), Wolfram, YouTube items, irs.gov primer date, cfp.net checklist, Skilljar URL, the SEC 2027
   examination priorities, the DOJ release on the $129 million deepfake indictment.
