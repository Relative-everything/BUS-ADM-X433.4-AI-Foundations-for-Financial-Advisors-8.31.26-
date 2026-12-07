# Browser-read queue (semester overhaul, 2026-12-07)

Register row: DW-224. Owner: the instructor, working with a browser-equipped chat.

Everything here is a read the overhaul run could not make from its build container:
the host was refused by the network proxy, sat behind a bot wall, or needs a signed-in
account. Nothing in this file has been changed on a served page on the strength of an
unread source. Each item says what to open, what to confirm, and where the evidence so
far is written down.

## How to work this file (for the chat that picks it up)

1. Work one item at a time. Open the page in the browser and read it; do not answer
   from search snippets or from memory.
2. For each item write a result line in a separate file beside this one,
   `browser-read-results.md`, on the reading chat's own branch (this file is not edited, so
   the two chats never touch the same file), in this shape:
   `id | date read | final URL after redirects | CONFIRMED / CORRECT THE RECORD / CORRECT THE PAGE / NOT FOUND / STILL UNREADABLE | the exact sentence or figure quoted from the page | what should change, if anything`.
3. Quote the source's own words for every figure. A figure that is only in an image or
   chart is recorded as "in figure N, not in text".
4. Do not edit `SOURCES.md`, `facts/FACTS.json`, or any served page from the reading
   chat. Report only. The corrections are applied in the repository afterwards, through
   the generators (MAINTAINING.md), so footers and chips stay in step.
5. `last_verified` in `SOURCES.md` is written only by a person at a terminal:
   `node scripts/attest-verified.mjs <key>`. A chat's read never fills that field. A read
   recorded here is what lets the instructor attest quickly.
6. Paywalled or sign-in pages: say so and stop on that item. Do not use a mirror of
   unknown origin; an archive.org copy is fine if the capture date is recorded.
7. Confidence after a read: H needs the primary page read in full for the claim; M is a
   single credible page read; L is an aggregator or an unread record.

The detailed evidence for every source key is in
`docs/changes/2026-12-07-semester-overhaul/findings/P5-batch-1.md` to `P5-batch-4.md`
(search the key). Vendor and regulatory items are in the `findings/P2-*.md` files.

## Part A. Facts and vendor pages (FACTS.json records and open research points)

| id | What to open | Confirm exactly | FACTS id / source key | Evidence so far |
|---|---|---|---|---|
| A01 | Arena text leaderboard (arena.ai; the old lmarena.ai address redirects) | Top ten models with scores and the date shown; the methodology sentence on how votes become a score | `leaderboard-snapshot-arena`, `src-arena-board` | HTTP 403 bot wall; P2-benchmarks.md |
| A02 | chatgpt.com/pricing | Every consumer and business plan name with its monthly price; which models each plan lists | `openai-models-and-plans` | P2-other-vendors.md |
| A03 | OpenAI help centre article on "Finances in ChatGPT" and the Tax Checkup feature | That the feature exists, its name, launch date, which plans, and what data it connects to | none yet | P2-other-vendors.md, P2-adviser-practice.md |
| A04 | Google's prompting guide that sets out Persona, Task, Context, Format (services.google.com PDF) | The four terms in that order, the document title and edition date | `src-google-ptcf` | never read by any build; P5-batch-3.md |
| A05 | Gemini API models page (ai.google.dev now redirects to aistudio.google.com) | Current model ids and which are marked stable, preview or deprecated | Gemini rows in FACTS | P2-other-vendors.md |
| A06 | aistudio.google.com rate-limits page and aistudio.google.com/docs/terms | Free-tier limits as stated; the sentence on whether free-tier prompts are used to improve products | `src-gemini-ratelimits`, `src-gemini-api-terms` | both links 301 to a blocked host; P5-batch-2.md, P5-batch-3.md |
| A07 | claude.com/pricing and the linked support articles | The definition of a usage credit; the model list shown for Team and for Enterprise | Claude plan rows in FACTS | P2-anthropic.md |
| A08 | OWASP GenAI incident tracker or the report that carries the count | Whether "6,639" incidents appears, over what period, and how an incident is defined | see P2-practice-shifts.md | figure seen in a secondary source only |
| A09 | Advisor360 2026 survey press release (www.advisor360.com) | Whether "3%" appears, and of what; the sample (300 advisers) and fielding dates | `src-advisor360-2026` | report read, "3%" not found in it; P5-batch-1.md |
| A10 | CFP Board generative AI checklist PDF (www.cfp.net) | The exact wording on removing or pseudonymising client identifiers | CFP checklist key in SOURCES.md | P2-adviser-practice.md |
| A11 | T3 / Inside Information 2026 software survey PDF | Notetaker market shares as printed; the rating scale (out of what) | `t3-2026-notetaker-shares`, `src-investmentnews-t3-2026` | PDF 403; P2-adviser-practice.md, P5-batch-4.md |
| A12 | OpenAI's "why language models hallucinate" post | Title, date, and the sentence that evaluation rewards guessing | `src-openai-hallucinate-post` | record added from search, page not retrieved |
| A13 | LiveBench leaderboard (rendered page) | Top five with scores and the release date of the question set | benchmark rows in FACTS | page renders by script; P2-benchmarks.md |
| A14 | METR time-horizon page | Per-model 50% time horizons for the current frontier models, and the date of the latest update; the wording and date of the 19% slowdown study and any follow-up | METR rows in FACTS | P2-benchmarks.md |
| A15 | vals.ai finance benchmarks | Which finance benchmarks exist, top model and score on each, date | none yet | P2-benchmarks.md |
| A16 | Artificial Analysis AA-Omniscience page | How the hallucination rate is defined: the denominator (all questions, or only those answered wrongly or not abstained) | `aa-*` rows in FACTS | P2-benchmarks.md |
| A17 | Colorado Attorney General rulemaking page (coag.gov) for SB 24-205 as amended by SB 26-189 | Whether final rules are adopted, their effective date, and who counts as a deployer | `src-colorado-sb26-189` | P2-regulation.md |
| A18 | Microsoft support page on Copilot privacy and model training (consumer app) | The default for training on conversations in the current app, and where the switch is | Copilot rows in FACTS | P2-other-vendors.md |
| A19 | SynthID Text: the retired ai.google.dev page (try archive.org) or its replacement | A page that still states what the text watermark survives and does not survive; if none, name the best replacement source | `src-synthid-text` | link 301s to a landing page with none of the content; P5-batch-3.md |
| A20 | California Penal Code 632 on leginfo.legislature.ca.gov | The all-party consent sentence, quoted | `src-wiretap` | federal half confirmed from govinfo; P5-batch-4.md |
| A21 | ACL Anthology page for the Zheng et al. persona paper | Page range and venue line | `src-zheng-persona` | arXiv read; P5-batch-4.md |
| A22 | Current eCFR text of 17 CFR 275.206(4)-7 and 275.204-2 | That the current text matches the April 2025 annual edition for the sentences the pages rely on | `src-advisers-206-4-7` and the 204-2 key | annual edition read on govinfo; P5-batch-4.md |
| A23 | Stephen Wolfram, "What Is ChatGPT Doing…" (writings.stephenwolfram.com) | Each quotation the pages attribute to it, word for word | Wolfram key in SOURCES.md | host allowed late; quotations not yet compared |
| A24 | FBI press release for the 2025 IC3 report (fbi.gov) | Headline and date; whether it calls the totals an undercount or a floor | `src-fbi-ic3-2025` | report PDF read, figures match, "undercount" not found; P5-batch-2.md |
| A25 | Wiley page for Magesh et al., Journal of Empirical Legal Studies | Volume, issue, pages, year; whether 17%, 33% and 43% and the test dates match the preprint | `src-magesh` | arXiv v1 read; journal unread; P5-batch-2.md |
| A26 | congress.gov page for SECURE 2.0 section 107 | That the link resolves to the cited section; nothing else rests on it | `src-secure2-107` | statute read on govinfo; P5-batch-2.md |
| A27 | Pre-term document table in `instructor-notes/term-start-checklist.md` | The full-text reads listed there: Vanguard PDF, IBM full report, Forbes (Brewster), Arup (SCMP and FT), QJE (Brynjolfsson), and the journal versions of Magesh and Dahl | as listed in the checklist | carried forward unchanged |

## Part B. Source records the re-read could not open

One row per `SOURCES.md` key. Confirm title, author, date, and every figure or quotation
the record's `scope` and `figures` lines carry. The last column names the findings file
with the full note, including which page lines lean on the record.

| id | key | record link | recorded confidence | title | what blocked it, and what to look for | evidence |
|---|---|---|---|---|---|---|
| B01 | `src-rohrer` | https://doi.org/10.1037/edu0000001 | H | Interleaved practice improves mathematics learning | doi.org, psycnet.apa.org, eric.ed.gov all refused; chip in S1 shows M against a record at H | P5-batch-1.md |
| B02 | `src-iskowitz` | https://wealthtechtoday.com/2025/07/29/ai-notetakers-and-compliance-in-wealth-management-what-firms-need-to-know/ | M | AI notetakers and compliance in wealth management: What firms need to  | wealthtechtoday.com refused | P5-batch-1.md |
| B03 | `src-anthropic-fluency` | https://anthropic.skilljar.com/ai-fluency-framework-foundations | H | AI Fluency: Framework & Foundations | anthropic.com/ai-fluency now 307s to academy.claude.com, not Skilljar | P5-batch-1.md |
| B04 | `src-advisor360-2026` | https://www.businesswire.com/news/home/20260113913247/en/ | M | 2026 Connected Wealth Report | 300 advisors and the fielding dates confirmed; "3%" NOT FOUND in the report text or landing page | P5-batch-1.md |
| B05 | `src-arup` | https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/ | H | A deepfake ‘CFO’ tricked British design firm Arup in $25 million fraud | fortune.com refused; page-internal faults stand (FT named in the source line, two figures) | P5-batch-1.md |
| B06 | `src-chatgpt-index` | https://techcrunch.com/2025/07/31/your-public-chatgpt-queries-are-getting-indexed-by-google-and-other-search-engines | M | Your public ChatGPT queries are getting indexed by Google and other se | techcrunch.com refused | P5-batch-1.md |
| B07 | `src-joa-prompt` | https://www.journalofaccountancy.com/newsletters/a-a-focus/writing-an-effective-ai-prompt-for-an-audit/ | M | Writing an effective AI prompt for an audit | journalofaccountancy.com refused; no claim rests on it | P5-batch-1.md |
| B08 | `src-sg-deepfake-2026` | https://mothership.sg/2026/05/pm-wong-zoom-deepfake-scam/ | H | Fake Zoom call with PM Wong: police release deepfake footage of scam t | mothership.sg refused; page says "ministers", record says the President and a minister | P5-batch-1.md |
| B09 | `src-0din-gemini` | https://0din.ai/blog/phishing-for-gemini | H | Phishing for Gemini | 0din.ai refused | P5-batch-1.md |
| B10 | `src-noy-zhang` | https://www.science.org/doi/10.1126/science.adh2586 | M | Experimental evidence on the productivity effects of generative artifi | science.org refused; record's own note contradicts its volume and page line | P5-batch-1.md |
| B11 | `src-rightcapital-iris` | https://www.accessnewswire.com/newsroom/en/business-and-professional-services/rightcapital-launches-iristm-the-first-planning-focused-ai-agent-designed-to-transform-the-fin-1180326 | M | RightCapital launches Iris, the first planning-focused AI agent design | accessnewswire.com and rightcapital.com refused | P5-batch-1.md |
| B12 | `src-arena-board` | https://arena.ai/leaderboard/chat/text | L | Text leaderboard | HTTP 403 (bot wall); one chip shows M against the record's L | P5-batch-1.md |
| B13 | `src-il-retirement-subtraction` | https://www.ilga.gov/legislation/ilcs/fulltext.asp?DocName=003500050K203 | M | Illinois Income Tax Act, 35 ILCS 5/203(a)(2)(F): the subtraction for f | ilga.gov and tax.illinois.gov refused | P5-batch-1.md |
| B14 | `src-anthropic-prompting-101` | https://www.youtube.com/watch?v=ysPbXH0LpIE | L | Prompting 101, Code w/ Claude (video, about 25 minutes) | youtube.com refused; the page prints a date the record itself calls unconfirmed | P5-batch-1.md |
| B15 | `src-magesh` | https://onlinelibrary.wiley.com/doi/10.1111/jels.12413 | H | Hallucination-free? Assessing the reliability of leading AI legal rese | 17/33/43%, 202 queries, misgrounded all match preprint; "tested May 2024" true only of Westlaw (others 22 Mar to 22 Apr 2024) | P5-batch-2.md |
| B16 | `src-sampling` | https://artefact2.github.io/llm-sampling/ | H | LLM sampling visualiser | github.io blocked; repo page confirms author and purpose only; "nine controls", 2024-07 unverified | P5-batch-2.md |
| B17 | `src-laplace` | https://www.gutenberg.org/ebooks/58881 | H | A philosophical essay on probabilities | gutenberg.org blocked; no chips, no measured claim | P5-batch-2.md |
| B18 | `src-meta-feed` | https://www.tomsguide.com/computing/online-security/meta-ais-discover-feed-is-full-of-revealing-personal-info-heres-how-to-protect-your-privacy | M | Meta AI's discover feed is full of revealing personal info: here's how | tomsguide.com blocked | P5-batch-2.md |
| B19 | `src-gemini-api-terms` | https://ai.google.dev/gemini-api/terms | M | Gemini API Additional Terms of Service | 301 to aistudio.google.com/docs/terms, host blocked | P5-batch-2.md |
| B20 | `src-fbi-ic3-2025` | https://www.fbi.gov/news/press-releases/cryptocurrency-and-ai-scams-bilk-americans-of-billions | H | Cryptocurrency and AI scams bilk Americans of billions: 2025 Internet  | All five figures match the report; "undercount" / "a floor" not found in the report | P5-batch-2.md |
| B21 | `src-unit42-ipi` | https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/ | H | Fooling AI agents: web-based indirect prompt injection observed in the | unit42.paloaltonetworks.com blocked | P5-batch-2.md |
| B22 | `src-dellacqua` | https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4573321 | M | Navigating the jagged technological frontier: Field experimental evide | ssrn.com and hbs.edu blocked; session-5:3640 says more than the record | P5-batch-2.md |
| B23 | `src-pew-ai-summaries` | https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ | M | Google users are less likely to click on links when an AI summary appe | pewresearch.org blocked | P5-batch-2.md |
| B24 | `src-secure2-107` | https://www.congress.gov/bill/117th-congress/house-bill/2617 | M | SECURE 2.0 Act of 2022, section 107 (increase in age for required begi | Sec. 107(c) quoted in full; two chips do rest a cohort claim on it; session-2 and case-2 state the cohort differently | P5-batch-2.md |
| B25 | `src-karpathy-intro` | https://www.youtube.com/watch?v=zjkBMFhNj_g | M | [1hr Talk] Intro to Large Language Models, the segment 45:43 to 58:37  | youtube.com blocked | P5-batch-2.md |
| B26 | `src-google-ptcf` | https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf | H | Prompting guide 101: A quick-start handbook for effective prompts | services.google.com not allowed; never read by any build. | P5-batch-3.md |
| B27 | `src-cve` | https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-32711 | H | CVE-2025-32711 (EchoLeak, CVSS 9.3) | msrc, NVD, cve.org all refused. | P5-batch-3.md |
| B28 | `src-synthid-text` | https://ai.google.dev/responsible/docs/safeguards/synthid | H | SynthID: Tools for watermarking and detecting LLM-generated Text | ai.google.dev page now 301s to the DeepMind SynthID landing page, which carries none of the scoped claims. | P5-batch-3.md |
| B29 | `src-gemini-ratelimits` | https://ai.google.dev/gemini-api/docs/rate-limits | L | Rate limits | Now 301s to aistudio.google.com, which is not allowed. | P5-batch-3.md |
| B30 | `src-ascii-smuggling` | https://embracethered.com/blog/posts/2024/m365-copilot-prompt-injection-tool-invocation-and-data-exfil-using-ascii-smuggling/ | H | Microsoft Copilot: From Prompt Injection to Exfiltration of Personal I | embracethered.com refused. | P5-batch-3.md |
| B31 | `src-il-pipa` | https://www.ilga.gov/Documents/legislation/ilcs/documents/081505300K10.htm | H | Personal Information Protection Act, 815 ILCS 530/10 | www.ilga.gov refused; quoted statutory phrase unverified. | P5-batch-3.md |
| B32 | `src-3b1b-llm` | https://www.youtube.com/watch?v=LPZh9BOjkQs | M | Large Language Models explained briefly (video, about 8 minutes) | youtube.com not allowed. | P5-batch-3.md |
| B33 | `src-wiretap` | https://law.justia.com/codes/california/code-pen/part-1/title-15/chapter-1-5/section-632 | H | Cal. Penal Code §§ 632 and 637.2(a)(1), (c); 18 U.S.C. § 2511(2)(d) | justia refused; California Penal Code not readable on any reachable host. Pages cite only the federal floor. | P5-batch-4.md |
| B34 | `src-zheng-persona` | https://aclanthology.org/2024.findings-emnlp.888/ | H | When "A Helpful Assistant" Is Not Really Helpful: Personas in System P | aclanthology.org refused. | P5-batch-4.md |
| B35 | `src-morningstar` | https://www.morningstar.com/business/insights/blog/client-engagement/financial-advisor-ai-conversations | M | AI for advisors: Enhancing client conversations | HTTP 202, empty body, twice. No page claim rests on it. | P5-batch-4.md |
| B36 | `src-deloitte` | https://www.deloitte.com/us/en/insights/industry/financial-services/deepfake-banking-fraud-risk-on-the-rise.html | M | Generative AI is expected to magnify the risk of deepfakes and other f | Host refused. | P5-batch-4.md |
| B37 | `src-deepseek` | https://www.wiz.io/blog/wiz-research-uncovers-exposed-deepseek-database-leak | M | Wiz Research uncovers exposed DeepSeek database leaking sensitive info | Host refused. | P5-batch-4.md |
| B38 | `src-uae-voice` | https://www.forbes.com/sites/thomasbrewster/2021/10/14/huge-bank-fraud-uses-deep-fake-voice-tech-to-steal-millions/ | H | Fraudsters cloned company director's voice in $35 million heist, polic | HTTP 403 twice. | P5-batch-4.md |
| B39 | `src-trailofbits-image` | https://blog.trailofbits.com/2025/08/21/weaponizing-image-scaling-against-production-ai-systems/ | H | Weaponizing image scaling against production AI systems | Host refused. | P5-batch-4.md |
| B40 | `src-advisers-206-4-7` | https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.206(4)-7 | M | Compliance procedures and practices, 17 CFR 275.206(4)-7 | Record scope puts the required-records point in this rule; it is in 275.204-2(a)(17). | P5-batch-4.md |
| B41 | `src-investmentnews-t3-2026` | https://www.investmentnews.com/fintech/ai-moves-from-novelty-to-backbone-as-advisors-reshape-fintech-stacks/265643 | M | AI moves from novelty to backbone as advisors reshape their fintech st | Host refused. | P5-batch-4.md |
| B42 | `src-iss-ai-policy` | https://www.issmarketintelligence.com/resources/ai-adoption-set-to-rise-amongst-advisors/ | M | AI Adoption Set to Rise Amongst Advisors | Host refused. | P5-batch-4.md |

## Part C. Checks that need a signed-in account, not just a browser

| id | Where | Confirm |
|---|---|---|
| C01 | Claude consumer app, settings | The click path to Customize and to Plugins, as labelled today |
| C02 | Claude consumer app, settings | The click path to memory settings, and the labels of the on and off states |
| C03 | Claude consumer app, model menu | Whether an effort control is shown, its option names, and on which plans |
| C04 | Claude consumer app on a Pro account | Whether the model picker lists Fable |
| C05 | Claude privacy settings | The label of the training switch and which way a new account starts (Session 0.1 says both "on unless you turn it off" and "this page does not say"; one must go) |
| C06 | Gemini app settings | That the switch is now named "Gemini History", and the off-state retention sentence ("around 2 months" read 2026-12-07 against the pages' "72 hours") |

## Part D. Not for the browser chat: needs the class API key

Listed here so the split is plain. These wait for a key entered through the credential
form, and are tracked in the overhaul's progress file.

- Session 1 console: whether the current model accepts the temperature the slider sends.
- Capture re-runs: Case 2 extracts e2 and e3 (after the age-73 cohort fix), Case 4,
  Case 5 baseline, Session 3 `sOff` outputs, and Case 1 if the instructor chooses (DW-218).

## Results

Results go in `browser-read-results.md` beside this file, one line per item, in the shape
given at the top. Suggested order: Part C, then Part A, then Part B.
