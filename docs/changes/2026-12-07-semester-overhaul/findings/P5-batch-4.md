# P5 batch 4: source re-read (27 records)

Read 2026-12-08 from the build container. Method: each link fetched directly (HTTP GET, text
extracted locally and searched; quotations below are copied from the fetched text). Where the
link's host was refused by the session's network policy, one alternative on an official or the
publisher's own host was tried and is named. Nothing below is from memory. Hosts refused by the
network policy in this session (they need allowing, or a browser, to verify): law.justia.com,
aclanthology.org, www.deloitte.com, www.wiz.io, blog.trailofbits.com, www.investmentnews.com,
www.issmarketintelligence.com, www.ecfr.gov, leginfo.legislature.ca.gov, uscode.house.gov,
www.law.cornell.edu; www.federalregister.gov serves its API but redirects document pages to
unblock.federalregister.gov (refused); www.forbes.com answers HTTP 403; www.morningstar.com
answers HTTP 202 with an empty body; www.sec.gov answers HTTP 403.

## Summary

| Key | Verdict | Confidence earned | Note |
|---|---|---|---|
| src-regsp | CORRECT THE PAGE (one sentence) + CORRECT THE RECORD (minor) | H earned | Rule text read (govinfo FR + CFR 2025 ed.). 30 days, 72 hours, three procedures, 248.3 all match. The calendar dates 3 Dec 2025 / 3 Jun 2026 are not printed in the release (it says 18 and 24 months after publication). Session 4 `CLBIND` puts the oversight duty on "you"; the rule puts it on the covered institution. |
| src-wiretap | CONFIRMED for the one claim used (federal), from govinfo; linked page UNREADABLE | H earned for 18 U.S.C. 2511(2)(d); California text not read | justia refused; California Penal Code not readable on any reachable host. Pages cite only the federal floor. |
| src-zheng-persona | CONFIRMED from arXiv; linked ACL page UNREADABLE | H earned for title, authors, venue, null result; page range not verified | aclanthology.org refused. |
| src-morningstar | UNREADABLE | M not re-earned this pass | HTTP 202, empty body, twice. No page claim rests on it. |
| src-finra2026 | CORRECT THE PAGE | H earned for the record; page wording outruns it | The report says firms "may want to consider" and "may wish to consider"; four page sentences say FINRA "expects". "Transact" is not on the page. |
| src-deloitte | UNREADABLE | M not re-earned | Host refused. |
| src-cfp-code | CONFIRMED | M earned (H supportable: primary PDF read) | A.14 and A.9 match. 2019-10-01 is the effective date. |
| src-memory | CORRECT THE PAGE + CORRECT THE RECORD | H earned for most; three items have changed | Article rewritten: Team/Enterprise default now depends on organisation creation date (31 Oct 2026); Settings path is now "Settings > Your Claude"; org-level disable no longer deletes; Ultra plan added. |
| src-ms-copilot | CORRECT THE RECORD | M earned | 18 months and opt-out confirmed. The setting name is on a sibling Microsoft page, not this one; the Model Training section is now marked as applying only to the older app (since 18 Aug 2026). |
| src-deepseek | UNREADABLE | M not re-earned | Host refused. |
| src-gtig-ai | CONFIRMED | M earned (H supportable) | Hourly rewrite, VBScript, Gemini API, "for the first time", experimental, assets disabled: all quoted. |
| src-anthropic-dpa | CONFIRMED | H earned | G.1, H.1, F.1, C.3, B.2 match; effective 24 Feb 2025. Two "verbatim" page quotes stop mid-sentence with a full stop. |
| src-uae-voice | UNREADABLE | H not re-earned | HTTP 403 twice. |
| src-anthropic-threat-aug25 | CONFIRMED | H earned | 17 organisations, sectors, "ransoms that sometimes exceeded $500,000" quoted. |
| src-trailofbits-image | UNREADABLE | H not re-earned | Host refused. |
| src-claude-memory | CORRECT THE RECORD | H earned for the two dates | "Set of individual topics as you chat" is not on this page (it is on src-memory); this page says "memory summary". |
| src-anthropic-agents | CORRECT THE PAGE + CORRECT THE RECORD | H earned for the one quotation | "Gather context, act, verify, repeat" and "agentic loop" are not on this page; author surname "Schluntz" is not on the page. |
| src-advisers-206-4-7 | CONFIRMED from govinfo CFR; linked eCFR page UNREADABLE | M earned (CFR annual edition as of 1 Apr 2025, not the current eCFR) | Record scope puts the required-records point in this rule; it is in 275.204-2(a)(17). |
| src-openai-retire-4o | CORRECT THE RECORD | M earned for the 13 Feb 2026 retirements only | GPT-4 / 30 April 2025 is not on the page; no "January 2026" date on the page. |
| src-cfp-psychology | CORRECT THE RECORD | M earned only with the second document added | The link is an "In the News" item (Tracey Longo, Financial Advisor), not a CFP Board release. 7%, the practice analysis and the topic list are in CFP Board's 2021 Principal Knowledge Topics PDF, read and quoted below. |
| src-investmentnews-t3-2026 | UNREADABLE | M not re-earned | Host refused. |
| src-claude-code-host | CONFIRMED | H earned | All five scope claims quoted. |
| src-irs-590b | CONFIRMED | M earned | Now the 2025 edition; 1 April rule quoted. Publication speaks of age 73 only. |
| src-livebench | CONFIRMED | M earned | Meta description and the app's script bundle read; v1 release list ends 2026-06-25. |
| src-iss-ai-policy | UNREADABLE | M not re-earned | Host refused. |
| src-claude-incognito | CONFIRMED | H earned | Every claim quoted. |
| src-irs-guidance-primer | CONFIRMED | M earned (H supportable: primary read) | Page read in full; last reviewed 28-Feb-2026. |

Counts: CONFIRMED 12 (three of them from an alternative official host, the link itself unreadable:
wiretap, zheng-persona, advisers-206-4-7); CORRECT THE PAGE 4 (regsp, finra2026, memory,
anthropic-agents; each also needs a record edit); CORRECT THE RECORD only 4 (ms-copilot,
claude-memory, openai-retire-4o, cfp-psychology); UNREADABLE 7 (morningstar, deloitte, deepseek,
uae-voice, trailofbits-image, investmentnews-t3-2026, iss-ai-policy).

---

## src-regsp

Fetched: `https://www.federalregister.gov/api/v1/documents/2024-11116.json` (200), the same document
at `https://www.govinfo.gov/content/pkg/FR-2024-06-03/html/2024-11116.htm` (200), and the codified
text at `https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol5/xml/CFR-2025-title17-vol5-part248.xml`
(200, revised as of 2025-04-01). The record's link itself redirects to `unblock.federalregister.gov`
(refused).

Bibliographic: title "Regulation S-P: Privacy of Consumer Financial Information and Safeguarding
Customer Information"; agency "Securities and Exchange Commission"; "Final rule."; citation 89 FR
47688; docket ids "Release Nos. 34-100155", "IA-6604", "IC-35193", "File No. S7-05-23"; publication
date 2024-06-03; "Dated: May 16, 2024." "Effective date: This rule is effective August 2, 2024."
The record's `published: 2024-05-16` is the adoption date; the linked Federal Register document was
published 2024-06-03. Minor: say so in the record.

Claims:
- Written incident response programme, three procedures. 248.30(a)(3): "Written policies and
  procedures in paragraph (a)(1) of this section must include a program reasonably designed to
  detect, respond to, and recover from unauthorized access to or use of customer information,
  including customer notification procedures. This response program must include procedures for the
  covered institution to: (i) Assess the nature and scope of any incident ... (ii) Take appropriate
  steps to contain and control the incident ... (iii) Notify each affected individual whose
  sensitive customer information was, or is reasonably likely to have been, accessed or used
  without authorization ...". Supported.
- 30 days. 248.30(a)(4)(iii): "A covered institution must provide the notice as soon as
  practicable, but not later than 30 days, after becoming aware that unauthorized access to or use
  of customer information has occurred or is reasonably likely to have occurred unless the United
  States Attorney General determines ...". Supported.
- Service providers, 72 hours. 248.30(a)(5)(i): "A covered institution's response program ... must
  include the establishment, maintenance, and enforcement of written policies and procedures
  reasonably designed to require oversight, including through due diligence and monitoring, of
  service providers ... The policies and procedures must be reasonably designed to ensure service
  providers take appropriate measures to: (A) Protect against unauthorized access to or use of
  customer information; and (B) Provide notification to the covered institution as soon as
  possible, but no later than 72 hours after becoming aware that a breach in security has occurred
  resulting in unauthorized access to a customer information system maintained by the service
  provider." Supported, with this precision: the text binds the covered institution's policies; it
  does not itself address the service provider.
- Recordkeeping. 248.30(c) "Recordkeeping." is present. Supported.
- 248.3. (t)(1): "Nonpublic personal information means: (i) Personally identifiable financial
  information; and (ii) Any list, description, or other grouping of consumers ...". (t)(2)(i):
  "Publicly available information, except as included on a list described in paragraph (t)(1)(ii)
  of this section or when the publicly available information is disclosed in a manner that
  indicates the individual is or has been your consumer". (u)(2)(i)(C): "The fact that an
  individual is or has been one of your customers or has obtained a financial product or service
  from you"; (D): "Any information about your consumer if it is disclosed in a manner that
  indicates that the individual is or has been your consumer". Supported.
- Compliance dates 3 December 2025 and 3 June 2026: NOT FOUND ON PAGE as calendar dates. The
  release says: "The Commission is providing an 18-month compliance period after the date of
  publication in the Federal Register for larger entities, and a 24-month compliance period after
  the date of publication in the Federal Register for smaller entities" (section II.F), and
  "Compliance date: The applicable compliance dates are discussed in ...". The two dates follow by
  arithmetic from the 2024-06-03 publication; the served sentences that state them carry the M chip
  of a different key (the small-entity guide), which is where the dates need to be read.

Chips (11). All but one sit within the text above:
- session-3 line 2075 (H): "Your firm also owes a written incident response programme under
  Regulation S-P as amended in 2024". Supported.
- session-4 lines 4091-4096: "Regulation S-P covers what identifies her, not only her name" (M,
  applied); "A name anyone can look up, like her employer's, shows she is your client once it sits
  in a prompt about her" (H). An application of (t)(2)(i) and (u)(2)(i)(C)-(D); within the text.
- session-4 line 7927, 7948, 8488: service provider and "the 72 hours Regulation S-P makes your
  firm require". Supported.
- **CORRECT THE PAGE, session-4/index.html line 8491 (`CLBIND`) and 8492 (`CLBIND_TXT`):** "An
  authorised officer signs for the firm, never you. Your own duty under Regulation S-P is to
  oversee the vendor" and "the adviser's own duty under Regulation S-P is to oversee the vendor."
  The sentence separates "you" from the firm and then gives the oversight duty to "you". The rule
  places it on the covered institution: "A covered institution's response program ... must include
  ... written policies and procedures reasonably designed to require oversight ... of service
  providers". Supported wording: the firm's duty.
- Noted, on another key's chip (session-3 line 2075, session-4 lines 4255 and 4259): "a service
  provider must tell the firm within 72 hours" and "which owes the firm notice within 72 hours".
  The rule requires the firm's policies to be "reasonably designed to ensure service providers take
  appropriate measures to" notify within 72 hours; it does not itself impose a duty on the vendor.
- session-5 line 3737 (M, applied): source line only.

Confidence H: earned (primary text read).

## src-wiretap

Tried: the link (`law.justia.com`), refused by the network policy on both fetchers;
`leginfo.legislature.ca.gov` (refused); `uscode.house.gov` (refused). Read:
`https://www.govinfo.gov/link/uscode/18/2511?link-type=html`, which resolves to
`.../USCODE-2024-title18/html/USCODE-2024-title18-partI-chap119-sec2511.htm` (200), "United States
Code, 2024 Edition".

- 18 U.S.C. 2511(2)(d), quoted: "It shall not be unlawful under this chapter for a person not
  acting under color of law to intercept a wire, oral, or electronic communication where such
  person is a party to the communication or where one of the parties to the communication has given
  prior consent to such interception unless such communication is intercepted for the purpose of
  committing any criminal or tortious act in violation of the Constitution or laws of the United
  States or of any State."
- Cal. Penal Code 632 and 637.2(a)(1), (c): UNREADABLE. Would verify: a browser on
  leginfo.legislature.ca.gov, or either host allowed.

Chips (3), session-3 lines 2026 and 2042: "Federal law lets one party record" and "18 U.S.C. § 2511,
the federal one-party floor". Both sit within the quoted paragraph (which carries the
criminal-or-tortious-purpose exception the page does not mention; the page does not contradict it).
No served sentence relies on the California sections.

Record: the link points only at Cal. Penal Code 632, while the one claim the pages use is federal.
Adding the govinfo link for 2511 would let the record's link support its own `used_for`.
Confidence H: earned for the federal paragraph; not re-earned for California.

## src-zheng-persona

Tried: `https://aclanthology.org/2024.findings-emnlp.888/` and its PDF (host refused, both
fetchers). Read: `https://arxiv.org/abs/2311.10054` (200).

- Title: "When "A Helpful Assistant" Is Not Really Helpful: Personas in System Prompts Do Not
  Improve Performances of Large Language Models". Matches.
- Authors: "Mingqian Zheng, Jiaxin Pei, Lajanugen Logeswaran, Moontae Lee, David Jurgens". Matches.
- Venue: "Accepted by Findings of EMNLP 2024". Matches. Pages 15126-15154: NOT VERIFIED (ACL page
  not reachable).
- Design and null result, from the abstract: "We curate a list of 162 roles covering 6 types of
  interpersonal relationships and 8 domains of expertise. Through extensive analysis of 4 popular
  families of LLMs and 2,410 factual questions, we demonstrate that adding personas in system
  prompts does not improve model performance across a range of questions compared to the control
  setting where no persona is added." And: "Overall, our findings suggest that while adding a
  persona may lead to performance gains in certain settings, the effect of each persona can be
  largely random."

Chip, session-2 line 1800: "Persona changes register, vocabulary and audience calibration. On
objective questions with a checkable answer, it does not reliably change whether the answer is
right." The second sentence is supported. The first is not a finding in the abstract; the chip label
reads "Study design and null result as reported", which confines the chip to the second. No change
needed, but the first sentence is the lesson's own statement, not the paper's.

Confidence H: earned for the claim as used (primary abstract read); the page range is unverified.

## src-morningstar

Tried the link twice (curl: HTTP 202 with a zero-byte body; WebFetch: empty content). No same-domain
alternative is obvious. UNREADABLE. Would verify: a browser. No chip cites the key and no page claim
rests on it. Title, author (Labotka, D.) and the 2025-11 date are unverified this pass.

## src-finra2026

Read: the link (200) and its section page
`.../2026-finra-annual-regulatory-oversight-report/gen-ai` (200), plus `/introduction` (200).

Bibliographic: "2026 FINRA Annual Regulatory Oversight Report", "December 09, 2025". Section title:
"GenAI: Continuing and Emerging Trends", flagged "NEW FOR 2026". Matches. (The record's "first
standalone generative-AI section" rests on that "NEW FOR 2026" flag; the words "first standalone"
are not on the page.)

Scope claims, quoted:
- Enterprise-level supervisory processes: "Firms contemplating using GenAI tools and technologies
  may want to consider the following: General: Developing supervisory processes to develop and use
  GenAI at an enterprise level."
- Hallucinations and bias: "Approaches to identify and mitigate associated risks, including, but
  not limited to, accuracy (e.g., hallucinations) and bias".
- Cybersecurity and threat actors: "Assessing whether the firm's cybersecurity program
  appropriately contemplates: risks associated with the firm's and its third-party vendors' use of
  GenAI; and how its technology tools, data provenance and processes identify how threat actors use
  AI or GenAI against the firm or its customers."
- Monitoring and logging: "Monitoring: Ongoing monitoring of prompts, responses and outputs to
  confirm the GenAI solution continues to perform as expected and results in compliant behavior.
  This may include storing prompt and output logs for accountability and troubleshooting; tracking
  which model version was used and when; and validation and human-in-the-loop review of model
  outputs".
- Agents: "Firms exploring and developing AI agents may wish to consider whether the autonomous
  nature of AI agents presents the firm with novel regulatory, supervisory or operational
  considerations. The rapidly evolving landscape and capabilities of AI agents may call for
  supervisory processes that are specific to the type and scope of the AI agent being implemented.
  Considerations may include: how to monitor agent system access and data handling; where to have
  "human in the loop" agent oversight protocols or practices; how to track agent actions and
  decisions; or how to establish guardrails or control mechanisms to limit or restrict agent
  behaviors, actions or decisions."
- "Agents that can act or transact": the word "transact" is NOT FOUND ON PAGE. The page says
  agents "take action".
- Technology neutral (session-4 line 4038): "FINRA's rules—which are intended to be technologically
  neutral—and the securities laws more generally, continue to apply when firms use GenAI".
- From the Introduction: "the Report ... does not create any new legal or regulatory requirements
  or new interpretations of existing requirements".

**CORRECT THE PAGE, session-4/index.html, four sentences on the H chip:**
- line 4427: "FINRA's 2026 report expects firms to supervise how AI is used, with added oversight,
  including logging, for AI agents that act or transact".
- line 4428: "Slot 2 is supervision: FINRA expects firms to supervise AI use, with logging for
  agents that act or transact".
- line 4632: "FINRA's 2026 report expects firms to supervise how AI is used, with added oversight,
  including logging, for AI agents that act or transact".
- line 10754 (`WHY`): "FINRA's 2026 report expects firms to supervise how AI is used, with added
  oversight, including logging, for AI agents that act or transact".

What the source supports: the report lists things firms "may want to consider" (supervisory
processes at enterprise level; monitoring that "may include storing prompt and output logs") and,
for agents, things firms "may wish to consider" (including "how to track agent actions and
decisions"). It states no expectation, says of itself that it creates no new requirement, attaches
the logging sentence to GenAI monitoring generally and not to agents, and does not use "transact".
The record's own `used_for.session-4` line repeats "act or transact" and should change with the page.

Other chips (reading card, source lines, line 4038 "Regulators are looking: FINRA's 2026 report ...
name AI"): within the source.
Confidence H: earned for the record (primary read in full).

## src-deloitte

Tried the link on both fetchers: host refused by the network policy. UNREADABLE. Would verify:
www.deloitte.com allowed, or a browser. Unverified this pass: the authors, the 2024-05-29 date, and
the US$12.3bn (2023) to US$40bn (2027) projection.
Chip, session-4 line 9133: "Deloitte: generative AI could push US fraud losses to $40 billion by
2027 (M, projected)". Labelled as a projection; not checked against the page.

## src-cfp-code

Read: the link, a PDF (200, 164 KB), text extracted.

- Cover: "CODE OF ETHICS AND STANDARDS OF CONDUCT   EFFECTIVE DATE: OCTOBER 1, 2019"; adopted
  "March 2018, as revised in November 2018". The record's `published: 2019-10-01` is the effective
  date.
- A.14, quoted: "14. DUTIES WHEN SELECTING, USING, AND RECOMMENDING TECHNOLOGY a. A CFP®
  professional must exercise reasonable care and judgment when selecting, using, or recommending
  any software, digital advice tool, or other technology while providing Professional Services to a
  Client. b. A CFP® professional must have a reasonable level of understanding of the assumptions
  and outcomes of the technology employed. c. A CFP® professional must have a reasonable basis for
  believing that the technology produces reliable, objective, and appropriate outcomes."
- A.9, quoted: "9. CONFIDENTIALITY AND PRIVACY a. A CFP® professional must keep confidential and
  may not disclose any non-public personal information about any prospective, current, or former
  Client ("client"), except that the CFP® professional may disclose information: ...".

Chips, session-4 lines 4255 and 4259: "CFP Board Standard A.14. Take reasonable care when you
select, use or recommend technology". Within A.14(a).
CONFIRMED. Confidence M: earned; the primary was read in full for both standards, so H is
supportable.

## src-memory

Read: the link (200), full article. The article has been rewritten since the 2026-10-13 and
2026-10-27 retrievals.

Still supported, quoted:
- "Memory is on by default for Free, Pro, Max, and Ultra plans on the web, Claude Desktop, and
  Claude Mobile".
- "Claude saves memory as a set of individual topics as you chat, rather than summarizing
  conversations after they end."
- Legacy experience: "This synthesis is updated every 24 hours".
- "Important: Some information is never saved to memory, even if you ask. This includes government
  ID numbers, criminal history, financial account numbers, and immigration status."
- "To run a single chat or Cowork task without memory, open a new chat, click the "+" menu, and
  turn off "Memory."" and "You need to turn memory off before you send the first message. Once the
  chat starts, the setting can't be changed." and "Unlike an incognito chat, the chat stays in your
  chat history".
- "When a conversation is deleted, including under a retention period, memory entries generated
  from it aren't removed, but you can delete individual memories while memory is on."
- "Important: If you're using an Enterprise or Team plan account, incognito chats are included in
  standard data exports and follow your organization's data retention policies. You can't search
  past chats if your organization uses customer-managed encryption keys on an Enterprise plan".
- "they remain available to owners through data export and are subject to your data retention
  policies (retained for at least 30 days for safety purposes)".
- "Searching past chats is available to users on paid plans (Pro, Max, Ultra, Team, and Enterprise
  plans)"; "will appear as tool calls"; "Individual project conversations (searches are limited to
  within each specific project)".
- Pause and reset: "Pause memory: Claude keeps its existing memory ... but won't use memory or make
  new memories." "Reset memory: Permanently deletes all memories including project memories."
- Switch names: "turning on Generate memory from chats"; "switch the toggle next to Search and
  reference chats off".
- "Everything Claude remembers is listed under Topics. Select any topic to read it, then use the
  edit icon to change it or select "Delete" to remove it."

Changed, and CONTRADICTED as the record and page now stand:
1. Team and Enterprise default. Now: "On Team and Enterprise plans, owners control whether memory
   is available. In most organizations created on or after October 31, 2026 (Pacific Time), memory
   starts on for each member unless they've turned it off before with the same account. In older
   organizations, it's off for each member until they turn it on." The record's
   `figures.session-0.1` ("off for each member on Team and Enterprise until they turn it on") is
   true only of older organisations.
2. Settings path. Now: "navigate to Settings > Your Claude (or Settings > Memory in the older
   Settings layout)"; the legacy experience is "Settings > Your Claude (or Settings > Capabilities
   in the older Settings layout)". The record's scope line "the new memory experience (Settings >
   Memory) is the one the article leads with" is out of date.
3. Organisation controls. Now: "Owners and Primary Owners can turn memory on or off for the
   organization in Organization settings > Capabilities. This organization-wide setting is on by
   default." (stated for Team and Enterprise together) and "Important: Turning off memory at the
   organization level doesn't delete existing memory entries." The record's scope items "Team plans
   having no organisation-level memory controls" and "the Enterprise org toggle and what disabling
   it deletes" are CONTRADICTED. No served sentence repeats them.
4. Project memory. Now: "Each project has its own memory. While working in a project, Claude uses
   the project's memory alongside your memory from chats outside of projects, but not memory from
   other projects. New memory is saved to the project, and if you have memory turned on, Claude can
   reference it in chats outside of projects too. To keep a project's memory fully separate, turn
   off "Use account memory"".

**CORRECT THE PAGE:**
- session-0.1/index.html line 1739: "on Team and Enterprise an owner decides whether it exists, and
  it starts off for each member." Source supports: off for each member only in organisations
  created before 31 October 2026; in most newer ones it starts on.
- session-0.1/index.html line 1739: "Each project keeps its own separate memory." Source supports:
  each project has its own memory, used alongside account memory and readable from chats outside
  the project unless "Use account memory" is turned off.
- session-0.1/index.html line 1760: "Open Settings, then Memory. If Memory is not its own item,
  look under Capabilities: some accounts are still on the earlier layout." Source supports:
  Settings > Your Claude; Settings > Memory is now "the older Settings layout", and Capabilities is
  the older layout of the legacy experience.
- Not wrong, incomplete: line 1739 "on by default for Free, Pro and Max accounts" (the article now
  lists Ultra as well).

Other chips (session-0.1 lines 1490, 1717, 1751-1753; session-2 line 1912; session-4 line 10597
"on by default on consumer plans"): within the quoted text.
Confidence H: earned for what is quoted as still supported; the three record items above need
rewriting before H holds for the whole scope.

## src-ms-copilot

Read: the link (200), full page; and two sibling pages it links to,
`.../microsoft-copilot/microsoft-copilot-privacy-controls` (200) and
`.../privacy/microsoft-copilot/overview` (200).

- Title "Privacy FAQ for Microsoft Copilot". Matches.
- 18 months: "By default, we store conversation activity for 18 months. You can delete individual
  conversations or your entire conversation history at any time." Supported.
- Training default and opt-out: "Except for certain categories of users or users who have opted
  out, Microsoft uses data from Bing, MSN, Copilot, and interactions with ads on Microsoft for AI
  training." and "You can opt out of use of your conversation activity for model training at any
  time." Supported.
- Excluded users and regions: "We do not train Copilot on data from the following types of users:
  Users signed into Copilot with an organizational Entra ID account ... Users under the age of 18
  ... Users in Brazil, China (excluding Hong Kong), Israel, Nigeria, South Korea, and Vietnam."
  Supported.
- The setting name "Training on conversation activity": NOT FOUND ON PAGE. It is on the sibling
  privacy-controls page: "On copilot.com: Select your profile icon, select your profile name, then
  select Privacy > Training on conversation activity and Training on voice conversations."
- New since the record was written: "An updated version of the Microsoft Copilot app for web,
  desktop, and mobile devices is available as of August 18, 2026. The information in this "Model
  Training" section applies only to the older version of the Microsoft Copilot app. If you're using
  Microsoft Copilot on the web, or if you've updated to or downloaded the new version of the
  Microsoft Copilot app, please see Microsoft Copilot for individuals: your data, privacy, and
  responsible AI." The overview page it points to returned no model-training text to a plain fetch.

CORRECT THE RECORD: name the privacy-controls page as the source of the setting name, and record
that the FAQ's training section is now scoped to the older app; the training default for the new
app needs reading in a browser on the overview page before the Session 4 sentences ("Copilot's
Training on conversation activity", line 4200; "may train models unless you opt out", line 7592)
are relied on for the current app. Confidence M: earned.

## src-deepseek

Tried the link on both fetchers: host refused. UNREADABLE. Would verify: www.wiz.io allowed, or a
browser. Unverified this pass: author, 2025-01-29, "over a million lines of log streams", chat
history, no authentication, prompt remediation.
Chip sentence, session-4 line 7609: "DeepSeek, January 2025: a database left open to the internet
held over a million lines of logs, chat history included, until researchers reported it."

## src-gtig-ai

Read: the link (200), full post.

- Title "GTIG AI Threat Tracker: Advances in Threat Actor Usage of AI Tools"; "November 5, 2025";
  "Google Threat Intelligence Group". Matches.
- "For the first time, GTIG has identified malware families, such as PROMPTFLUX and PROMPTSTEAL,
  that use Large Language Models (LLMs) during execution."
- PROMPTFLUX: "Dropper written in VBScript ... Its primary capability is regeneration, which it
  achieves by using the Google Gemini API. It prompts the LLM to rewrite its own source code,
  saving the new, obfuscated version to the Startup folder to establish persistence."
- Hourly: "This function leverages a prompt to instruct the Gemini API to rewrite the malware's
  entire source code on an hourly basis to evade detection."
- Experimental: "this code family is currently in a development or testing phase ... The current
  state of this malware does not demonstrate an ability to compromise a victim network or device.
  We have taken action to disable the assets associated with this activity."
- PROMPTSTEAL: "uses the Hugging Face API to query the LLM Qwen2.5-Coder-32B-Instruct to generate
  one-line Windows commands."

Chip, session-4 line 9138: "Google, November 2025: a program that asked a model to rewrite its own
code every hour". Supported ("on an hourly basis"). The source calls it experimental and unable to
compromise a device; the page sentence does not claim otherwise.
CONFIRMED. Confidence M: earned (primary read in full; H supportable).

## src-anthropic-dpa

Read: the link (200), full text. "Effective Feb 24, 2025". Matches.

- G.1: "Anthropic will notify Customer in writing without undue delay, but in any event within 48
  hours, after becoming aware of any Security Breach, and will assist Customer in complying with
  Customer's obligations under Applicable Data Protection laws ...". Supported.
- H.1: "Within thirty (30) days of the date of termination or expiration of the Agreement,
  Anthropic will: H.1.a. if requested to do so by Customer within that period, return a copy of all
  Customer Data in its control or possession or provide a self-service functionality allowing
  Customer to do the same; and H.1.b. delete all copies of Customer Data (including Customer
  Personal Data) processed by Anthropic or any Subprocessors, except to the extent (i) Applicable
  Data Protection Laws or other applicable legal or regulatory requirements requires storage of the
  Customer Data, (ii) retention of the Customer Data by Anthropic is necessary to resolve a dispute
  between the parties, or (iii) retention of the Customer Data is necessary to combat harmful use
  of the Services." Supported; the exceptions are not in the record or on the page.
- F.1: "Anthropic is audited annually against known, established industry standards performed by
  external auditors. Upon Customer's written request, and subject to the confidentiality
  obligations set forth in the Agreement, Anthropic will provide Customer with such audit reports
  or certificates applicable to the Services (e.g., SOC 2 report), to the extent available, or such
  other information reasonably necessary to demonstrate compliance with this DPA." Supported.
- C.3: "Anthropic will provide Customer reasonable notice of the new Subprocessor prior to giving
  the Subprocessor access to Customer Personal Data; and (b) Customer may ... object ... by
  providing Anthropic with written notice of the objection within fifteen (15) days of the date of
  such notice". Supported.
- B.2: "Anthropic will only process Customer Personal Data to provide or maintain the Services, and
  in compliance with Customer's documented instructions". Supported.

Chips (14, session-4 and case-4): all within the text. Two small points, neither a verdict change:
the contract-view items labelled "verbatim, DPA Section G.1" and "verbatim, DPA Section F.1"
(session-4 lines 8486-8489) each end with a full stop where the source sentence continues (", and
will assist Customer ..." and ", or such other information ..."); and the paraphrase "Anthropic will
delete all copies of Customer Data" (line 8485) omits the three exceptions in H.1.b.
CONFIRMED. Confidence H: earned.

## src-uae-voice

Tried the link twice: HTTP 403 (curl and WebFetch). UNREADABLE. Would verify: a browser, or a PDF
of the article from the instructor. Unverified this pass: headline, 2021-10-14, $35 million, early
2020, Hong Kong branch of a Japanese company, cloned director's voice, forged emails, UAE
investigators and the US court filing.
Chip sentence, session-4 line 8969: "A phone call: a company director's cloned voice, backed by
forged lawyer emails. The branch manager authorised it; UAE investigators traced it."

## src-anthropic-threat-aug25

Read: the link (200). Title "Detecting and countering misuse of AI: August 2025"; "Published Aug 27,
2025". Matches.

- "We recently disrupted a sophisticated cybercriminal that used Claude Code to commit large-scale
  theft and extortion of personal data. The actor targeted at least 17 distinct organizations,
  including in healthcare, the emergency services, and government and religious institutions.
  Rather than encrypt the stolen information with traditional ransomware, the actor threatened to
  expose the data publicly in order to attempt to extort victims into paying ransoms that sometimes
  exceeded $500,000."
- "Claude Code was used to automate reconnaissance, harvesting victims' credentials, and
  penetrating networks."

Chip, session-4 line 9140: "Demands above $500,000 in one 2025 campaign; no paid figure is public
(H, demanded)". The first clause is supported. "No paid figure is public" is a statement about
absence: this page gives no paid figure, which is all it can show.
CONFIRMED. Confidence H: earned.

## src-trailofbits-image

Tried the link on both fetchers: host refused. UNREADABLE. Would verify: blog.trailofbits.com
allowed, or a browser. Unverified this pass: title, 2025-08-21, the downscaling attack, the
confirmation recommendation.
Chip sentence, session-4 line 8616: "Text only a model that reads images sees: faint on a
screenshot, or appearing when the platform downscales the image. Trail of Bits and Brave each showed
it in 2025."

## src-claude-memory

Read: the link (200). Title "Bringing memory to teams"; structured data `"datePublished":
"2025-09-11"`. Matches.

- Team and Enterprise, 11 September 2025: "Memory is rolling out to Team and Enterprise plan users
  starting today." Supported.
- Pro and Max, 23 October 2025: "Update: Expanding to Pro and Max plans (Oct 23, 2025) Memory is
  now rolling out to Pro and Max plan users". Supported. (Editor's note on the page: "Mentions of
  Max in this post from before October 30, 2026 include what are now the Max and Ultra plans.")
- "Claude saves memory as a set of individual topics as you chat rather than summarising
  afterwards": NOT FOUND ON PAGE. This page says the opposite design of its day: "Claude uses a
  memory summary to capture all its memories in one place for you to view and edit." The topics
  sentence is on the help article (src-memory).

Chip, session-4 line 10597: "Memory came to Team and Enterprise on 11 September 2025 and to Pro and
Max on 23 October 2025. The app saves memory as a set of topics as you chat, on by default on
consumer plans." The sentence carries both chips (this key and src-memory), so the pair supports it.
CORRECT THE RECORD: move the "set of individual topics" claim out of this record's scope (it
belongs to src-memory). Confidence H: earned for the two dates.

## src-anthropic-agents

Read: the link (200, no redirect). Heading "Building effective agents" (the HTML title now reads
"Building effective AI agents"); "Published Dec 19, 2024"; "Team Engineering".

- Authors: the page says "Written by Erik S. and Barry Zhang." The surname "Schluntz" is NOT FOUND
  ON PAGE.
- "They are typically just LLMs using tools based on environmental feedback in a loop." Supported,
  verbatim.
- "The feedback loop is gather context, take action, verify work, repeat": NOT FOUND ON PAGE.
- "The API documentation names the pattern the agentic loop": NOT FOUND ON PAGE (the phrase
  "agentic loop" does not occur).

**CORRECT THE PAGE, session-4/index.html line 10609 (deck card), one chip only (this key):** "The
agent loop: LLMs using tools based on environmental feedback in a loop, Anthropic's words from
December 2024. Gather context, act with a tool, verify, repeat. The docs call it the agentic loop."
The first sentence is supported. "Gather context, act with a tool, verify, repeat" and "The docs
call it the agentic loop" are not on this page; they need the documentation page that says them as a
second chip, or to come off this chip.
CORRECT THE RECORD: the scope attributes both of those to this source; the author surname is not
verifiable from the page as now served. Confidence H: earned for the one quotation only.

## src-advisers-206-4-7

Tried: the link (`www.ecfr.gov`) and its API, refused on both fetchers; `law.cornell.edu` refused.
Read: `https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol5/xml/CFR-2025-title17-vol5-part275.xml`
(200), the annual edition revised as of 2025-04-01. Amendments after that date are not visible here.

Quoted in full: "§ 275.206(4)-7 Compliance procedures and practices. If you are an investment
adviser registered or required to be registered under section 203 of the Investment Advisers Act of
1940 (15 U.S.C. 80b-3), it shall be unlawful within the meaning of section 206 of the Act (15 U.S.C.
80b-6) for you to provide investment advice to clients unless you: (a) Policies and procedures.
Adopt and implement written policies and procedures reasonably designed to prevent violation, by you
and your supervised persons, of the Act and the rules that the Commission has adopted under the Act;
(b) Annual review. Review, no less frequently than annually, the adequacy of the policies and
procedures established pursuant to this section and the effectiveness of their implementation; and
(c) Chief compliance officer. Designate an individual (who is a supervised person) responsible for
administering the policies and procedures that you adopt under paragraph (a) of this section. [68 FR
74730, Dec. 24, 2003, as amended at 88 FR 63386, Sept. 14, 2023; 89 FR 91253, Nov. 19, 2024]"

- Record scope, last clause ("the AI-use policy and the record of its annual review are themselves
  required records"): not in this section. The records requirement is 275.204-2(a)(17): "(i) A
  copy of the investment adviser's policies and procedures formulated pursuant to § 275.206(4)-7(a)
  of this chapter that are in effect, or at any time within the past five years were in effect;
  (ii) Any records documenting the investment adviser's annual review of those policies and
  procedures conducted pursuant to § 275.206(4)-7(b) of this chapter". Neither section mentions AI.
  A small record correction: cite 204-2(a)(17) for that clause.

Chips, session-4 lines 4428 and 10756: "Advisers Act Rule 206(4)-7 requires written policies and
procedures and an annual review". Supported. "an AI-use policy that no rule names but examiners
expect" carries a second chip from another key; this rule indeed names no AI policy.
CONFIRMED from the official annual edition; the eCFR link itself UNREADABLE. Confidence M: earned.

## src-openai-retire-4o

Read: the link (200). Title "Retiring GPT-4o and other ChatGPT models". Date on page: "Updated: 3
days ago"; no publication date. The record's `published: 2026-01` is NOT FOUND ON PAGE.

- "GPT-4o and additional models were deprecated in ChatGPT on February 13, 2026. These models will
  continue to be available in the API." and "As of February 13, 2026, ChatGPT retired the following
  models: GPT-4o, GPT-4.1, GPT-4.1 mini, OpenAI o4-mini, GPT-5 (Instant and Thinking), as previously
  announced". Supported.
- "Conversations and projects are defaulted to their GPT-5.3 Instant and GPT-5.4 Thinking and Pro
  equivalents going forward." Supported ("moved to newer defaults").
- New on the page: "As of March 11, 2026, ChatGPT retired the following models: GPT-5.1 Instant,
  GPT-5.1 Thinking, GPT-5.1 Pro" and "After April 3, GPT-4o will be fully retired across all plans."
- "GPT-4 was removed from ChatGPT on 30 April 2025, replaced as the default by GPT-4o": NOT FOUND ON
  PAGE.

Chips: session-5 line 3216 is a source line only ("OpenAI, Retiring GPT-4o and other ChatGPT
models, as reported"). I found no body sentence in session-5 stating a ChatGPT retirement date, so
nothing on the page outruns the source; the generated footer (line 3920) repeats `used_for`, "the
ChatGPT retirements of GPT-4 and GPT-4o".
CORRECT THE RECORD: drop or separately source the GPT-4 / 30 April 2025 claim in `scope` and
`used_for`; replace the unsupported "2026-01". Confidence M: earned for the 13 February 2026
retirements only.

## src-cfp-psychology

Read: the link (200), and CFP Board's own
`https://www.cfp.net/-/media/files/cfp-board/cfp-certification/2021-practice-analysis/2021-principal-knowledge-topics.pdf`
(200, 7 pages).

The linked page is not a CFP Board news release. It is an "In the News" item: "CFP Board Adds
'Psychology Of Financial Planning' To Exam Requirements", "By Tracey Longo", "March 30, 2021",
"Financial Advisor", ending "READ MORE AT FINANCIAL ADVISOR". Its whole text:
"The Certified Financial Planner Board of Standards, Inc. (CFP Board) today announced it was
updating the "Principal Knowledge Topics" that CFP® certification applicants are tested on to
include a new category called "Psychology of Financial Planning." ... The new topic will be
integrated into the education requirements for CFP® certification and assessed on the CFP® exam
starting in March 2022".

On the linked page: the new category and March 2022 are supported. The 7% weight, "eighth principal
knowledge domain", the 2021 practice analysis and the topic list are NOT FOUND ON PAGE.

In the CFP Board PDF ("PUBLISHED MARCH 2021"): "The following Principal Knowledge Topics are based
on the results of CFP Board's 2021 Practice Analysis Study. The Principal Knowledge Domains will
serve as the blueprint for the March 2022 CFP® Certification Examination and subsequent
administrations of the exam." "H. Psychology of Financial Planning (7%)". "H.65 Client and planner
attitudes, values, biases; H.66 Behavioral finance; H.67 Sources of money conflict; H.68 Principles
of counseling; H.69 General principles of effective communication; H.70 Crisis events with severe
consequences". The domain is lettered H, the eighth of eight; the word "eighth" is not used.

Chips, session-5 line 3684 ("Counselling, values and biases are a tested domain of the CFP exam")
and line 8368 ("Psychology of Financial Planning is a principal knowledge domain, 7% of the exam
since 2022"): both are supported by the PDF, and neither by the page the record links.
CORRECT THE RECORD: author and publisher (Longo, T., Financial Advisor, as carried on cfp.net "In
the News"), and add or substitute the Principal Knowledge Topics PDF as the source of the 7%, the
practice analysis and the topic list. No page sentence needs to change once the record points at the
PDF. Confidence M: earned only with the PDF added (with it, H is supportable).

## src-investmentnews-t3-2026

Tried the link on both fetchers: host refused. UNREADABLE. Would verify: www.investmentnews.com
allowed, or a browser. Unverified this pass: author, 2026-03-11, "14 solutions", "first time", the
adoption-curve remark, AI as a supplement. The only served use is a source line (session-5 line
3737) and the footer.

## src-claude-code-host

Read: the link (200) and its Markdown twin `.../host-marketplace.md` (200). Title "Host and maintain
a marketplace". No date on the page (the record's `published: 2026` is not checkable).

- "You can host the marketplace on GitHub, on another git host, as a hosted `marketplace.json` URL,
  or in a directory on a shared filesystem."
- "Your changes reach users through background auto-update, once it's turned on for your
  marketplace, or when users update the plugin themselves. In both cases a user gets a new copy of
  a plugin only when its computed version changes".
- "Background auto-update is off for your marketplace by default, and `marketplace.json` has no
  field to turn it on. A user or an admin turns it on".
- "To release a new version to users, change the plugin's `version`. ... either increase `version`
  on each release or omit it".
- "Claude Code runs `git` on their machine with interactive prompts turned off and relies on
  whatever credentials that machine already holds. Claude Code has no git token of its own".

Chips, session-5 lines 3790 and 3903: source lines ("how an update reaches users"). Within the page.
CONFIRMED. Confidence H: earned.

## src-irs-590b

Read: the link (200). The page is now "Publication 590-B (2025), Distributions from Individual
Retirement Arrangements (IRAs)", "For use in preparing 2025 Returns".

- "If you are the owner of a traditional IRA, you must generally start receiving distributions from
  your IRA by April 1 of the year following the year in which you reach your applicable required
  beginning date."
- "Age 73 for tax years 2023 and later. If you reach age 72 after December 31, 2022, you must begin
  receiving required minimum distributions by April 1 of the year following the year you reach the
  age 73."
- The publication gives age 73 only; a search of the text finds no statement of an applicable age
  of 75.

Chips, session-2 line 1699 and cases/case-2.html line 1485: "D, timing. Each may take the first
distribution as late as 1 April of the following year: David by 1 April 2043 and Meg by 1 April
2044. IRS Publication 590-B". The 1 April rule is supported in the publication's words. The years
rest on the age of 75, which the same table row attributes to the 2024 final regulations (another
source) and not to this publication; the chip's label is "Publication 590-B" for the timing rule
only, so nothing outruns it.
CONFIRMED. Confidence M: earned.

## src-livebench

Read: the link (200; an 889-byte shell) and the script bundle it loads,
`https://livebench.ai/static/js/main.c4466d1c.js` (200).

- Title and meta description: "LiveBench 2.0 - A challenging, contamination-free long-horizon AI
  benchmark"; "Models do real work (decks, research reports, bug fixes, apps that run for hours)
  and we grade what they hand back." Supports the Session 1 sentence (line 2064); the page says
  "contamination-limited" where the site says "contamination-free", which is the more cautious
  wording.
- Last release on the earlier board: the bundle's v1 release list is
  `["2024-06-24","2024-07-26","2024-08-31","2024-11-25","2025-04-02","2025-04-25","2025-05-30","2025-11-25","2025-12-23","2026-01-08","2026-06-25"]`,
  each tagged `gen:"v1"`, and the footer link reads `href:"./#/release/2026-06-25"` with the label
  "LiveBench 1.0". Supports "LiveBench-2026-06-25 was the last question release read on the earlier
  board". The bundle writes the release id as "2026-06-25"; the "LiveBench-" prefix is the page's.
- The record's scope line "gave no release name to a plain fetch" can now be amended: the names are
  in the script bundle.

CONFIRMED. Confidence M: earned.

## src-iss-ai-policy

Tried the link on both fetchers: host refused. UNREADABLE. Would verify:
www.issmarketintelligence.com allowed, or a browser. Unverified this pass: the July 2025 date, 48%,
78%, 35%, n = 466, June 2025 fielding. The record itself says these came from search snippets.
Chip sentence, session-4 line 4874: "78% of RIAs say their firm has no written AI policy (35% at
regional, independent and bank firms), in an ISS survey of 466 advisers fielded in June 2025".

## src-claude-incognito

Read: the link (200), full article. Title "Use incognito chats".

- "Incognito chats are temporary conversations that aren't saved to your chat history or to
  Claude's memory."
- "Incognito chats are available to all Claude users (Free, Pro, Max, Ultra, Team, and Enterprise
  plans)."
- "Incognito chats are not used for training."
- "While incognito chats aren't saved to your chat history, they are retained for either 30 days
  (default), or longer in accordance with your organization's custom data retention setting
  (available for Enterprise plans)."
- "Claude won't pull information from incognito chats when searching previous conversations."
- "When starting a new chat with Claude outside of a project, you'll see a ghost icon in the upper
  right corner of your screen".
- "Incognito chats are included in organizational data exports available to account Owners."
- "Once closed, incognito chats cannot be reopened."
- "Incognito mode is currently only available for chats outside of projects".

Chips (5, session-0.1 lines 1703 to 1717): each sentence is within the quoted text.
CONFIRMED. Confidence H: earned.

## src-irs-guidance-primer

Read: the link (200), full page. Title on the page: "Understanding IRS guidance - A brief primer".
"Page Last Reviewed or Updated: 28-Feb-2026". No publication date, as the record says.

- "here's a brief look at seven of the most common forms of guidance."
- "A revenue ruling is an official interpretation by the IRS of the Internal Revenue Code, related
  statutes, tax treaties and regulations. ... Revenue rulings are published in the Internal Revenue
  Bulletin".
- "A revenue procedure is an official statement of a procedure ... It is also published in the
  Internal Revenue Bulletin."
- "A private letter ruling, or PLR, is a written statement issued to a taxpayer ... A PLR may not
  be relied on as p[recedent]".
- "A notice is a public pronouncement that may contain guidance that involves substantive
  interpretations of the Internal Revenue Code". "An announcement is a public pronouncement that has
  only immediate or short-term value."

Chips, session-1 lines 2347 and 2415: the reading card and the footer; no claim beyond the title.
CONFIRMED. Confidence M: earned; the primary has now been read in full on irs.gov (the record's
note says it was not reachable before), so H is supportable.
