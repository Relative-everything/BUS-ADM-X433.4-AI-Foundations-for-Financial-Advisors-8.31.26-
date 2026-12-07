# Phase 5, batch 3: source re-read (28 records)

Read-only pass, 2026-12-08. Each link was opened from this build (WebFetch where the host resolved for it, otherwise a direct HTTP GET through the build proxy with the text read locally). Nothing below is from memory; every quotation is copied from the fetched page. "Confidence earned" answers whether the grade the record carries today is supported by what was read.

Counts by primary verdict: CONFIRMED 8, CORRECT THE PAGE 9, CORRECT THE RECORD 5, UNREADABLE 6.

| Key | Verdict | Confidence earned | Note |
|---|---|---|---|
| src-openai-pricing | CORRECT THE PAGE | M yes (H available) | Published GPT-5.6 Terra is $2 / $12 and Luna $0.20 / $1.20; session-2 MODELS carries 2.5 / 15 and 1 / 6. Sol 5 / 30 matches. |
| src-anthropic-ctx | CORRECT THE PAGE (minor); record confirmed | H yes | All figures on the page. Two session-3 sentences turn "relevant documents not retrieved" into "questions". |
| src-google-ptcf | UNREADABLE | H not earned (M) | services.google.com not allowed; never read by any build. |
| src-kitces-productivity | CORRECT THE RECORD and PAGE | M not earned (L for scope) | The two-hours-per-meeting claim is not on the linked article; a 3% chip in a session-2 script string still points here. |
| src-bostrom-superintelligence | CONFIRMED | H yes | Definition verbatim; dates and venues as recorded. |
| src-cve | UNREADABLE | H not earned (M) | msrc, NVD, cve.org all refused. |
| src-synthid-text | CORRECT THE RECORD (link retired) + content UNREADABLE | H not earned (M) | ai.google.dev page now 301s to the DeepMind SynthID landing page, which carries none of the scoped claims. |
| src-effort | CONFIRMED | H yes | All six scope claims quoted from the live article. |
| src-openai-data | CORRECT THE RECORD | M yes (H available) | Read for the first time. Retention claims are in article 8983778, not this one; "ChatGPT for Healthcare" and "(formerly Team)" not on page. |
| src-gemini-workspace | CORRECT THE RECORD (small) | M yes (H available) | Read for the first time, at a new host. Training and human-review lines verbatim; "not used for advertising" not on page. |
| src-anthropic-threat | CORRECT THE PAGE | H yes (for the malware sentence) | Session 4 attaches the $1.5 to 2.5 million demand to prompt injection "in 2026"; the report ties it to an earlier data-theft intrusion. |
| src-anthropic-browser-access | CORRECT THE PAGE (minor); record confirmed | H yes | Option, warning and header confirmed; "requires before it will answer a browser at all" is an inference stated as fact. |
| src-gemini-ratelimits | UNREADABLE (+ record link moved) | L yes | Now 301s to aistudio.google.com, which is not allowed. |
| src-drift | CORRECT THE RECORD | H yes (for page use) | 700 organisations, OAuth tokens, MFA bypass verbatim; "tokens revoked 20 August 2025" and the 10 September date are not on the alert. |
| src-ascii-smuggling | UNREADABLE | H not earned (M) | embracethered.com refused. |
| src-il-pipa | UNREADABLE | H not earned (M) | www.ilga.gov refused; quoted statutory phrase unverified. |
| src-anthropic-mcp | CONFIRMED | H yes | MCP wording verbatim; March and May 2025 claims confirmed on the two claude.com posts the record names but does not link. |
| src-advisers-fiduciary | CORRECT THE PAGE (wording); record scope confirmed | M yes (record can go H) | Read at govinfo (84 FR 33669). Release says "reasonable inquiry" and "reasonable belief"; "a reasonable basis the adviser can show" is not its wording. |
| src-anthropic-deprecation-commitments | CONFIRMED | H yes | Three commitments verbatim. |
| src-metr-2025 | CORRECT THE PAGE (small); figures confirmed | M yes (H available) | Read for the first time. 16, 246, 19%, 24%, 20% verbatim; the page now says the results "no longer reflect the current impact". |
| src-kitces-aisearch | CONFIRMED | M yes (H available) | Title, author, 17 Nov 2025 and the who-what-where sentence on the page; "not opened from this build" on session-5 is stale. |
| src-claude-code-org | CONFIRMED | H yes | Every key and the "blocked by enterprise policy" message verbatim. |
| src-td10001 | CORRECT THE PAGE; record confirmed | H yes | Regs: 73 for births 1951 through 1958, 1959 reserved, 75 from 1960. session-2:3704 and the corrected case email still say 1951 to 1959. |
| src-aa-index | CORRECT THE PAGE | M yes | Live page is v5.0.2; session-1 says 5.0.1. "Scaled 0 to 100" not on the page. |
| src-openai-provenance | CORRECT THE PAGE and RECORD | M yes (H available) | Read for the first time; retitled. Codex is not named anywhere in the article; two session-4 sentences name it. |
| src-claude-research | CONFIRMED | H yes | All four scope claims verbatim; plan list now includes Ultra. |
| src-3b1b-llm | UNREADABLE | M yes | youtube.com not allowed. |
| src-openai-hallucinate-post | CONFIRMED | M yes (H available) | Read for the first time: title, 5 Sep 2025, arXiv:2509.04664 link, and the scope sentence all on the page. |

## src-openai-pricing

**Fetch.** `https://developers.openai.com/api/docs/pricing`, HTTP 200, no redirect. Page heading "Pricing"; the rate tables are in the HTML and, for the "All models" toggle, in the page's embedded data.

**Bibliographic line.** Title on the page is "Pricing" (record: "API pricing"); publisher line "OpenAI Platform" is now the developers.openai.com docs site. URL correct.

**Claims.**
- GPT-5.6 Sol $5 in / $30 out: supported. Embedded Standard-tier row: `"gpt-5.6-sol"],[0,5],[0,0.5],[0,6.25],[0,30]` (input, cached input, cache write, output).
- GPT-5.6 Terra: page says $2 in / $12 out: `"gpt-5.6-terra"],[0,2],[0,0.2],[0,2.5],[0,12]`.
- GPT-5.6 Luna: page says $0.20 in / $1.20 out: `"gpt-5.6-luna"],[0,0.2],[0,0.02],[0,0.25],[0,1.2]`.
- The record's 2026-12-07 audit note (Sol 5/30, Terra 2/12, Luna 0.20/1.20, behind All models) matches. Its list of "flagship rows" is slightly off: the visible Standard flagship table reads `gpt-6.2-astra $8.00 $40.00`, `gpt-6.2-sol $2.00 $10.00`, `gpt-6-astra $10.00 $50.00`, `gpt-6.1-sol $2.00 $10.00`; `gpt-6.1-terra` ($1 / $5) and `gpt-6-luna` ($0.10 / $0.50) carry those Standard rates in the All-models data, not in the visible flagship Standard table (they do show in the flagship Flex table at half rate, `$0.50 $2.50` and `$0.05 $0.25`).

**Chips (2: session-2/index.html:2117 and the footer row).** The sentence at 2117: "Blended token price computed at a 3:1 input-to-output ratio from the published Anthropic rates H and OpenAI rates M." The MODELS array it describes (session-2/index.html:2794-2798) carries `GPT-5.6 Sol i:5 o:30`, `GPT-5.6 Terra i:2.5 o:15`, `GPT-5.6 Luna i:1 o:6`. Sol matches the published rate; Terra and Luna do not (published: 2 / 12 and 0.20 / 1.20). GPT-5.6 is also no longer on the flagship list.

**Verdict: CORRECT THE PAGE.** session-2 MODELS array, Terra and Luna rows (and the blended prices derived from them), are not "the published ... OpenAI rates" as of 2026-12-08. The record already says so; the record's scope line is honest ("as carried in session-2's MODELS array"). Small record correction: title on the page is "Pricing", and the flagship-row list in the 12-07 note. **Confidence:** M is earned for the page as it stands; the source itself was read as a primary today, so the record can go to H once the page carries the read figures.

## src-anthropic-ctx

**Fetch.** `https://www.anthropic.com/research/contextual-retrieval`, HTTP 200. `/engineering/contextual-retrieval` answers 308 to it, as recorded.

**Bibliographic line.** H1 "Introducing Contextual Retrieval"; `<title>` "Contextual retrieval in AI systems \ Anthropic"; "Published Sep 19, 2024"; "Team Engineering"; "Research and writing by Daniel Ford." All as recorded. (Session 3's chips call it "Contextual Retrieval in AI Systems", the `<title>` wording, where the record and the footer use the H1; both are on the page.)

**Claims.**
- 5.7% to 3.7%: "Contextual Embeddings reduced the top-20-chunk retrieval failure rate by 35% (5.7% → 3.7%)."
- 2.9%: "Combining Contextual Embeddings and Contextual BM25 reduced the top-20-chunk retrieval failure rate by 49% (5.7% → 2.9%)."
- 1.9%, 67%: "Reranked Contextual Embedding and Contextual BM25 reduced the top-20-chunk retrieval failure rate by 67% (5.7% → 1.9%)."
- 200,000 tokens: "If your knowledge base is smaller than 200,000 tokens (about 500 pages of material), you can just include the entire knowledge base in the prompt that you give the model, with no need for RAG or similar methods."
- Domains: "We experimented across various knowledge domains (codebases, fiction, ArXiv papers, Science Papers)".

**Chips (7, all session-3).** Lines 1721, 1751 (two), 1817, the footer: say no more than the page. Two sentences restate the metric more loosely than the source:
- session-3/index.html:1745: "Anthropic's best setup still missed the right passage for about 2 questions in 100, down from about 6."
- session-3/index.html:2953 (chart caption): "Row 4: Anthropic, 19 Sep 2024, the share of questions where the right passage was absent from the top 20."
The page defines the figure as: "We use 1 minus recall@20 as our evaluation metric, which measures the percentage of relevant documents that fail to be retrieved within the top 20 chunks." That is a share of relevant chunks not retrieved, not a share of questions; the two are equal only if every question has exactly one relevant chunk, which the page does not state.

**Verdict: CONFIRMED for the record; CORRECT THE PAGE (minor wording)** for the two "questions" restatements above: the source supports "about 2 in 100 relevant passages were not in the top 20 retrieved, down from about 6". **Confidence:** H earned (primary read in full).

## src-google-ptcf

**Fetch.** `https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf`: WebFetch `getaddrinfo ENOTFOUND services.google.com`; direct GET through the proxy returned no connection (HTTP 000), twice. Same-publisher alternatives `workspace.google.com/learning/content/gemini-prompt-guide` and `workspace.google.com/resources/ai/writing-effective-prompts/`: HTTP 000 (host not allowed).

**Claims not checked:** title, the October 2024 edition, the four names Persona, Task, Context, Format and their order. Chips resting on it: session-2/index.html:1777 "The names and their order are Google's"; session-5/index.html:3452 and 3457; two footer rows.

**Verdict: UNREADABLE.** Would verify it: `services.google.com` allowed in the session network settings, a browser, or the PDF from the instructor. **Confidence:** H is not earned on this build's evidence; no build has read the PDF (the record's own notes say "page not fetched" and "page not read" at both audits). M until someone reads it.

## src-kitces-productivity

**Fetch.** `https://www.kitces.com/blog/advisor-productivity-key-drivers-.../`, HTTP 200, no redirect, article text read in full.

**Bibliographic line.** The page is a blog article, not the study: `<title>` "The 4 Key Drivers of Advisor Productivity"; headline "The 4 Key Drivers Of Advisor Productivity: How The 'Right' Team Unlocks New Growth"; dated "September 29, 2025 07:03 am" (`datePublished 2025-09-29`); "Author: Mark Tenenbaum ... Director of Research at Kitces.com". The record's title "Kitces Research on Advisor Productivity (fourth edition, 2024 survey data)" is the study the article reports: "Earlier this year, Kitces Research released the fourth edition of our semi-annual Advisor Productivity study (using original survey data gathered in 2024)". Author and exact date are missing from the record.

**Claims.**
- Scope, "About two hours of preparation and follow-up per client meeting, more than one hour per meeting hour": NOT FOUND ON PAGE. The article has no per-meeting preparation or follow-up figure. Its time figures are: "Top-performing advisors spend about 24% of their time in client meetings, compared to just 17% for their typical peers"; "For the typical service team, that amounts to 22 collective hours in the first year and 21 hours annually thereafter" (planning work per client); "roughly 16 hours per week".
- The article says nothing about AI reliance or a 3% figure (no occurrence of "3%" in that sense, of "Advisor360", or of AI-generated recommendations).

**Chips (2, session-2).**
- session-2/index.html:3064 (inside the script string for step 4): "Roughly 3% of advisors report relying on AI-generated recommendations [M, data-src="src-kitces-productivity"], and that figure is the profession's answer, not an adoption lag." The 3% figure is not on the Kitces page. The record says the 3% chips were moved to `src-advisor360-2026` on 2026-11-14; the two in the body (lines 2025, 2341) were, this one in the script was missed.
- The footer row "Used for: the prep-and-follow-up hour ratio": no sentence stating that ratio was found in session-2 (searched "two hours", "prep and follow", "meeting hour"); the only body chip left on this key is the 3% one above.

**Verdict: CORRECT THE PAGE and CORRECT THE RECORD.** Page: session-2/index.html:3064, re-key the chip to `src-advisor360-2026` (or drop it). Record: the scope claim is not on the linked page; title, author (Tenenbaum, M.) and date (2025-09-29) should describe the article actually linked; `used_for.session-2` names a claim the page no longer carries. **Confidence:** M is not earned for the stated scope (L: the linked page does not contain it); the record would be H for what the article does say.

## src-bostrom-superintelligence

**Fetch.** `https://nickbostrom.com/papers/how-long-before-superintelligence/`, HTTP 200. `nickbostrom.com/superintelligence` answers 301 to this URL.

**Bibliographic line.** On the page: "How Long Before Superintelligence? / Nick Bostrom / Oxford University"; "(1997) Copyright. Revised 25 October, 1998, and a postscript added. Second postscript added 28 August, 2000. Third postscript added 30 October, 2005. Fourth postscript added 12 March, 2008."; "Originally published in Int. Jour. of Futures Studies, 1998, vol. 2. Reprinted in Linguistic and Philosophical Investigations, 2006, Vol. 5, No. 1, pp. 11-30." Record matches.

**Claims.** Definition: "By a "superintelligence" we mean an intellect that is much smarter than the best human brains in practically every field, including scientific creativity, general wisdom and social skills." Matches the record verbatim.

**Chips (3, session-4).** 4041: "in 1998 the philosopher Nick Bostrom defined a superintelligence as "an intellect that is much smarter than the best human brains in practically every field"": exact, and does not claim first use. 4044 and footer: bibliographic only.

**Verdict: CONFIRMED.** **Confidence:** H earned.

## src-cve

**Fetch.** `https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-32711`: WebFetch `getaddrinfo ENOTFOUND msrc.microsoft.com`; direct GET HTTP 000 (proxy refuses the host), twice. Alternatives tried, all HTTP 000: `api.msrc.microsoft.com/sug/v2.0/en-US/vulnerability/CVE-2025-32711`, `nvd.nist.gov/vuln/detail/CVE-2025-32711`, `www.cve.org/CVERecord?id=CVE-2025-32711`, `cveawg.mitre.org/api/cve/CVE-2025-32711`.

**Claims not checked:** the identifier's description, CVSS 9.3, the 2025-06-11 date, the no-click mechanism, the name EchoLeak (the record itself says the name is Aim Security's, so it would not be on the MSRC page). Sentences resting on this chip that go beyond an identifier and a score, and so most need the page (or Aim Security's write-up) read:
- session-4/index.html:4507: "EchoLeak, 2025: one email with hidden instructions could make Microsoft 365 Copilot send internal data out, with no click"
- session-4/index.html:7615: "one crafted email made Microsoft 365 Copilot send internal data out through its own connection to email, with no click" (stated as having happened, where 4507 says "could")
- session-4/index.html:9123: "EchoLeak: $0 lost, the patch came first [H measured]"
- session-4/index.html:9127, 4206, 4512; session-5/index.html:3249; two footers.

**Verdict: UNREADABLE.** Would verify: a browser on msrc.microsoft.com (the page is script-rendered; the MSRC API JSON also works), or the host allowed. **Confidence:** H is not earned from any build reading; both prior audits record "page not fetched" / "page not read". M until read. The tense difference between 4507 ("could make") and 7615 ("made") should be settled against the advisory's exploited/not-exploited field when it is read.

## src-synthid-text

**Fetch.** `https://ai.google.dev/responsible/docs/safeguards/synthid` now answers **301 to `https://deepmind.google/technologies/synthid/`**, which redirects on to `https://deepmind.google/models/synthid/` (HTTP 200, read in full). The parent paths `ai.google.dev/responsible/docs/safeguards` and `ai.google.dev/responsible` answer 301 to `https://ai.google/safety`. The Responsible Generative AI Toolkit documentation page the record cites is no longer served at this address. The record's two earlier audits could not see this (host unreachable then).

**Bibliographic line.** The landing page is "Google SynthID — Google DeepMind", "A tool to watermark and identify content generated through AI". It is not the record's title, publisher or dated page; it is the page `src-synthid` (the sibling record) points to.

**Claims, against the page the link now serves.**
- three detector results (watermarked, not watermarked, uncertain) against two thresholds: NOT FOUND ON PAGE.
- survives cropping, a few changed words, mild paraphrase; weakened by thorough rewriting or translation: NOT FOUND ON PAGE for text (the page's robustness sentence is about images and video: "designed to stand up to modifications like cropping, adding filters, changing frame rates, or lossy compression").
- less effective on factual responses: NOT FOUND ON PAGE.
- fully-private / semi-private / public detector choice; not designed to stop motivated adversaries; the Dathathri et al. Nature citation: NOT FOUND ON PAGE.
- What the landing page does say about text: "We've expanded SynthID to watermarking and identifying text generated by the Gemini app and web experience." and "SynthID adjusts these probability scores to generate a watermark. It's not noticeable to the human eye, and doesn't affect the quality of the output."
- Alternatives tried for the original text: Wayback (`web.archive.org`, HTTP 000, host not allowed); the `google-deepmind/synthid-text` README on raw.githubusercontent.com (HTTP 429).

**Chips (6, session-4: 4733 twice, 4744, 4778, 4782, footer 5074).** Every one states something the redirect target does not carry, e.g. 4778 "Google's text watermark works less well on factual answers, where there are fewer good ways to say the same thing [H]" and 4733 "a detector answers watermarked, not watermarked or uncertain, against two thresholds [H]". They match the record's scope, which was supplied by the instructor's analyst surface on 2026-08-25; they cannot be confirmed or contradicted today.

**Verdict: CORRECT THE RECORD** (the link is dead: 301 to a different document) **and UNREADABLE for the content.** The footer link in session-4 now sends a reader to a page that supports none of the six chips. Would verify: the instructor's saved copy of the 2026-08-25 page, a Wayback capture from a browser, or the Nature paper (Dathathri et al., 2024) for the scheme and the SynthID Text model card / GitHub README for the thresholds and limitations. **Confidence:** H is not earned (never read by a build; source now gone from its address). M at most, and the record needs a new link before the next teaching of D8 and D9.

## src-effort

**Fetch.** `https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings`, HTTP 200, no redirect, read in full. "Updated this week".

**Bibliographic line.** Title "Change the model, effort, and thinking settings | Claude Help Center". Correct.

**Claims.**
- five effort levels: the list reads "Low and Medium work well for routine tasks and stretch your usage further." / "High offers the best overall balance of quality and speed." / "Extra high (xhigh) is designed for long-running coding and agentic tasks ... Available on Opus 4.7 and newer models." / "Max is the most thorough option".
- which models carry the selector: "The effort selector is available for Claude Fable 5.2, Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.1, Opus 5, Sonnet 5, Fable 5, Opus 4.7, Opus 4.6, and Sonnet 4.6."
- thinking not disableable on Opus 5: "Thinking cannot be turned off in Claude when using Claude Fable 5.2, Claude Haiku 5.5, Claude Sonnet 5.5, Claude Opus 5.5, Claude Fable 5.1, or Claude Opus 5."
- next-response rule: "Changes apply starting with Claude's next response."
- admin gating: "If you're on an Enterprise plan and a model or effort level you expect is missing, your administrator may have turned it off for your role."

**Chips (3, session-4).** 10595 (flip card): "No dial. Temperature is deprecated; effort and adaptive thinking replace it." The effort half is supported ("Use adaptive thinking and set the effort level instead", said of manual thinking budgets); the temperature half belongs to the other chip on that card. 4588: "Anthropic, Change the model, effort, and thinking settings, retrieved 20 August 2026 [H]" while the generated footer at 5038 says "Retrieved 2026, October 27": two retrieval dates for one source on one page (date inconsistency, not a source error).

**Verdict: CONFIRMED.** **Confidence:** H earned. `last_retrieved` can be advanced to 2026-12-08 for session-4's use.

## src-openai-data

**Fetch.** `https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance`, HTTP 200, no redirect, read in full ("Updated: 3 days ago"). First time a build has read it. Also read: `https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt` (HTTP 200, "Updated: 6 days ago").

**Bibliographic line.** Title and article number correct.

**Claims.**
- Consumer plans and the switch: "When you use our services for individuals (Free, Plus, Pro), we may use your content to train our models. You can choose whether your conversations help improve our models. To opt out, turn off Improve the model for everyone under Settings > Data controls in ChatGPT, or select Do not train on my content in our Privacy Portal." The words "on by default" are not on the page; the page frames it as an opt-out.
- Business exclusion: "By default, we don't use inputs or outputs from ChatGPT Business, ChatGPT Enterprise, ChatGPT Edu, or our API to improve our models. The same applies to content in ChatGPT for Academic Researchers workspaces."
- "(formerly Team)": NOT FOUND ON PAGE. "ChatGPT for Healthcare": NOT FOUND ON PAGE (the page names ChatGPT for Academic Researchers instead).
- Temporary chats not used for training: "Temporary chats are not used to improve OpenAI models while they remain temporary, even if you choose personalization."
- Retention ("stay until deleted", "within 30 days", "temporary chats up to 30 days"): NOT FOUND ON this article. They are on article 8983778, read today: "Regular and archived chats remain saved to your account until you delete them or an applicable workspace retention policy removes them."; "OpenAI schedules it for permanent deletion from its systems within 30 days, unless the chat was already de-identified and disassociated from your account or OpenAI must retain it longer for security or legal obligations."; "OpenAI may keep a copy for up to 30 days for safety purposes."
- A qualification on the page that the lesson does not carry: "If you choose to provide feedback, the entire conversation associated with that feedback may be used to train our models" even after opting out; and for the API, "For a limited subset of API customers ... we may use API content to train safety classifiers and conduct safety evaluations".

**Chips (7).** session-4:4200 "Personal plans start with the switch on ... ChatGPT's Improve the model for everyone [M]": consistent with the opt-out wording, though "on by default" is the page's implication rather than its words. session-4:4201 "ChatGPT Business and Enterprise [M]" exclude training: supported. session-4:7584 (the ChatGPT row, one M chip for the whole row): "Kept until you delete it; may train future models. A deleted chat leaves within 30 days." and "Still kept until you delete it. The switch stops training, not keeping.": the keeping halves are supported by article 8983778, not by the article this chip and footer cite. cases/case-4.html:2063-2064: "Consumer content may be used for training unless you turn off "Improve the model for everyone"" and "ChatGPT Business, Enterprise, Edu and the API are not used for training by default": both supported verbatim-close.

**Verdict: CORRECT THE RECORD.** Drop "ChatGPT for Healthcare" and "(formerly Team)" from scope, or source them; add article 8983778 as the stated source of the three retention claims (a second link or a second record), since `used_for.session-4` cites "keeping until you delete" to an article that does not say it. No served sentence is contradicted. **Confidence:** was M on search summaries; with both articles read today the claims that survive are H-grade (primary read). M remains right until the record is corrected.

## src-gemini-workspace

**Fetch.** `https://support.google.com/a/answer/15706919` redirects to `https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub` (HTTP 200, read in full). "Last updated: October 6, 2026". First time a build has read it.

**Bibliographic line.** Title "Generative AI in Google Workspace Privacy Hub | Google Workspace Help". Correct; the URL has moved hosts (the answer number is not in the final URL).

**Claims.**
- not used to train outside the domain without permission; not human reviewed: "Your content is not used for any other customers. Your content is not human reviewed or otherwise used for Generative AI model training outside your domain without permission." Also: "Workspace does not use customer data for training models without customer's prior permission or instruction."
- CDPA governs: "User prompts are considered customer data under the Cloud Data Processing Addendum." and "Data stored by the customer through use of Google Workspace services is considered customer data as defined by the Cloud Data Processing Addendum (CDPA) and, as such, is governed by the data processing terms set out in the CDPA."
- "are not used for advertising": NOT FOUND ON PAGE (no occurrence of "advertising", "ads" or "ad targeting" in the page text).

**Chips (5).** session-4:4201 and 7584-row ("Not used to train, and no human review. How long: in the contract"); cases/case-4.html:2066 "In Google Workspace, prompts are not used to train models outside the customer's domain and are not reviewed by humans": all within the quoted sentence. None uses the advertising claim.

**Verdict: CORRECT THE RECORD (small):** remove or source "are not used for advertising" in scope; record the final URL. Pages: CONFIRMED. **Confidence:** M was right for snippets; the page is now read in full, so H is earned for the two claims the pages use.

## src-anthropic-threat

**Fetch.** `https://www.anthropic.com/threat-intelligence-report-september-2026`, HTTP 200, no redirect, read (the cyber-operations and credential sections in full; the rest searched).

**Bibliographic line.** H1 "Detecting and countering misuse of AI: September 2026"; `<title>` "Countering misuse of AI: September 2026 / Anthropic". No day-of-month found in the page text. Correct.

**Claims.**
- period and areas: "This report covers activity we disrupted between December 2025 and August 2026 across seven harm areas: cyber operations, influence operations, surveillance, scams and fraud, biological misuse, conventional weapons development, and distillation."
- "fourth" report: the page does not use the word; it says "since our previous threat reports in March, August, and November 2025", which makes this the fourth by count.
- GTG-20006: heading "GTG-20006: Russian espionage"; "Our attribution is consistent with public reporting linking the actor to Midnight Blizzard."
- the sentence the lesson rests on, verbatim on the page: "If their monitoring AI agents identified that any of their deployed malware was detected by a security product, agents would then set about the process of autonomously modifying and rebuilding the malware to evade the existing detections. The agents were designed to continue iterating on GTG-20006's toolkit until it was undetected."

**Chips (4, session-4).**
- 9137: "Anthropic, September 2026: an espionage group's agents watched security tools for detections of their own malware and rebuilt it until it was not detected": supported by the quoted lines.
- 4512 and footer: bibliographic.
- **9123-9127 (the prompt-injection row, cost line): "The same trick, used by criminals in 2026, carried demands of $1.5 to 2.5 million [H demanded], not a loss."** This outruns the source. The report's only $1.5 to 2.5 million figure is: "GTG-50020 is a Russian-speaking, financially-motivated actor who had historically conducted intrusions against hotel booking and financial technology platforms. In one intrusion, they exfiltrated roughly 26 gigabytes of data from one victim and sought payment in extortion attempts (or from selling the data on darkweb forums) of between $1.5 and 2.5 million." The prompt injection comes in the next paragraph, as a later and separate act with no money figure: "They then redirected the same tradecraft towards the AI industry. By injecting malicious instructions into an AI vendor's automated evaluation sandbox, the actor caused the sandbox to hand over the credentials it held". The report does not say the $1.5 to 2.5 million demand came from a prompt-injection attack, does not date that intrusion to 2026, and gives it as a sought payment "or from selling the data".

**Verdict: CORRECT THE PAGE** (session-4/index.html:9123, the cost line of the prompt-injection row). The source supports: a financially motivated group that had sought $1.5 to 2.5 million for data stolen in an earlier intrusion later used injected instructions to make an AI vendor's sandbox hand over its API keys. Record: CONFIRMED (add that "fourth" is a count, and that the record's scope does not cover the $1.5 to 2.5 million use, which `used_for.session-4` omits). **Confidence:** H earned for the malware-rebuilding sentence.

## src-anthropic-browser-access

**Fetch.** `https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript`, HTTP 200, no redirect. SDK source `raw.githubusercontent.com/anthropics/anthropic-sdk-typescript/main/src/client.ts`, HTTP 200.

**Bibliographic line.** "TypeScript SDK - Claude Platform Docs". Correct.

**Claims.**
- "Web browsers: disabled by default to avoid exposing your secret API credentials (see API key best practices). Enable browser support by explicitly setting dangerouslyAllowBrowser to true."
- "Any user with access to the browser can potentially inspect, extract, and misuse these credentials."
- the header, in `src/client.ts` (lines 2218-2219 today): `...(this._options.dangerouslyAllowBrowser ? { 'anthropic-dangerous-direct-browser-access': 'true' }`. The header name is not on the docs page.
- "the API answers a browser only when that header is present": NOT FOUND on the docs page or in the client source read. The record's own audit note calls it "an inference, stated as such".

**Chips (2, session-4).** 3753: "With a Claude key the request carries one header more, anthropic-dangerous-direct-browser-access, which Anthropic requires before it will answer a browser at all [H]." The header is confirmed; "requires before it will answer a browser at all" is the inference, stated on the page as fact under an H chip.

**Verdict: CORRECT THE PAGE (minor):** session-4/index.html:3753. The source supports "which Anthropic's SDK sends when you set dangerouslyAllowBrowser, a switch that is off by default"; the server-side requirement is not in either document read. Record: CONFIRMED, with the inference correctly labelled there. **Confidence:** H earned for the option, the warning and the header; the requirement clause is L (unsourced inference).

## src-gemini-ratelimits

**Fetch.** `https://ai.google.dev/gemini-api/docs/rate-limits` answers **301 to `https://aistudio.google.com/docs/rate-limits`**; that host is not reachable (WebFetch `getaddrinfo ENOTFOUND aistudio.google.com`; direct GET HTTP 000). Tried also the `.md.txt` form and `ai.google.dev/gemini-api/docs/pricing`: both redirect to aistudio.google.com, HTTP 000.

**Claims not checked:** that free-tier limits are small, were cut in December 2025, are per project, and are shown in the AI Studio console. Chip: session-4/index.html:3728 "the free quota is small and must be checked in your own console [L]"; footer 5078.

**Verdict: UNREADABLE**, plus **CORRECT THE RECORD** for the link: the documentation has moved to `aistudio.google.com/docs/rate-limits` (301 observed today). Would verify: `aistudio.google.com` allowed, or a browser. **Confidence:** L is the honest grade and the page chip already says L.

## src-drift

**Fetch.** `https://www.finra.org/rules-guidance/guidance/salesloft-drift-AI-supply-chain-attack`, HTTP 200, no redirect, read in full.

**Bibliographic line.** Title on the page: "Cybersecurity Alert – Salesloft Drift AI Supply Chain Attack" (an en dash where the record has a colon); "Impact: All Firms". No publication date appears in the page text or markup I could find (the only dates are "In August 2025" and "between Aug. 8, 2025, and Aug. 18, 2025"); the record's 2025-09-10 is NOT FOUND ON PAGE.

**Claims.**
- "In August 2025, Salesloft experienced a supply chain breach through its Drift chatbot integration that impacted more than 700 organizations."
- "Threat actors stole OAuth authentication tokens that allowed them to impersonate the trusted Drift application and gain unauthorized access to customer environments. Using these tokens, the attackers accessed Salesforce, Google Workspace and—in some cases—Slack integrations, enabling the exfiltration of sensitive information."
- MFA: "By leveraging these tokens, the threat actors bypassed traditional multi-factor authentication and impersonated Drift to move laterally into customer systems."
- export: "Once inside, they performed reconnaissance and executed queries to systematically export data."
- "tokens were revoked on 20 August 2025": NOT FOUND ON PAGE. The alert has no revocation date; its only window is "unauthorized access between Aug. 8, 2025, and Aug. 18, 2025".
- FINRA alert to member firms: "We are sharing this Cybersecurity Alert with all member firms".
- The record's retrieval note still opens "NOT RETRIEVED" and credits "Google Threat Intelligence's count of more than 700"; the alert states the 700 itself without naming Google.

**Chips (2, session-4).** 9128: "A connector breach in 2025 reached more than 700 organisations at once; the loss is not quantified [H measured]": supported (the alert gives no loss figure). Footer: bibliographic, carries the 10 September date.

**Verdict: CORRECT THE RECORD:** remove "tokens were revoked on 20 August 2025" from scope or source it elsewhere; mark the 2025-09-10 publication date as not shown on the alert; retire the stale "NOT RETRIEVED" opening. Page: CONFIRMED. **Confidence:** H earned for what the page uses.

## src-ascii-smuggling

**Fetch.** `https://embracethered.com/blog/posts/2024/m365-copilot-prompt-injection-tool-invocation-and-data-exfil-using-ascii-smuggling/`: direct GET refused by the proxy (CONNECT 403, "host is not allowed for this session"), twice. A personal blog has no second address on the same domain to try.

**Claims not checked:** title, author, the 2024-08-26 date, that Unicode tag characters carried the hidden text, that the target was Microsoft 365 Copilot, that Microsoft fixed it. Chip: session-4/index.html:8615 "Unicode tag characters carry letters the screen never draws. Used against Microsoft 365 Copilot in 2024, then fixed by Microsoft [H]"; footer 5097.

**Verdict: UNREADABLE.** Would verify: `embracethered.com` allowed, or a browser. **Confidence:** H is not earned: no build has read the post, and the record's cross-checks are all secondary. M until read.

## src-il-pipa

**Fetch.** `https://www.ilga.gov/Documents/legislation/ilcs/documents/081505300K10.htm`: proxy refuses the host (CONNECT 403), three addresses tried on www.ilga.gov (the recorded one, `/legislation/ilcs/documents/081505300K10.htm`, and the ILCS Articles listing for ActID 2702). `illinoisattorneygeneral.gov` also refused.

**Claims not checked (statute; no characterisation offered here):** the quoted words "in the most expedient time possible and without unreasonable delay" and the Attorney General notice above 500 Illinois residents. Chip: cases/case-4.html:1773 "For Illinois residents the statute asks for notice in the most expedient time possible and without unreasonable delay, and for notice to the Attorney General when more than 500 Illinois residents are affected [H]."

**Verdict: UNREADABLE.** Would verify: `www.ilga.gov` allowed, or a browser on the ILCS page for 815 ILCS 530/10. Two things for whoever reads it: confirm the quoted phrase is in section 10 word for word, and confirm which section carries the Attorney General threshold (the record cites 530/10 for both). **Confidence:** H is not earned on snippets for a quoted statutory phrase; M until the text is read.

## src-anthropic-mcp

**Fetch.** `https://www.anthropic.com/news/model-context-protocol`, HTTP 200, no redirect, read in full. Also read, because the record's scope and one chip rest on them: `https://claude.com/resources/articles/web-search` and `https://claude.com/resources/articles/integrations` (reached by redirect from `claude.com/blog/web-search` and `/blog/integrations`; both HTTP 200).

**Bibliographic line.** "Introducing the Model Context Protocol", "Published Nov 25, 2024". Correct.

**Claims.**
- MCP: "Today, we're open-sourcing the Model Context Protocol (MCP), a new standard for connecting AI assistants to the systems where data lives, including content repositories, business tools, and development environments." and "It provides a universal, open standard for connecting AI systems with data sources".
- web search with direct citations, March 2025: not on the linked page. On the claude.com article ("Date March 20, 2025"): "When Claude incorporates information from the web into its responses, it provides direct citations so you can easily fact check sources."
- integrations and research, May 2025: not on the linked page. On the claude.com article ("Date May 1, 2025"): "Today we're announcing Integrations, a new way to connect your apps and tools to Claude. We're also expanding Claude's Research capabilities with an advanced mode that searches the web, your Google Workspace, and now your Integrations too."
- "grounding built in rather than a retrieval pipeline you build": the lesson's framing; no page says it.

**Chips (5).** session-0.1/index.html:1619: "The standard behind connectors is MCP, the Model Context Protocol, an open standard for connecting AI assistants to the systems where data lives": matches the page's words. session-4/index.html:10603: "Grounding is built in: connectors through the Model Context Protocol (November 2024), web search with citations (March 2025), integrations and research (May 2025) [H]": all three dated facts are confirmed, the second and third from pages the record names in its note but does not link.

**Verdict: CONFIRMED.** Suggested record tidy, not an error: carry the two claude.com URLs in the record, since the footer link alone supports only the first third of the session-4 card. **Confidence:** H earned.

## src-advisers-fiduciary

**Fetch.** `https://sec.gov/rules/interp/2019/ia-5248.pdf`: proxy refuses `sec.gov` (CONNECT 403). `https://www.sec.gov/files/rules/interp/2019/ia-5248.pdf`: HTTP 403 from the SEC. Read instead: the same release as published in the Federal Register, `https://www.govinfo.gov/content/pkg/FR-2019-07-12/html/2019-12208.htm` (HTTP 200, full text), headed "[Release No. IA-5248; File No. S7-07-18] ... Commission Interpretation Regarding Standard of Conduct for Investment Advisers ... ACTION: Interpretation.", 84 FR 33669-33681, "Dated: June 5, 2019".

**Bibliographic line.** Title, release number and the 5 June 2019 date confirmed from the Federal Register text. The recorded sec.gov URL could not be tested.

**Claims (primary text in quotation).**
- "The duty of care includes a duty to provide investment advice that is in the best interest of the client, including a duty to provide advice that is suitable for the client."
- "In order to develop a reasonable understanding of a retail client's objectives, an adviser should, at a minimum, make a reasonable inquiry into the client's financial situation, level of financial sophistication, investment experience, and financial goals".
- "An investment adviser must have a reasonable belief that the advice it provides is in the best interest of the client based on the client's objectives."
- footnote 40, quoting an earlier release: a fiduciary "has a duty of care requiring it to make a reasonable investigation to determine that it is not basing its recommendations on materially inaccurate or incomplete information".
- "which is why the source behind an AI-assisted answer belongs in the file": the lesson's inference; the release contains no occurrence of "document", "demonstrate", "recordkeeping" or "books and records".
- "reasonable basis" occurs once, about prospective clients and the antifraud provision: "an investment adviser should have sufficient information about the prospective client and its objectives to form a reasonable basis for advice before providing any advice about these matters."

**Chips (2, session-4).**
- 4428: "Slot 3 is the duty of care: advice needs a reasonable basis the adviser can show [M]."
- 10755: "Duty of care. Under the Advisers Act, advice must have a reasonable basis the adviser can show [M]. A quoted clause is that basis."
The release's own terms are "reasonable inquiry", "reasonable belief" and "reasonable investigation". It does not say the basis must be one "the adviser can show"; that is a records gloss the release does not make.

**Verdict: CORRECT THE PAGE (wording):** session-4/index.html:4428 and 10755. The source supports "the adviser must have a reasonable belief that the advice is in the client's best interest, resting on a reasonable inquiry" (and, in a footnote, a reasonable investigation that the advice is not based on materially inaccurate or incomplete information). "That the adviser can show" should be marked as the lesson's inference or moved to a books-and-records source. Record scope: CONFIRMED against the Federal Register text. **Confidence:** the record can go from M to H for its scope sentence (primary text read, though at govinfo and not at the recorded sec.gov address); the page sentences as worded stay M at best.

## src-anthropic-deprecation-commitments

**Fetch.** `https://www.anthropic.com/news/deprecation-commitments`, HTTP 200, no redirect, read in full.

**Bibliographic line.** "Commitments on model deprecation and preservation", "Published Nov 4, 2025". Correct. (Publisher line "research and alignment pages": the URL is under /news/.)

**Claims.**
- "we are committing to preserving the weights of all publicly released models, and all models that are deployed for significant internal use moving forward for, at minimum, the lifetime of Anthropic as a company."
- "Unfortunately, retiring past models is currently necessary for making new models available and advancing the frontier, because the cost and complexity to keep models available publicly for inference scales roughly linearly with the number of models we serve."
- "when models are deprecated, we will produce a post-deployment report that we will preserve in addition to the model weights. In one or more special sessions, we will interview the model about its own development, use, and deployment".

**Chips (2, session-5: 3216 source line, 3898 footer).** Bibliographic; the footer's "that model weights are preserved and that retiring models is currently necessary to serve new ones" is within the quotations.

**Verdict: CONFIRMED.** **Confidence:** H earned.

## src-metr-2025

**Fetch.** `https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/`, HTTP 200, no redirect, read in full. First time a build has read it.

**Bibliographic line.** "Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity"; "Joel Becker, Nate Rush, Beth Barnes, David Rein"; "July 10, 2025". Correct.

**Claims.**
- "we recruited 16 experienced developers from large open-source repositories (averaging 22k+ stars and 1M+ lines of code) that they've contributed to for multiple years. Developers provide lists of real issues (246 total) that would be valuable to the repository—bug fixes, features, and refactors that would normally be part of their regular work. Then, we randomly assign each issue to either allow or disallow use of AI while working on the issue. When AI is allowed, developers can use any tools they choose (primarily Cursor Pro with Claude 3.5/3.7 Sonnet—frontier models at the time of the study)".
- "When developers are allowed to use AI tools, they take 19% longer to complete issues ... developers expected AI to speed them up by 24%, and even after experiencing the slowdown, they still believed AI had sped them up by 20%."
- The page now carries its own caveat, twice: "Update: In February 2026, we published new data on the productivity impact of late-2025 AI tools." and "We have released results that are current as of early 2026, in a continuation of this study. We believe these historical results no longer reflect the current impact of AI models on open-source developer productivity."

**Chips (3, session-5).**
- 3639: "Four trials, four answers. Writing 40% faster, consulting 25% faster, support 14% more per hour, coding 19% slower. None were planning tasks, and the one that measured feeling found it wrong [M]." The 19% and the perception gap are supported. The sentence gives the 19% in the present-tense company of the others with no date; the authors now say of it that "these historical results no longer reflect the current impact of AI models".
- 3646: "All four reached through consistent secondary reports; none opened directly." For METR this is no longer true as of today's read.

**Verdict: CONFIRMED for the figures; CORRECT THE PAGE (two small items):** session-5/index.html:3639, date the coding result ("early 2025") or carry METR's own statement that it is historical, since the source itself now says so; session-5/index.html:3646, "none opened directly" is out of date for METR. Record: update the retrieval note (page read 2026-12-08) and add the authors' caveat to scope. **Confidence:** M can go to H for the figures (primary read in full).

## src-kitces-aisearch

**Fetch.** `https://www.kitces.com/blog/artificial-intelligence-ai-search-engine-optimization-seo-financial-advisor-marketing-content-strategy/`, HTTP 200, no redirect, read.

**Bibliographic line.** `<title>` "Ways Advisors Can Optimize For AI Search (AI SEO)"; headline "Ways Advisors Can Optimize For AI Search With A Marketing Strategy Refresh" (the syllabus wording); "November 17, 2025 07:02 am" (`datePublished 2025-11-17`); "Author: Brent Carnduff"; "In this guest post, financial advisor marketing consultant Brent Carnduff shows ...". All correct; the date the earlier audit could not see is on the page.

**Claims.**
- "To gain the attention of AI search tools (e.g., ChatGPT, Perplexity, and Bing Copilot), a first step for advisors is to establish their "Who-What-Where" (i.e., their name and firm, their niche or specialty, and their location or service area) and use it consistently across platforms as AI models and search engines rely on recognizable, repeated patterns to connect content back to the advisor or their firm."
- "We recommend advisors focus on consistently reinforcing their Who (their name and firm), What (their niche or specialty), and Where (their location or service area)."
- Scope's "how prospects now find advisers through AI answers rather than search listings" is a fair description of the article's subject, though the article's own line is that AI search "isn't a signal for advisors to start over ... but rather a call to recalibrate"; and it carries many recommendations (pillar-cluster content, the CReD framework), so "the page carries one recommendation from it" is right and "the one recommendation" would not be.

**Chips (3, session-5).**
- 3734: "Kitces (2025) on optimizing for AI search: the one recommendation that every summary of it repeats is a consistent who, what and where [M]": supported as worded (it is about summaries).
- 3737: "Kitces.com (17 November 2025), Ways advisors can optimize for AI search, the assigned reading, not opened from this build [M]": "not opened from this build" is out of date (opened 2026-11-29 per the record, read today).

**Verdict: CONFIRMED;** one stale phrase on the page: session-5/index.html:3737 "not opened from this build". Record: retire the "NOT RETRIEVED" opening of the note. **Confidence:** M can go to H (primary read; title, author, date and the recommendation all on the page).

## src-claude-code-org

**Fetch.** `https://code.claude.com/docs/en/plugins/org`, HTTP 200, no redirect, read.

**Bibliographic line.** "Manage Claude Code plugins for your organization - Claude Code Docs". Correct. No date on the page ("2026" in the record is the retrieval year).

**Claims.**
- "Managed settings let you decide which plugins Claude Code installs and allows on every machine in your organization. Users can't override them. You deliver them either as server-managed settings from the claude.ai admin console or as endpoint-managed settings through MDM or a managed-settings.json file."
- "extraKnownMarketplaces registers a marketplace on each machine, and enabledPlugins names the plugins to install and enable from it."
- "After the settings reach a machine, Claude Code registers the marketplace and installs the two plugins at the start of the user's next session."
- "autoUpdate: true keeps the marketplace and its plugins refreshing in the background, and false turns that off."
- "The managed strictKnownMarketplaces allowlist and blockedMarketplaces blocklist decide which marketplace sources plugins may come from."
- "On a machine with this policy, adding any source outside the list, for example /plugin marketplace add https://example.com/other-marketplace.git, fails with a message containing is blocked by enterprise policy followed by the allowed sources."
- "managed settings take precedence over every other scope".

**Chips (4, session-5).** 3786: "every machine installs them at its next session start and refreshes them in the background": supported. 3787: "Managed settings outrank every other setting. A marketplace outside the allow-list is refused as blocked by enterprise policy, and the list of models a session may use is locked the same way [H][H]": the first two clauses are supported here; the models clause is not on this page and belongs to the second chip beside it (not in this batch). 3790 and footer: bibliographic; 3790 says "opened 4 October 2026" where the footer says "Retrieved 2026, October 27".

**Verdict: CONFIRMED.** **Confidence:** H earned; `last_retrieved` can advance to 2026-12-08.

## src-td10001

**Fetch.** `https://www.govinfo.gov/content/pkg/FR-2024-07-19/html/2024-14542.htm`, HTTP 200, no redirect, text searched and the cited passages read.

**Bibliographic line.** "[Federal Register Volume 89, Number 139 (Friday, July 19, 2024)] [Rules and Regulations] [Pages 58886-58954] ... DEPARTMENT OF THE TREASURY Internal Revenue Service 26 CFR Parts 1, 31, and 54 [TD 10001] RIN 1545-BP82 Required Minimum Distributions ... ACTION: Final regulations." Correct.

**Claims (primary text in quotation).**
- dates: "Effective date: These regulations are effective on September 17, 2024. Applicability date: Amended Sec. Sec. 1.401(a)(9)-1 through 1.401(a)(9)-9, 1.403(b)-6(e), and 1.408-8 apply for purposes of determining required minimum distributions for calendar years beginning on or after January 1, 2025."
- applicable age, in Sec. 1.401(a)(9)-2: "(iv) Employees born in 1951 through 1958. In the case of an employee born on or after January 1, 1951, but before January 1, 1959, the applicable age is age 73; (v) [Reserved] (vi) Employees born after 1959. In the case of an employee born on or after January 1, 1960, the applicable age is age 75."
- 1959: footnote 7, "Section 107 of the SECURE 2.0 Act includes an ambiguity relating to the definition of applicable age for employees born in 1959 ... Accordingly, these regulations reserve a paragraph that defines the applicable age for employees born in 1959, and that issue is addressed in a notice of proposed rulemaking (REG-103529-23)".

**Chips (2: session-2/index.html:1698, cases/case-2.html:1484, the corrected-D log row).** "Both clients were born after 1959, so the applicable age is 75. The 2024 final regulations confirm 75 for births on or after 1 January 1960": supported by paragraph (vi). session-2:3138 "T.D. 10001 (July 2024), Treas. Reg. §1.401(a)(9)-2 ... the final regulations confirm age 75 for births on or after 1 January 1960": supported, and the section number is right.

**Sentences that still say 1951 to 1959, against paragraph (iv) ("born in 1951 through 1958") and the reserved (v):**
- session-2/index.html:3704 (the reveal key, lesson commentary, chip `src-secure2-107` M): "Age 73 is the applicable age for people born from 1951 to 1959; for anyone born in 1960 or later it is 75." Its Case 2 twin at cases/case-2.html:1790 was corrected to "1951 to 1958 (the final regulations leave 1959 open)"; this one was not.
- the exercise email and the advisor's check, which the record already notes as unchanged: session-2/index.html:1677 and cases/case-2.html:1465, 1574: "The age of 73 applies only to people born from 1951 to 1959, and the final regulations confirm 75 for people born on or after 1 January 1960." These sit in case material presented as the *corrected* statement D and the advisor's check, so a reader takes "1951 to 1959" as the verified rule. They are generated extracts; the fix belongs in the case source.

**Verdict: CORRECT THE PAGE:** session-2/index.html:3704 (commentary; should read 1951 to 1958, 1959 reserved), and the case source behind session-2:1677 / case-2:1465 / case-2:1574 (corrected email and check). Record: CONFIRMED in every particular. **Confidence:** H earned.

## src-aa-index

**Fetch.** `https://artificialanalysis.ai/methodology/intelligence-benchmarking`, HTTP 200, no redirect; the Intelligence Index section read, the rest searched.

**Bibliographic line.** `<title>` "Intelligence Benchmarking | Artificial Analysis"; section heading "Artificial Analysis Intelligence Index". The record's title "Intelligence Index methodology" is descriptive, not the page's own.

**Claims.**
- version: the page now says "Artificial Analysis Intelligence Index v5.0.2 incorporates 9 evaluations: AA-Briefcase v1.1, AutomationBench-AA, GDP.pdf, FrontierCode-AA 2.0, Terminal-Bench 4.1, AA-Omniscience v1.1, HLE-Diamond, CritPt v2 (Hard Subset), and Terminal-Bench-Science 0.1.0." The record's and the page's "5.0.1" is CONTRADICTED by the live page (the record's 12-07 note already says MOVED).
- weights: "The Intelligence Index is calculated as a weighted average across four categories: Knowledge Work (25%), Coding (25%), Science (25%), and General (25%)."
- "scaled 0 to 100": NOT FOUND ON PAGE as a statement about the Index. The only 0-100 wording is about one evaluation's scoring ("clip the mean to 0-100%").

**Chips (2, session-1).** 2063: "Version 5.0.1: a weighted average of 9 evaluations in four categories (Knowledge Work, Coding, Science and General, 25% each), scaled 0 to 100 [M]." Nine evaluations and the four 25% categories hold; the version is now 5.0.2 (Terminal-Bench 4.1 in place of 4.0, and a November 2026 regrade "as part of Intelligence Index v5.0.2"), and the scale is not stated on this page.

**Verdict: CORRECT THE PAGE:** session-1/index.html:2063, "Version 5.0.1" is superseded (say 5.0.2, or date the version to the 14 November snapshot beside it); source or drop "scaled 0 to 100". Record: update `index_version` when the page moves. **Confidence:** M as carried; the definition claims are H-grade once the version is aligned (primary read).

## src-openai-provenance

**Fetch.** The recorded URL redirects to `https://help.openai.com/en/articles/8912793-provenance-signals-in-content-processed-by-openai-tools` (HTTP 200, read in full, "Updated: 4 days ago"). First time a build has read it.

**Bibliographic line.** The article is now titled "Provenance signals in content processed by OpenAI tools"; the record's title "Provenance signals (Content Credentials & SynthID) in OpenAI-generated content" and URL slug are superseded. Article number unchanged.

**Claims.**
- images: table row "Images | PNG, JPEG/JPG, WebP, GIF | Content Credentials and SynthID watermarks | Images generated with ChatGPT or the OpenAI API include both signals."
- text, EU only: "Text | ... | textGrain watermarks (EU only) | In the EU, ChatGPT-generated text includes an invisible change to the randomness used in the model's word choices to comply with the EU AI Act. API customers globally can turn on text watermarks to text outputs, from their project or organization settings." and "We're implementing text watermarking for ChatGPT users in the EU to comply with the EU AI Act".
- API opt-in: "Customers of the OpenAI API can activate text watermarking for a specific project via Settings, or broadly for their entire org via Organization settings." The words "off by default" are not on the page; "turn on" / "activate" imply it.
- **Codex: NOT FOUND ON PAGE.** The word does not occur in the article; neither the image row nor the text row names Codex.
- Not in the record, on the page: the text watermark has a name (textGrain); audio carries SynthID; exported PDFs carry C2PA metadata; "More extensive changes—such as heavy image cropping, file compression, substantial paraphrasing, or translation—can make a watermark undetectable."

**Chips (4, session-4).**
- 4723: "OpenAI puts C2PA content credentials and a SynthID watermark in the images that ChatGPT, Codex and its API make; text watermarking is EU-only for ChatGPT and Codex, and opt-in, off by default, for the API [M]."
- 4420: "text is marked only in the EU for ChatGPT and Codex, and by opt-in for the API [M]."
Both name Codex, which the article does not. Everything else in the two sentences is supported.
- 4733 and footer 5093 carry the old title.

**Verdict: CORRECT THE PAGE** (session-4/index.html:4723 and 4420: remove "Codex", or source it; the article supports "ChatGPT or the OpenAI API" for images and "ChatGPT users in the EU" for text) **and CORRECT THE RECORD** (title, final URL, Codex in scope and figures; the EU-only text watermark is now read on the page, which closes the 2026-10-27 audit's doubt). **Confidence:** M as carried; H is earned for the claims once Codex is out (primary read in full).

## src-claude-research

**Fetch.** `https://support.claude.com/en/articles/11088861-use-research-on-claude`, HTTP 200, no redirect, read in full ("Updated this week").

**Bibliographic line.** "Use research on Claude", Claude Help Center. Correct.

**Claims.**
- plans and surfaces: "Research is available for users with paid Claude plans (Pro, Max, Ultra, Team, or Enterprise) using Claude on the web, Claude Desktop, or Claude Mobile." The record's list omits Ultra.
- where switched on: "Click the "+" button on the bottom left of your chat interface, then "Research.""
- web search: "Important: You must have web search turned on for research to function."
- limits: "Research is subject to the same limits as standard Claude conversations. However, research sessions can use up your limits faster due to Claude retrieving multiple sources and providing comprehensive responses."

**Chips (4, session-0.1).** 1587 "Research needs a paid plan [H]"; 1602 "Research sessions can use up your limits faster than a plain search [H]"; 1611 "also in the + menu, and it runs only with web search on [H]": each within the quoted lines. (The "five or more tool calls ... over one to three minutes" sentence at 1587 carries a different chip, `src-tools3`; it is not on this page and not in this batch.)

**Verdict: CONFIRMED.** Record nicety: add Ultra to the plan list in scope. **Confidence:** H earned; `last_retrieved.session-0.1` can advance to 2026-12-08, since the three session-0.1 sentences were checked against today's text.

## src-3b1b-llm

**Fetch.** `https://www.youtube.com/watch?v=LPZh9BOjkQs`: WebFetch `getaddrinfo ENOTFOUND www.youtube.com`; direct GET HTTP 000. Also tried, all HTTP 000: the YouTube oEmbed endpoint for the id, `youtu.be/LPZh9BOjkQs`, and `www.3blue1brown.com/lessons/mini-llm`.

**Claims not checked:** that the id resolves to "Large Language Models explained briefly", the 2024-11-20 date, the roughly 8-minute length, the author. Chip: session-0.1/index.html:1895 "Video · Large Language Models explained briefly. 3Blue1Brown (Grant Sanderson), 2024-11-20. About 8 min"; footer 1954.

**Verdict: UNREADABLE.** Would verify: thirty seconds in a browser (the record itself says the instructor confirms the link on review). **Confidence:** M is right.

## src-openai-hallucinate-post

**Fetch.** `https://openai.com/index/why-language-models-hallucinate/`, HTTP 200, no redirect, read in full. First time a build has read it (the record says openai.com is not reachable; it was today).

**Bibliographic line.** `<title>` "Why language models hallucinate | OpenAI"; "OpenAI September 5, 2025"; "Read the paper" links `arxiv.org/abs/2509.04664`. Author credits on the post: "Adam Kalai, Santosh Vempala (Georgia Tech), Ofir Nachum, Eddie Zhang, David Robinson, Saachi Jain, Eric Mitchell, Alex Beutel, Johannes Heidecke". All of the record's line is correct.

**Claims.** Scope: "Our new research paper argues that language models hallucinate because standard training and evaluation procedures reward guessing over acknowledging uncertainty." The record's wording follows the page's own.

**Chips (2, session-0.1).** 1893: "Reading · Why language models hallucinate. OpenAI (Kalai, Nachum, Vempala, Zhang), 2025-09-05. About 10 min. [M]". Title and date match. The four names are the paper's authors and the first four of the nine the post credits; the reading time is the course's estimate (the page states none; the post is short, on the order of 1,300 words of body text).

**Verdict: CONFIRMED.** Record: `last_retrieved` can be written as 2026-12-08 and the "not reachable" note retired. **Confidence:** M can go to H for an assigned-reading record (title, date, publisher and link all read on the page).

---

## Hosts that have to be allowed (or opened in a browser) to finish this batch

`services.google.com` (src-google-ptcf), `msrc.microsoft.com` or `nvd.nist.gov` (src-cve), `aistudio.google.com` (src-gemini-ratelimits), `embracethered.com` (src-ascii-smuggling), `www.ilga.gov` (src-il-pipa), `www.youtube.com` (src-3b1b-llm); and for src-synthid-text a saved copy or archive capture of the retired ai.google.dev page. `sec.gov` was also refused, but IA-5248 was read at govinfo.gov.
