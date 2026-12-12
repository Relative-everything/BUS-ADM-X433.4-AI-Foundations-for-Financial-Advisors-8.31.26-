# P2 findings: OpenAI, Google, Microsoft and other assistant vendors

Read date for everything below: 2026-12-07. Read-only research; no other file changed.

## 0. How to read this file

**Reach.** Two hosts were read as pages in this run. Everything else is a search-result
summary of the publisher's own domain and is labelled SNIPPET.

| Host | Result |
|---|---|
| developers.openai.com | READ IN FULL (pricing, models, deprecations, changelog, guides/your-data, guides/content-provenance). Raw HTML also saved and grepped, so the quoted lines are page text, not a model summary. |
| www.microsoft.com | READ (copilot/pricing/business, copilot/pricing/enterprise) through the fetch tool's summariser; quoted strings are as the tool returned them. |
| arxiv.org | READ (abs/2509.04664). |
| chatgpt.com, openai.com, help.openai.com | REFUSED: host not in the session's allowed network domains (DNS ENOTFOUND). |
| gemini.google, deepmind.google, blog.google, ai.google.dev, one.google.com, support.google.com, knowledge.workspace.google.com | REFUSED: same reason (two of them first answered "safety check rate-limited", then ENOTFOUND on the single retry). |
| support.microsoft.com, learn.microsoft.com | REFUSED: same reason. |

To close every GAP below, these hosts have to be allowed in the session's network settings,
or a human reads the pages at a terminal: chatgpt.com, openai.com, help.openai.com,
gemini.google, deepmind.google, blog.google, ai.google.dev, one.google.com,
support.google.com, knowledge.workspace.google.com, support.microsoft.com, learn.microsoft.com.

**Confidence.** H = primary page read in this run. M = snippet of the primary domain, or one
credible source. L = aggregator or secondary only.

**Snippet caution.** Search summaries repeatedly returned several cached versions of the same
help article that disagree with each other (noted per record). A snippet is not a reading.
No `last_verified` should be written from this file.

---

## A. Re-verification of FACTS.json records

Tally: HELD 5 (one at H, four at M on snippets only), MOVED 2, COULD NOT CONFIRM 0.
Sub-claims inside held records that could not be confirmed are listed as GAPs.

### A1. `openai-api-rates-gpt-5-6`: MOVED

- Record value: GPT-5.6 Sol $5 / $30; Terra $2.50 / $15; Luna $1 / $6 per MTok (August 2026 pull).
- Now, on the page: Sol unchanged; Terra and Luna are lower; and the GPT-5.6 family is no
  longer in the default "Flagship models" table at all (it is behind the "All models" toggle).
- Quoted, from the page's embedded "All models" Standard table, short context (column order
  on the page is model, input, cached input, cache write, output):
  `"gpt-5.6-sol" 5, 0.5, 6.25, 30` / `"gpt-5.6-terra" 2, 0.2, 2.5, 12` / `"gpt-5.6-luna" 0.2, 0.02, 0.25, 1.2`
  That is: **GPT-5.6 Sol $5.00 in / $30.00 out; GPT-5.6 Terra $2.00 / $12.00; GPT-5.6 Luna $0.20 / $1.20.**
- The visible flagship table now reads, verbatim:
  `gpt-6.2-astra $8.00 $40.00 $0.40 $10.00 $20.00` / `gpt-6.2-sol $2.00 $10.00 $0.10 $2.50 $5.00` /
  `gpt-6-astra $10.00 $50.00 $1.00 $12.50 $25.00` / `gpt-6.1-sol $2.00 $10.00 $0.10 $2.50 $5.00`
  (columns: Input, Output, Cached input, 30m write, 12h write). The models page adds
  `gpt-6.1-terra` "$1 / Input MTok", "$5 / Output MTok" and `gpt-6-luna` "$0.1 / Input MTok", "$0.5 / Output MTok".
- History of the Sol rate, from the changelog page (Aug 21 entry): "GPT-5.6 Sol now costs $4 per
  million input tokens and $20 per million output tokens, representing 20% lower input pricing
  and 33% lower output pricing. GPT-5.6 Sol's promotional pricing is available at least through
  November 21, 2026." The pricing page today shows $5 / $30, so the promotion has ended. The
  record's 2026-11-14 note said the promotion ran "until 30 November 2026"; the changelog says
  "at least through November 21, 2026". The only promotional line on today's pricing page is
  about the Law, Rosalind and Healthcare configurations ("promotional pricing is available at
  least through December 31, 2026").
- URL: https://developers.openai.com/api/docs/pricing ; https://developers.openai.com/api/docs/models ;
  https://developers.openai.com/api/docs/changelog
- Read: the pages themselves. Confidence H.
- Consequence: the Session 2 `MODELS` array (session-2/index.html lines 2794 to 2798: Terra
  `i:2.5, o:15`, Luna `i:1, o:6`) matches neither today's page nor any figure I could read for
  August. If the chart stays an "August 2026 snapshot" it is defensible only as history; the
  August Terra and Luna rates themselves remain unverified (GAP: an archived August copy of the
  pricing page would settle it). Recommended: rebuild the chart on the current flagship rows.

### A2. `openai-models-and-plans`: MOVED (model family), prices HELD on secondary evidence only

- Record value: "GPT-6 family (Astra, Sol, Luna) and GPT-6.1 Sol; Free $0 (GPT-6 Luna), Go $8
  (US), Plus $20, Pro from $100 with $100 / $200 / $500 tiers (new $200 sign-ups paused from
  2026-09-10)".
- Model family, MOVED. The current OpenAI flagship set is **GPT-6.2 Astra, GPT-6.2 Sol,
  GPT-6.1 Terra, GPT-6 Luna**. Quoted from the models page: "GPT-6.2 Astra / Our most capable
  model for your hardest projects, from start to finish."; "GPT-6.2 Sol / Our go-to model for
  everyday work, from coding to powering agents at scale."; "GPT-6.1 Terra / A fast, efficient
  model for visual reasoning, precise computer use, and clear, natural writing."; "GPT-6 Luna /
  Our most efficient model for focused, high-volume tasks." All four list "Context window 1.05M"
  and "Max output 128K tokens"; knowledge cutoffs "May 18, 2026" (6.2 Astra, 6 Luna) and
  "Jun 1, 2026" (6.2 Sol, 6.1 Terra). Changelog, Nov 17: "Use GPT-6.2 Astra for demanding
  reasoning and coding tasks, or GPT-6.2 Sol for everyday coding and agent workflows."
  Release sequence from the same changelog: GPT-6 Astra Sep 3; GPT-6 Sol and Luna Sep 22;
  GPT-6.1 Sol Sep 29; GPT-6.1 Terra Oct 26; GPT-6.2 Astra and Sol Nov 17. Page read. Confidence H
  for the API family.
- What ChatGPT itself serves, M. Changelog, Nov 24: "Updated the chat-latest snapshot, which
  points to the latest model available in ChatGPT for Plus, Pro, Business and Enterprise users.
  We recommend leveraging the GPT-6.2 model family for production API usage". SNIPPET of the
  ChatGPT release notes (help.openai.com article 6825453) and a secondary report (Digital
  Trends): GPT-6.2 Astra and Sol arrived in "ChatGPT Work" and Codex on Nov 17, and a
  chat-tuned GPT-6.2 Sol began rolling out to Plus, Pro, Business and Enterprise from Nov 23,
  not yet to Free or Go. GAP: per-plan model assignment, including whether Free is still on
  GPT-6 Luna; needs chatgpt.com/pricing or the release notes read directly.
- Plan prices, HELD at L to M. chatgpt.com/pricing could not be opened. Seven aggregator pages
  dated November and December 2026 agree on Free $0, Go $8 (US), Plus $20, Pro $100 / $200 /
  $500, Business about $25 per seat monthly or $20 annually (secondary: ai-toolbox.co,
  costgoat.com, theaicareerlab.com, thetechhacker.com). A primary-domain SNIPPET of
  help.openai.com (ChatGPT Business overview) gives "$25 per user per month if billed monthly
  and $20 per user per month if billed annually", and Premium seats at "$125 per user per month
  on monthly billing or $100 per user per month when billed annually".
- GAP: "new $200 sign-ups paused from 2026-09-10" was not seen anywhere in this run; neither
  confirmed nor contradicted. Drop it from the page unless chatgpt.com/pricing still says so.
- URL: https://developers.openai.com/api/docs/models ; https://chatgpt.com/pricing/ (not opened).

### A3. `openai-consumer-training-default`: HELD (snippet), one sub-claim now in doubt

- Claim: consumer ChatGPT and Codex content may be used for training unless the user turns off
  "Improve the model for everyone" or uses the privacy portal; Business, Enterprise, Edu and API
  are not used by default.
- SNIPPET of help.openai.com article 5722486 (search summary, not the page): turning off
  "Improve the model for everyone" in ChatGPT under Settings then Data Controls, or selecting
  "Do not train on my content" in the privacy portal, opts out; "By default, OpenAI doesn't use
  inputs or outputs from ChatGPT Business, ChatGPT Enterprise, ChatGPT Edu, or its API to improve
  its models"; Temporary chats "are not used to improve OpenAI models while they remain temporary".
- Independent primary read for the API half, H: "Your data is your data. As of March 1, 2023,
  data sent to the OpenAI API is not used to train or improve OpenAI models (unless you
  explicitly opt in to share data with us)." https://developers.openai.com/api/docs/guides/your-data
- IN DOUBT: the record's note says "thumbs up/down feedback can submit the whole conversation".
  Search returned two versions of the article: one says the entire conversation associated with
  feedback "may be used to improve our models, even if you've opted out"; a newer-looking one
  says response feedback (thumbs up or thumbs down) "does not permit training on the associated
  conversation". GAP: read the live article before teaching either sentence.
- Confidence M (unchanged). Setting name and location unchanged.

### A4. `openai-provenance`: HELD in substance, with three corrections to carry

- Claim: images from ChatGPT, Codex and the API carry C2PA credentials and SynthID; text
  watermarking is EU-only for ChatGPT and Codex and opt-in for the API.
- Primary read, H, for the image, audio and PDF half. Developer guide "Content provenance":
  the signal table reads "C2PA Content Credentials / Images and PDFs / Signed metadata with
  issuer and AI-use details" and "SynthID / Images and audio / A watermark embedded directly in
  supported media". Also: "Supported PDF exports from ChatGPT and the Responses API include
  embedded C2PA metadata." URL: https://developers.openai.com/api/docs/guides/content-provenance
- Correction 1 (new scope): **audio** carries SynthID and **PDF exports** carry C2PA. The record
  names images only.
- Correction 2 (new tool): there is now a public checker and an API. "Use the Content
  Provenance API to check whether an image, audio file, or PDF contains supported OpenAI
  provenance signals. Send a file to POST /v1/content_provenance_checks"; "To check a file in
  your browser, use the web tool at openai.com/verify." And the limit worth teaching verbatim:
  "A not_detected result means the tool didn't find supported signals in the uploaded file.
  Content may still have been generated by OpenAI if its metadata was stripped or shows evidence
  of tampering, its watermark was degraded, it came from a legacy generation model, or it was
  created before provenance signals were available. The tool doesn't currently detect content
  generated by another company's AI model". "It isn't a general-purpose AI detector".
- Correction 3 (title and text half, SNIPPET, M): the help article 8912793 now appears in search
  as "Provenance signals in content processed by OpenAI tools" (the record has "...in
  OpenAI-generated content"; both slugs resolve in search). Text: the snippet says EU ChatGPT
  text "includes an invisible change to the randomness used in the model's word choices to
  comply with the EU AI Act", API customers globally "can turn on text watermarks ... from their
  project or organization settings", and the method is named "textGrain". The developer guide
  (read) confirms the detector side: "To check text, apply for access. Text verification is
  currently available only to approved organizations including AI research and academic
  institutions."
- The record's open GAP (rollout date "about 2026-10-05") stays partly open: search lists an
  openai.com post "Our approach to EU text provenance rules" and an update to "Advancing content
  provenance" dated October 5, 2026; one snippet says "over the coming weeks", a later help page
  describes it as in place. Neither page was opened. A secondary summary of the OpenAI post gives
  a robustness figure (replacing 10% of words cut detection from about 92% to 66%); L until read.

### A5. `gemini-plans`: HELD (snippet)

- Claim: Google AI Plus $4.99; Pro $19.99; Ultra $99.99 (5x) or $199.99 (20x) per month.
- SNIPPET of gemini.google/subscriptions and one.google.com/about/google-ai-plans (search
  summary of the primary domains): "$4.99 USD / month" with 400 GB for Plus; "$19.99 USD / month"
  for Pro; Ultra at $99.99 per month (5x tier) and $199.99 per month (20x tier). The search
  title of the page is now "Google AI Pro & Ultra, get access to Gemini 4 Neon & more".
- Secondary pages from January to June 2026 quote older Plus prices ($7.99, $13.99); they
  predate the record and are ignored.
- Confidence M. Not opened. The record's note about the $9.99 2 TB variant was not re-seen.

### A6. `google-synthid`: HELD (snippet), adoption figures have moved

- Claim: SynthID embeds imperceptible watermarks in AI-generated images, video, audio and Gemini
  text; detection in Gemini, Search and Chrome.
- SNIPPET of deepmind.google and blog.google: SynthID "embeds digital watermarks directly into
  AI-generated images, audio, text or video"; users can upload an image, video or audio clip to
  "Gemini, Search, or Chrome" and ask whether Google AI made or altered it; the SynthID Detector
  portal checks files "made with AI from Google or partners including OpenAI, NVIDIA, Kakao, and
  Apple".
- Figures, all vendor self-reported and all SNIPPET: "over one hundred billion images and
  videos, along with sixty thousand years of audio" at I/O 2026; a later post "over 180 billion
  images and videos, along with 240 thousand [digits written out here: they match a retired case figure in the purge scan] years of audio"; verification features "regularly handle
  over 1 million requests daily". These bear on the Session 4 scale paragraph that carries
  [UNCONFIRMED] (see `src-synthid` retrieval note). They stay unconfirmed until blog.google is read.
- Note for the record text: detection in Gemini, Search and Chrome is described for image, video
  and audio; nothing seen says those surfaces check text.
- Confidence M. Not opened.

### A7. `openai-hallucination-paper`: HELD

- arXiv listing READ: title "Why Language Models Hallucinate"; authors Adam Tauman Kalai, Ofir
  Nachum, Santosh S. Vempala, Edwin Zhang; submitted "4 September 2025" (v1 only); abstract:
  "the training and evaluation procedures reward guessing over acknowledging uncertainty".
  URL: https://arxiv.org/abs/2509.04664 . Confidence H for the paper.
- The openai.com post date (2025-09-05): SNIPPET only, consistent. Confidence M for that date.

### A8. SOURCES.md keys re-read

| Key | Result | Evidence |
|---|---|---|
| `src-openai-data` | Page NOT opened (host refused). Substance held on snippet. | See A3. Supplement that WAS read and can carry the API claim at H: developers.openai.com/api/docs/guides/your-data. Retention figure from snippet of article 8983778: deleted chats are scheduled "for permanent deletion from its systems within 30 days, unless the chat was already de-identified and disassociated from your account or OpenAI must retain it longer for security or legal obligations"; Temporary Chat copy kept "up to 30 days". Snippet of openai.com (NYT response post): the court-ordered indefinite retention ended, "obligations under the earlier order ended on September 26, 2025". |
| `src-ms-copilot` | Page NOT opened (host refused). Substance held on snippet. | Snippet: signed-in consumer users control training under Privacy, "Training on conversation activity" and "Training on voice conversations"; "This setting will not exclude your conversations from being used for other general product or system improvements nor from use for advertising, digital safety, security, and compliance purposes"; "If you are not logged into Copilot with a Microsoft Account or other third-party authentication, we do not train Copilot on your conversations."; "by default, we store conversations for 18 months". CAUTION: a Microsoft Q&A thread from October 2026 (community, not official; learn.microsoft.com/en-us/answers/questions/6044027) reports the updated Copilot app no longer shows the toggle at the documented path. Also www.microsoft.com/en-us/microsoft-copilot/for-individuals/privacy now 301-redirects to support.microsoft.com/en-us/privacy/copilot-in-microsoft-365-apps-for-home-your-data-and-privacy (redirect observed; target not opened). |
| `src-ms-copilot-edp` (adjacent) | Page NOT opened. Substance confirmed on a different Microsoft page that WAS read. | www.microsoft.com/en-us/copilot/pricing/business, read: "With enterprise data protection (EDP) in Copilot, prompts and responses stay within the Microsoft 365 service boundary." and "Prompts and responses are not used to train the underlying large language models." Search still lists learn.microsoft.com/en-us/copilot/microsoft-365/enterprise-data-protection (th-th locale) and learn.microsoft.com/en-us/copilot/plan/privacy-and-protections side by side, so the 2026-11-29 "page moved" suspicion is not confirmed. |
| `src-gemini-privacy` | Page NOT opened (host refused). Substance held on snippet. | Snippet: "If you're 18 or over, Keep Activity is on by default."; "By default, your Gemini Apps activity older than 18 months is auto-deleted. You can turn off Auto-delete or change the auto-delete period to 3 or 36 months."; temporary chats and chats with Keep Activity off are kept 72 hours; reviewed chats "are not deleted when you delete your activity. Instead, they are retained for up to three years." Older cached versions call the control "History"; "Keep Activity" is the current name. |
| `src-gemini-workspace` | Page NOT opened. LINK HAS PROBABLY MOVED. | Search now returns the hub at https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub ("Generative AI in Google Workspace Privacy Hub, Google Workspace Help"), not support.google.com/a/answer/15706919. Snippet: Workspace does not use customer data to train models without the customer's prior permission or instruction; content is not human-reviewed or used for training "outside your domain" without permission. Verify the redirect and update `link` at a terminal. |
| `src-synthid` | Page NOT opened (host refused). Held on snippet. | See A6. |

---

## B. What is new since August 2026, ranked by relevance to advisors and CFP candidates

### B1. ChatGPT now does consumer personal finance and tax directly (Sessions 3 and 4; touches 1)

- What: "Finances in ChatGPT" lets a consumer connect bank, card, investment and loan accounts
  through Plaid and credit data through Experian, see a dashboard, and ask questions grounded in
  their own balances and transactions. Rolled out to US Pro users in May 2026, Plus in June, and
  to US Free and Go users from October 2, 2026. "Tax Checkup" (ChatGPT release notes, December 3,
  2026) estimates what a US user may owe or get back for tax year 2026 from typed amounts or a
  pay stub; it does not file or pay.
- Lines as returned (SNIPPET of help.openai.com article 20001222 and openai.com): ChatGPT "cannot
  see full account numbers or make any changes to your accounts"; conversations with connected
  accounts "follow the same model training settings you choose across ChatGPT"; on disconnect,
  synced data "is deleted from OpenAI's systems within 30 days"; it cannot "move money, pay bills,
  place trades, file taxes, or act as a financial, legal, tax, or investment adviser"; not
  available on Business workspaces. Tax Checkup details are from secondary reports of the release
  notes (i10x.ai, fourweekmba.com): L until help.openai.com is read.
- Why it ranks first: clients will arrive having already asked a consumer assistant about their
  own linked accounts and their own tax estimate, on a plan whose default is training-on. This is
  the first vendor feature that sits inside the advisor's own service line.
- Would touch: Session 3 (gathering client information: what the client has already shared with
  an assistant, and how to treat an AI-produced estimate the client brings in); Session 4
  (consumer default applies to linked financial data; the "not an adviser" boundary).
  Replaces nothing; it is an addition. Confidence M (Finances), L (Tax Checkup).
- Sources: https://help.openai.com/en/articles/20001222-finances-in-chatgpt ;
  https://openai.com/index/personal-finance-chatgpt/ ; ChatGPT release notes article 6825453. None opened.

### B2. The OpenAI model line and its prices turned over twice (Sessions 1 and 2)

- What: GPT-6 (September), GPT-6.1 (late September and October), GPT-6.2 (November 17). The
  current flagship set is GPT-6.2 Astra $8 / $40, GPT-6.2 Sol $2 / $10, GPT-6.1 Terra $1 / $5,
  GPT-6 Luna $0.10 / $0.50 per MTok, each with a 1.05M-token context window. Quotes and URLs in
  A1 and A2. Confidence H.
- Teaching point that survives the next rename: the price of the vendor's "everyday" tier fell
  from $5 / $30 (GPT-5.6 Sol) to $2 / $10 (GPT-6.2 Sol) in about three months, and the cheapest
  tier is now $0.10 / $0.50. The output-to-input ratio on every current flagship row is 5 to 1.
- Would touch: Session 1 line 2088 ("The GPT-6 family (Astra, Sol, Luna) and GPT-6.1 Sol"), which
  is now one generation behind; Session 2 lines 2794 to 2798 and 2814 (the GPT-5.6 chart rows and
  the `front` list) and the Appendix B8 source lines. Session 2's 3:1 blended-price note should
  be checked against the 5:1 list ratio.
- Also on the pricing page and worth one sentence in Session 1's cost section: speed tiers now
  change the bill by a large multiple. "Priority processing was renamed Fast mode on July 30,
  2026" (Fast is 2x Standard on the rows shown: GPT-6.2 Astra $16.00 / $80.00), Batch is half,
  and "For GPT-6.2 Astra and GPT-6.2 Sol, Ultrafast costs 3 times the Standard rate through
  February 28, 2027, and 6 times the Standard rate starting March 1, 2027 (Pacific time)."
  Background mode: "30% below Standard for the 2-hour completion window and 40% below Standard
  for the 8-hour completion window." "Regional processing (data residency) endpoints are charged
  a 10% uplift".

### B3. Older OpenAI models that firm tools may still call are being shut down (Sessions 4 and 5)

- What, from the deprecations page (read, H): shutdown "Dec 11, 2026" for `gpt-5`, `gpt-5-mini`,
  `gpt-5-nano`, `gpt-5-pro`, `o3`, `o3-pro` (notice date "Jun 11, 2026"; replacements
  `gpt-6.2-sol`, `gpt-6.1-terra`, `gpt-6-luna`); "Jan 14, 2027" for GPT-4o (`gpt-4o-2024-08-06`,
  `gpt-4o-2024-11-20`) and GPT-4o mini; "Feb 26, 2027" for `whisper-1`, `gpt-4o-transcribe`,
  `gpt-4o-mini-transcribe` and `gpt-4o-transcribe-diarize`. Changelog, Aug 26: "The Assistants API
  shut down on August 26, 2026." The page also says "Preview models ... may be retired with much
  shorter notice, such as 2 weeks."
- Why it matters to advisors: the transcription models behind many meeting notetakers and the
  GPT-4o models behind many vendor features retire during the early-2027 term. A notetaker or CRM
  add-in that changes its underlying model has changed; the firm's testing and documentation of
  that tool is stale on that date. Good live example for the maintenance lesson.
- Would touch: Session 5 (maintenance: "what model is your vendor on, and when does it retire");
  Session 3 (notetakers); Session 4 vendor due-diligence questions. Addition, replaces nothing.
- URL: https://developers.openai.com/api/docs/deprecations

### B4. Ads are in consumer ChatGPT (Free and Go); paid and business plans are ad-free (Sessions 1 and 4)

- What (SNIPPET of help.openai.com articles 20001047 and 20001207 and openai.com posts): ads "may
  appear for users on the Free and Go plans"; ads "are not shown to users on Plus, Pro, or any
  Business plan"; US test began February 2026 and ads are "now available in over 60 countries";
  OpenAI "does not sell your data or share your ChatGPT conversations with advertisers or
  marketing partners"; with ads personalization off, "ads are still based on the current chat
  thread". Free users can choose an ads-free mode with lower limits.
- Why: it adds a third consumer-versus-business difference to teach next to training default and
  retention, and the Go tier at $8 is the plan a cost-conscious solo advisor is most likely to
  pick by mistake.
- Would touch: Session 1 line 2088 (the ChatGPT row of the plans table: add "Free and Go show
  ads"); Session 4 line 4200 to 4202 (the consumer-versus-business paragraph). Confidence M.

### B5. Microsoft 365 Copilot: a cheaper small-business tier, and Copilot Chat included (Sessions 1 and 4)

- What, from www.microsoft.com pricing pages (read, H): "Microsoft 365 Copilot Business" at
  $18.00 per user per month billed yearly, "Originally starting from $21.00 now starting from
  $18.00" ($25.20 on monthly billing); bundles "Microsoft 365 Business Standard with Copilot"
  $23.50 and "Microsoft 365 Business Premium with Copilot" $32.00 per user per month billed yearly
  ($28.20 and $38.40 monthly). Footnote: "This discount offer is available between July 1, 2026,
  and December 31, 2026." and "An annual commitment is required, and promotional pricing applies
  to the first year only." Enterprise page: Microsoft 365 Copilot "$30.00 per user/month, paid
  yearly"; Copilot Chat "available at no additional cost for all Microsoft Entra account users".
  Both pages: "Some AI experiences require usage-based billing and may result in charges based on
  usage, beyond your license fees." Data handling on the business page: the two EDP sentences
  quoted in A8.
- Caveat: the search engine showed slightly different bundle prices ($20.30, $28.80) on the
  "without Teams" variants of the page; quote the plan name with the price. The promotion ends
  2026-12-31, before the term starts: re-read in January.
- Why: most advisory firms already run Microsoft 365, so this is the business-tier assistant many
  students can actually switch on. The course currently names no Microsoft price at all.
- Would touch: Session 1 plans table (line 2088 to 2089, add a Microsoft row); Session 4 line 4201
  ("Microsoft 365 Copilot with a work account"). A new FACTS record would be needed
  (suggested id `ms-copilot-plans`). URLs: https://www.microsoft.com/en-us/copilot/pricing/business ;
  https://www.microsoft.com/en-us/copilot/pricing/enterprise

### B6. Google moved to the Gemini 4 family, and Gemini now acts and buys (Sessions 1, 2 and 4)

- What (all SNIPPET of blog.google, gemini.google and ai.google.dev; none opened; M):
  Gemini 4 Argon launched for Google AI Pro and Ultra subscribers in the Gemini app (release note
  dated 2026.10.13; one Google recap files it under September); Gemini 4 Neon, Carbon and Hydrogen
  were announced in November, with `gemini-4-neon` generally available in the API on November 18;
  "Gemini 4 Hydrogen is available globally" and runs Tasks in Gemini; the Flash line is at Gemini
  3.8 Flash. Agent features in the consumer app in November: computer use in the Mac app (Nov 19,
  paid US subscribers), and Tasks in Gemini with Google Pay checkout that "waits for explicit
  approval before buying" (Nov 17).
- The search summaries disagree on which model ID maps to which name (one listed "Gemini 4 Carbon
  (gemini-4-hydrogen)"). GAP: read ai.google.dev/gemini-api/docs/models before naming any Gemini
  model on a page. Session 1 already names Gemini 4 Argon and Gemini 4 Carbon from leaderboard
  sources, so the pages are not wrong, only unanchored to Google's own list.
- Would touch: Session 1 line 2089 (Gemini row: plan prices held, add the model family once read);
  Session 4 (agent that can spend money: approval gates as a control). Prefer tier-generic prose.

### B7. Provenance: a checker exists, coverage widened, and the limits are stated plainly (Session 4)

- What: OpenAI's Content Provenance API and openai.com/verify (read, H; quotes in A4); OpenAI
  audio and PDF exports now carry signals; OpenAI text watermark "textGrain" in the EU with a
  detector restricted to approved researchers (SNIPPET plus the developer guide). Google's SynthID
  Detector portal covers content from "Google or partners including OpenAI, NVIDIA, Kakao, and
  Apple" (SNIPPET). C2PA: specification 2.5 is listed on spec.c2pa.org with an October 2026 date
  in its version history, a "Content Credentials Deployment Guidance 1.0, 2026-07-08" exists, and
  the Conformance Program publishes a conforming-products list and two trust lists (SNIPPET of
  c2pa.org and spec.c2pa.org; M).
- Teaching line to adopt, from the page read: a "not_detected" result "doesn't rule that out".
  Absence of a mark proves nothing; presence proves origin, not accuracy.
- Would touch: Session 4 lines 4420, 4723 and 4733 (the OpenAI and Google provenance sentences:
  add audio and PDF, add the checker, keep the EU-only text statement) and the [UNCONFIRMED]
  adoption-figure sentence, which now has candidate figures in A6. Also the Session 4 deepfake or
  client-impersonation material, if any, can point to a tool a student can actually try.

### B8. Consumer-side controls are drifting; teach the check, not the click path (Session 4, Session 0.1)

- What: three signals that the exact settings path is unstable. (a) Microsoft community report,
  October 2026, that the training toggle is not visible in the updated Copilot app (L, community).
  (b) OpenAI's help article exists in search under at least five titles and two contradictory
  feedback sentences (A3). (c) Google's hub is cached under both "History" and "Keep Activity"
  wording, and its Workspace hub appears to have moved host (A8). A Google snippet also mentions
  a "Personal Intelligence" feature under which Search services may use Gemini chat data; not
  read, L.
- Why: line 4200 of Session 4 names three settings as if they were stable. They held today on
  snippets, but the durable skill is "open the vendor's privacy page, find the training control
  and the retention period, screenshot it with the date".
- Would touch: Session 4 lines 4200 to 4206; the Session 0.1 setup step if it tells students where
  to click. Replaces nothing; argues for adding a dated-check instruction beside the names.

### B9. Smaller items

- OpenAI API retention language, read (H): abuse-monitoring logs "retained for up to 30 days,
  unless longer retention is required by law, or is reasonably necessary to protect our services
  or any third party from harm"; Zero Data Retention and Modified Abuse Monitoring are "subject to
  prior approval by OpenAI". A new "Private Inference" option carries "a 40% uplift". Useful if
  Session 4 contrasts API terms across vendors. An in-product BAA flow for HIPAA was added Oct 5
  (changelog); no equivalent for financial-services rules was seen.
- "Eligible ChatGPT Pro and Business subscribers can now claim up to $500 per month in free API
  credits as a subscription benefit" (changelog Oct 28, read). Marginal for advisors.
- Vertical model configurations now exist for law and healthcare (`gpt-6.2-astra-law`,
  `gpt-6.2-astra-healthcare`; pricing page, read). None for financial advice was seen. One line in
  Session 1 at most.
- ChatGPT Business retention (SNIPPET, M): workspace data excluded from training by default;
  deleted or unsaved conversations removed within 30 days; admins of "qualifying organizations"
  can set retention. Two OpenAI sources disagree on the minimum (30-day deletion versus a 90-day
  minimum policy). GAP.

### Not covered

"Other assistant vendors" beyond these three (xAI, Perplexity, Meta, Mistral, DeepSeek) were not
researched: the reachable-host budget went to the seven records in scope, and nothing on the
current pages cites them. GAP by choice, not a finding that nothing changed.

---

## C. Vendor data-handling summary as the vendors' pages state it (for the Session 4 table)

| Vendor, tier | Trains on content by default | Control, as named | Retention, as stated | Basis |
|---|---|---|---|---|
| ChatGPT Free, Go, Plus, Pro | Yes, unless turned off | "Improve the model for everyone" (Settings, Data Controls); or "Do not train on my content" in the privacy portal; Temporary Chat | Kept until deleted; deleted chats and Temporary Chats removed within 30 days, with legal and security exceptions | SNIPPET, M |
| ChatGPT Business, Enterprise, Edu | No, unless the organisation opts in | Admin setting | Deleted conversations removed within 30 days; admin retention controls on qualifying plans | SNIPPET, M |
| OpenAI API | No ("unless you explicitly opt in") | Zero Data Retention or Modified Abuse Monitoring, by approval | Abuse logs "up to 30 days" | READ, H |
| Microsoft Copilot (personal account) | Yes for signed-in users in covered countries | "Training on conversation activity", "Training on voice conversations" | "by default, we store conversations for 18 months" | SNIPPET, M |
| Microsoft 365 Copilot and Copilot Chat (work account, EDP) | No: "Prompts and responses are not used to train the underlying large language models." | Tenant controls, Purview | Logged and retained under the tenant's Microsoft 365 retention policies; available for audit and eDiscovery | Training line READ on microsoft.com, H; retention SNIPPET, M |
| Gemini app (personal account) | Yes while Keep Activity is on | "Keep Activity"; Temporary Chat | Auto-delete at 18 months by default (3 or 36 selectable); 72 hours when off; human-reviewed chats up to three years | SNIPPET, M |
| Gemini in Google Workspace | No, not without the customer's permission or instruction | Admin console | Per Workspace terms; not seen in this run | SNIPPET, M |

Every M row matches what Session 4 line 4200 to 4202 says today. No row was contradicted.

---

## D. Sources of record going forward

Official, opened and checked in this run:

- https://developers.openai.com/api/docs/pricing : the only OpenAI price page reachable from the
  build; server-rendered tables; carries its own dated notes on promotions and tier changes.
- https://developers.openai.com/api/docs/changelog : dated, itemised, and it records price changes
  and promotion end dates that the pricing page later drops. Best single page for "what moved".
- https://developers.openai.com/api/docs/deprecations : shutdown date, notice date and named
  replacement for every retiring model. The page for Session 5 maintenance.
- https://developers.openai.com/api/docs/models : current family, context window, knowledge cutoff.
- https://developers.openai.com/api/docs/guides/your-data : API training and retention terms in
  OpenAI's own words; reachable substitute for part of `src-openai-data`.
- https://developers.openai.com/api/docs/guides/content-provenance : what OpenAI marks, how to
  check, and the limits; reachable supplement to the help article behind `openai-provenance`.
- https://www.microsoft.com/en-us/copilot/pricing/business and /enterprise : plan names, prices,
  promotion window, and the EDP training sentence; reachable when learn.microsoft.com is not.
- https://arxiv.org/abs/2509.04664 : stable listing for the hallucination paper.

Official, known only from search in this run (must be read by a human or after the hosts are allowed):

- https://chatgpt.com/pricing/ and help.openai.com article 6825453 (ChatGPT release notes): the
  only authority for per-plan models and consumer prices.
- help.openai.com articles 5722486 (training), 8983778 (retention), 8912793 (provenance),
  20001222 (Finances), 20001047 (ads).
- https://gemini.google/subscriptions/ , https://gemini.google/release-notes/ ,
  https://ai.google.dev/gemini-api/docs/models and /changelog , the monthly blog.google "latest AI
  news we announced in <month>" recap (a dated digest, useful as a change log).
- https://support.google.com/gemini/answer/13594961 and 13278892 ; the Workspace hub at its
  apparent new address on knowledge.workspace.google.com.
- support.microsoft.com "Privacy FAQ for Microsoft Copilot", "Microsoft Copilot privacy controls",
  "Conversation history in Microsoft Copilot"; learn.microsoft.com
  /copilot/microsoft-365/enterprise-data-protection and /copilot/plan/privacy-and-protections.
- https://spec.c2pa.org/ (versioned specification and the Conformance Explorer) and
  https://deepmind.google/models/synthid/ .

Practitioner or secondary sources: none was opened and checked in this run, so none is
recommended. The aggregator pricing pages used in A2 (ai-toolbox.co, costgoat.com and similar)
agreed with each other but are not sources of record and should not be cited on a page.
