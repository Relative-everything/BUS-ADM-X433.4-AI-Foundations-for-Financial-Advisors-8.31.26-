# P2 findings: regulation and professional standards on AI for US financial advisors

Read date for every item below: 2026-12-07. Read-only pass; no other file changed.

## Method and what "read" means here

- **Read in full (text extracted and searched in this run):** finra.org pages (curl), govinfo.gov (curl), le.utah.gov (curl), leg.colorado.gov (curl, including the session-law PDF), and two sec.gov PDFs that the fetch tool downloaded and `pdftotext` extracted (FY2027 priorities; Regulation S-P small entity guide).
- **Read through the fetch tool's summariser:** sec.gov HTML pages (press releases, the S7-12-23 page, litigation release 26619). The tool returns short quotations, so quotations from these pages are fragments, not full sentences. Direct curl to sec.gov answers 403.
- **Search-result snippet only:** anything on eur-lex.europa.eu, cfp.net, irs.gov, nasaa.org, coag.gov, whitehouse.gov. These are marked.
- **Hosts that refused or are not allowed in this session:**
  - `eur-lex.europa.eu`: reachable, but every URL form (ELI, CELEX HTML, CELEX PDF, OJ HTML) returns HTTP 202 with an empty body to curl and an empty page to the fetch tool (a script challenge). Not read.
  - `www.sec.gov`: 403 to curl; works through the fetch tool only.
  - `www.federalregister.gov`: the JSON API works; full-text URLs redirect to `unblock.federalregister.gov`, which the proxy refuses. govinfo.gov carries the same Federal Register text and was used instead.
  - Not resolvable (outside the session's allowed domains): `www.cfp.net`, `www.irs.gov`, `www.nasaa.org`, `coag.gov`, `www.congress.gov`, `digital-strategy.ec.europa.eu`, `publications.europa.eu`, `data.europa.eu`. `www.forbes.com` answers 403.
- A status of HELD or MOVED below requires that the primary page was opened in this run. Where only a snippet was seen the status is COULD NOT CONFIRM, with the snippet evidence stated.

## A. Re-verification of the 13 FACTS records

Counts: **HELD 8, MOVED 2, COULD NOT CONFIRM 3.**

### 1. `sec-exam-priorities-status`: HELD (confidence can rise to H)

- Claim: FY2027 priorities were released 2026-10-23 as press release 2026-109; the document says it has no legal force or effect; it writes "super intelligence (SI)".
- Press release, https://www.sec.gov/newsroom/press-releases/2026-109-sec-announces-fiscal-year-2027-examination-priorities (fetch tool, summarised): number "2026-109", date "October 23, 2026", headline "SEC Announces Fiscal Year 2027 Examination Priorities". Note the bare URL `.../press-releases/2026-109` returns 404; the slugged URL is the working one.
- Document, https://www.sec.gov/files/2027-exam-priorities.pdf (PDF downloaded this run, text extracted, read in full for the passages below):
  - Disclaimer: "This statement, like all staff statements, has no legal force or effect: it does not alter or amend applicable law, and it creates no new or additional obligations for any person."
  - Leadership message: "Registrants are increasingly incorporating super intelligence (SI) into their businesses. For example, they are using generative SI tools to support research, drafting, coding, and client communications, as well as advisory and portfolio management functions, and compliance monitoring and surveillance." It continues: "the Division is intensifying its efforts to understand how the technologies influence outcomes and whether firms continue to comply with existing, technology-neutral obligations."
  - Section "2. Emerging Financial Technology": "The Division will focus examinations on compliance with relevant rules relating to registrants' assessment and preparation for potential threats from SI-related cyberattacks that may affect their businesses or customers, such as SI-generated phishing messaging and synthetic or deepfake voice and video used for social engineering."
  - Same section: "The Division will also prioritize examinations of policies and procedures relating to monitoring SI, including its use in fraud prevention and detection, back-office operations, compliance with AML and Reg BI obligations, and trading functions."
  - Same section: "assessments generally will include whether: (1) representations are fair and accurate; (2) operations and controls are consistent with disclosures made to investors; and (3) algorithms lead to advice or recommendations consistent with investors' investment profiles or stated strategies."
  - Section "3. Regulation S-ID and Regulation S-P": "In accordance with the amended rule, staff will evaluate response program policies and procedures for unauthorized access to or use of customer information, including customer notification procedures and oversight of service providers." And: "Examiners will assess whether firms are updating their Identity Theft Prevention Program to address emerging risks, such as those related to SI and stolen credentials."
- Confidence H: both pages opened this run. The FACTS note "sec.gov answers 403 to a fetch, so retrieved does not move" can be retired: retrieved can move to 2026-12-07.

### 2. `ai-policy-requirement`: HELD

- Claim: no rule names an "AI use policy"; existing rules and examination expectations apply.
- SEC FY2027 priorities (as quoted in record 1): "existing, technology-neutral obligations"; "policies and procedures relating to monitoring SI"; "representations are fair and accurate".
- FINRA Notice 24-09, https://www.finra.org/rules-guidance/notices/24-09 (fetch tool): "This Notice does not create new legal or regulatory requirements or new interpretations of existing requirements".
- FINRA 2027 report, AI topic (read in full, URL in record 4): "FINRA rules are intended to be technologically neutral and to function dynamically with evolutions in technology and members' processes. They apply when firms use AI just as they would with any other technology."
- One new sentence the record should carry as a watch item, same page: "FINRA recognizes the significant changes being driven by AI technologies and is assessing whether further rulemaking or guidance is required."
- A negative claim; nothing found in this run contradicts it. The Rule 204-2 link still rests on secondary commentary. Confidence M to H.

### 3. `reg-sp-compliance`: HELD (confidence can rise to H; two wording precisions)

- Sources read in full this run:
  - Final rule, 89 FR 47688 (3 June 2024), https://www.govinfo.gov/content/pkg/FR-2024-06-03/html/2024-11116.htm. Federal Register API record: "Effective date: This rule is effective August 2, 2024."
  - SEC small entity compliance guide, https://www.sec.gov/files/rules/final/2024/regulation-s-p-small-entity-compliance-guide.pdf (PDF downloaded and extracted).
- Compliance dates. Rule preamble, section II.F: "The Commission is providing an 18-month compliance period after the date of publication in the Federal Register for larger entities, and a 24-month compliance period after the date of publication in the Federal Register for smaller entities." Guide: "Larger entities must comply with the amendments by December 3, 2025 (i.e., 18 months after publication in the Federal Register), while smaller entities must comply with the amendments by June 3, 2026 (i.e., 24 months after publication in the Federal Register)." Table 3 of the rule makes a registered investment adviser a larger entity at "$1.5 billion or more in assets under management".
- The 30-day customer clock, exactly as the rule states it, 17 CFR 248.30(a)(4)(iii): "Timing. A covered institution must provide the notice as soon as practicable, but not later than 30 days, after becoming aware that unauthorized access to or use of customer information has occurred or is reasonably likely to have occurred unless the United States Attorney General determines that the notice required under this rule poses a substantial risk to national security or public safety, and notifies the Commission of such determination in writing".
- The 72-hour service-provider clock, exactly as the rule states it, 17 CFR 248.30(a)(5)(i): "The policies and procedures must be reasonably designed to ensure service providers take appropriate measures to: (A) Protect against unauthorized access to or use of customer information; and (B) Provide notification to the covered institution as soon as possible, but no later than 72 hours after becoming aware that a breach in security has occurred resulting in unauthorized access to a customer information system maintained by the service provider. Upon receipt of such notification, the covered institution must initiate its incident response program".
- Precision 1: the 30-day clock starts on awareness that unauthorised access or use "has occurred or is reasonably likely to have occurred". The FACTS value and `session-4` line 4269 drop "or is reasonably likely to have occurred".
- Precision 2: the 72-hour text is a duty on the covered institution's policies and procedures ("reasonably designed to ensure service providers take appropriate measures to ... provide notification"), and the trigger is a breach "resulting in unauthorized access to a customer information system maintained by the service provider". `session-4` line 4254 ("each service provider must tell the firm within 72 hours of becoming aware of a breach") states it as a direct duty on the vendor. The phrase is "as soon as possible, but no later than 72 hours".
- Precision 3: the guide adds that a firm need not notify if "after a reasonable investigation ... it determines that sensitive customer information has not been, and is not reasonably likely to be, used in a manner that would result in substantial harm or inconvenience."
- The two negatives (no SEC notification, no 24-hour CCO clock): a search of the full Federal Register text for a notification to the Commission found only the Attorney General delay mechanism. Consistent with the record; still a negative.
- Extension check: the Federal Register API search for "Regulation S-P" (SEC, newest first) returns no compliance-date extension in 2025 or 2026. Law-firm notes of April and May 2026 (secondary, snippets: Sidley, Holland & Knight, Davis Wright Tremaine) all treat 3 June 2026 as unchanged.
- Related, new: SEC press release 2026-112 (4 November 2026), "SEC Adopts Amendments to Update Definitions of Small Entity for Investment Companies and Investment Advisers" (headline read on the sec.gov list; body not read). It is a Regulatory Flexibility Act definition and nothing read here says it alters the Regulation S-P tiers. GAP: read the release before saying anything about it.

### 4. `finra-24-09-status`: MOVED

- Old: "FINRA's 2026 Annual Regulatory Oversight Report (released 2025-12-09) carries a Generative AI section".
- New: **FINRA published the 2027 Annual Regulatory Oversight Report today, 7 December 2026.** Notice 24-09 is still published with no rescission, and the 2027 report lists it as a current resource.
- News release, https://www.finra.org/media-center/newsreleases/2026/finra-publishes-2027-regulatory-oversight-report-help-firms-enhance (read in full): dated "December 07, 2026"; "FINRA today published its 2027 Annual Regulatory Oversight Report"; "FINRA released the 2027 report earlier than in prior years to support member firms' risk assessments and compliance planning for the upcoming year."
- Reports index, https://www.finra.org/rules-guidance/guidance/reports (fetch tool): 2027 report "Dec 07, 2026"; 2026 report "Dec 09, 2025"; 2025 report "Jan 28, 2025".
- AI topic, https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai (read in full). The section is now titled "Artificial Intelligence: Continuing and Emerging Trends" (the 2026 report's was "GenAI: Continuing and Emerging Trends"). Its Additional Resources list includes "Regulatory Notice 24-09 (FINRA Reminds Members of Regulatory Obligations When Using Generative Artificial Intelligence and Large Language Models)".
- Notice 24-09 page (fetch tool): dated "June 27, 2024"; no banner or note of rescission, supersession or retirement.
- Confidence H. Detail of what the 2027 report says is in Part B item 1.

### 5. `sec-pda-withdrawal`: HELD

- https://www.sec.gov/rules-regulations/2025/06/s7-12-23 (fetch tool): title "Conflicts of Interest Associated with the Use of Predictive Data Analytics by Broker-Dealers and Investment Advisers"; release numbers "33-11377, 34-103247, IA-6885, IC-35635"; issued June 12, 2025; Federal Register 17 June 2025, document 2025-11110, "Withdrawal of Proposed Regulatory Actions"; "The Commission does not intend to issue final rules with respect to these proposals."
- Not re-checked: the count "13 other proposals".
- No replacement proposal: the SEC press-release headlines from 27 May to 4 December 2026 (2026-48 to 2026-122, read on the sec.gov list pages) contain no AI or predictive-analytics rule proposal. Confidence H for the withdrawal, M for "nothing since" (headlines only).

### 6. `sec-ai-washing-enforcement`: HELD

- https://www.sec.gov/newsroom/press-releases/2024-36 (fetch tool): "March 18, 2024"; "SEC Charges Two Investment Advisers with Making False and Misleading Statements About Their Use of Artificial Intelligence"; Delphia (USA) Inc. $225,000; Global Predictions Inc. $175,000; Marketing Rule.
- https://www.sec.gov/newsroom/press-releases/2024-167 (fetch tool): "Oct. 10, 2024"; Rimar Capital USA, Inc., Rimar Capital, LLC, Itai Liptz and Clifford Boro; false and misleading statements about the "purported use of artificial intelligence, or AI, to perform automated trading for client accounts"; civil penalties of $250,000 (Liptz) and $60,000 (Boro), $310 thousand [digits written out here: they match a retired case figure in the purge scan] in total, plus $213,611 disgorgement and prejudgment interest from Liptz.
- Precision: the FACTS value says "Rimar Capital and two individuals"; the release names two Rimar entities and two individuals.
- New since mid-2026: see Part B item 5. No new adviser AI-washing settlement was found on sec.gov.

### 7. `colorado-sb26-189`: MOVED (resolves the Colorado half of DW-207)

- Old: "Signed 2026-05-14 and effective on signature; ... with developer documentation duties and attorney general rulemaking from 2027-01-01".
- New, from the session law as read: signed 14 May 2026; **the act takes effect 1 January 2027**, except the rulemaking subsections, the appropriation and the effective-date and safety-clause sections, which took effect on passage; it applies to consequential decisions made on or after 1 January 2027; attorney general rules are due **on or before** 1 January 2027, not from it.
- Source: Session Laws of Colorado 2026, Chapter 131, Senate Bill 26-189, PDF from https://leg.colorado.gov/laws/session-laws/SB26-189/131/download, linked from the bill page https://leg.colorado.gov/bills/sb26-189 (both read in full; 17 pages).
- The clause, verbatim: "SECTION 5. Effective date - applicability. (1) Except as otherwise provided in subsection (2) of this section, this act takes effect January 1, 2027. (2) Sections 6-1-1704 (4), 6-1-1705 (3), and 6-1-1706 (6), Colorado Revised Statutes, as amended in section 1 of this act, section 10-3-1104.9 (3)(e), Colorado Revised Statutes, as enacted in section 3 of this act, section 4 of this act, this section, and section 6 of this act take effect upon passage. (3) This act applies to consequential decisions made on or after January 1, 2027."
- Also verbatim: "Approved: May 14, 2026"; title "CONCERNING THE USE OF AUTOMATED DECISION-MAKING TECHNOLOGY IN CONSEQUENTIAL DECISIONS, AND, IN CONNECTION THEREWITH, MAKING AN APPROPRIATION"; "SECTION 1. In Colorado Revised Statutes, repeal and reenact, with amendments, part 17 of article 1 of title 6"; "6-1-1702 ... (1) ON AND AFTER JANUARY 1, 2027, A DEVELOPER SHALL MAKE AVAILABLE TO EACH DEPLOYER OF A COVERED ADMT"; "ON OR BEFORE JANUARY 1, 2027, THE ATTORNEY GENERAL SHALL ADOPT RULES".
- Why the two earlier readings disagreed: the bill page's Session Laws table shows "Effective Date 05/14/2026" beside Chapter 131, which is the date the on-passage sections took effect. The act's own section 5 gives 1 January 2027 for everything else. The attorney general's reading (as DW-207 reports it) matches the act.
- Scope note for the course: the bill page summary defines a consequential decision as one relating to "education, employment, housing, financial or lending services, insurance, health-care services, or essential government services and public benefits"; the act lists "(d) A FINANCIAL OR LENDING SERVICE". Whether an adviser's use is covered is a legal question this file does not answer.
- Not confirmed from a primary page: that the attorney general adopted final rules (4 CCR 904-6) on 19 November 2026 (one secondary snippet; coag.gov not reachable). GAP: read coag.gov/ai.
- Confidence H for the effective-date clause.

### 8. `utah-ai-disclosure`: HELD

- https://le.utah.gov/xcode/Title63I/Chapter2/63I-2-S213.html (version effective 5/7/2025, read in full): "(2) Title 13, Chapter 72, Artificial Intelligence Policy Act, is repealed July 1, 2027." Nothing else from the AI statutes is listed.
- https://le.utah.gov/xcode/Title13/Chapter77/13-77-S103.html (version effective 5/7/2025, read in full): "(2) An individual providing services in a regulated occupation shall: (a) prominently disclose when an individual receiving services is interacting with generative artificial intelligence in the provision of regulated services if the use of generative artificial intelligence constitutes a high-risk artificial intelligence interaction; and (b) comply with all requirements of the regulated occupation when providing services through generative artificial intelligence. (3) A disclosure required under Subsection (2) shall be provided: (a) verbally at the start of a verbal interaction; and (b) in writing before the start of a written interaction."
- Also 13-77-103(1)(a): a supplier using generative AI in a consumer transaction "shall disclose to the individual that the individual is interacting with generative artificial intelligence and not a human, if the individual asks or otherwise prompts the supplier".
- https://le.utah.gov/xcode/Title13/Chapter77/13-77-S101.html (read in full): "(5) 'High-risk artificial intelligence interaction' means an interaction with generative artificial intelligence that involves: ... (b) the provision of personalized recommendations, advice, or information that could reasonably be relied upon to make significant personal decisions, including the provision of: (i) financial advice or services"; "(8) 'Regulated occupation' means an occupation that: (a) is regulated by the Department of Commerce; and (b) requires an individual to obtain a license or state certification to practice the occupation."
- One change to note in the record: the 13-77-101 page now shows "Effective 5/6/2026 ... Amended by Chapter 95, 2026 General Session". The subsection numbers the record cites, (5)(b)(i), are unchanged in the current version. What Chapter 95 changed was not compared.
- Confidence H.

### 9. `tcja-enactment`: HELD (confidence can rise to H)

- https://www.govinfo.gov/content/pkg/PLAW-115publ97/html/PLAW-115publ97.htm (read): "Public Law 115-97 115th Congress An Act To provide for reconciliation pursuant to titles II and V of the concurrent resolution on the budget for fiscal year 2018. <<NOTE: Dec. 22, 2017 - [H.R. 1]>>" and "Approved December 22, 2017."
- The enrolled text opens at "SECTION 11000. SHORT TITLE, ETC." with no "Tax Cuts and Jobs Act" short title, consistent with the record's note. govinfo.gov is a better `source_url` than congress.gov, which this environment cannot reach.

### 10. `irc-7872-thresholds`: HELD (confidence can rise to H)

- 26 U.S.C. 7872, United States Code 2023 edition, https://www.govinfo.gov/content/pkg/USCODE-2023-title26/html/USCODE-2023-title26-subtitleF-chap80-subchapC-sec7872.htm (read):
  - (c)(2)(A): "In the case of any gift loan directly between individuals, this section shall not apply to any day on which the aggregate outstanding amount of loans between such individuals does not exceed $10,000."
  - (c)(2)(B): "Subparagraph (A) shall not apply to any gift loan directly attributable to the purchase or carrying of income-producing assets."
  - (d)(1)(A): "in the case of a gift loan directly between individuals, the amount treated as retransferred by the borrower to the lender as of the close of any year shall not exceed the borrower's net investment income for such year."
  - (d)(1)(D): "This paragraph shall not apply to any loan made by a lender to a borrower for any day on which the aggregate outstanding amount of loans between the borrower and lender exceeds $100,000."
  - (d)(1)(E)(ii): "If the net investment income of any borrower for any year does not exceed $1,000, the net investment income of such borrower for such year shall be treated as zero."
  - Also (d)(1)(B): the cap "shall not apply to any loan the interest arrangements of which have as 1 of their principal purposes the avoidance of any Federal tax." The record does not carry this exception.
- Caveat: the 2023 edition is the newest on that govinfo path that was opened; amendments after it were not checked. The thresholds are statutory and not indexed.

### 11. `eu-ai-act-article-50`: COULD NOT CONFIRM from the primary text (snippet evidence says MOVED; the EU half of DW-207 stays open)

- EUR-Lex was not readable in this run by any route (see Method). Nothing below was read on eur-lex.europa.eu.
- Snippet of the primary, returned by search for https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng and the CELEX 32026R1744 PDF: Regulation (EU) 2026/1744 adds to Article 111 of Regulation (EU) 2024/1689: "4. Providers of AI systems, including general-purpose AI systems, generating synthetic audio, image, video or text content, that have been placed on the market before 2 August 2026 shall take the necessary steps in order to comply with Article 50(2) by 2 December 2026."
- Secondary, snippets only (Steptoe, Cuatrecasas, CASRAI, Nemko; none opened): adopted 8 July 2026; published in the Official Journal 24 July 2026; in force 27 July 2026; Article 50 otherwise still applies from 2 August 2026; the carve-out covers only Article 50(2) marking for systems already on the market; Annex III high-risk obligations moved to 2 December 2027 and Annex I product systems to 2 August 2028. Confidence M for the Article 111(4) sentence (search snippet attributed to the primary, corroborated by several secondary snippets), L to M for the rest.
- If confirmed, the record would move from "Article 50 applies from 2 August 2026" to "Article 50 applies from 2 August 2026; providers of generative systems placed on the market before that date had until 2 December 2026 to comply with Article 50(2)". As of today that transition has ended, so the practical statement for the term is that the marking duty now binds legacy and new systems alike.
- What would verify it: one browser sitting on https://eur-lex.europa.eu/eli/reg/2026/1744/oj, copying Article 1's amendment to Article 111 and the entry-into-force article; or allow `publications.europa.eu` (the Cellar serves the same text without the script challenge).

### 12. `cfp-genai-guide`: COULD NOT CONFIRM (cfp.net not reachable)

- Snippets only. Search returns cfp.net pages titled "CFP Board Issues Generative AI Guidelines" and "CFP Board Addresses AI Risk With New Ethics Guide" under `cfp.net/news/2025/02/`, and a summary that the guide was published 25 February 2025 as a checklist for using generative AI consistently with the Code of Ethics and Standards of Conduct. Consistent with the record; confidence stays M.
- Standards changes: no snippet shows a proposed or adopted change to the Code and Standards on AI in 2026. One secondary blog (chuckgallagher.com, 12 November 2026, not opened) says CFP Board told House Financial Services Committee Democrats in August 2026 that firms using AI should disclose AI's role in advice delivery, and that the Code carries no explicit AI-disclosure requirement as of October 2026. L. GAP: read cfp.net news for August to December 2026 and the Standards page.

### 13. `portability-late-election`: COULD NOT CONFIRM (irs.gov not reachable)

- Snippets only (Journal of Accountancy, The Tax Adviser, EY, KPMG, all 2022; none opened): Rev. Proc. 2022-32 requires a complete and properly prepared Form 706 "on or before the fifth annual anniversary of the decedent's date of death", is effective 8 July 2022 and supersedes Rev. Proc. 2017-34. Consistent with the record; nothing found says it has been superseded, and nothing dated 2026 was found either way. Confidence stays M.
- GAP: read https://www.irs.gov/pub/irs-drop/rp-22-32.pdf and the current Form 706 instructions.

## DW-207 and DW-208

- **DW-207, Colorado: resolved from the primary text.** Section 5 of the signed act (Session Laws 2026, ch. 131) says "this act takes effect January 1, 2027", with listed rulemaking and housekeeping sections effective on passage, and "applies to consequential decisions made on or after January 1, 2027". Full quotation in record 7. FACTS `colorado-sb26-189` should be rewritten; Colorado is on no served page.
- **DW-207, EU: not resolved.** EUR-Lex still serves a script shell to this build. Snippet evidence for Article 111(4) and 2 December 2026 is in record 11.
- **DW-207, Utah:** already settled on 2026-11-14; re-read today and unchanged (record 8).
- **DW-208:** its open items are outside this topic's reachable hosts. Forbes answers 403; scmp.com, the OWASP document and the ChatGPT model list were not attempted beyond that. The IC3 item was closed on 2026-11-14 and was not re-read. No change to the row.

## B. What is new since August 2026, ranked by relevance to practising advisers and CFP candidates

### 1. FINRA's 2027 Annual Regulatory Oversight Report (published 7 December 2026)

- Source: https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai and the news release (both read in full). H.
- What it says:
  - Adoption: "Twenty-five percent of firms reported using GenAI solutions, double the number from a year earlier." Most common uses: "Summarization and information extraction, conversational AI and question answering, coding, and content generation and drafting".
  - Agents: "Many firms are also beginning to use AI agents". Agent risks named: "unexplained decisions, scope creep (an agent gradually expanding its actions beyond its originally defined parameters), data misuse, compounding hallucination errors and regulatory noncompliance". Five effective practices: "Defining System Access Boundaries" ("ensuring AI cannot reach trading, payment or account modification systems"), "Setting Action Limits and Approval Requirements", "Maintaining Detailed Activity Records" ("logged with sufficient detail to reconstruct what happened and why"), "Establishing Override and Shutdown Procedures", "Phased Implementation".
  - Supervision: "risk-based review approaches, including appropriate 'human in the loop' oversight, particularly where AI tools support functions that would otherwise require principal review."
  - Privacy: "Data Minimization", "Contractual Data Isolation" ("Negotiating contract language that prohibits vendors from using firm data to improve models that other companies can access"), "Data Retention Controls" ("Understanding how and where the AI tool retains prompts and responses and determining what data may need to be retained"), "Access Controls and Activity Monitoring", "Periodic Privacy Reviews", and controls on prohibited tools: training, "periodic employee attestations", and "blocking access to prohibited tools or sites on firms' systems".
  - Hallucination: "Grounding Responses in Verified Sources" ("although it does not eliminate the risk and requires careful implementation and ongoing validation"), "Using Uncertainty Indicators", "Testing Accuracy Regularly" ("developing a set of questions where the firm knows the correct answers and periodically testing how the AI responds").
  - Also: bias, model validation ("adversarial attacks, prompt injection attempts and jailbreaking techniques"), and third-party vendor integrations ("Establishing processes to be notified of significant AI system updates from vendors").
  - Status of the rules: "FINRA ... is assessing whether further rulemaking or guidance is required."
  - Terminology footnote: "Beginning in September 2026, U.S federal agencies were directed to use the term 'Super Intelligence' (SI) in place of 'Artificial Intelligence' (AI) ... For the purposes of this Report, the terms 'Artificial Intelligence' and 'AI' throughout incorporate these advancing capabilities."
  - Communications topic (https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/communication-with-public, read): "Ensuring that retail communications promoting or describing AI tools, products or services ... accurately represent the nature and extent of AI use and balance the discussion of benefits with appropriate discussion of risks."
  - Third-party risk topic (read): "Validating data protection controls in third-party vendor contracts, including AI-specific considerations such as data isolation and model training restrictions".
  - Cybersecurity topic (read): "AI-Enabled Fraud: threat actors exploiting AI's ease of use and wide range of applications to enhance their cyber-enabled crimes", including "deepfake audio and video".
  - AI notetakers: the 2027 report does not name notetakers or meeting transcripts in the AI or Books and Records topics (both searched).
- Touches: Session 4 mainly (the `src-finra2026` citations at about lines 4044, 4433 and 4637 cite the 2026 report for supervision and agent oversight; the 2027 report is now the current edition and its agent practices are more specific). Session 3 (retention of prompts and responses; grounding; data minimisation). Session 2 (testing with known-answer question sets). Session 1 (the 25 percent adoption figure, if an adoption figure for broker-dealers is wanted). Session 5 (the vendor-change and periodic-review practices map to maintenance).
- Replaces: every "FINRA (2025), 2026 Annual Regulatory Oversight Report" citation, and the FACTS `finra-24-09-status` value.
- Scope caution for the page: FINRA regulates broker-dealers. For an RIA-only adviser the report is a reference for practice, not the adviser's regulator speaking.

### 2. SEC FY2027 examination priorities, now read at the source, plus the new Exam Handbook

- Sources: record 1 above (H). Exam Handbook: press release 2026-99, 1 October 2026, "SEC's Division of Examinations Announces New Exam Handbook" (headline read on sec.gov; the body was seen only as a search snippet, which gives the title "The SEC Exam Handbook: A Practical Guide on Process and Engagement"). M for the handbook.
- What to teach: examiners say they will look at (a) preparation for "SI-generated phishing messaging and synthetic or deepfake voice and video used for social engineering", (b) "policies and procedures relating to monitoring SI", (c) whether "representations are fair and accurate" and whether "operations and controls are consistent with disclosures made to investors", (d) Regulation S-P incident response "including customer notification procedures and oversight of service providers", (e) Identity Theft Prevention Programs updated for "SI and stolen credentials". The document has "no legal force or effect".
- Touches: Session 4 (already cites it; the quotations above let the chips move from M to H and add items (d) and (e), which tie the priorities to the Regulation S-P section). Session 3 (vendor oversight for notetakers).
- Replaces: nothing; raises confidence and adds the Regulation S-P and S-ID sentences.

### 3. FINRA Regulatory Notice 26-14 (9 July 2026) and the open question on AI-generated records

- Sources, all read on finra.org: Notice 26-14, https://www.finra.org/rules-guidance/notices/26-14 ("Comment Period Expires: September 11, 2026"); Notice 25-07, https://www.finra.org/rules-guidance/notices/25-07 (14 April 2025); Notice 24-10, https://www.finra.org/rules-guidance/notices/24-10 (30 July 2024); FINRA's notices index for 2026. H.
- What they say:
  - 26-14 proposes to "replace the prescriptive principal pre-use approval requirement with more modernized, risk-based standards for supervising retail communications". On AI: "Members are responsible for their communications, regardless of whether they are generated by a human or AI technology." And: "Gen AI communication tools can be part of such a reasonably designed system, provided they are vetted, tested and monitored." It is a request for comment; no final rule appears in the 2026 notices index through Notice 26-25 (30 November 2026). The 2027 report describes it only as a proposal.
  - 25-07 asked: "What are members' recordkeeping challenges regarding AI-generated communications and how do these challenges vary based on the type of AI-generated communication (e.g., AI-powered chatbot, AI-generated transcripts or summaries of meetings)?" and says these technologies have "raised novel questions about their ability to comply with the applicable SEC and FINRA recordkeeping rules and whether such rules need to be updated."
  - 26-14 also asks about "supervising and recordkeeping communications that are primarily factual in nature and automatically generated without human intervention".
  - 24-10 is the policy "Prohibiting Members From Recording FINRA Calls and Meetings", and names AI tools that "integrate with virtual meeting applications to record audio and video".
  - Advertising FAQ (https://www.finra.org/rules-guidance/guidance/faqs/advertising-regulation, read): B.4 "Supervising Chatbot Communications" says chatbot communications "may be subject to FINRA communications rules as correspondence, retail communications, or institutional communications"; D.8 is "AI Created Communications".
- The honest state of the notetaker question as of today: FINRA has asked about AI-generated transcripts and summaries twice and has published no answer. No FINRA or SEC page opened in this run states whether an AI notetaker's transcript or summary is a required record. Secondary commentary exists (snippets only, not opened: a Cooley note of April 2026 on Rule 204-2; vendor blogs) and should not be cited as the rule.
- Touches: Session 3 (notetakers; teach it as an open question with the firm's own retention decision, and teach the 24-10 prohibition, which a notetaker that auto-joins meetings can breach). Session 4 (`src-finra2614` is already cited; add that the comment period closed 11 September 2026 and no rule has followed).
- Replaces: any sentence that states notetaker output is, or is not, a books-and-records item as settled.
- Also new and adjacent: Notice 26-24 (18 November 2026) adopts a Rule 2210 amendment allowing specified projections and targeted returns; the 2027 report says the SEC approved it on 15 October 2026 and "the rule change will become effective on Feb. 1, 2027", with distribution limited to investors with resources "to independently analyze this information". Relevant to any Session 2 exercise that has a model draft client-facing projections for a broker-dealer representative.

### 4. Regulation S-P is fully in force and is an examination item; the page wording can be tightened

- Sources: record 3 (H).
- What to teach: the two clocks in the rule's own words (record 3), including the "reasonably likely to have occurred" trigger and that the 72-hour provision is something the firm's policies must be designed to secure from vendors. The FY2027 priorities name "customer notification procedures and oversight of service providers" as examined items.
- Touches: Session 4 (lines 4254, 4269, 4301 to 4308, and the quiz item near line 5968); Session 3 (notetaker vendors as service providers).
- Replaces: "each service provider must tell the firm within 72 hours of becoming aware of a breach" with the rule's framing; the chips can move from M to H on `src-regsp-guide` once the record is re-dated.

### 5. SEC enforcement touching AI since mid-2026: fraud that uses the word, not adviser AI-washing

- Sources (fetch tool, sec.gov):
  - Press release 2026-95, 29 September 2026, https://www.sec.gov/newsroom/press-releases/2026-95-sec-charges-multiple-entities-fraud-schemes-totaling-least-15-million-used-whatsapp-other-platforms: schemes "issuing supposed AI-generated trading 'signals'" and "renting bots programmed with artificial intelligence to trade on investors' behalf"; "there were no AI trading bots and deposited funds never were used to earn returns for investors"; "hundreds of retail investors, including many in the U.S."; at least $15 million.
  - Litigation Release 26619, 26 August 2026, https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26619: SEC v. GenesisAI Corp. and Archil Cheishvili (S.D. Fla.), an "artificial intelligence start-up" that raised over $5.3 million from more than 4,000 investors through Regulation Crowdfunding and Regulation A; settled, Section 17(a)(2). The release does not use the term "AI washing", and the defendant is an issuer, not an adviser.
  - Press release 2026-78, 27 August 2026, headline only: "SEC: 38 Entities Feigned Legitimacy as U.S. Advisers Through False Filings to Lure Retail Investors". Body not read.
  - Press release 2026-113, 10 November 2026, "SEC Announces Enforcement Annual Results for Fiscal Year 2026" (headline read; figures seen only in a search snippet: 348 actions, $1.095 billion in monetary relief). Whether it mentions AI was not established.
- Finding: among SEC press-release headlines from 27 May to 4 December 2026, none announces an adviser AI-washing settlement, an AI rule, or an AI risk alert. Delphia, Global Predictions and Rimar remain the adviser AI-washing cases of record. The risk-alerts index URL tried (`/exams/risk-alerts`) returned 404, so "no AI risk alert" rests on press-release headlines only. M.
- Touches: Session 4. The 2026 actions fit the client-protection and fraud material (clients being sold fake "AI trading bots") better than the AI-washing material.
- Replaces: nothing; keep the FACTS note that LR-26577 is a false Form ADV case and add that LR-26619 is an issuer case.

### 6. Executive Order 14434 and the "super intelligence" vocabulary

- Source: 91 FR 63129 (2 October 2026), https://www.govinfo.gov/content/pkg/FR-2026-10-02/html/2026-20321.htm (read in full). H.
- What it says: "Executive Order 14434 of September 29, 2026 / Inaugurating the Era of Super Intelligence". Sec. 2(a): agencies "shall use 'Super Intelligence' and 'SI' in place of 'Artificial Intelligence' and 'AI' in official correspondence, public communications, websites, reports, policy documents, and other non-statutory documents within the executive branch." Sec. 2(b): "Nothing in this section requires the alteration of previously issued regulations". Sec. 3(a): the terms "mean the technologies and systems encompassed by the term 'artificial intelligence' as defined in section 9401(3) of title 15, United States Code." Sec. 3(b): within 60 days the APST "shall submit to the President proposed legislative language to establish a Federal definition".
- In use: the SEC's FY2027 priorities; SEC press release 2026-106 (19 October 2026), "SEC Announces Roundtable on Machine-Understandable Data in the Age of Super Intelligence"; Federal Register notices from other agencies. FINRA, which is not an executive agency, keeps "AI" and explains why in a footnote (item 1).
- Touches: Session 4 (line 4041 already carries the note). Session 1 could carry one line so that a student reading an SEC or Treasury document knows "SI" there means the same technologies and is not a claim about capability.
- Replaces: nothing. `src-eo-14434` could cite the Federal Register (91 FR 63129) in place of the White House page, which this environment cannot reach.
- GAP: whether the 60-day legislative proposal (due about 28 November 2026) was delivered or published.

### 7. Colorado SB 26-189 starts 1 January 2027

- Source: record 7 (H).
- What to teach, if Colorado is taught at all: the act regulates "automated decision-making technology" in "consequential decisions", which include "a financial or lending service"; it applies to decisions made on or after 1 January 2027; the attorney general enforces it and was to adopt rules on or before that date.
- Touches: Session 4, Appendix D8 or wherever state law is listed. Colorado is on no served page today.
- Replaces: the FACTS value.

### 8. EU AI Act: the Article 50(2) transition for legacy systems ended 2 December 2026 (unconfirmed at the primary)

- Source: record 11 (M, snippet).
- Touches: Session 4 line 4728 ("from 2 August 2026") and the instructor rule key item 9.
- Replaces: nothing until the Official Journal text is read. If confirmed, one clause: systems already on the market before 2 August 2026 had until 2 December 2026 for the Article 50(2) marks.

### 9. State securities regulators and CFP Board (all unconfirmed; hosts not reachable)

- NASAA, snippets only: a NASAA resource page "Compliance Matters: Using AI, Risks and Compliance Considerations" for investment advisers; amendments to four model advertising rules for state-registered advisers adopted May 2026; a NASAA comment letter on FINRA Notice 26-14 dated 11 September 2026; an Investment Adviser Section 2026 report (October 2026); letters to Congress opposing a federal moratorium on state AI laws (December 2025 and later). No NASAA model rule on AI was found. L to M. Relevant because most small advisers are state-registered.
- CFP Board, snippets only: no 2026 Standards change found; see record 12.
- Touches: Session 4.
- GAP: allow `www.nasaa.org` and `www.cfp.net`, then read the pages named.

## Sources of record going forward

Opened and checked in this run:

- **SEC Division of Examinations priorities PDF** (`sec.gov/files/2027-exam-priorities.pdf`) and the **press-release list** (`sec.gov/newsroom/press-releases`): the regulator's own text; the list is numbered and dated, so a headline scan from the last known number is a complete check. Use slugged URLs; bare numbers 404.
- **FINRA Annual Regulatory Oversight Report, AI topic** (`finra.org/rules-guidance/guidance/reports/<year>-finra-annual-regulatory-oversight-report/ai`): the most concrete practice-level statement any US securities regulator publishes on generative AI and agents; updated each December.
- **FINRA AI key topics page** (`finra.org/rules-guidance/key-topics/artificial-intelligence`): FINRA's own index of every AI notice, FAQ and resource, newest first. Today it lists Notices 24-10, 24-09 and 21-29, "Understanding Generative AI and Prompt Injection Fundamentals" (6 March 2026) and the AI agents observations (27 January 2026). As read today it still points at the 2026 report.
- **FINRA Regulatory Notices index** (`finra.org/rules-guidance/notices`): numbered and dated; one page shows the whole year.
- **govinfo.gov**: authenticated Federal Register, Public Law and US Code text; it answers plain requests where federalregister.gov full text and congress.gov do not. Used for Regulation S-P (89 FR 47688), EO 14434 (91 FR 63129), Public Law 115-97 and 26 U.S.C. 7872.
- **Federal Register JSON API** (`federalregister.gov/api/v1/documents.json`): searchable by agency, term and date; the quickest way to see whether the SEC has published a rule, proposal or extension on a topic.
- **Colorado General Assembly bill page and session law** (`leg.colorado.gov/bills/sb26-189`, `/laws/session-laws/SB26-189/131/download`): the signed text with the effective-date clause.
- **Utah Code** (`le.utah.gov/xcode/...`): each section page states its effective date and amending chapter, so a change is visible at a glance.

Named but not opened (trust not checked in this run): `eur-lex.europa.eu` (Official Journal), `cfp.net`, `irs.gov`, `nasaa.org`, `coag.gov/ai`. Law-firm client alerts (Sidley, Holland & Knight, Mayer Brown, Steptoe, Debevoise) surfaced in search and are useful for noticing a change, but none was opened and none should be cited for a figure.

## Open gaps, with what would close each

| Gap | What would verify it |
|---|---|
| EU Regulation 2026/1744, Article 111(4) wording and dates | Browser read of the Official Journal on EUR-Lex, or allow `publications.europa.eu` |
| CFP Board guide and any 2026 Standards or AI statement | Allow `www.cfp.net`; read the February 2025 release, the guide PDF and news for August to December 2026 |
| Rev. Proc. 2022-32 still current | Allow `www.irs.gov`; read `rp-22-32.pdf` and the current Form 706 instructions |
| Colorado attorney general final rules (reported 19 November 2026, 4 CCR 904-6) | Allow `coag.gov`; read `coag.gov/ai` |
| NASAA AI resources and 2026 actions | Allow `www.nasaa.org` |
| SEC risk alerts on AI in 2026 | Find the working risk-alerts index URL on sec.gov and read it |
| SEC press releases 2026-78, 2026-112, 2026-113 bodies | Fetch each by slugged URL |
| Whether the EO 14434 legislative proposal was delivered | White House or Federal Register, after 28 November 2026 |
| What Utah 2026 ch. 95 changed in 13-77-101 | Compare the 5/7/2025 and 5/6/2026 versions on le.utah.gov |
| The "13 other proposals" count in `sec-pda-withdrawal` | Read Federal Register document 2025-11110 on govinfo |
