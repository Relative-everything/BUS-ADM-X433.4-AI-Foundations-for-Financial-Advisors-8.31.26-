# Source verification queue

**Generated from `SOURCES.md` by `scripts/build-bibliography.mjs`. Do not edit:
the next run overwrites it.**

This is the instructor's work list, in the order the work is worth doing. A
source **76 claims rest on** is worth verifying before one that carries
none, so the ordering is **reference count, descending**.

## The two dates, and why only one of them is yours

| Field | What it asserts | Who may move it |
|---|---|---|
| `last_verified` | **You read the source** and confirmed this repository's claims about it are still accurate. A human attestation. | **You, and nothing else.** No generator, no re-pull, no agent, no automated process. `scripts/attest-verified.mjs` is the only writer and it refuses unless it is talking to an interactive terminal. |
| `last_retrieved` | A machine fetched the source. Records **when**, and never that anything is accurate. | Any re-pull. This is what *"update all live data points"* advances. |

**EMPTY is the honest value for `last_verified`.** It is not a backlog of
missing data; it is the measurement. A populated `last_verified` asserts that a
human read the source, and asserting that without evidence is the failure the
never-fabricate rule exists to prevent.

## Totals

| | |
|---|---|
| Source records | **207** |
| `last_verified` **EMPTY** | **203** |
| `last_verified` populated | 1 |
| `last_verified` *not applicable* (synthetic or fabricated) | 3 |
| References standing behind an EMPTY `last_verified` | **690** of 797 |
| Moving targets | 96 |
| Lock | notarised, digest `5cffde121900ce8b` |


## Already attested

Each one cites the evidence in the repository that records the confirmation.

- **`src-wolfram`** — 2026-08-23. EDITORIAL.md, "Seventeen names. Instructor-verified." — the locked 17 section names of this essay, entered 2026-08-23 in commit bd8f458 and enforced by A11. Enumerating the seventeen section names requires having opened the essay.


---

## The queue

| # | Key | Title | `last_verified` | `last_retrieved` | Refs | Moving | Depends on it |
|---|---|---|---|---|---|---|---|
| 1 | `src-clients` | The clients in these lessons | *n/a* | *n/a* | 76 | no | S1 `#sCase` · S2 `#s6b` · S2 `#sZ` · S2 `#sDel` · S3 `#sCase` · S3 `#s2` · S3 `#s4`×2 · S3 `#sRag` · S3 `#s6` · S3 `#sPrep`×2 · S3 `#s7`×2 · S3 `#s9` · S3 `#s10`×2 · S3 `#sChk` · S3 `#sOff`×2 · S3 `#s12` · S3 `#s13` · S3 `#s16` · S4 `#s0` · S4 `#sCase` · S4 `#s1`×2 · S4 `#sAnon`×2 · S4 `#s3` · S4 `#s4` · S4 `#sRSP`×2 · S4 `#s7` · S4 `#s6` · S4 `#sWS` · S4 `#sAud` · S4 `#sW1` · S4 `#sW2` · S4 `#s5`×2 · S4 `#sDF` · S4 `#sD` · S4 `#s9` · S4 `#sCR`×5 · S5 `#s0` · S5 `#sCase` · S5 `#s1`×3 · S5 `#sE3` · S5 `#sE4`×2 · S5 `#s2`×3 · S5 `#s3`×2 · S5 `#s4` · S5 `#sE2`×2 · S5 `#sE6`×3 · S5 `#sE1` · S5 `#s5` · S5 `#s7` · S5 `#s6` · S5 `#sLib`×2 · S5 `#sE5`×2 |
| 2 | `src-anthropic-deprecations` | Model deprecations | **EMPTY** | 2026-12-25 | 32 | yes | S0.1 `#s0` · S1 `#s1`×2 · S1 `#s8`×3 · S1 `#s10` · S2 `#s0` · S2 `#s3`×3 · S4 `#sWS` · S4 `#sCR` · S5 `#sCase`×3 · S5 `#s1`×5 · S5 `#sE2`×2 · S5 `#sE6`×4 · S5 `#sE5`×5 |
| 3 | `src-wolfram` | What is ChatGPT doing … and why does it work? | **2026-08-23** | 2026-12-07 | 31 | no | S0.1 `#s11` · S1 `#s2` · S1 `#s3`×3 · S1 `#s5` · S1 `#s4` · S1 `#s15` · S2 `#s0` · S2 `#s1`×2 · S2 `#s2`×2 · S2 `#s3`×2 · S2 `#s4`×2 · S2 `#s12` · S2 `#apx` · S3 `#s2`×4 · S3 `#s7`×2 · S3 `#s16` · S4 `#sWS` · S4 `#s9` · S4 `#sCR` · S5 `#sE3`×2 |
| 4 | `src-regsp` | Regulation S-P: Privacy of consumer financial information and safeguarding customer information, 2024 amendments | **EMPTY** | 2026-12-08 | 25 | no | S1 `#s1` · S1 `#s13` · S3 `#sPol`×2 · S4 `#s0` · S4 `#s1`×3 · S4 `#s4`×2 · S4 `#sRSP`×4 · S4 `#s9`×2 · S4 `#sCR`×8 · S5 `#s6` |
| 5 | `src-anthropic-terms` | Consumer Terms of Service, Commercial Terms of Service and Privacy Policy | **EMPTY** | 2026-10-27 | 19 | yes | S0.1 `#s0` · S1 `#s9` · S4 `#(footer)` · S4 `#s3`×6 · S4 `#s4`×2 · S4 `#sCR`×7 · S5 `#s6` |
| 6 | `src-pricing` | Pricing | **EMPTY** | 2026-12-07 | 19 | yes | S1 `#s5`×2 · S1 `#s10`×2 · S1 `#s11`×3 · S1 `#apx`×4 · S2 `#s5`×2 · S4 `#s3` · S4 `#sCR`×5 |
| 7 | `src-claude-marks` | How Claude marks AI-generated content | **EMPTY** | 2026-12-07 | 18 | yes | S4 `#sW1`×6 · S4 `#sW2`×6 · S4 `#sCR`×6 |
| 8 | `src-claude-pricing` | Plans and pricing | **EMPTY** | 2026-12-07 | 17 | yes | S0.1 `#s0`×7 · S1 `#s10` · S1 `#s11` · S1 `#s14b` · S4 `#(footer)` · S4 `#s3`×4 · S4 `#sCR`×2 |
| 9 | `src-context-windows` | Context windows | **EMPTY** | 2026-12-25 | 15 | yes | S0.1 `#s1`×3 · S0.1 `#s10` · S1 `#s1`×2 · S1 `#s5`×3 · S2 `#s3` · S3 `#s1` · S3 `#sRag`×2 · S4 `#sWS` · S4 `#sCR` |
| 10 | `src-finra2027` | 2027 FINRA Annual Regulatory Oversight Report: Artificial Intelligence, continuing and emerging trends | **EMPTY** | 2026-12-07 | 15 | no | S1 `#s14`×2 · S1 `#apx` · S3 `#sPol`×2 · S4 `#s1` · S4 `#s7`×2 · S4 `#sAud`×2 · S4 `#s5`×2 · S4 `#s9` · S4 `#sCR`×2 |
| 11 | `src-memory` | Use Claude's chat search and memory to build on previous context | **EMPTY** | 2026-12-08 | 15 | yes | S0.1 `#s1`×2 · S0.1 `#s7`×2 · S0.1 `#s8`×5 · S0.1 `#s11` · S1 `#s1` · S2 `#s3` · S4 `#sCR` · S5 `#sE6`×2 |
| 12 | `src-secpri` | Examination priorities: Fiscal year 2027, §VII | **EMPTY** | 2026-12-07 | 15 | no | S1 `#s13` · S3 `#sPol` · S3 `#s16` · S4 `#s1`×3 · S4 `#s7` · S4 `#sAud`×2 · S4 `#sDF` · S4 `#s9`×2 · S4 `#sCR`×3 |
| 13 | `src-magesh` | Hallucination-free? Assessing the reliability of leading AI legal research tools | **EMPTY** | **none** | 14 | no | S2 `#s10`×2 · S3 `#s1` · S3 `#s6`×3 · S3 `#s15` · S3 `#s16`×2 · S4 `#s6`×3 · S4 `#sCR` · S5 `#sE3` |
| 14 | `src-anthropic-dpa` | Data Processing Addendum | **EMPTY** | 2026-12-25 | 11 | yes | S4 `#s3`×2 · S4 `#s4`×2 · S4 `#sCR`×7 |
| 15 | `src-regsp-guide` | Enhancements to Regulation S-P: A Small Entity Compliance Guide | **EMPTY** | 2026-12-07 | 11 | no | S3 `#sPol`×2 · S4 `#s1` · S4 `#s4`×2 · S4 `#sRSP`×3 · S4 `#sCR`×3 |
| 16 | `src-personalization` | Understanding Claude's personalization features | **EMPTY** | 2026-10-27 | 10 | yes | S0.1 `#s1`×2 · S0.1 `#s2`×2 · S0.1 `#s3` · S0.1 `#s11` · S1 `#s1` · S1 `#s14b`×2 · S2 `#s3` |
| 17 | `src-claude-incognito` | Use incognito chats | **EMPTY** | 2026-10-27 | 9 | yes | S0.1 `#s7`×6 · S0.1 `#s8`×2 · S1 `#s1` |
| 18 | `src-claude-retention` | How long do you store my data? | **EMPTY** | 2026-12-25 | 9 | yes | S0.1 `#s0` · S0.1 `#s8` · S0.1 `#s11` · S4 `#s3`×3 · S4 `#sCR`×3 |
| 19 | `src-effort` | Change the model, effort, and thinking settings | **EMPTY** | 2026-10-27 | 9 | yes | S0.1 `#s1` · S0.1 `#s10` · S1 `#s1` · S1 `#s12`×2 · S1 `#s14b` · S4 `#sWS` · S4 `#sCR`×2 |
| 20 | `src-lee-cognitive` | The impact of generative AI on critical thinking: Self-reported reductions in cognitive effort and confidence effects from a survey of knowledge workers | **EMPTY** | 2026-12-07 | 9 | no | S3 `#s15` · S4 `#s9` · S5 `#s5`×4 · S5 `#sE5`×3 |
| 21 | `src-anthropic-retention` | API and data retention | **EMPTY** | 2026-12-07 | 8 | yes | S1 `#s9` · S4 `#(footer)` · S4 `#s3`×2 · S4 `#s4` · S4 `#sCR`×3 |
| 22 | `src-finra2409` | Regulatory Notice 24-09 | **EMPTY** | 2026-12-07 | 8 | no | S1 `#s14`×2 · S1 `#s14c` · S4 `#s1`×2 · S4 `#s7` · S4 `#sCR`×2 |
| 23 | `src-aa-leaderboard` | Language model leaderboard, Intelligence Index | **EMPTY** | 2026-12-08 | 7 | yes | S1 `#s10`×4 · S1 `#s12` · S2 `#s5`×2 |
| 24 | `src-agent-skills` | Agent Skills | **EMPTY** | 2026-10-27 | 7 | yes | S0.1 `#s6`×4 · S4 `#s7` · S4 `#sWS` · S4 `#sCR` |
| 25 | `src-anthropic-ctx` | Introducing Contextual Retrieval | **EMPTY** | 2026-11-29 | 7 | no | S3 `#sRag`×2 · S3 `#s6`×3 · S3 `#s7` · S3 `#s16` |
| 26 | `src-cve` | CVE-2025-32711 (EchoLeak, CVSS 9.3) | **EMPTY** | 2026-12-08 | 7 | no | S4 `#s3` · S4 `#sDF`×2 · S4 `#sCR`×3 · S5 `#sE3` |
| 27 | `src-kalai` | Why language models hallucinate | **EMPTY** | 2026-12-07 | 7 | no | S1 `#s9`×2 · S2 `#s0` · S5 `#sE3`×2 · S5 `#s3`×2 |
| 28 | `src-kitces-notetakers` | Best AI notetakers for financial advisor meetings: Adoption, satisfaction, and trends | **EMPTY** | 2026-12-07 | 7 | no | S3 `#s9` · S3 `#s10`×2 · S3 `#s11`×4 |
| 29 | `src-models` | Models overview | **EMPTY** | 2026-12-25 | 7 | yes | S0.1 `#s1` · S1 `#s5` · S1 `#s14b` · S2 `#s3` · S3 `#sRag`×2 · S4 `#sCR` |
| 30 | `src-rp-2026-35` | Rev. Proc. 2026-35 | **EMPTY** | 2026-12-28 | 7 | no | S1 `#s1` · S1 `#sCase` · S1 `#s9` · S1 `#s13` · S2 `#s10`×2 · S2 `#apx` |
| 31 | `src-cfp-genai` | Generative AI Ethics Guide: A Checklist for Upholding the Code and Standards | **EMPTY** | 2026-12-07 | 6 | no | S0.1 `#s11` · S3 `#s16` · S4 `#s1`×2 · S4 `#sAnon`×2 |
| 32 | `src-claude-projects` | How can I create and manage projects? | **EMPTY** | 2026-10-27 | 6 | yes | S0.1 `#s1` · S0.1 `#s2`×4 · S0.1 `#s11` |
| 33 | `src-google-ptcf` | Prompting guide 101: A quick-start handbook for effective prompts | **EMPTY** | **none** | 6 | no | S2 `#s0` · S2 `#s6` · S2 `#s6b` · S5 `#s0` · S5 `#s2`×2 |
| 34 | `src-openai-deprecations` | Deprecations | **EMPTY** | 2026-12-07 | 6 | yes | S5 `#sCase` · S5 `#s1`×4 · S5 `#sE5` |
| 35 | `src-t3-survey` | 2026 T3/Inside Information Software Survey | **EMPTY** | 2026-12-07 | 6 | no | S2 `#s9` · S3 `#s11`×3 · S5 `#s6`×2 |
| 36 | `src-anthropic-aup` | Usage Policy | **EMPTY** | 2026-12-25 | 5 | yes | S1 `#s14c`×2 · S1 `#apx` · S4 `#s1` · S4 `#sCR` |
| 37 | `src-anthropic-cowork-safely` | Use Claude Cowork safely | **EMPTY** | 2026-12-07 | 5 | yes | S0.1 `#s5` · S4 `#s5`×3 · S4 `#sCR` |
| 38 | `src-anthropic-prompting-newest` | Prompting Claude Fable 5.2 | **EMPTY** | 2026-12-07 | 5 | yes | S1 `#s12` · S2 `#sDel`×2 · S2 `#apx`×2 |
| 39 | `src-claude-code-skills` | Extend Claude with skills | **EMPTY** | 2026-10-27 | 5 | yes | S5 `#s1`×2 · S5 `#sLib`×3 |
| 40 | `src-gemini-privacy` | Gemini Apps Privacy Hub | **EMPTY** | 2026-12-25 | 5 | yes | S4 `#s3`×4 · S4 `#sCR` |
| 41 | `src-kitces-notetaker-risks` | The risks of AI meeting notetakers: Evaluating accuracy | **EMPTY** | 2026-12-07 | 5 | no | S2 `#s12` · S3 `#s10`×2 · S3 `#s11`×2 |
| 42 | `src-morningstar-fired` | Why do investors break up with their financial advisor? | **EMPTY** | 2026-12-07 | 5 | no | S5 `#s7`×2 · S5 `#sE5`×3 |
| 43 | `src-ms-copilot` | Privacy FAQ for Microsoft Copilot | **EMPTY** | 2026-12-08 | 5 | yes | S4 `#s3`×4 · S4 `#sCR` |
| 44 | `src-openai-data` | How your data is used to improve model performance | **EMPTY** | 2026-12-08 | 5 | yes | S1 `#s10` · S4 `#s3`×3 · S4 `#sCR` |
| 45 | `src-synthid` | SynthID | **EMPTY** | 2026-12-08 | 5 | yes | S4 `#sW1`×2 · S4 `#sCR`×3 |
| 46 | `src-synthid-text` | SynthID: Tools for watermarking and detecting LLM-generated Text | **EMPTY** | 2026-12-08 | 5 | yes | S4 `#sW1`×2 · S4 `#sW2`×3 |
| 47 | `src-anthropic-ctx-eng` | Effective context engineering for AI agents | **EMPTY** | 2026-11-29 | 4 | no | S3 `#sRag`×2 · S4 `#sWS` · S4 `#sCR` |
| 48 | `src-anthropic-mcp` | Introducing the Model Context Protocol | **EMPTY** | 2026-11-29 | 4 | no | S0.1 `#s5` · S4 `#sWS` · S4 `#sCR` · S5 `#s0` |
| 49 | `src-anthropic-threat` | Detecting and countering misuse of AI: September 2026 | **EMPTY** | 2026-11-29 | 4 | no | S4 `#sDF` · S4 `#sCR`×3 |
| 50 | `src-arup` | A deepfake ‘CFO’ tricked British design firm Arup in $25 million fraud | **EMPTY** | 2026-12-08 | 4 | no | S4 `#sDF`×2 · S4 `#sCR`×2 |
| 51 | `src-claude-code-settings` | Settings files and precedence | **EMPTY** | 2026-10-27 | 4 | yes | S5 `#s1`×2 · S5 `#sLib`×2 |
| 52 | `src-claude-connectors` | Use connectors to extend Claude's capabilities | **EMPTY** | 2026-10-27 | 4 | yes | S0.1 `#s5`×2 · S0.1 `#s11` · S1 `#s1` |
| 53 | `src-claude-financial-advisors` | Claude for Financial Advisors | **EMPTY** | 2026-12-07 | 4 | yes | S3 `#sOff` · S5 `#s7` · S5 `#s6`×2 |
| 54 | `src-claude-privacy-training` | Is my data used for model training? | **EMPTY** | 2026-12-08 | 4 | yes | S0.1 `#s0`×2 · S0.1 `#s11` · S4 `#s3` |
| 55 | `src-claude-skills-use` | Use skills in Claude | **EMPTY** | 2026-12-07 | 4 | yes | S0.1 `#s6`×3 · S1 `#s14b` |
| 56 | `src-claude-watermark` | How Claude's text watermarking works | **EMPTY** | 2026-12-07 | 4 | yes | S4 `#sW1`×4 |
| 57 | `src-dellacqua` | Navigating the jagged technological frontier: Field experimental evidence of the effects of AI on knowledge worker productivity and quality | **EMPTY** | 2026-12-08 | 4 | no | S5 `#s5`×3 · S5 `#sE5` |
| 58 | `src-finra-inj` | Understanding Generative AI and Prompt Injection Fundamentals | **EMPTY** | 2026-11-29 | 4 | no | S4 `#s5`×2 · S4 `#sDF` · S4 `#sCR` |
| 59 | `src-kitces-advisortech` | The Latest in Financial AdvisorTech, AdvisorTech columns, August 2026 and November 2025 | **EMPTY** | 2026-12-07 | 4 | yes | S3 `#s10`×2 · S3 `#s11`×2 |
| 60 | `src-openai-retention` | Chat and file retention in ChatGPT | **EMPTY** | 2026-12-25 | 4 | yes | S4 `#s3`×3 · S4 `#sCR` |
| 61 | `src-sec-ai` | Enforcement actions against Delphia (USA) Inc. and Global Predictions, Inc. | **EMPTY** | 2026-12-07 | 4 | no | S1 `#s14`×2 · S4 `#s1`×2 |
| 62 | `src-zheng-persona` | When "A Helpful Assistant" Is Not Really Helpful: Personas in System Prompts Do Not Improve Performances of Large Language Models | **EMPTY** | **none** | 4 | no | S2 `#s6` · S2 `#s6b` · S2 `#apx`×2 |
| 63 | `src-advisers-fiduciary` | Commission Interpretation Regarding Standard of Conduct for Investment Advisers, Release IA-5248 | **EMPTY** | 2026-12-25 | 3 | no | S1 `#s14c` · S4 `#s7`×2 |
| 64 | `src-agent-skills-aaif` | Donating Agent Skills to the Agentic AI Foundation | **EMPTY** | 2026-12-07 | 3 | no | S5 `#sLib`×2 · S5 `#sE5` |
| 65 | `src-anthropic-agents` | Building effective agents | **EMPTY** | 2026-11-29 | 3 | no | S4 `#sWS` · S4 `#sCR`×2 |
| 66 | `src-anthropic-chrome-safely` | Use Claude in Chrome safely | **EMPTY** | 2026-12-07 | 3 | yes | S2 `#s9` · S4 `#s5`×2 |
| 67 | `src-anthropic-prompting` | Prompting best practices | **EMPTY** | 2026-12-07 | 3 | yes | S2 `#s6b` · S2 `#s9` · S2 `#apx` |
| 68 | `src-anthropic-skills-best-practices` | Skill authoring best practices | **EMPTY** | 2026-12-07 | 3 | yes | S5 `#sE2`×3 |
| 69 | `src-cfp-code` | Code of Ethics and Standards of Conduct | **EMPTY** | 2026-12-25 | 3 | no | S3 `#s12` · S4 `#s4`×2 |
| 70 | `src-cfp-psychology` | Principal Knowledge Topics | **EMPTY** | 2026-12-08 | 3 | no | S5 `#s7`×2 · S5 `#sE5` |
| 71 | `src-claude-code-org` | Manage Claude Code plugins for your organization | **EMPTY** | 2026-10-27 | 3 | yes | S5 `#sLib`×3 |
| 72 | `src-claude-research` | Use research on Claude | **EMPTY** | 2026-10-27 | 3 | yes | S0.1 `#s4`×3 |
| 73 | `src-daly` | Artificial Intelligence and the Future of Investment Management | **EMPTY** | 2026-11-29 | 3 | no | S4 `#s1`×2 · S4 `#s9` |
| 74 | `src-fbi-ic3-2025` | Cryptocurrency and AI scams bilk Americans of billions: 2025 Internet Crime Report | **EMPTY** | 2026-12-08 | 3 | no | S4 `#sDF`×2 · S4 `#sCR` |
| 75 | `src-finra2026` | 2026 FINRA Annual Regulatory Oversight Report | **EMPTY** | 2026-11-29 | 3 | no | S3 `#s16` · S4 `#s7`×2 |
| 76 | `src-irs-estate-faq` | Estate and gift tax FAQs | **EMPTY** | 2026-12-28 | 3 | yes | S1 `#s1` · S1 `#sCase` · S1 `#s9` |
| 77 | `src-iskowitz` | AI notetakers and compliance in wealth management: What firms need to know | **EMPTY** | **none** | 3 | no | S3 `#s12` · S3 `#sPol`×2 |
| 78 | `src-metr-2025` | Measuring the impact of early-2025 AI on experienced open-source developer productivity | **EMPTY** | 2026-12-08 | 3 | no | S5 `#s5`×3 |
| 79 | `src-onweller-2026` | Cited but not verified: Parsing and evaluating source attribution in LLM deep research agents | **EMPTY** | 2026-12-07 | 3 | no | S2 `#s10`×2 · S2 `#apx` |
| 80 | `src-openai-model-guide-gpt6` | A model guide for the GPT-6 family | **EMPTY** | 2026-12-07 | 3 | no | S2 `#s6b` · S2 `#sDel`×2 |
| 81 | `src-td10001` | Required Minimum Distributions, T.D. 10001, 89 FR 58886 (final regulations under IRC § 401(a)(9)) | **EMPTY** | 2026-11-29 | 3 | no | S2 `#apx`×3 |
| 82 | `src-usc-42-402` | 42 U.S.C. § 402, Old-age and survivors insurance benefit payments | **EMPTY** | 2026-12-28 | 3 | no | S5 `#sCase`×3 |
| 83 | `src-vanguard-alpha` | Putting a value on your value: Quantifying Vanguard Advisor's Alpha | **EMPTY** | **none** | 3 | no | S5 `#s7` · S5 `#sE5`×2 |
| 84 | `src-wiretap` | Cal. Penal Code §§ 632 and 637.2(a)(1), (c); 18 U.S.C. § 2511(2)(d) | **EMPTY** | 2026-12-07 | 3 | no | S3 `#s12`×3 |
| 85 | `src-advisers-204-2` | Books and records to be maintained by investment advisers, 17 CFR 275.204-2 | **EMPTY** | 2026-12-25 | 2 | no | S3 `#sPol` · S4 `#s7` |
| 86 | `src-anthropic-api-credits` | API credits for Max, Ultra, and Team plans | **EMPTY** | 2026-12-08 | 2 | yes | S1 `#s9` · S4 `#(footer)` |
| 87 | `src-anthropic-certs` | What certifications has Anthropic obtained? | **EMPTY** | 2026-10-27 | 2 | yes | S4 `#s3` · S4 `#sCR` |
| 88 | `src-anthropic-chrome-permissions` | Claude in Chrome permissions guide | **EMPTY** | 2026-12-07 | 2 | yes | S4 `#s5`×2 |
| 89 | `src-anthropic-thinking` | Claude 3.7 Sonnet and Claude Code | **EMPTY** | 2026-11-29 | 2 | no | S4 `#sWS` · S4 `#sCR` |
| 90 | `src-arena-board` | Text leaderboard | **EMPTY** | 2026-12-08 | 2 | yes | S1 `#s10`×2 |
| 91 | `src-brown-few-shot` | Language Models are Few-Shot Learners | **EMPTY** | 2026-12-29 | 2 | no | S2 `#sZ`×2 |
| 92 | `src-brynjolfsson` | Generative AI at work | **EMPTY** | 2026-12-07 | 2 | no | S5 `#s5`×2 |
| 93 | `src-cfp-7step` | Guide to the 7-Step Financial Planning Process: A case study illustration for solo practitioners | **EMPTY** | 2027-01-02 | 2 | no | S1 `#s15` · S2 `#apx` |
| 94 | `src-chatgpt-finances` | Finances in ChatGPT | **EMPTY** | 2026-12-25 | 2 | yes | S5 `#s6`×2 |
| 95 | `src-chatgpt-index` | Your public ChatGPT queries are getting indexed by Google and other search engines | **EMPTY** | **none** | 2 | no | S4 `#s3` · S4 `#sCR` |
| 96 | `src-claude-code-marketplace` | Create a marketplace | **EMPTY** | 2026-10-27 | 2 | yes | S5 `#sLib`×2 |
| 97 | `src-claude-memory` | Bringing memory to teams | **EMPTY** | 2026-10-27 | 2 | yes | S4 `#sWS` · S4 `#sCR` |
| 98 | `src-claude-personal-finance` | Use Personal Finance in Claude | **EMPTY** | 2026-12-07 | 2 | yes | S5 `#s6`×2 |
| 99 | `src-claude-plugins-page` | One Plugins page in Claude | **EMPTY** | 2026-12-07 | 2 | yes | S0.1 `#s5` · S0.1 `#s6` |
| 100 | `src-claude-projects-what` | What are projects? | **EMPTY** | 2026-12-07 | 2 | yes | S0.1 `#s2`×2 |
| 101 | `src-colorado-sb26-189` | Senate Bill 26-189, Automated Decision-Making Technology (Session Laws of Colorado 2026, chapter 131) | **EMPTY** | 2026-12-25 | 2 | no | S4 `#s1` · S4 `#sCR` |
| 102 | `src-dahl-fictions` | Large Legal Fictions: Profiling Legal Hallucinations in Large Language Models | **EMPTY** | **none** | 2 | no | S2 `#s10`×2 |
| 103 | `src-deepseek` | Wiz Research uncovers exposed DeepSeek database leaking sensitive information, including chat history | **EMPTY** | **none** | 2 | no | S4 `#s3` · S4 `#sCR` |
| 104 | `src-eo-14434` | Executive Order 14434: Inaugurating the Era of Super Intelligence | **EMPTY** | 2026-11-29 | 2 | no | S4 `#s1`×2 |
| 105 | `src-eu-ai-act` | Regulation (EU) 2024/1689 (the Artificial Intelligence Act), Article 50, transparency obligations | **EMPTY** | 2026-12-25 | 2 | no | S4 `#sW1`×2 |
| 106 | `src-finra2507` | Regulatory Notice 25-07 (request for comment, 14 April 2025) | **EMPTY** | 2026-12-07 | 2 | yes | S3 `#sPol`×2 |
| 107 | `src-finra2614` | Regulatory Notice 26-14: FINRA requests comment on proposed changes to modernize Rule 2210 (Communications with the Public) | **EMPTY** | 2026-12-07 | 2 | no | S3 `#sPol` · S4 `#s1` |
| 108 | `src-gemini-workspace` | Generative AI in Google Workspace Privacy Hub | **EMPTY** | 2026-12-25 | 2 | yes | S4 `#s3`×2 |
| 109 | `src-gtig-ai` | GTIG AI Threat Tracker: Advances in threat actor usage of AI tools | **EMPTY** | 2026-11-29 | 2 | no | S4 `#sDF` · S4 `#sCR` |
| 110 | `src-i706` | Instructions for Form 706 (Rev. July 2026) | **EMPTY** | 2026-12-28 | 2 | yes | S1 `#sCase` · S1 `#s13` |
| 111 | `src-irc-2512` | 26 U.S.C. § 2512, Valuation of gifts | **EMPTY** | 2026-12-28 | 2 | no | S4 `#sCase`×2 |
| 112 | `src-irs-guidance-primer` | Understanding IRS guidance: a brief primer | **EMPTY** | 2026-12-08 | 2 | yes | S1 `#s15` · S2 `#s10` |
| 113 | `src-irs-roth-iras` | Roth IRAs | **EMPTY** | 2026-12-28 | 2 | yes | S2 `#s10` · S2 `#apx` |
| 114 | `src-irs-traditional-iras` | Traditional IRAs | **EMPTY** | 2026-12-28 | 2 | yes | S2 `#s10` · S2 `#apx` |
| 115 | `src-iss-ai-policy` | AI Adoption Set to Rise Amongst Advisors | **EMPTY** | 2026-10-11 | 2 | no | S4 `#s9`×2 |
| 116 | `src-joa-prompt` | Writing an effective AI prompt for an audit | **EMPTY** | **none** | 2 | no | S4 `#s7`×2 |
| 117 | `src-kitces-aisearch` | Ways advisors can optimize for AI search (AI SEO) | **EMPTY** | 2026-12-08 | 2 | no | S5 `#s6`×2 |
| 118 | `src-livebench` | LiveBench leaderboard and question releases | **EMPTY** | 2026-12-08 | 2 | yes | S1 `#s10`×2 |
| 119 | `src-meta-feed` | Meta AI's discover feed is full of revealing personal info: here's how to protect your privacy | **EMPTY** | **none** | 2 | no | S4 `#s3` · S4 `#sCR` |
| 120 | `src-ms-copilot-edp` | Enterprise data protection in Microsoft Copilot and Microsoft Copilot Chat | **EMPTY** | 2026-12-08 | 2 | yes | S4 `#s3`×2 |
| 121 | `src-noy-zhang` | Experimental evidence on the productivity effects of generative artificial intelligence | **EMPTY** | **none** | 2 | no | S5 `#s5`×2 |
| 122 | `src-openai-prompt-guidance` | Using GPT-6.2 | **EMPTY** | 2026-12-07 | 2 | yes | S1 `#s1` · S1 `#s8` |
| 123 | `src-openai-provenance` | Provenance signals in content processed by OpenAI tools | **EMPTY** | 2026-12-08 | 2 | yes | S4 `#sW1`×2 |
| 124 | `src-sec-withdraw` | Withdrawal of proposed regulatory actions, including Conflicts of Interest Associated with the Use of Predictive Data Analytics (S7-12-23) | **EMPTY** | 2026-12-07 | 2 | no | S4 `#s1`×2 |
| 125 | `src-sg-deepfake-2026` | Fake Zoom call with PM Wong: police release deepfake footage of scam that caused victim to hand over S$4.9 million | **EMPTY** | 2026-12-08 | 2 | no | S4 `#sDF` · S4 `#sCR` |
| 126 | `src-uae-voice` | Fraudsters cloned company director's voice in $35 million heist, police find | **EMPTY** | 2026-12-08 | 2 | no | S4 `#sDF` · S4 `#sCR` |
| 127 | `src-0din-gemini` | Phishing for Gemini | **EMPTY** | 2026-12-08 | 1 | no | S4 `#sCR` |
| 128 | `src-3b1b-llm` | Large Language Models explained briefly (video, about 8 minutes) | **EMPTY** | 2026-10-13 | 1 | yes | S0.1 `#s11` |
| 129 | `src-aa` | Artificial Analysis Intelligence Index and cost-per-task figures | **EMPTY** | 2026-08-13 | 1 | yes | S4 `#sWS` |
| 130 | `src-aa-index` | Intelligence Index methodology | **EMPTY** | 2026-12-08 | 1 | yes | S1 `#s10` |
| 131 | `src-advisers-206-4-7` | Compliance procedures and practices, 17 CFR 275.206(4)-7 | **EMPTY** | 2026-12-08 | 1 | no | S4 `#s7` |
| 132 | `src-advisor360-2026` | 2026 Connected Wealth Report | **EMPTY** | **none** | 1 | no | S2 `#s9` |
| 133 | `src-anthropic-browser-access` | TypeScript SDK | **EMPTY** | 2026-10-27 | 1 | yes | S4 `#(footer)` |
| 134 | `src-anthropic-fluency` | AI Fluency: Framework and foundations | **EMPTY** | 2026-12-08 | 1 | no | S1 `#s15` |
| 135 | `src-anthropic-injection` | Mitigating prompt injections in browser use | **EMPTY** | 2026-12-08 | 1 | yes | S4 `#s5` |
| 136 | `src-anthropic-threat-aug25` | Detecting and countering misuse of AI: August 2025 | **EMPTY** | 2026-11-29 | 1 | no | S4 `#sCR` |
| 137 | `src-api-migration-2026-10-21` | Migrating to API version 2026-10-21 | **EMPTY** | 2026-12-08 | 1 | yes | S1 `#s8` |
| 138 | `src-arena-rename` | LMArena is now Arena | **EMPTY** | 2026-12-07 | 1 | no | S1 `#s10` |
| 139 | `src-ascii-smuggling` | Microsoft Copilot: From Prompt Injection to Exfiltration of Personal Information | **EMPTY** | 2026-12-08 | 1 | no | S4 `#sCR` |
| 140 | `src-charlotin` | AI Hallucination Cases database | **EMPTY** | 2026-12-07 | 1 | yes | S2 `#s10` |
| 141 | `src-chatgpt-pricing` | ChatGPT pricing | **EMPTY** | 2026-12-08 | 1 | yes | S1 `#s10` |
| 142 | `src-claude-code-host` | Host and maintain a marketplace | **EMPTY** | 2026-10-27 | 1 | yes | S5 `#sLib` |
| 143 | `src-claude-projects-rag` | Retrieval augmented generation (RAG) for projects; What are projects? | **EMPTY** | 2026-12-07 | 1 | yes | S2 `#s12` |
| 144 | `src-claude-web-search` | Enable and use web search | **EMPTY** | 2026-10-27 | 1 | yes | S0.1 `#s4` |
| 145 | `src-colorado-ag-ai` | Artificial Intelligence (the Colorado Attorney General's page on Senate Bill 26-189 and its rules) | **EMPTY** | 2026-12-08 | 1 | yes | S4 `#sCR` |
| 146 | `src-deloitte` | Generative AI is expected to magnify the risk of deepfakes and other fraud in banking | **EMPTY** | 2026-12-08 | 1 | no | S4 `#sCR` |
| 147 | `src-directory` | Browse skills, connectors, and plugins in one directory | **EMPTY** | 2026-10-27 | 1 | yes | S0.1 `#s5` |
| 148 | `src-drift` | Cybersecurity Alert: Salesloft Drift AI Supply Chain Attack | **EMPTY** | 2026-12-08 | 1 | no | S4 `#sCR` |
| 149 | `src-finra-4511` | FINRA Rule 4511, General Requirements, and Exchange Act Rule 17a-4 | **EMPTY** | 2026-12-25 | 1 | no | S4 `#s7` |
| 150 | `src-finra2410` | Regulatory Notice 24-10: FINRA reminds members that recording of calls with FINRA staff is not permitted | **EMPTY** | 2026-12-25 | 1 | no | S3 `#s12` |
| 151 | `src-gemini-api-terms` | Gemini API Additional Terms of Service | **EMPTY** | **none** | 1 | yes | S4 `#(footer)` |
| 152 | `src-gemini-models` | Gemini models | **EMPTY** | 2026-12-08 | 1 | yes | S1 `#s10` |
| 153 | `src-gemini-plans` | Gemini subscriptions | **EMPTY** | 2026-12-07 | 1 | yes | S1 `#s10` |
| 154 | `src-gemini-ratelimits` | Rate limits | **EMPTY** | **none** | 1 | yes | S4 `#(footer)` |
| 155 | `src-ibm-breach-2026` | IBM study: one in four malicious breaches are AI-enabled, costing companies $6 million on average | **EMPTY** | 2026-12-07 | 1 | yes | S4 `#sCR` |
| 156 | `src-ibm-rag-video` | What is Retrieval-Augmented Generation (RAG)? (video, about 7 minutes) | **EMPTY** | 2027-01-02 | 1 | yes | S2 `#s12` |
| 157 | `src-investmentnews-t3-2026` | AI moves from novelty to backbone as advisors reshape their fintech stacks | **EMPTY** | **none** | 1 | no | S5 `#s6` |
| 158 | `src-irc-401a9` | 26 U.S.C. § 401(a)(9)(C)(v), Applicable age | **EMPTY** | 2027-01-02 | 1 | no | S2 `#apx` |
| 159 | `src-irc-408a` | 26 U.S.C. § 408A, Roth IRAs | **EMPTY** | 2026-12-28 | 1 | no | S2 `#s0` |
| 160 | `src-irm-4-10-7` | Internal Revenue Manual 4.10.7, Issue Resolution | **EMPTY** | 2026-12-25 | 1 | no | S2 `#s0` |
| 161 | `src-irm-5-5-2` | Internal Revenue Manual 5.5.2, Probate Proceedings | **EMPTY** | 2026-12-28 | 1 | yes | S1 `#sCase` |
| 162 | `src-irs-premium-credit` | Questions and answers on the Premium Tax Credit | **EMPTY** | 2027-01-02 | 1 | yes | S2 `#s6b` |
| 163 | `src-karpathy-intro` | [1hr Talk] Intro to Large Language Models, the segment 45:43 to 58:37 (video) | **EMPTY** | 2026-10-13 | 1 | yes | S3 `#s16` |
| 164 | `src-openai-hallucinate-post` | Why language models hallucinate | **EMPTY** | 2026-12-08 | 1 | no | S0.1 `#s11` |
| 165 | `src-pew-ai-summaries` | Do people click on links in Google AI summaries? | **EMPTY** | 2026-12-08 | 1 | no | S5 `#s6` |
| 166 | `src-rohrer` | Interleaved practice improves mathematics learning | **EMPTY** | 2026-12-08 | 1 | no | S1 `#s13` |
| 167 | `src-rp-2022-32` | Late portability elections under Rev. Proc. 2022-32 (IRB 2022-30) | **EMPTY** | 2026-12-07 | 1 | no | S2 `#s7` |
| 168 | `src-sampling` | LLM sampling visualiser | **EMPTY** | 2026-12-08 | 1 | no | S1 `#s8` |
| 169 | `src-sec-34-107098` | Proposed amendments to the adviser and broker-dealer recordkeeping rules, Release No. 34-107098, 91 FR 82466 | **EMPTY** | 2026-12-25 | 1 | yes | S3 `#sPol` |
| 170 | `src-sec-recordkeeping-2026` | Off-Channel Communications Safe Harbor for Investment Advisers, Broker-Dealers, and others; Investment Adviser Recordkeeping Rule (proposed rule) | **EMPTY** | 2027-01-02 | 1 | yes | S2 `#s12` |
| 171 | `src-tools3` | When should I use web search, extended thinking, and research? | **EMPTY** | 2026-10-27 | 1 | yes | S0.1 `#s4` |
| 172 | `src-trailofbits-image` | Weaponizing image scaling against production AI systems | **EMPTY** | 2026-12-08 | 1 | no | S4 `#sCR` |
| 173 | `src-unit42-ipi` | Fooling AI agents: web-based indirect prompt injection observed in the wild | **EMPTY** | 2026-12-08 | 1 | no | S4 `#sCR` |
| 174 | `src-anthropic-deprecation-commitments` | Commitments on model deprecation and preservation | **EMPTY** | 2026-11-29 | 0 | no | *listed by no lesson, cited by none* |
| 175 | `src-anthropic-fluency-index` | The AI Fluency Index | **EMPTY** | 2026-12-29 | 0 | no | *listed by no lesson, cited by none* |
| 176 | `src-anthropic-models-overview` | Models overview | **EMPTY** | 2026-12-07 | 0 | yes | *listed by no lesson, cited by none* |
| 177 | `src-anthropic-prompting-101` | Prompting 101, Code w/ Claude (video, about 25 minutes) | **EMPTY** | 2026-12-08 | 0 | yes | *listed by S1, cited by none* |
| 178 | `src-anthropic-reduce-hallucinations` | Reduce hallucinations | **EMPTY** | 2026-12-29 | 0 | yes | *listed by no lesson, cited by none* |
| 179 | `src-bostrom-superintelligence` | How long before superintelligence? | **EMPTY** | 2026-11-29 | 0 | no | *listed by no lesson, cited by none* |
| 180 | `src-bucinca-trust` | To trust or to think: cognitive forcing functions can reduce overreliance on AI in AI-assisted decision-making | **EMPTY** | 2026-12-29 | 0 | no | *listed by no lesson, cited by none* |
| 181 | `src-capitalone` | Information on the Capital One Cyber Incident | **EMPTY** | **none** | 0 | no | *listed by no lesson, cited by none* |
| 182 | `src-clark-path` | Putting students on the path to learning: the case for fully guided instruction | **EMPTY** | 2026-12-29 | 0 | no | *listed by no lesson, cited by none* |
| 183 | `src-claude-skills-what` | What are skills? | **EMPTY** | 2026-12-29 | 0 | yes | *listed by no lesson, cited by none* |
| 184 | `src-equifax` | Data protection: actions taken by Equifax and federal agencies in response to the 2017 breach (GAO-18-559) | **EMPTY** | **none** | 0 | no | *listed by no lesson, cited by none* |
| 185 | `src-finra-agents-2026` | Emerging trend in GenAI: Observations on AI agents | **EMPTY** | 2026-12-07 | 0 | no | *listed by no lesson, cited by none* |
| 186 | `src-hallowell` | Hallowell v. Commissioner, T.C. Memo. 2023-217 | *n/a* | *n/a* | 0 | no | *listed by S4, cited by none* |
| 187 | `src-idor-pub120` | Publication 120, Retirement Income | **EMPTY** | 2026-12-25 | 0 | no | *listed by no lesson, cited by none* |
| 188 | `src-il-pipa` | Personal Information Protection Act, 815 ILCS 530/10 | **EMPTY** | 2026-12-08 | 0 | no | *listed by no lesson, cited by none* |
| 189 | `src-il-retirement-subtraction` | Illinois Income Tax Act, 35 ILCS 5/203(a)(2)(F): the subtraction for federally taxed retirement income | **EMPTY** | 2026-10-12 | 0 | no | *listed by no lesson, cited by none* |
| 190 | `src-irc-402a` | 26 U.S.C. § 402A, Optional treatment of elective deferrals as Roth contributions | **EMPTY** | 2026-12-25 | 0 | no | *listed by no lesson, cited by none* |
| 191 | `src-irmaa-1395r` | 42 U.S.C. § 1395r(i), Reduction in premium subsidy based on income | **EMPTY** | 2026-12-25 | 0 | no | *listed by no lesson, cited by none* |
| 192 | `src-irs-590b` | Publication 590-B, Distributions from Individual Retirement Arrangements (IRAs) | **EMPTY** | 2026-12-28 | 0 | yes | *listed by S2, cited by none* |
| 193 | `src-irs-8606` | Form 8606, Nondeductible IRAs, and its instructions | **EMPTY** | 2026-10-12 | 0 | yes | *listed by no lesson, cited by none* |
| 194 | `src-kessler` | Kessler v. Commissioner, 152 T.C. 88 (2019) | *n/a* | *n/a* | 0 | no | *listed by no lesson, cited by none* |
| 195 | `src-kitces-productivity` | Kitces Research on Advisor Productivity (fourth edition, 2024 survey data) | **EMPTY** | 2026-11-29 | 0 | no | *listed by no lesson, cited by none* |
| 196 | `src-laplace` | A philosophical essay on probabilities | **EMPTY** | *n/a* | 0 | no | *listed by S2, cited by none* |
| 197 | `src-metr-uplift-update` | We are changing our developer productivity experiment design | **EMPTY** | 2026-12-29 | 0 | no | *listed by no lesson, cited by none* |
| 198 | `src-morningstar` | AI for advisors: Enhancing client conversations | **EMPTY** | **none** | 0 | no | *listed by S2, cited by none* |
| 199 | `src-notice-2010-84` | Notice 2010-84, Guidance on In-Plan Roth Rollovers, Internal Revenue Bulletin 2010-51 | **EMPTY** | 2026-12-25 | 0 | no | *listed by no lesson, cited by none* |
| 200 | `src-openai-pricing` | API pricing | **EMPTY** | **none** | 0 | yes | *listed by no lesson, cited by none* |
| 201 | `src-openai-retire-4o` | Retiring GPT-4o and other ChatGPT models | **EMPTY** | **none** | 0 | yes | *listed by no lesson, cited by none* |
| 202 | `src-owasp` | OWASP GenAI LLM Top 10 2026 and OWASP Top 10 for Agentic Applications 2026 | **EMPTY** | 2026-12-07 | 0 | yes | *listed by no lesson, cited by none* |
| 203 | `src-rao-2026` | Detecting and correcting reference hallucinations in commercial LLMs and deep research agents | **EMPTY** | 2026-12-07 | 0 | no | *listed by no lesson, cited by none* |
| 204 | `src-rightcapital-iris` | RightCapital launches Iris, the first planning-focused AI agent designed to transform the financial planning process | **EMPTY** | **none** | 0 | yes | *listed by no lesson, cited by none* |
| 205 | `src-rosenshine-principles` | Principles of instruction: research-based strategies that all teachers should know | **EMPTY** | 2026-12-29 | 0 | no | *listed by no lesson, cited by none* |
| 206 | `src-secure2-107` | SECURE 2.0 Act of 2022, section 107 (increase in age for required beginning date) | **EMPTY** | 2026-10-12 | 0 | no | *listed by S2, cited by none* |
| 207 | `src-zamfirescu-johnny` | Why Johnny can't prompt: how non-AI experts try (and fail) to design LLM prompts | **EMPTY** | 2026-12-29 | 0 | no | *listed by no lesson, cited by none* |


---

## Links, for the reading

| Key | Link |
|---|---|
| `src-clients` | *not applicable* |
| `src-anthropic-deprecations` | https://platform.claude.com/docs/en/about-claude/model-deprecations |
| `src-wolfram` | https://writings.stephenwolfram.com/2023/02/what-is-chatgpt-doing-and-why-does-it-work/ |
| `src-regsp` | https://www.federalregister.gov/documents/2024/06/03/2024-11116/regulation-s-p-privacy-of-consumer-financial-information-and-safeguarding-customer-information |
| `src-anthropic-terms` | https://www.anthropic.com/legal/commercial-terms |
| `src-pricing` | https://platform.claude.com/docs/en/about-claude/pricing |
| `src-claude-marks` | https://support.claude.com/en/articles/16266773-how-claude-marks-ai-generated-content |
| `src-claude-pricing` | https://claude.com/pricing |
| `src-context-windows` | https://platform.claude.com/docs/en/build-with-claude/context-windows |
| `src-finra2027` | https://www.finra.org/rules-guidance/guidance/reports/2027-finra-annual-regulatory-oversight-report/ai |
| `src-memory` | https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context |
| `src-secpri` | https://www.sec.gov/files/2027-exam-priorities.pdf |
| `src-magesh` | https://onlinelibrary.wiley.com/doi/10.1111/jels.12413 |
| `src-anthropic-dpa` | https://www.anthropic.com/legal/data-processing-addendum |
| `src-regsp-guide` | https://www.sec.gov/files/rules/final/2024/regulation-s-p-small-entity-compliance-guide.pdf |
| `src-personalization` | https://support.claude.com/en/articles/10185728-understanding-claude-s-personalization-features |
| `src-claude-incognito` | https://support.claude.com/en/articles/12260368-use-incognito-chats |
| `src-claude-retention` | https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data |
| `src-effort` | https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings |
| `src-lee-cognitive` | https://www.microsoft.com/en-us/research/wp-content/uploads/2025/01/lee_2025_ai_critical_thinking_survey.pdf |
| `src-anthropic-retention` | https://platform.claude.com/docs/en/manage-claude/api-and-data-retention |
| `src-finra2409` | https://www.finra.org/rules-guidance/notices/24-09 |
| `src-aa-leaderboard` | https://artificialanalysis.ai/leaderboards/models |
| `src-agent-skills` | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview |
| `src-anthropic-ctx` | https://www.anthropic.com/research/contextual-retrieval |
| `src-cve` | https://msrc.microsoft.com/update-guide/vulnerability/CVE-2025-32711 |
| `src-kalai` | https://arxiv.org/abs/2509.04664 |
| `src-kitces-notetakers` | https://www.kitces.com/blog/ai-notetakers-client-meeting-for-financial-advisors-adoption-satisfaction-trends-research-productivity/ |
| `src-models` | https://platform.claude.com/docs/en/models/overview |
| `src-rp-2026-35` | https://www.irs.gov/pub/irs-drop/rp-26-35.pdf |
| `src-cfp-genai` | https://www.cfp.net/ethics/compliance-resources/2025/02/generative-ai-ethics-guide |
| `src-claude-projects` | https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects |
| `src-google-ptcf` | https://web.archive.org/web/20260120054653/https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf |
| `src-openai-deprecations` | https://developers.openai.com/api/docs/deprecations |
| `src-t3-survey` | https://t3technologyhub.com/wp-content/uploads/2026/03/2026-T3_Inside-Information-Software-Survey.pdf |
| `src-anthropic-aup` | https://www.anthropic.com/legal/aup |
| `src-anthropic-cowork-safely` | https://support.claude.com/en/articles/13364135-use-claude-cowork-safely |
| `src-anthropic-prompting-newest` | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2 |
| `src-claude-code-skills` | https://code.claude.com/docs/en/skills |
| `src-gemini-privacy` | https://support.google.com/gemini/answer/13594961 |
| `src-kitces-notetaker-risks` | https://www.kitces.com/blog/artificial-intelligence-ai-meeting-notetakers-note-tools-client-communication-accuracy-domentation/ |
| `src-morningstar-fired` | https://www.morningstar.com/financial-advisors/why-do-investors-break-up-with-their-financial-advisor |
| `src-ms-copilot` | https://support.microsoft.com/en-us/microsoft-copilot/privacy-faq-for-microsoft-copilot |
| `src-openai-data` | https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance |
| `src-synthid` | https://deepmind.google/models/synthid/ |
| `src-synthid-text` | https://web.archive.org/web/20251228175004/https://ai.google.dev/responsible/docs/safeguards/synthid |
| `src-anthropic-ctx-eng` | https://www.anthropic.com/research/effective-context-engineering-for-ai-agents |
| `src-anthropic-mcp` | https://www.anthropic.com/news/model-context-protocol |
| `src-anthropic-threat` | https://www.anthropic.com/threat-intelligence-report-september-2026 |
| `src-arup` | https://fortune.com/europe/2024/05/17/arup-deepfake-fraud-scam-victim-hong-kong-25-million-cfo/ |
| `src-claude-code-settings` | https://code.claude.com/docs/en/settings |
| `src-claude-connectors` | https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities |
| `src-claude-financial-advisors` | https://claude.com/resources/articles/claude-for-financial-advisors |
| `src-claude-privacy-training` | https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training |
| `src-claude-skills-use` | https://support.claude.com/en/articles/12512180-use-skills-in-claude |
| `src-claude-watermark` | https://www.anthropic.com/news/claude-text-watermark |
| `src-dellacqua` | https://www.hbs.edu/faculty/Pages/item.aspx?num=64700 |
| `src-finra-inj` | https://www.finra.org/rules-guidance/key-topics/artificial-intelligence/understanding-generative-ai-and-prompt-injection-fundamentals |
| `src-kitces-advisortech` | https://www.kitces.com/blog/the-latest-in-financial-advisortech-august-2026-ycharts-zephyr-hadrius-greenboard-feathery/ |
| `src-openai-retention` | https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt |
| `src-sec-ai` | https://www.sec.gov/newsroom/press-releases/2024-36 |
| `src-zheng-persona` | https://aclanthology.org/2024.findings-emnlp.888/ |
| `src-advisers-fiduciary` | https://www.govinfo.gov/content/pkg/FR-2019-07-12/html/2019-12208.htm |
| `src-agent-skills-aaif` | https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation |
| `src-anthropic-agents` | https://www.anthropic.com/research/building-effective-agents |
| `src-anthropic-chrome-safely` | https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely |
| `src-anthropic-prompting` | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices |
| `src-anthropic-skills-best-practices` | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices |
| `src-cfp-code` | https://www.cfp.net/ethics/code-of-ethics-and-standards-of-conduct |
| `src-cfp-psychology` | https://www.cfp.net/-/media/files/cfp-board/cfp-certification/2021-practice-analysis/2021-principal-knowledge-topics.pdf |
| `src-claude-code-org` | https://code.claude.com/docs/en/plugins/org |
| `src-claude-research` | https://support.claude.com/en/articles/11088861-use-research-on-claude |
| `src-daly` | https://www.sec.gov/newsroom/speeches-statements/daly-020326-artificial-intelligence-future-investment-management-remarks-investment-company-institute-ici-winter |
| `src-fbi-ic3-2025` | https://www.fbi.gov/news/press-releases/cryptocurrency-and-ai-scams-bilk-americans-of-billions |
| `src-finra2026` | https://www.finra.org/rules-guidance/guidance/reports/2026-finra-annual-regulatory-oversight-report |
| `src-irs-estate-faq` | https://www.irs.gov/newsroom/estate-and-gift-tax-faqs |
| `src-iskowitz` | https://wealthtechtoday.com/2025/07/29/ai-notetakers-and-compliance-in-wealth-management-what-firms-need-to-know/ |
| `src-metr-2025` | https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ |
| `src-onweller-2026` | https://arxiv.org/abs/2605.06635 |
| `src-openai-model-guide-gpt6` | https://openai.com/index/practical-guide-building-gpt-6/ |
| `src-td10001` | https://www.govinfo.gov/content/pkg/FR-2024-07-19/html/2024-14542.htm |
| `src-usc-42-402` | https://www.govinfo.gov/link/uscode/42/402 |
| `src-vanguard-alpha` | **[UNVERIFIED, needs source]** — find the canonical page before verifying |
| `src-wiretap` | https://www.govinfo.gov/link/uscode/18/2511?link-type=html |
| `src-advisers-204-2` | https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol5/pdf/CFR-2024-title17-vol5-sec275-204-2.pdf |
| `src-anthropic-api-credits` | https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers |
| `src-anthropic-certs` | https://support.claude.com/en/articles/10015870-what-certifications-has-anthropic-obtained |
| `src-anthropic-chrome-permissions` | https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide |
| `src-anthropic-thinking` | https://www.anthropic.com/news/claude-3-7-sonnet |
| `src-arena-board` | https://arena.ai/leaderboard/chat/text |
| `src-brown-few-shot` | https://arxiv.org/abs/2005.14165 |
| `src-brynjolfsson` | https://www.nber.org/papers/w31161 |
| `src-cfp-7step` | https://www.cfp.net/-/media/files/cfp-board/standards-and-ethics/compliance-resources/guide-to-financial-planning-process.pdf |
| `src-chatgpt-finances` | https://help.openai.com/en/articles/20001222 |
| `src-chatgpt-index` | https://techcrunch.com/2025/07/31/your-public-chatgpt-queries-are-getting-indexed-by-google-and-other-search-engines |
| `src-claude-code-marketplace` | https://code.claude.com/docs/en/plugins/create-marketplace |
| `src-claude-memory` | https://claude.com/resources/articles/memory |
| `src-claude-personal-finance` | https://support.claude.com/en/articles/18185620-use-personal-finance-with-claude |
| `src-claude-plugins-page` | https://claude.com/changelog/plugins-page |
| `src-claude-projects-what` | https://support.claude.com/en/articles/9517075-what-are-projects |
| `src-colorado-sb26-189` | https://leg.colorado.gov/bills/sb26-189 |
| `src-dahl-fictions` | https://academic.oup.com/jla/article/16/1/64/7699227 |
| `src-deepseek` | https://www.wiz.io/blog/wiz-research-uncovers-exposed-deepseek-database-leak |
| `src-eo-14434` | https://www.whitehouse.gov/presidential-actions/2026/09/inaugurating-the-era-of-super-intelligence/ |
| `src-eu-ai-act` | https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng |
| `src-finra2507` | https://www.finra.org/rules-guidance/notices/25-07 |
| `src-finra2614` | https://www.finra.org/rules-guidance/notices/26-14 |
| `src-gemini-workspace` | https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub |
| `src-gtig-ai` | https://cloud.google.com/blog/topics/threat-intelligence/threat-actor-usage-of-ai-tools |
| `src-i706` | https://www.irs.gov/instructions/i706 |
| `src-irc-2512` | https://www.govinfo.gov/link/uscode/26/2512 |
| `src-irs-guidance-primer` | https://www.irs.gov/newsroom/understanding-irs-guidance-a-brief-primer |
| `src-irs-roth-iras` | https://www.irs.gov/retirement-plans/roth-iras |
| `src-irs-traditional-iras` | https://www.irs.gov/retirement-plans/traditional-iras |
| `src-iss-ai-policy` | https://www.issmarketintelligence.com/resources/ai-adoption-set-to-rise-amongst-advisors/ |
| `src-joa-prompt` | https://www.journalofaccountancy.com/newsletters/a-a-focus/writing-an-effective-ai-prompt-for-an-audit/ |
| `src-kitces-aisearch` | https://www.kitces.com/blog/artificial-intelligence-ai-search-engine-optimization-seo-financial-advisor-marketing-content-strategy/ |
| `src-livebench` | https://livebench.ai/ |
| `src-meta-feed` | https://www.tomsguide.com/computing/online-security/meta-ais-discover-feed-is-full-of-revealing-personal-info-heres-how-to-protect-your-privacy |
| `src-ms-copilot-edp` | https://learn.microsoft.com/en-us/copilot/plan/enterprise-data-protection |
| `src-noy-zhang` | https://www.science.org/doi/10.1126/science.adh2586 |
| `src-openai-prompt-guidance` | https://developers.openai.com/api/docs/guides/prompt-guidance |
| `src-openai-provenance` | https://help.openai.com/en/articles/8912793-provenance-signals-in-content-processed-by-openai-tools |
| `src-sec-withdraw` | https://www.sec.gov/rules-regulations/2025/06/s7-12-23 |
| `src-sg-deepfake-2026` | https://mothership.sg/2026/05/pm-wong-zoom-deepfake-scam/ |
| `src-uae-voice` | https://www.forbes.com/sites/thomasbrewster/2021/10/14/huge-bank-fraud-uses-deep-fake-voice-tech-to-steal-millions/ |
| `src-0din-gemini` | https://0din.ai/blog/phishing-for-gemini |
| `src-3b1b-llm` | https://www.youtube.com/watch?v=LPZh9BOjkQs |
| `src-aa` | https://artificialanalysis.ai/models |
| `src-aa-index` | https://artificialanalysis.ai/methodology/intelligence-benchmarking |
| `src-advisers-206-4-7` | https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.206(4)-7 |
| `src-advisor360-2026` | https://www.businesswire.com/news/home/20260113913247/en/ |
| `src-anthropic-browser-access` | https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript |
| `src-anthropic-fluency` | https://academy.claude.com/courses/ai-fluency-framework-foundations |
| `src-anthropic-injection` | https://www.anthropic.com/research/prompt-injection-defenses |
| `src-anthropic-threat-aug25` | https://www.anthropic.com/news/detecting-countering-misuse-aug-2025 |
| `src-api-migration-2026-10-21` | https://platform.claude.com/docs/en/api/migration-2026-10-21 |
| `src-arena-rename` | https://arena.ai/blog/lmarena-is-now-arena |
| `src-ascii-smuggling` | https://embracethered.com/blog/posts/2024/m365-copilot-prompt-injection-tool-invocation-and-data-exfil-using-ascii-smuggling/ |
| `src-charlotin` | https://www.damiencharlotin.com/hallucinations/ |
| `src-chatgpt-pricing` | https://chatgpt.com/pricing/ |
| `src-claude-code-host` | https://code.claude.com/docs/en/plugins/host-marketplace |
| `src-claude-projects-rag` | https://support.claude.com/en/articles/11473015-retrieval-augmented-generation-rag-for-projects |
| `src-claude-web-search` | https://support.claude.com/en/articles/10684626-enable-and-use-web-search |
| `src-colorado-ag-ai` | https://coag.gov/ai/ |
| `src-deloitte` | https://www.deloitte.com/us/en/insights/industry/financial-services/deepfake-banking-fraud-risk-on-the-rise.html |
| `src-directory` | https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory |
| `src-drift` | https://www.finra.org/rules-guidance/guidance/salesloft-drift-AI-supply-chain-attack |
| `src-finra-4511` | https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol4/pdf/CFR-2024-title17-vol4-sec240-17a-4.pdf |
| `src-finra2410` | https://www.finra.org/rules-guidance/notices/24-10 |
| `src-gemini-api-terms` | https://ai.google.dev/gemini-api/terms |
| `src-gemini-models` | https://ai.google.dev/gemini-api/docs/models |
| `src-gemini-plans` | https://gemini.google/subscriptions/ |
| `src-gemini-ratelimits` | https://ai.google.dev/gemini-api/docs/rate-limits |
| `src-ibm-breach-2026` | https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average |
| `src-ibm-rag-video` | https://www.youtube.com/watch?v=T-D1OfcDW1M |
| `src-investmentnews-t3-2026` | https://www.investmentnews.com/fintech/ai-moves-from-novelty-to-backbone-as-advisors-reshape-fintech-stacks/265643 |
| `src-irc-401a9` | https://www.govinfo.gov/content/pkg/USCODE-2023-title26/html/USCODE-2023-title26-subtitleA-chap1-subchapD-partI-subpartA-sec401.htm |
| `src-irc-408a` | https://www.govinfo.gov/link/uscode/26/408A |
| `src-irm-4-10-7` | https://www.irs.gov/irm/part4/irm_04-010-007 |
| `src-irm-5-5-2` | https://www.irs.gov/irm/part5/irm_05-005-002 |
| `src-irs-premium-credit` | https://www.irs.gov/affordable-care-act/individuals-and-families/questions-and-answers-on-the-premium-tax-credit |
| `src-karpathy-intro` | https://www.youtube.com/watch?v=zjkBMFhNj_g |
| `src-openai-hallucinate-post` | https://openai.com/index/why-language-models-hallucinate/ |
| `src-pew-ai-summaries` | https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ |
| `src-rohrer` | https://doi.org/10.1037/edu0000001 |
| `src-rp-2022-32` | https://www.irs.gov/pub/irs-drop/rp-22-32.pdf |
| `src-sampling` | https://artefact2.github.io/llm-sampling/ |
| `src-sec-34-107098` | https://www.federalregister.gov/d/2026-25395 |
| `src-sec-recordkeeping-2026` | https://www.federalregister.gov/d/2026-25395 |
| `src-tools3` | https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research |
| `src-trailofbits-image` | https://blog.trailofbits.com/2025/08/21/weaponizing-image-scaling-against-production-ai-systems/ |
| `src-unit42-ipi` | https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/ |
| `src-anthropic-deprecation-commitments` | https://www.anthropic.com/news/deprecation-commitments |
| `src-anthropic-fluency-index` | https://academy.claude.com/tutorials/the-ai-fluency-index |
| `src-anthropic-models-overview` | https://platform.claude.com/docs/en/models/overview |
| `src-anthropic-prompting-101` | https://www.youtube.com/watch?v=ysPbXH0LpIE |
| `src-anthropic-reduce-hallucinations` | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations |
| `src-bostrom-superintelligence` | https://nickbostrom.com/papers/how-long-before-superintelligence/ |
| `src-bucinca-trust` | https://arxiv.org/abs/2102.09692 |
| `src-capitalone` | https://www.capitalone.com/digital/facts2019/ |
| `src-clark-path` | https://files.eric.ed.gov/fulltext/EJ971752.pdf |
| `src-claude-skills-what` | https://support.claude.com/en/articles/12512176-what-are-skills |
| `src-equifax` | https://www.gao.gov/products/gao-18-559 |
| `src-finra-agents-2026` | https://www.finra.org/media-center/blog/observations-on-ai-agents |
| `src-hallowell` | *not applicable* |
| `src-idor-pub120` | https://tax.illinois.gov/research/publications/pubs/retirement-income.html |
| `src-il-pipa` | https://www.ilga.gov/Documents/legislation/ilcs/documents/081505300K10.htm |
| `src-il-retirement-subtraction` | https://www.ilga.gov/Documents/legislation/ilcs/documents/003500050K203.htm |
| `src-irc-402a` | https://www.govinfo.gov/link/uscode/26/402A |
| `src-irmaa-1395r` | https://www.govinfo.gov/content/pkg/USCODE-2023-title42/html/USCODE-2023-title42-chap7-subchapXVIII-partB-sec1395r.htm |
| `src-irs-590b` | https://www.irs.gov/publications/p590b |
| `src-irs-8606` | https://www.irs.gov/forms-pubs/about-form-8606 |
| `src-kessler` | *not applicable* |
| `src-kitces-productivity` | https://www.kitces.com/blog/advisor-productivity-key-drivers-practice-management-team-structure-revenue-client-pricing-success/ |
| `src-laplace` | https://www.gutenberg.org/ebooks/58881 |
| `src-metr-uplift-update` | https://metr.org/blog/2026-02-24-uplift-update/ |
| `src-morningstar` | https://www.morningstar.com/business/insights/blog/financial-advisor-ai-conversations |
| `src-notice-2010-84` | https://www.irs.gov/irb/2010-51_IRB |
| `src-openai-pricing` | https://developers.openai.com/api/docs/pricing |
| `src-openai-retire-4o` | https://help.openai.com/en/articles/20001051-retiring-gpt-4o-and-other-chatgpt-models |
| `src-owasp` | https://genai.owasp.org/2026/09/01/owasp-genai-security-project-unveils-2026-top-10-for-llm-applications-new-agent-control-standard-and-sponsors-as-community-tops-30000-members/ |
| `src-rao-2026` | https://arxiv.org/abs/2604.03173 |
| `src-rightcapital-iris` | https://www.accessnewswire.com/newsroom/en/business-and-professional-services/rightcapital-launches-iristm-the-first-planning-focused-ai-agent-designed-to-transform-the-fin-1180326 |
| `src-rosenshine-principles` | https://files.eric.ed.gov/fulltext/EJ971753.pdf |
| `src-secure2-107` | https://www.govinfo.gov/content/pkg/PLAW-117publ328/html/PLAW-117publ328.htm |
| `src-zamfirescu-johnny` | https://people.eecs.berkeley.edu/~bjoern/papers/zamfirescu-johnny-chi2023.pdf |


---

## Retrieval notes

What happened the last time somebody tried, and what it does and does not say
about the source.

### `src-anthropic-deprecations`

Pass I, 2026-12-11: Session 2's claims (the model id on its two captures; temperature removed in API version 2026-10-21) rest on the 2026-12-07 read recorded in FACTS claude-model-ids-and-retirements and claude-sampling-params-removed, so the session-2 retrieval date is that read; the earlier 2026-10-11 date predated the removal. OPENED on 2026-10-02 and RE-OPENED on 2026-10-04 (platform.claude.com is reachable from this build). On 2026-10-04 every date the page carried on 2026-10-02 was unchanged; the not-sooner-than dates of the current and legacy models were added to the scope for the §02 calendar's new rows. The published date is the page's most recent deprecation announcement (Claude Sonnet 4.5, 30 September 2026); the page is updated in place with every announcement. RE-OPENED in full on 2026-10-12, after FACTS claude-model-ids-and-retirements read it in full on 2026-10-11: every date in the §02 calendar is unchanged, and the table now also lists claude-haiku-5-5 (Active, not sooner than 7 October 2027), with claude-haiku-4-5-20251001 still Active and not sooner than 15 October 2026. Audit 2026-10-27 (fetched in full): verified. Every one of the 24 dates, the lifecycle terms, the 60 days' notice and the testing advice match the live table; the page has added Mythos rows and an API parameter deprecations section (see scope). Audit 2026-11-14 (fetched in full): claude-fable-5-2 and claude-mythos-5-2 added, Active, not sooner than 9 November 2027; claude-fable-5-1 stays Active (1 September 2027); claude-sonnet-4-5-20250929 still retires 30 November 2026. Session 0.1 and Session 1 name Fable 5.2; the Session 2 sentence is dated October 2026 and the Session 5 calendar is a 12 October snapshot, both left as written (register). Later on 2026-11-14 the Session 5 §02 calendar gained the claude-fable-5-2 row and its source line reads opened 14 November 2026. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read in full. MOVED: claude-sonnet-4-5-20250929 is Retired (30 November 2026) and claude-opus-4-5-20251101 is Deprecated (23 November 2026, retiring 22 January 2027); FACTS claude-model-ids-and-retirements and claude-opus-4-5-retirement. last_retrieved is not advanced because Session 5 and Case 5 still state the retirement as upcoming. The registry pass read the page's markdown the same day: 25 rows in the lifecycle table (FACTS claude-model-lifecycle-table-2026-12) and "For publicly released models, Anthropic gives at least 60 days' notice before retirement."; the API parameter table removes temperature, top_p and top_k in API version 2026-10-21 (FACTS claude-sampling-params-removed). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: deprecations page read in full 2026-12-07 (findings/P2-anthropic.md A9); Session 0.1 uses the four current model names only. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) Session 5 and Case 5 now state the Sonnet 4.5 retirement in the past tense and quote the sentence the page carried when read in full on 2026-12-07 and 2026-12-08 ("Requests to retired models fail."), so last_retrieved is advanced to the 2026-12-07 read. published is the page's most recent announcement, "2026-11-23: Claude Opus 4.5 model" (findings/P5-batch-1.md). The table marks every unretired, undeprecated row Active and none Legacy; the Session 5 calendar uses the table's three words. Re-read 2026-12-25 for the Session 3 use: the claim still holds.

### `src-wolfram`

Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: the essay page answered a plain fetch by the registry pass once the host was allowed (HTTP 200): title, "February 14, 2023" and the section list ("It's Just Adding One Word at a Time" onward) match the record. Audit 2026-12-08 (semester overhaul, Chrome read, browser-read-results A23): the essay text was compared against the pages' quotations; Session 3 Appendix C4 misquoted one sentence, which reads "It can "integrate" it only if it's basically riding in a fairly simple way on top of the framework it already has." The page now carries that wording.

### `src-regsp`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Adopted 16 May 2024; published 3 June 2024 at 89 FR 47688. Link filled with the Federal Register document. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: (semester overhaul, Phase 2 research) the same final rule was read in full on govinfo.gov (89 FR 47688, https://www.govinfo.gov/content/pkg/FR-2024-06-03/html/2024-11116.htm), not at this record's federalregister.gov link, whose full-text pages redirect to a host the build cannot reach; no retrieval date is written for a different URL. 17 CFR 248.30(a)(4)(iii) and (a)(5)(i) are quoted in FACTS reg-sp-compliance. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): rule text read 2026-12-08 on govinfo and the Federal Register API (findings/P5-batch-4.md). Scope rewritten to the quoted text: the 72 hours is what the firm's policies must be reasonably designed to ensure of a service provider, not a duty the rule places on the vendor directly. 17 CFR 248.3 READ 2026-12-25 on govinfo.gov (CFR 2024 edition): (t)(1) "Nonpublic personal information means: (i) Personally identifiable financial information; and (ii) Any list, description, or other grouping of consumers ... that is derived using any personally identifiable financial information that is not publicly available information"; (u)(1) "Personally identifiable financial information means any information: (i) A consumer provides to you to obtain a financial product or service from you; (ii) About a consumer resulting from any transaction involving a financial product or service between you and a consumer; or (iii) You otherwise obtain about a consumer in connection with providing a financial product or service to that consumer." Session 1's glossary row follows these words.

### `src-anthropic-terms`

Opened directly on 2026-09-27: the Commercial Terms (effective 17 June 2025), the Consumer Terms (effective 8 October 2025), the Privacy Policy (effective 10 September 2026) and the 28 August 2025 news post on the consumer training change. The consumer-side retention figures (five years if training is allowed, 30 days if not) are stated in the news post and on the Claude Code data-usage page; privacy.claude.com itself could not be opened. Earlier retrieval 2026-08-14. Audit 2026-10-27 (fetched in full): verified. Commercial Terms (17 June 2025), Consumer Terms dated 2025-10-08, Privacy Policy (10 September 2026) and the 28 August 2025 post all match. Supplement: anthropic.com/legal/consumer-terms and anthropic.com/news/updates-to-our-consumer-terms. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).

### `src-pricing`

Fetched in full 2026-08-25 for Phase 3.5, and again in full 2026-09-13 for the session-2 retrieval bridge; the table is unchanged for Sonnet 5, Opus 5 and Fable 5, and the FAQ gives the rule of thumb of one token to about 0.75 words. PULL-002 (session-2) carried a PARTIAL DATE, "2026-08", until the 2026-09-13 pull replaced it. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-14 (fetched in full): Claude Fable 5.2 and Claude Mythos 5.2 added at $8 / $40 with a 0.025x cache read; Fable 5.1, Opus 5.5, Sonnet 5.5 and both Haiku 5.5 tiers unchanged. The Session 1 tier table, cost ladder and Session 2 estimator moved to Fable 5.2 the same day, and the Session 1 document pass now prices its 108,000-token prompt at the Haiku 5.5 over-100K rate the page states. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) pricing page read in full; every figure this record supports is unchanged (FACTS claude-api-price-*, claude-output-input-ratio, claude-cache-and-batch-pricing, claude-tokenizer-4-7). The per-lesson pulls keep the dates their figures were typed.

### `src-claude-marks`

Opened directly on 2026-09-25 and again, in full, on 2026-09-27, together with the Claude Content Checker page at claude.com/check-content. Quotations below are the pages' own words. Read again in full on 2026-10-12 and found to match the 2026-10-11 reading (FACTS claude-text-watermark). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) support article read in full; its per-model table now lists the text watermark for every model it names, with a caveat for six older models at non-default sampling (FACTS claude-text-watermark).

### `src-claude-pricing`

Opened directly on 2026-09-27, with the Help Center articles on the Max plan (11049741) and on Enterprise seats (13393991) and the Claude Enterprise solutions page. The Max 20x figure is on the Help Center article, not the pricing page. Prices move without notice. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-14 (fetched in full, with Help Center 11049741): the $200 tier is now a separate plan named Ultra and Max is the single $100 tier; "Max 5x" and "Max 20x" are no longer plan names. The comparison table labels model training Opt-out on the four individual plans. Session 0.1 and Session 1 were reworded the same day; cases/case-4.html keeps the old names inside a captured prompt until its re-capture. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) claude.com/pricing page HTML read; plan prices unchanged (FACTS claude-plans). The per-lesson pulls keep their dates. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: claude.com/pricing page HTML read 2026-12-07 (findings/P2-anthropic.md A10); the Session 0.1 plan table, model list and training label were checked against its quotations.

### `src-context-windows`

Pass I, 2026-12-11: Session 2's bridge no longer cites this record; Appendix B4 rests on the definition read on 2026-12-07 (FACTS context-window-definition: "the system prompt, every message and document in the request, tool definitions"), so the session-2 retrieval date is that read. Fetched in full 2026-09-13 for the session-2 retrieval bridge. Three sentences carry the lesson's claims. On contents, everything in the request counts toward the context window, the system prompt, every message including tool results, images and documents, and the tool definitions. On accumulation, each turn's input phase contains all previous conversation history plus the current user message, and previous turns are preserved completely. On degradation, as token count grows, accuracy and recall degrade, a phenomenon the page names context rot. The page adds that chat interfaces such as claude.ai can manage the window on a rolling first-in, first-out basis. Merged on 2026-10-27 with src-anthropic-context, a second record of this same page that session-4 cited: its 2026-09-27 read opened the 100K (11 May 2023) and 200K (21 November 2023) announcements and the 1M announcement of 12 August 2025, now at claude.com/blog/1m-context; the 100K post writes 9K, not 9,000. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read in full; the definition is unchanged and the page now names context rot (FACTS context-window-definition). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: page read in full 2026-12-07 (findings/P2-anthropic.md A17); the Session 0.1 definition is unchanged. Re-read 2026-12-25 for the Session 3 use: the claim still holds.

### `src-finra2027`

Added 2026-12-07 from the semester overhaul's Phase 2 research (the AI topic and the news release read in full). It supersedes src-finra2026 as the current edition. Quotations in FACTS finra-2027-oversight-report. Session 1 Appendix A10 cites it from 2026-12-09; the Session 4 reading card still points at the 2026 report.

### `src-memory`

Audit 2026-10-27 (fetched in full): verified with corrections. All claims live; the toggle is now named Memory from chats under Settings, Your Claude; the no-organisation-controls statement for Team now applies to legacy Team plans only. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read as page HTML. MOVED: memory is "on by default for Free, Pro, Max, and Ultra plans", and on Team and Enterprise "In most organizations created on or after October 31, 2026 (Pacific Time), memory starts on for each member"; project chats also use account memory. last_retrieved is not advanced because Session 0.1 still states the earlier default. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) article read in full by the source re-read (findings/P5-batch-4.md); the article has been rewritten since October. Scope, plan list and figures corrected from its quotations: Ultra added; the Team and Enterprise default now turns on the organization's creation date (31 October 2026, Pacific Time); the settings path is "Settings > Your Claude (or Settings > Memory in the older Settings layout)"; "Owners and Primary Owners can turn memory on or off for the organization in Organization settings > Capabilities" on Team and Enterprise alike, and "Turning off memory at the organization level doesn't delete existing memory entries", which contradicts two items of the earlier scope (Team plans having no organisation-level controls; what disabling deletes); project memory is used alongside account memory unless "Use account memory" is turned off. Session 0.1 sections 01, 07, 08, 10 and 11 were rebuilt against these quotations the same day, so last_retrieved moves.

### `src-secpri`

sec.gov is egress-blocked from the build (2026-09-27). §VII's contents in scope are as reported by several consistent law-firm and compliance-firm summaries of the 17 November 2025 release; the record's H stands on the earlier verification of the AI and Regulation S-P focus, and the Appendix D9 use of the polymorphic-malware line is chipped M on the page for that reason. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the FY2027 examination priorities (sec.gov/files/2027-exam-priorities.pdf, released 2026-10-23) and the 2026 priorities press release 2025-132. Section number VII and the quoted disclaimer are not confirmed from the PDF. Audit 2026-11-14: sec.gov search results show the FY2027 priorities were released on 23 October 2026 (press release 2026-109, sec.gov/files/2027-exam-priorities.pdf); sec.gov answered 403 to a direct fetch, so neither year was read and the served pages still cite FY2026 (register). Audit 2026-11-14: the record moves from the fiscal 2026 document (sec.gov/files/2026-exam-priorities.pdf, released 17 November 2025, never read from this build) to the fiscal 2027 document, which the instructor supplied as a PDF and which was read in full; the copy is docs/changes/2026-11-14-facts-refresh/sec-fy2027-exam-priorities.pdf (20 pages, PDF created 21 October 2026). Its disclaimer reads "This statement, like all staff statements, has no legal force or effect: it does not alter or amend applicable law, and it creates no new or additional obligations for any person." It writes "super intelligence (SI)" throughout where earlier years wrote AI, and it does not mention polymorphic malware, so the two Session 4 lines that carried that phrase were reworded. The 23 October release date is from sec.gov search results (press release 2026-109), not printed in the PDF. sec.gov answers 403 to a fetch, so last_retrieved does not move. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) the PDF at the record link was downloaded through the fetch tool and its text read in full, and press release 2026-109 (October 23, 2026) was read at its slugged URL; the disclaimer and the section VII.A.2 wording are as quoted above. The per-lesson retrieval dates, which stood at 2026-10-11 (twelve days before the document was published, because the 14 November read was of an instructor-supplied copy), move to this read.

### `src-magesh`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Published 23 April 2025, doi 10.1111/jels.12413 (preprint arXiv:2405.20362); RegLab page reglab.stanford.edu/publications/hallucination-free-assessing-the-reliability-of-leading-ai-legal-research-tools kept as the secondary. More than 200 queries, May 2024, and the 17 to 33 percent rates are confirmed; the 43 percent GPT-4 figure appears only in secondary posts (GAP, see register). Audit 2026-11-14: the arXiv preprint (2405.20362, PDF fetched and read) carries the figure in Figure 4, hallucinated responses Lexis 17%, Westlaw 33%, Practical Law 17%, GPT-4 43%, with GPT-4 accurate on 49%; the 43 percent GAP is closed against the preprint. The JELS page itself was not fetched, so last_retrieved does not move. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: (semester overhaul, Phase 2 research) the arXiv version (2405.20362) was read: "each hallucinate between 17% and 33% of the time"; the journal page at the record link was not opened. Audit 2026-12-08 (browser read A25): the journal page was read. "Volume22, Issue2 June 2025 Pages 216-242"; the tools "each hallucinate between 17% and 33% of the time"; "the sample size of 202 queries"; queries on Lexis+ AI, Ask Practical Law AI and GPT-4 "were run between March 22 and April 22, 2024", on Westlaw AI-AR "between May 23–27, 2024". The 43% GPT-4 figure is in a figure, not the text. So "tested May 2024" is true of Westlaw only; Session 2 now says March to May 2024. Audit 2026-12-08 (semester overhaul, Chrome read of the journal article, browser-read-results A25 and B15): issue line "Volume22, Issue2 June 2025 Pages 216-242"; "each hallucinate between 17% and 33% of the time"; "the sample size of 202 queries"; Lexis+ AI, Ask Practical Law AI and GPT-4 "were run between March 22 and April 22, 2024" and "Queries on Westlaw's AI-AR system were run between May 23–27, 2024", so "tested May 2024" was true of Westlaw only and Session 3 now says March to May 2024. The 43% GPT-4 rate is in a figure and not in the article text; the page says so.

### `src-anthropic-dpa`

Opened directly on 2026-09-27, three reads, consistent. Incorporated by reference into the Commercial Terms (Section C, Data Privacy). Quotations in scope are the document's own words. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). 2026-12-25: read again live; the quoted lines are unchanged.

### `src-regsp-guide`

sec.gov is unreachable from the build container (FACTS reg-sp-compliance, 2026-10-11). Every figure comes from sec.gov snippets of the compliance guide, fact sheet 34-100155 and the press release, corroborated by law-firm summaries. The two negatives, no SEC notification and no 24-hour clock to the chief compliance officer, rest on their absence from the primary text plus secondary statements. Both compliance dates have passed, so the rule is in force for every covered firm. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Undated staff guide under /rules/final/2024/; the 72-hour clock should be cited to the adopting release (src-regsp). Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) the guide PDF was downloaded and read in full: "Larger entities must comply with the amendments by December 3, 2025 ... while smaller entities must comply with the amendments by June 3, 2026". The per-lesson pulls keep their dates because the page wording they support is being corrected to the rule text in a later pass (FACTS reg-sp-compliance). 2026-12-25: sec.gov answered 403 to a re-read from this build, so the Session 3 retrieval date stands.

### `src-personalization`

Audit 2026-10-27 (fetched in full): verified with corrections. Styles are no longer on the page; it now lists instructions, project instructions and skills. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).

### `src-claude-incognito`

Fetched in full on 2026-10-13 (the page reads "Updated over a week ago" and carries no publication date). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article read in full 2026-12-08 (findings/P5-batch-4.md): confirmed.

### `src-claude-retention`

Added 2026-12-25 to close DW-228: the retention figures had been chipped to article 10023580, which does not carry them. Page read in full 2026-12-25, dated July 1, 2026.

### `src-effort`

Audit 2026-10-27 (fetched in full): verified with corrections. All six claims in scope are live, including the five effort levels, xhigh on Opus 4.7 and later, and that thinking cannot be switched off on Opus 5. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read in full, and its markdown again by the registry pass: five levels (Low, Medium, High, Extra high, Max); "Low and Medium work well for routine tasks and stretch your usage further"; "High offers the best overall balance of quality and speed"; thinking cannot be turned off on six named models (FACTS claude-effort-menu). last_retrieved is not advanced because the pages that cite this record have not been checked against the new text. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) article read in full by the source re-read (findings/P5-batch-3.md): confirmed. Session 0.1 section 01 now names effort as a control in the model menu, from "The model menu next to the send button controls three settings: which Claude model you're chatting with, how much effort it puts into each response, and whether it uses thinking." and "Higher effort means more thorough responses, but they take longer and use more tokens, so you'll reach your usage limits faster." (both quoted in FACTS claude-effort-menu and findings/P2-practice-shifts.md F14).

### `src-lee-cognitive`

OPENED IN FULL on 2026-10-02 (the Microsoft Research PDF, 23 pages, text extracted and read). Until that date this record carried the link as unverified and the confidence at M, because the 2026-08 build characterised the paper by its title alone. Session 3's §06 still uses only the title claim; Session 5 uses the measured findings below. The regression coefficients are the non-standardised figures in the paper's Table 4. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: microsoft.com refused this build (HTTP 403); search confirms the PDF and the CHI 2025 publication page (microsoft.com/en-us/research/publication/the-impact-of-generative-ai-on-critical-thinking-self-reported-reductions-in-cognitive-effort-and-confidence-effects-from-a-survey-of-knowledge-workers/). Audit 2026-12-07: (semester overhaul, Phase 2 research) PDF downloaded and its first page read; title, seven authors, venue and DOI match (FACTS lee-2025-critical-thinking).

### `src-anthropic-retention`

Opened directly on 2026-09-27, with the Help Center articles on custom retention for Enterprise plans (10440198) and on retention for covered models (15425996, effective 9 June 2026) and the Claude Code data-usage page. Two Anthropic pages differ on the Enterprise chat default (30 days standard against "indefinitely unless a custom period is set"); the lesson states only what both agree on. Audit 2026-10-27 (fetched in full): verified with corrections. The page no longer states a blanket 30-day standard API retention; it says content "is not retained by default; the exception is Covered Models, which require 30-day retention", and defers the rest to the commercial data retention policy (privacy.claude.com article 7996866, unreachable from the build). Help Center 15425996 (Covered Models, effective 9 June 2026) states the 30 days; Help Center 10440198 states the Enterprise default as indefinite. The three lesson sentences that stated 30 days were reworded and chipped to FACTS claude-api-retention. Supplements: both Help Center articles. Audit 2026-11-14 (fetched in full): Fable 5.2 and Mythos 5.2 joined the Covered Models on 9 November 2026; nothing else changed. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read in full; the quoted sentences are unchanged. The page now opens with three arrangements (Legacy ZDR, HIPAA readiness, EFS ZDR in beta), and the Privacy Center article 7996866, readable now, says API inputs and outputs are deleted "within 30 days of receipt or generation"; see FACTS claude-api-retention for the two wordings.

### `src-finra2409`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) Notice page read through the fetch tool: dated June 27, 2024, no banner of rescission; the 2027 FINRA oversight report, published the same day, lists it as a current resource (FACTS finra-24-09-status).

### `src-aa-leaderboard`

artificialanalysis.ai is unreachable from the build container (FACTS leaderboard-snapshot-aa, 2026-10-11); the snapshot is read from primary-domain search snippets and carried at M. Effort tiers matter: Opus 5.5 at High scores 54 against 58 at Max, and GPT-6 Astra at High scores 51. The scores are not comparable with the index figures in the July 2026 scatter, which src-aa carries. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the dated launch articles (artificialanalysis.ai/articles/claude-opus-5-5 and /claude-sonnet-5-5); re-read the board the week before Session 1. Audit 2026-11-14 (page fetched and read; the host is allowed since that day): the index is v5.0.1 and the page's own summary lists Claude Fable 5.2 (Max) 65, Fable 5.2 (Xhigh) 62, Fable 5.2 (High) 62, Gemini 4 Carbon (High) 60 and Claude Opus 5.5 (Max) 59. The 7 October snapshot (v4.3.2) left the Session 1 table. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read in full. MOVED to v5.0.2: Claude Fable 5.2 (Max) 65, GPT-6.2 Astra (Max) 62, Gemini 4 Neon (Xhigh) 62, Gemini 4 Carbon (High) 60, Claude Opus 5.5 (Max) 59 (FACTS leaderboard-snapshot-aa). The effort example above is stale: Opus 5.5 is 52 at High and 59 at Max. last_retrieved is not advanced because Session 1 still shows the 14 November snapshot. Read in full 2026-12-07 (P2-benchmarks) and again 2026-12-08 (findings/P5-batch-2.md): index v5.0.2; the top-five sentence and the cost-per-task rows are in FACTS leaderboard-snapshot-aa, aa-frontier-scatter-2026-12 and aa-effort-variants-2026-12. Claude Opus 5.5 is 52 at High and 59 at Max on v5.0.2; the 54 against 58 pair above was an October reading on an older index version. M stays: a live board.

### `src-agent-skills`

Opened directly on 2026-09-27. Audit 2026-10-27 (fetched in full): verified with corrections. Page title is now Agent Skills; the name and description limits and the plan list are verbatim; the page has added reserved words (anthropic, claude) and a no-XML rule for the frontmatter. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: page read in full 2026-12-08 (findings/P5-batch-2.md); the Session 0.1 defect hunt was keyed to its name and description rules. Added 2026-12-25 (instructor decision 0.1.2): the Help Center article "Use Skills in Claude" (support.claude.com/en/articles/12512180, read the same day) says skills are available on Free, Pro, Max, Ultra, Team and Enterprise plans and that Free users can "upload your own from your skills list"; the developer documentation omits Free for custom upload. The page follows the Help Center until a Free account is tried.

### `src-anthropic-ctx`

Audit 2026-10-27 (fetched in full): verified with corrections. The engineering address redirects (308) to /research/; the page's H1 is Introducing Contextual Retrieval and it credits research and writing to Daniel Ford. The 35, 49 and 67 percent reductions, the 5.7 to 1.9 percent failure rates, the 200K threshold and the three datasets are all on the page. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).

### `src-cve`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The MSRC advisory is the primary; the EchoLeak name is Aim Security's; the NVD record at nvd.nist.gov/vuln/detail/CVE-2025-32711 was not confirmed from a browser. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B27): MSRC page read; identifier, score, release date and no-user-interaction confirmed. Scope rewritten to the page's words.

### `src-kalai`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. arXiv 2509.04664, posted 4 September 2025; the earlier retrieval date of 2025-05-11 predates the paper and is withdrawn. The DeepSeek-V3 on 11 May 2025 fixture in scope is not visible in search results (GAP, see register). Audit 2026-11-14 (PDF fetched and read): the paper states "The language model was DeepSeek-V3 (600 B parameters), accessed via the DeepSeek app on 11 May 2025" for the birthday probe; the dissertation-title table used models "freely accessed 2025-05-09". The fixture GAP is closed; the date belongs to the birthday example. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) arXiv listing read: title, the four authors, submitted 4 September 2025, v1 only. The Session 1 reading card links OpenAI's post of the same name, a different document, which now has its own record (src-openai-hallucinate-post); this record no longer declares the reading card.

### `src-kitces-notetakers`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Byline Michael Kitces, dated 17 March 2025 (not 15 January). The more-than-one-to-one ratio, the solo pattern and the satisfaction ranking are confirmed; the UHNW drop-off, the fourfold plan rate and the $60 to $80 pricing were not seen in results (GAP, see register). Audit 2026-11-14 (page fetched in full): published 17 March 2025 per the page metadata, and the three figures the earlier audit could not see are on the page: AI meeting-note use at "nearly 4X the rate" for the most extensive plans, "a precipitous drop-off" among ultra-high-net-worth clientele, and notetakers "charging $60–$80/month or more". The three Session 3 body mentions that read 15 Jan 2025 were corrected to 17 March 2025. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read in full, and again by the registry pass the same day. Its text carries no 18% figure (if present it is inside a chart image, which answers 403) and never says "Research on the Financial Planning Process"; the 18% sentence is in Kitces's 27 August 2025 article (record src-kitces-notetaker-risks). The time claim on the page is a ratio: "the average financial advisor spends more than one hour in meeting preparation and follow-up client-servicing tasks for every hour they spend in client meetings." The satisfaction sentence holds verbatim.

### `src-models`

Re-fetched 2026-09-13 at the page's current address for session-2 §01. Every Claude model ID is a pinned snapshot, including the dateless IDs from the 4.6 generation on; Fable 5.1 is the current flagship at $10 / $50 per MTok and Fable 5 is listed as a legacy model, still available. Audit 2026-10-27 (fetched in full): verified with corrections. Until this audit the scope named Haiku 4.5 at 200K as the fourth current model; the page now lists Haiku 5.5 at 1M and Haiku 4.5 among the legacy models. Same page as src-anthropic-models-overview (that record's address redirects here); the two records are not merged because the other one is cited only by session-5, which this pass does not touch. Audit 2026-11-14 (fetched in full): Claude Fable 5.2 (claude-fable-5-2, not sooner than 9 November 2027) replaced Fable 5.1 as the first of the four latest models; 1M context and 128K output on all four. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) models overview read in full; 1M context and 128K output unchanged for the four current models (FACTS claude-context-window). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: models overview read in full 2026-12-07 (findings/P2-anthropic.md A8); 1M context unchanged. Re-read 2026-12-25 for the Session 3 use: the claim still holds.

### `src-rp-2026-35`

PDF read in full text 2026-12-28. Replaced each autumn by the next year’s revenue procedure.

### `src-cfp-genai`

NOT RETRIEVED. cfp.net and the press-release hosts are egress-blocked from this build environment (2026-09-25). The title, the February 2025 date and the substance in scope come from search-engine summaries of the guide and of CFP Board's press release of 25 February 2025, which is why the confidence is M. The instructor holds the PDF (instructor-notes/session-3.md, the 09-21 night) and can raise it by reading the page. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Page and PDF exist on cfp.net with the stated date; the pseudonym wording stays M until the PDF is read. Audit 2026-11-29: host not reachable from this build; search returns the guide itself as a PDF (cfp.net/-/media/files/cfp-board/standards-and-ethics/compliance-resources/cfp-board-ethics-and-generative-ai-checklist.pdf) and did not return this record's landing URL, so the landing URL is unconfirmed today; the link is left as is. Audit 2026-12-07: the landing page at the record link was read by the registry pass once cfp.net was allowed: "Generative AI Ethics Guide: A Checklist for Upholding the Code and Standards", "February 25, 2025", with a link to download the checklist; the news release of the same date was read too (FACTS cfp-genai-guide). The checklist PDF was not read, so the pseudonym wording in scope is still unverified and the record stays M.

### `src-claude-projects`

Fetched in full on 2026-10-13 (the page reads "Updated over a week ago" and carries no publication date). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read as page HTML: "A new version of projects is now available in beta, rolling out in stages ... In the new version, a project is one conversation"; still stated for the classic version: "Free users can create a maximum of five projects." A learner's Projects screen may differ. last_retrieved is not advanced because Session 0.1 has not been checked against the new text.

### `src-google-ptcf`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. October 2024 edition; first edition April 2024. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read A04): the live link returns "File not found - 404"; the guide was read at the archive capture of 20 January 2026, https://web.archive.org/web/20260120054653/https://services.google.com/fh/files/misc/gemini-for-google-workspace-prompting-guide-101.pdf. Cover: "Prompting guide 101 / A quick-start handbook for effective prompts / October 2024 edition"; page 2: "The four main areas to consider when writing an effective prompt are: Persona, Task, Context, Format".

### `src-openai-deprecations`

Added 2026-12-07 from the semester overhaul's Phase 2 research (page read in full). Dates in FACTS openai-api-deprecations-early-2027. Cited by Session 5 from 2026-12-10 (semester overhaul, pass G).

### `src-t3-survey`

As summarized by Kitces.com Weekend Reading, March 2026. Re-checked 2026-10-04: kitces.com, investmentnews.com and dwealth.news were egress-blocked from this build; a fresh search returned 2,906 responses, 52.2%, 42.9% and 14 note-taking tools, unchanged. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Primary PDF found; 2,906 responses, 95 percent RIA, 52.2 percent (from 41.8) and 42.9 percent confirmed by Kitces, BusinessWire (2026-03-10) and InvestmentNews. Could be raised to H; one chip is in session-5, which this pass does not touch. Audit 2026-11-14 (PDF fetched and read, 91 pages): 2,906 responses; AI search and generative language at 52.15% total category market penetration against 41.78% a year earlier; AI notetaking solutions at 42.86%. The page figures are these, rounded to one decimal. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) PDF downloaded and text-extracted, the second full read: 2,906 responses, 52.15% against 41.78%, AI notetaking 42.86% (FACTS adoption-t3-2026, now H; per-tool shares in FACTS t3-2026-notetaker-shares). The record could be raised to H; left at M here because the inline chips on Sessions 2 and 5 are M and page markup is a later pass. Audit 2026-12-08 (semester overhaul, Chrome read of the PDF, browser-read-results A11): printed page 61 table "AI Notetaking Solutions" read on screen, "Total Category Market Penetration 42.86%", "Category Average Rating: 7.58"; fielded "November and December, 2025, January and the first half of February, 2026"; the methodology says "any rating of 7.00 or above represents user satisfaction" and never states a maximum, so pages say "average user rating", not "out of 10". Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.

### `src-anthropic-aup`

Added 2026-12-07 from the semester overhaul's Phase 2 research (page HTML read; the finance bullet and the two controls were read, not every line). The published date is the policy's stated effective date. Announcement: anthropic.com/news/2026-usage-policy-update. Quotations in FACTS anthropic-usage-policy-2026-12-08. Session 1 section 06 cites it from 2026-12-09. Re-read 2026-12-25: effective 8 December 2026; the quotations used on both pages are unchanged; the Exclusions list was read in full.

### `src-anthropic-cowork-safely`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. The practice-shifts research read the first half in full (F45, F48) and the Anthropic research read the page HTML (B3). The registry pass fetched the page the same day and found the quoted lines. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) cited by Session 0.1 section 05 for the reason behind "look, do not connect".

### `src-anthropic-prompting-newest`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F2 to F4, F12, F15, F25, F43). The registry pass fetched the page the same day and found the quoted lines. Session 1 and Session 2 cite it.

### `src-claude-code-skills`

OPENED on 2026-10-04 (code.claude.com is reachable from this build). The documentation is updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified with corrections. Page title is now Extend Claude with skills. Every frontmatter field is now optional and only description is recommended; the folder name supplies the skill name. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) findings/P5-batch-1.md read the page and its markdown on 2026-12-08 and corrected the model field: "Model for the turn when you run this skill with /name. Accepts /model values, or inherit for the active model. When Claude runs the skill, the session keeps its model." Scope and the Session 5 sentence now say so. last_retrieved is not advanced here: other pages cite this record and were not re-read against it in this pass.

### `src-gemini-privacy`

NOT RETRIEVED. support.google.com is egress-blocked from this build environment (2026-09-27). The figures in scope come from search-engine summaries of this hub and of "Manage and delete your activity in Gemini Apps" (answer 13278892), which is why the confidence is M. Read both pages before teaching the numbers. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): the hub (dated "Last updated: December 2, 2026") and help answer 13278892 were read in full on 2026-12-08 (findings/P5-batch-2.md; browser-read-results.md C06). The setting is "Gemini History", not "Keep Activity" or "Gemini Apps Activity"; "72 hours" is nowhere on the page and the off-state figure is "around 2 months". Scope and use lines rewritten to the quotations. Confidence left at M so the chips on pages outside this pass still match; the read supports H. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H. 2026-12-25: read again live; the quoted lines are unchanged.

### `src-kitces-notetaker-risks`

Added 2026-12-07 from the semester overhaul's Phase 2 research and read again by the registry pass the same day (page metadata: published 2025-08-27, modified 2025-10-20). The byline, Ben Henry-Moreland, was read on 2027-01-02. This is where the 18% figure is stated in text.

### `src-morningstar-fired`

NOT RETRIEVED. morningstar.com is egress-blocked from this build environment (2026-10-02). The figures in scope are consistent across four reports found (Financial Advisor magazine, InsuranceNewsNet, Institutional Investor's RIA Intel, the IFA Magazine podcast with both authors); the reports give the sample as 184 investors in one and 185 in another, and the page says "about 185". Re-checked 2026-10-04: morningstar.com and the secondary hosts were still blocked; a fresh search returned the same six shares and 184 investors. The exact title and publication date were not read off the report, so both are recorded as the reports give them, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Canonical Morningstar article bylined Labotka, 12 April 2023; 184 of 3,003 across three 2021 to 2022 surveys; the 185 variant is unsupported and dropped. Audit 2026-11-14 (page fetched): "We gathered data from 184 investors who have previously fired their financial advisor"; the two Session 5 sentences that read about 185 now read 184. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read: "Danielle Labotka Apr 12, 2023"; 184 investors; "Quality of financial advice/services (32% of responses)". Held.

### `src-ms-copilot`

NOT RETRIEVED. support.microsoft.com is egress-blocked from this build environment (2026-09-27). The figures in scope come from search-engine summaries of this FAQ and of "Conversation history in Microsoft Copilot", which is why the confidence is M. Read both pages before teaching the numbers. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The setting is named Training on conversation activity (and Training on voice conversations) on Microsoft's privacy-controls page; the takes-effect-within-30-days clause is on no returned page and is dropped. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): FAQ and sibling privacy pages read on 2026-12-08 (findings/P5-batch-4.md; browser-read-results.md A18). The record described the retired app; scope rewritten. The current app's retention period is an open gap, marked on the page. Re-read 2026-12-25 (instructor decision 4.6): the two pages for the app available since 18 August 2026 (support.microsoft.com privacy/microsoft-copilot/overview and activity-history) state no keeping period. The older app's FAQ gives 18 months and tells users to sign in to the updated app by 31 December 2026 to keep their chats.

### `src-openai-data`

NOT RETRIEVED. help.openai.com and openai.com are egress-blocked from this build environment (2026-09-27). The figures in scope come from search-engine summaries of this article and of "Chat and file retention in ChatGPT" (article 8983778), which is why the confidence is M. Read both pages before teaching the numbers. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the retention figures belong to Chat and file retention in ChatGPT (help.openai.com article 8983778). Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): both articles were read in full on 2026-12-08 (findings/P5-batch-3.md). "ChatGPT for Healthcare" and "(formerly Team)" are not on the page and are dropped from scope; the retention sentences are attributed to article 8983778 (https://help.openai.com/en/articles/8983778-chat-and-file-retention-in-chatgpt). Confidence left at M so chips on pages outside this pass still match; the read supports H. 2026-12-25: raised to H on decision 6.1 of 2026-12-12; the retention sentences moved to src-openai-retention. This record now backs the training setting only.

### `src-synthid`

Fetch ATTEMPTED 2026-08-25 and REFUSED before it reached the source: the Google DeepMind host is not permitted by the build environment's egress policy (HTTP 403 on CONNECT). This is a statement about this environment, NOT about the source — the source is not known to have moved or gone. No date is written, because no retrieval happened. Listed in docs/source-verification-queue.md as instructor work. STILL OPEN AFTER 2026-08-25, and this record now says which references are open rather than leaving them to be counted by hand. `src-synthid-text` was added that day for a page that WAS retrieved, and it closed exactly one of the eleven references — session-4:1476, the factual-responses claim. The other ten remain on this key and this page has still never been loaded: :1412 and :1416 are C2PA metadata and soft-binding claims that belong to the C2PA specification rather than to Google; :1425 and :1440 are the tournament-sampling mechanism, whose real authority is the Nature paper the retrieved page names and which no build has read either; :1443 and :1457 are image, video and audio robustness, which the retrieved page does not cover at all; :1460 is the adoption-figure paragraph, whose second sentence asserts what a page nobody has loaded currently says and now carries [UNCONFIRMED]; :1493 is the formatter-erases-the-slack claim; :1500 chips a sentence whose sources are Zhao, two arXiv preprints and Christ. Registered in docs/deferred-work.md as session-4 work. 2026-10-11, next-term Phase 5: FACTS google-synthid records the page, https://deepmind.google/models/synthid/, as still unreachable from the build container and reads it from primary-domain search snippets, so this record now carries that link and the FACTS retrieval date at M; a snippet is not a reading, and last_verified stays empty. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the dated SynthID Detector post and the Gemini-app image verification post on blog.google; the product page is undated and moves. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): page read in full 2026-12-08 (findings/P5-batch-2.md). Scope cut to what the page says; the screenshot and pixel claims left Session 4 with it.

### `src-synthid-text`

The 2025-04-09 in `published` is the page's OWN last-updated stamp, in UTC, not a publication date; it is a living documentation page and the stamp is the only date it carries. RETRIEVED OUTSIDE THIS BUILD ENVIRONMENT: the instructor's analyst surface loaded the page on 2026-08-25 and supplied the substantiations recorded in `scope`. This environment answers 403 on CONNECT for the host, so no generator here has read the page and none can re-check it. A retrieval is not a reading, so `last_verified` is EMPTY and stays that way until a human attests at a terminal. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): the live address now redirects to the DeepMind SynthID landing page, which carries none of the scoped claims. The record is repointed to the Internet Archive capture of 28 December 2025, read on 2026-12-08 (browser-read-results.md A19, B28): "SynthID Text watermarks are robust to some transformations—cropping pieces of text, modifying a few words, or mild paraphrasing—but this method does have limitations."; "Watermark application is less effective on factual responses"; "Detector confidence scores can be greatly reduced when an AI-generated text is thoroughly rewritten, or translated to another language."; "Watermark detection is probabilistic."; "SynthID Text is not designed to directly stop motivated adversaries from causing harm."

### `src-anthropic-ctx-eng`

Opened directly on 2026-09-27, with the current prompting best-practices page, which still says a role in the system prompt focuses behaviour and tone. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: the link redirected to https://www.anthropic.com/research/effective-context-engineering-for-ai-agents; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record).

### `src-anthropic-mcp`

Opened directly on 2026-09-27, with the web search post of 20 March 2025 and the integrations post of 1 May 2025 on claude.com, both opened. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: post read in full 2026-12-08 (findings/P5-batch-3.md): confirmed.

### `src-anthropic-threat`

Retrieved 2026-09-27 through a summarising fetch, not read whole. The passage the lesson rests on was returned verbatim: "If their monitoring AI agents identified that any of their deployed malware was detected by a security product, agents would then set about the process of autonomously modifying and rebuilding the malware to evade the existing detections." Read the report before teaching the case. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-08 (semester overhaul, Phase 5 batch 3): the $1.5 to 2.5 million figure belongs to an earlier data-theft intrusion, not to the prompt injection; Pass F rewrote the Session 4 sentence to say so.

### `src-arup`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The FT page is unreachable and ft.com is not indexed for the search tool; the FT's own post of 17 May 2024 says $25mn in 15 transfers to five Hong Kong banks; secondary coverage agrees (HK$200m). The FT headline still needs FT access (GAP). Audit 2026-11-29: still no reachable FT URL (ft.com refuses the build's fetch and the search tool); Fortune's report of 2024-05-17 is the indexed alternative. Replacement is with the instructor (DW row). Instructor decision 2026-11-29: recited from the unreachable FT page to Fortune's report of the same date, which the search index shows reporting about $25.6 million (HK$200 million) in 15 transfers, confirmed by Arup; title is the page title as indexed; byline not shown in search results; page not read by this build; confidence stays H on the two-independent-sources rule (Fortune, CNN as syndicated, ENR agree on the figure and the 15 transfers). Audit 2026-12-07: (semester overhaul, Phase 2 research) not re-read by the research (fortune.com not attempted). Phase 1 (Session 4, F06) found the in-text source line names the Financial Times while this record is Fortune, and two figures ($25 million, $25.6 million) under one chip; both are page fixes. Audit 2026-12-08 (browser read B05): article read; byline Prarthana Prakash, 17 May 2024; Fortune relays CNN Business. Pass F gives one figure on the page, $25.6 million (HK$200 million), and names Fortune in the source line.

### `src-claude-code-settings`

OPENED on 2026-10-04 (code.claude.com is reachable from this build). Updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).

### `src-claude-connectors`

Fetched in full on 2026-10-13 (the page reads "Updated over a week ago" and carries no publication date). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article read in full 2026-12-08 (findings/P5-batch-2.md): confirmed; the Session 0.1 reach map was keyed to its quotations.

### `src-claude-financial-advisors`

Added 2026-12-07 from the semester overhaul's Phase 2 research (the article, claude.com/solutions/financial-advisors and the changelog entry read as page HTML). The article carries an update dated 27 October 2026. The solutions page is marketing: quote its FAQ, not its testimonials. Quotations in FACTS claude-for-financial-advisors.

### `src-claude-privacy-training`

privacy.claude.com is unreachable from the build container (FACTS claude-consumer-retention, 2026-10-11). The values come from primary-domain search snippets plus the fully fetched anthropic.com post "Updates to Consumer Terms and Privacy Policy", read again in full on 2026-10-12: up to five years if you allow model training, the existing 30-day period if you do not. The page does not say whether the toggle starts on or off, so the lesson takes the training default from the Consumer Terms, src-anthropic-terms, and states none from this page. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): unreachable. privacy.claude.com is unreachable from this build; the 5-year, 30-day, 2-year, 7-year and 5-year figures and the plan scope are confirmed by domain-restricted search snippets. Supplement: How long do you store my data? (privacy.claude.com/en/articles/10023548) and the Privacy Policy (anthropic.com/legal/privacy), which states the default-on wording "unless you opt out". Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read in full (dated March 16, 2026), with the retention article 10023548 (dated July 1, 2026), where the five-year and 30-day sentences are (FACTS claude-consumer-retention, now H). last_retrieved is not advanced here only because the reading card and five inline chips show this record at M; raising it is a page-pass decision. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article 10023580 and the retention article 10023548 read in full 2026-12-08 (findings/P5-batch-2.md). The retention figures are on 10023548, and the 30-day deletion is stated there for any deleted conversation, not only with the setting off; Session 0.1 was reworded to that. The record itself (link, confidence, scope) is left for the accuracy pass. Read in full 2026-12-08 (findings/P5-batch-2.md): the page is dated "March 16, 2026". The retention figures in scope (five years, 30 days, two years, seven years) are on the sibling article 10023548, "How long do you store my data?" (https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data), also read in full: a conversation the person deletes is "Deleted from our back-end storage systems within 30 days", whatever the training setting. Neither article names Ultra or a default. 2026-12-25: raised to H on decision 6.1 of 2026-12-12; the retention figures moved to src-claude-retention (DW-228). This record now backs the training setting only.

### `src-claude-skills-use`

Fetched in full on 2026-10-13 (support.claude.com is reachable from this build; the page reads "Updated over 3 weeks ago" and carries no publication date). Read for the custom-skill upload steps, the plans that offer skills and the code execution setting. FACTS claude-skills-format carries the same facts, read in full 2026-10-11. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-14 (fetched in full): the individual plans are now named Free, Pro, Max and Ultra; the ZIP upload and the Capabilities setting are unchanged. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) support article read as page HTML; plan list and settings unchanged; the consumer toggle has a second label, "Create and edit files" (FACTS claude-skills-format). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-07: article read as page HTML 2026-12-07 (findings/P2-anthropic.md A11); Session 0.1 section 06 now lists Ultra and both labels of the setting.

### `src-claude-watermark`

Fetched in full 2026-10-11 (FACTS claude-text-watermark) and read again in full on 2026-10-12 with the same content; the post carries an update note of 1 September 2026 on the detection API. The announcement says future Claude models; the help article, src-claude-marks, keeps the per-model list, so the lesson does not say every Claude text output is marked today. Audit 2026-10-27 (fetched in full): verified with corrections. Title is "watermarking", with an update note of 1 September 2026; every claim in scope is verbatim; the post links the Nature SynthID paper and the EU signatory page. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) news post read in full (published Aug 14, 2026, updated Sep 1, 2026); quoted lines unchanged; a detection API in private preview is new (FACTS claude-text-watermark).

### `src-dellacqua`

NOT RETRIEVED. hbs.edu and ssrn.com are egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04). The figures in scope are consistent across the reports found (Computing, beSpacific, Silicon Canals, the TFT summary, the Brainscape card set), which is why the confidence is M. The task descriptions and the below- and above-average split added on 2026-10-04 come from the same consistent reports. The working-paper number is not recorded because it was not read off the paper. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Published version doi 10.1287/orsc.2025.21838 (open access) lists the author as Lifshitz; all figures (758, 12.2 percent, 25.1 percent, over 40 percent, 43 against 17, 19 points) confirmed. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the HBS faculty page for the working paper was read on 2026-12-08 (browser-read-results.md, B22) and the link now points at it; the SSRN page sits behind a human check and was not read. On the abstract: 758 knowledge workers, three conditions, 18 tasks inside the frontier, 12.2% more tasks, 25.1% more quickly, and on a task chosen to be outside the frontier "19% less likely to produce correct solutions". Session 5 now uses the abstract's terms. Not on the abstract and still from secondary reports: about 7% of the firm, the quality gains (more than 40%; 43% against 17%) and the task descriptions. HBS lists the journal issue as March to April 2026.

### `src-finra-inj`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).

### `src-kitces-advisortech`

Fetch ATTEMPTED 2026-08-25 and REFUSED before it reached the source: www.kitces.com is not permitted by the build environment's egress policy (HTTP 403 on CONNECT). This is a statement about this environment, NOT about the source — the source is not known to have moved or gone. No date is written, because no retrieval happened. Listed in docs/source-verification-queue.md as instructor work. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The August 2026 column (YCharts, Zephyr, Advyzon AI) exists; the consolidation and Jump 9.7 percent claim sits in the November 2025 column (kitces.com/blog/the-latest-in-financial-advisortech-november-2025-right-capital-data-migration-advyzon-elements-emoney/); the October 2025 column was not located. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) the August 2026 column read (published 2026-08-03): "by 2025 our Kitces Research on Advisor Technology showed that around 30% of advisors used some kind of client meeting note tool". The September to December 2026 columns are the better pointers now (P2-adviser-practice, section E).

### `src-openai-retention`

Added 2026-12-25 with DW-245: the retention sentences had been chipped to article 5722486, which does not carry them. Page read in full 2026-12-25.

### `src-sec-ai`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Penalty figures consistent across the SEC release and four secondary reports; raised M to H. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) press releases 2024-36 and 2024-167 read through the fetch tool; held (FACTS sec-ai-washing-enforcement).

### `src-zheng-persona`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. doi 10.18653/v1/2024.findings-emnlp.888; 162 personas, 2,410 questions, four model families, null result confirmed. Supplement: the Wharton December 2025 replication. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (browser read A21): the ACL Anthology page was read; venue, pages 15126–15154, DOI 10.18653/v1/2024.findings-emnlp.888, "162 roles", "4 popular families of LLMs and 2,410 factual questions" and the null result confirmed.

### `src-advisers-fiduciary`

NOT RETRIEVED. sec.gov is egress-blocked from this build environment (2026-09-27). The release's existence, date and number are certain; the characterisation in scope is from the maintainer's knowledge and is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Adopted 5 June 2019; Federal Register 12 July 2019. Scope reworded to the release's own terms. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (semester overhaul, Phase 5 batch 3): sec.gov still refused; the same release read in full in the Federal Register at govinfo (84 FR 33669). "A reasonable basis the adviser can show" is not its wording; the two Session 4 sentences now quote the release. READ 2026-12-25 on govinfo.gov (84 FR 33669, 12 July 2019, the same interpretation; the earlier sec.gov link is refused from the build): "To meet its duty of loyalty, an adviser must make full and fair disclosure to its clients of all material facts relating to the advisory relationship." Raised to H on that read.

### `src-agent-skills-aaif`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Page HTML read (P2-anthropic B10); the changelog entry of the same date read in full (P2-practice-shifts F29). The registry pass fetched the post the same day and confirmed the title, the date and two quoted sentences. Cited by Session 5 from 2026-12-10 (semester overhaul, pass G).

### `src-anthropic-agents`

Opened directly on 2026-09-27, with the Agent SDK post of 29 September 2025 on claude.com and the tool-use documentation, whose section on the agentic loop was also opened. No source opened uses the phrase "loop engineering"; Anthropic's words are "in a loop", "the agent loop" and "the agentic loop". Audit 2026-10-27 (fetched in full): verified with corrections. The engineering address redirects (308) to /research/; the live byline abbreviates the first author's surname (Erik S.), so Schluntz is kept from the earlier record and not re-confirmed from the page. The in-a-loop quotation is exact. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): scope cut to what the page says (findings/P5-batch-2.md, P5-batch-4.md); the deck card in Appendix D5 was reworded to match.

### `src-anthropic-chrome-safely`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F23, F46, F47). The registry pass fetched the page the same day and found the quoted lines. Session 2 cites it (section 03).

### `src-anthropic-prompting`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F1, F5 to F7, F24; P2-anthropic B7). The registry pass fetched the page the same day and found the quoted lines. Session 2 cites it (sections 02 and 03).

### `src-anthropic-skills-best-practices`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Sections read, not the whole page, so M (P2-practice-shifts F42). The registry pass fetched the page the same day and found the quoted lines. Cited by Session 5 from 2026-12-10 (semester overhaul, pass G).

### `src-cfp-code`

NOT RETRIEVED. cfp.net is egress-blocked from this build environment (2026-09-25). Standard A.14's name and its reasonable-care duty are carried from the instructor's own run sheet for the 2026-09-21 session, which names Standards A.9 and A.14 at high confidence from the Code itself; the wording on the session-4 page is a paraphrase, not a quotation, and the chip is M until the page is read. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Effective 1 October 2019; Standard A.14's title reads "and", not "or". Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. READ 2026-12-25 on cfp.net (the earlier link was a PDF). Standard A.9, Confidentiality and Privacy: disclosure is allowed "To a CFP Professional's Firm or other persons with whom the CFP professional is providing services to or for the client, when necessary to perform those services"; the professional "must take reasonable steps to protect the security of non-public personal information about any client". Raised to H on that read.

### `src-cfp-psychology`

NOT RETRIEVED. cfp.net is egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as was institutionalinvestor.com). The facts in scope come from the search engine's summary of the release and from Institutional Investor's RIA Intel report, which agree, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Dated 30 March 2021; the 7 percent exam-weight figure is in the exam blueprint. Could be raised to H; the chip is in session-5, which this pass does not touch. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) both pages were read on 2026-12-08 (findings/P5-batch-4.md). The page this record linked until today, cfp.net/news/2021/03/cfp-board-adds-psychology-of-financial-planning-to-exam-requirements, is an In the News item by Tracey Longo of Financial Advisor, not a CFP Board release; it carries the new category and March 2022 and not the 7%. The record now points at CFP Board's own Principal Knowledge Topics PDF, which carries "H. Psychology of Financial Planning (7%)", the 2021 Practice Analysis Study, the March 2022 blueprint and topics H.65 to H.70. With the PDF the record would support H; left at M so the record and the page chips agree until the instructor rules. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.

### `src-claude-code-org`

OPENED on 2026-10-04 (code.claude.com is reachable from this build). Updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).

### `src-claude-research`

Fetched in full on 2026-10-13. The page carries the date 2 June 2026 where other articles say "Updated" with a relative time. Audit 2026-10-27 (fetched in full): verified with corrections. The page no longer shows a date; the 2 June 2026 date belongs to article 11095361 (src-tools3). Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read in full: "During research, Claude can use tools from your connectors automatically, without asking for approval each time."; on mobile "Claude only searches the web and doesn't use your connectors. You won't see an error or other sign that your connectors were skipped."; "Research runs on Claude Opus 5.5 and falls back to Claude Opus 4.8 when needed." last_retrieved is not advanced because Session 0.1 has not been checked against these lines. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) article read in full by the source re-read (findings/P5-batch-3.md): confirmed, and the plan list now names Ultra. Scope extended with the two connector sentences quoted in the 2026-12-07 audit above, which Session 0.1 section 04 now carries.

### `src-daly`

The link is the sec.gov address the search engine returned on 2026-09-27 for this title, date and venue (Manalapan, Florida, delivered virtually). sec.gov is egress-blocked from the build, so the page itself was not re-read; the scope below stands on the earlier verification. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: Daly's October 2026 remarks at Stanford, same theme. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).

### `src-fbi-ic3-2025`

NOT RETRIEVED. fbi.gov and ic3.gov are egress-blocked from this build environment (2026-09-27). Figures are consistent across search snippets of the FBI press release and of SpyCloud, SecureWorld, Paubox, Abnormal, McDonald Hopkins and Alston & Bird. The report is at ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. All headline figures confirmed (1,008,597 complaints, $20.877 billion, up 26 percent, BEC $3.05 billion from 24,768, AI 22,364 complaints and about $893 million); outlets split the release date between 6 and 7 April 2026. Supplement: the IC3 2025 Annual Report PDF (ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf) as the primary. Audit 2026-11-14: the 2025 Internet Crime Report itself (ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf, 66 pages, fetched and read) gives 1,008,597 complaints, $20.877 billion in losses, a 26% increase, and 22,364 AI-related complaints with $893,346,472 in losses. "Cyber-enabled fraud" is the report's name for a subset, 452,868 complaints and $17.697 billion, so the Session 4 caption now says reported internet crime. The press release at this record's link (fbi.gov) is not an allowed host and was not fetched, so last_retrieved does not move. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-07: (semester overhaul, Phase 2 research) the report itself is readable at https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf (read): 1,008,597 complaints, $20.877 billion in losses, "AI Related 22,364" complaints and "$893,346,472". The fbi.gov link of this record is still unreachable; ic3.gov is the verifiable host. Audit 2026-12-08 (browser read A24; report PDF read in Phase 5 batch 2): figures confirmed; release dated April 6, 2026. "Undercount" and "a floor" are in neither text and left the scope and the page.

### `src-finra2026`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) page read. SUPERSEDED as the current edition: FINRA published the 2027 report on 7 December 2026 (record src-finra2027). This record stays because Sessions 1, 3 and 4 and the Session 4 reading card still cite the 2026 report. Audit 2026-12-08 (semester overhaul, Phase 5 batch 4): read in full. The page states no expectation and does not use the word "transact"; scope and the Session 4 use line rewritten to its own words, and Pass F moved the Session 4 agent-record sentences to src-finra2027.

### `src-irs-estate-faq`

Read 2026-12-28; the page gives its last review as 14 September 2026. The $7 million stand-in on the page is the lesson’s rounding and is not on this source.

### `src-iskowitz`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Compliance framing confirmed; the 12 percent ACA figure is unclear from results (the ACA 2025 survey implies about 45 percent formal use in 2024) and needs the article read. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (semester overhaul, Chrome read, browser-read-results B02): article read in full. Byline "Craig Iskowitz", "July 29, 2025". On the page: "every AI-generated note becomes part of your official client record"; examiners "are expected to ask for" written policies, model oversight controls and vendor risk assessments; and "According to the 2024 ACA Group survey, only 12% of financial services firms using AI have implemented any formal risk management framework." The record status and the examiner list are the author's reading of the regulators, not rule text, so M stands and Session 3 Appendix C9 now teaches the record question as open (FACTS finra-ai-records-open).

### `src-metr-2025`

NOT RETRIEVED. metr.org is egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as were the secondary hosts tried). The figures in scope are consistent across five reports found (The Decoder, eWeek, diginomica, letsdatascience, the Harvard tagteam feed of the post), which is why the confidence is M. The task line added on 2026-10-04 comes from the same reports. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. All figures (16 developers, 246 tasks, 19 percent slower, 24 percent forecast, 20 percent believed) confirmed by five or more reports. Supplement: arXiv:2507.09089 and METR's 2026 note that its newer data is unreliable. Audit 2026-11-29: confirmed by publisher-domain search, page not read. The search snippet of the METR page now states that these historical results no longer reflect the current impact of AI models on open-source developer productivity, and METR published a follow-up on 2026-02-24 (metr.org/blog/2026-02-24-uplift-update/). Whether Session 5 should say so is with the instructor (DW row). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the page was read in full on 2026-12-08 (findings/P5-batch-3.md), the first read by any build: 16 developers, 246 issues, "they take 19% longer", expected 24%, believed 20%, all on the page. The page now carries its own caveat (see scope). The follow-up post, metr.org/blog/2026-02-24-uplift-update/, was read the same day (browser-read-results.md, A14) and is quoted in §03 of Session 5. Confidence could be raised to H for the figures; left at M so the record and the page chips agree until the instructor rules. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.

### `src-onweller-2026`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Abstract page read, body not read (P2-practice-shifts F39). The registry pass fetched the abstract page the same day and took the title, the six authors and the submission date from its metadata. Session 2 cites it (section 05).

### `src-openai-model-guide-gpt6`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F10). The registry pass fetched the page the same day and confirmed the title and the 2 October 2026 date; the Session 2 design calls it "the 2 October 2026 practical guide" after its URL and folds it into src-openai-prompt-guidance, but it is a separate document and has this record. Session 2 cites it (sections 02 and 04).

### `src-td10001`

Verified 2026-10-12 from the GovInfo Federal Register listing, the IRS newsroom release (IR-2024-190) and the Journal of Accountancy report found by web search: issued 18 July 2024, published 19 July 2024, effective 17 September 2024, applying to calendar years beginning on or after 1 January 2025; companion proposed regulations REG-103529-23 issued the same day. The GovInfo page itself was not fetched from the build container. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-14 (govinfo text fetched and read): "(iv) Employees born in 1951 through 1958 ... the applicable age is age 73; (v) [Reserved] (vi) Employees born after 1959 ... the applicable age is age 75", with a footnote that section 107 is ambiguous for people born in 1959. The two Case 2 commentary sentences that said 1951 to 1959 now say 1951 to 1958 and that 1959 is open; the exercise email itself still says 1951 to 1959. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Re-read 2026-12-25 on govinfo.gov: the preamble lists the applicable ages by birth date as 70½ (born before 1 July 1949), 72 (to 31 December 1950), 73 (1951 through 1958) and 75 (from 1 January 1960), and reserves 1959.

### `src-usc-42-402`

Read 2026-12-28. Subsection (k)(3)(A): a person entitled to an old-age benefit and to any other monthly insurance benefit is paid the old-age benefit, and the other benefit is reduced, not below zero, by an amount equal to it. So a surviving spouse with a smaller benefit of their own receives, in total, the larger of the two. Reductions for claiming before full retirement age are in subsection (q), not used here.

### `src-vanguard-alpha`

NOT RETRIEVED. vanguard.com and its regional PDF hosts are egress-blocked from this build environment (2026-10-02). The figures in scope are consistent across the reports found (PLANADVISER, Index Fund Advisors, InvestmentNews, Investment Executive, Vanguard Canada's own summary as the search engine returns it), which is why the confidence is M. Vanguard frames the figure as potential value added over time, not an annual guarantee. Re-checked 2026-10-04: vanguard.ca, Vanguard's own host for the infographic, was blocked; a fresh search returned about 3% and 150 basis points unchanged. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The about 3 percent framing is confirmed on Vanguard's own pages; the 150 bps behavioural-coaching figure is printed in the 2016 US and 2018 Canada editions, while one summary says the 2022 edition frames coaching as 0 to over 200 bps (GAP, see register). Audit 2026-11-14: the link on this record returned Vanguard's 404 page ("This page is currently unavailable") to this build's fetch, although a web search the same day still lists it, so the 2022 PDF could not be read here and the link wants checking in a browser; search results for two copies of the 2022 edition show behavioural coaching as "0 to > 200 bps" (register). Later on 2026-11-14, at the instructor's instruction to keep the page to quantified evidence: the two Session 5 sentences no longer say coaching is about half; they state the about-3% figure, which is confirmed on Vanguard's own pages, and name coaching as a module. Audit 2026-11-29: the link returns Vanguard's "Global Error Page" (HTTP 404 content); no copy of the 2022 US edition was found on a Vanguard host by search. Replacement is with the instructor (DW row). Instructor decision 2026-11-29: keep the 2022 citation, remove the dead link, relink when a Vanguard-hosted copy is found (register).

### `src-wiretap`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. § 632 added to the citation; § 637.2 at california.public.law/codes/ca_penal_code_section_637.2; statutes verified from two independent code hosts. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (semester overhaul, Chrome read, browser-read-results A20 and B33): both California sections read on the official code site, leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PEN&sectionNum=632. and sectionNum=637.2.: section 632(a) "without the consent of all parties to a confidential communication", and 632(c) limits "confidential communication" to one where no party may reasonably expect to be overheard or recorded; 637.2(a)(1) "Five thousand dollars ($5,000) per violation." The federal paragraph, 18 U.S.C. 2511(2)(d), was read on govinfo by the 2026-12-07 citation check (https://www.govinfo.gov/link/uscode/18/2511?link-type=html): one-party consent, unless the recording is made "for the purpose of committing any criminal or tortious act". The link field now points at the federal text because the federal floor is the one claim the pages make.

### `src-advisers-204-2`

NOT RETRIEVED. ecfr.gov, law.cornell.edu and govinfo.gov are egress-blocked from this build environment (2026-09-27). The rule's citation is certain; its wording as stated in scope is from the maintainer's knowledge of the rule and is why the confidence is M. Read paragraph (a)(7) and paragraph (e)(1) before teaching them as settled. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): unreachable. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): paragraphs (a)(7) and (e)(1) read on 2026-12-08 in the govinfo annual edition revised as of 1 April 2025 (https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol5/xml/CFR-2025-title17-vol5-sec275-204-2.xml; findings/P5-batch-1.md); the scope matches. Whether the section changed after that edition was not read. This supersedes the NOT RETRIEVED opening above. READ 2026-12-25 on govinfo.gov (CFR 2024 edition): (a)(7) "Originals of all written communications received and copies of all written communications sent by such investment adviser relating to: (i) Any recommendation made or proposed to be made and any advice given or proposed to be given"; (e)(1) kept "for a period of not less than five years from the end of the fiscal year during which the last entry was made on such record". Raised to H on that read.

### `src-anthropic-api-credits`

Opened directly on 2026-10-16, with the Help Center article of the same name (17154008). The programme was announced 7 October 2026. Audit 2026-10-27 (fetched in full): verified. The 7 October 2026 announcement date is carried by a third-party aggregator only; no dated first-party page was found. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Read 2026-12-08 (findings/P5-batch-2.md): the title now names Ultra; "Monthly amount: $100 USD (Max), $200 USD (Ultra), up to $500 USD (Team, pooled*)"; the sharing sentence now reads "All usage of the covered products in the linked organization draws from the same balance."

### `src-anthropic-certs`

Opened directly on 2026-09-27 (the article says it was last updated 16 March 2026), with the HIPAA-ready Enterprise plans article (13296973) and the January 2025 news post on ISO 42001. The Trust Portal itself is egress-blocked from this build. Audit 2026-10-27 (fetched in full): verified. Certification list live (Updated March 16, 2026). Supplement: the BAA and primary-owner detail is on the HIPAA-ready Enterprise plans article (support.claude.com article 13296973); ISO 42001 post at anthropic.com/news/anthropic-achieves-iso-42001-certification-for-responsible-ai. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).

### `src-anthropic-chrome-permissions`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F23). The registry pass fetched the page the same day and found the quoted lines. No page cites this record yet.

### `src-anthropic-thinking`

Opened directly on 2026-09-27, with the current prompting best-practices page, which describes manual step-by-step prompting as a fallback for when thinking is off. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): scope cut to what the page says (findings/P5-batch-2.md, P5-batch-4.md); the deck card in Appendix D5 was reworded to match.

### `src-arena-board`

The live board could not be read (arena.ai unreachable from the build container, FACTS leaderboard-snapshot-arena, 2026-10-11). The pair of scores comes from one secondary roundup dated 2026-10-08, with Gemini 4 Argon's 1,525 corroborated by two others. Scores move weekly, so this is a placeholder until the live board is re-read the week before Session 1. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Gemini 4 Argon at 1,525 (preliminary) in first place is corroborated; Claude Opus 5.5 at 1,507 in second is not (snapshots show 1504 fourth on 2 October, 1508 third on 13 October); replace with the live board figure the week before Session 1. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-07: (semester overhaul, Phase 2 research) leaderboard paths still answer 403; snippets only (FACTS leaderboard-snapshot-arena). Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A01 and B12): the board header reads "Nov 22, 2026 / 9,241,799 votes / 427 models"; the bot wall did not appear. Top ten in FACTS leaderboard-snapshot-arena. Methodology page: "Bradley-Terry regression", "Elo-like rating of model strength". The secondary roundup above is superseded.

### `src-brown-few-shot`

Added 2026-12-29 (source links): Session 2's two definition tags named only a FACTS id, so they had no entry to open. Abstract page and PDF read that day. "Few-shot" allows "as many demonstrations as will fit into the model's context window (typically 10 to 100)"; "One-Shot (1S) is the same as few-shot except that only one demonstration is allowed"; "Zero-Shot (0S) is the same as one-shot except that no demonstrations are allowed, and the model is only given a natural language instruction describing the task". Submitted 28 May 2020; v4 22 July 2020.

### `src-brynjolfsson`

NOT RETRIEVED. nber.org, arxiv.org and academic.oup.com are egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04). The figures in scope are consistent across the reports found (the NBER abstract as the search engine returns it, IDEAS/RePEc, the SSRN listing, the arXiv listing), which is why the confidence is M. The setting and tool lines added on 2026-10-04 come from the same reports. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. QJE 140(2), 889-942 confirmed, but the 5,179 agents, 14 percent and 34 percent figures are the NBER working paper 31161 numbers; the QJE abstract reports 5,172 agents and about 15 percent. The chip is in session-5, which this pass does not touch; the record keeps the NBER link and figures until that lesson is revised (see register). Audit 2026-11-14 (NBER page fetched): the abstract reads "data from 5,179 customer support agents ... by 14% on average, including a 34% improvement for novice and low-skilled workers". Decided the same day by the instructor: Session 5 keeps these figures and the record cites the working paper for them, naming the QJE article (5,172 agents in its abstract; academic.oup.com answered 403) as the published version. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) NBER page read: "data from 5,179 customer support agents ... by 14% on average, including a 34% improvement for novice and low-skilled workers"; issue date April 2023, revised November 2023; the page gives the published version as The Quarterly Journal of Economics, vol 140(2), pages 889-942, which the publisher field here already carries.

### `src-cfp-7step`

Added 2027-01-02. The PDF (29 pages) was fetched and page 2 read: it names the seven steps, in order, in the wording the Session 2 tags use.

### `src-chatgpt-finances`

Added 2026-12-25 on decision 5.6 (DW-263). Page read in full 2026-12-25; it said "Updated: 3 days ago".

### `src-chatgpt-index`

NOT RETRIEVED. techcrunch.com is egress-blocked from this build environment (2026-09-27). The facts in scope come from search-engine summaries of this article and of Search Engine Land's and Search Engine Journal's reporting of the same days, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. OpenAI pulled the discoverable option within hours (Stuckey quote). Supplement: TechCrunch, 27 July 2026, on Claude shared chats and artifacts indexed by Google. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.

### `src-claude-code-marketplace`

OPENED on 2026-10-04 (code.claude.com is reachable from this build). Updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified with corrections. The old /plugin-marketplaces address still serves the page; the canonical path is /docs/en/plugins/create-marketplace. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).

### `src-claude-memory`

Opened directly on 2026-09-27, with the Help Center article on chat search and memory (11817273), which states that memory is saved as a set of topics as you chat. Audit 2026-10-27 (fetched in full): verified with corrections. Page title carries no "at work". The topics-as-you-chat claim is on help article 11817273 (src-memory), not on this post. Audit 2026-11-29: the link redirected to https://claude.com/resources/articles/memory; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): scope cut to what the page says (findings/P5-batch-2.md, P5-batch-4.md); the deck card in Appendix D5 was reworded to match.

### `src-claude-personal-finance`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Page HTML read (P2-anthropic B9). The registry pass fetched the page the same day and found the quoted lines. Cited by Session 5 from 2026-12-10 (semester overhaul, pass G).

### `src-claude-plugins-page`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F28). The registry pass fetched the entry the same day and confirmed the title and date. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) cited by Session 0.1 sections 05, 06 and 10 for the two labels of the sidebar entry.

### `src-claude-projects-what`

Added 2026-12-07 by the Session 0.1 rebuild (semester overhaul, pass B), at the request of its interaction design. Quoted in findings/P2-anthropic.md B12 (page HTML read 2026-12-07) and fetched again by this pass the same day (HTTP 200, title "What are projects? | Claude Help Center", "Updated over a week ago"), where the two quoted sentences were found.

### `src-colorado-sb26-189`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. The bill page and the 17-page session-law PDF linked from it (leg.colorado.gov/laws/session-laws/SB26-189/131/download) were read in full (P2-regulation, record 7). The registry pass fetched the bill page the same day and confirmed its title. No page cites this record yet. Session law PDF (chapter 131) read 2026-12-25: "automated decision-making technology" does not include "a tool used by an individual solely to summarize, organize, translate, draft, route, or present information for human review of administrative processing"; "consequential decision" does not include "advertising, marketing, differentiated product recommendations, search, or content moderation"; "materially influence" means an output that is a non-de minimis factor and affects the outcome. Quoted on card 5 of Session 4 (instructor decision 4.2).

### `src-dahl-fictions`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Published version, doi 10.1093/jla/laae003 (preprint arXiv:2401.01301); open-access PDF at dho.stanford.edu/wp-content/uploads/Hallucinations_JLA.pdf. The 58, 69 and 88 percent rates are confirmed; the 800,000-question count appears only in a secondary post (GAP, see register). Audit 2026-11-14: the arXiv version (2401.01301, PDF fetched and read) states "In total, we execute more than 800,000 queries—200,000+ per LLM"; the count GAP is closed against the preprint. The OUP page answered 403 and was not fetched, so last_retrieved does not move. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: (semester overhaul, Phase 2 research) the arXiv version (2401.01301, v2) was read: "between 58% of the time with ChatGPT 4 and 88% with Llama 2"; academic.oup.com answered 403. The abstract does not carry the 69% or the 800,000-question figures; those need the full text. Audit 2026-12-08 (browser read A27): the journal page was read. "LLMs hallucinate between 58% (ChatGPT 4) and 88% (Llama 2) of the time"; "we execute more than 800,000 queries—200,000+ per LLM"; four LLMs, including Google's PaLM 2. The 69% GPT-3.5 figure is not in the text (figure only). Session 2 now prints the 58 to 88 range and "queries", and no longer prints 69%.

### `src-deepseek`

NOT RETRIEVED. wiz.io is egress-blocked from this build environment (2026-09-27). The facts in scope come from search-engine summaries of the post and of the reporting that cited it (TechCrunch, The Register, SecurityWeek, 30 January 2025), which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; search returned Wiz Research pages and secondary coverage of the finding but not this post's URL; unconfirmed today, last confirmed 2026-10-27.

### `src-eo-14434`

Page fetched and read in full 2026-11-14. Section 1: "the executive branch shall use the terms 'Super Intelligence' and 'SI' in place of 'Artificial Intelligence' and 'AI'". Section 2(a): agencies shall do so "in official correspondence, public communications, websites, reports, policy documents, and other non-statutory documents within the executive branch"; 2(b): nothing requires altering previously issued regulations or historical documents. Section 3(a): the terms "mean the technologies and systems encompassed by the term 'artificial intelligence' as defined in section 9401(3) of title 15, United States Code"; 3(b): proposed legislative language for a federal definition is due within 60 days. Federal Register publication on 2 October 2026 is by search result only. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) the order was read in full in the Federal Register on govinfo.gov (91 FR 63129, 2 October 2026, https://www.govinfo.gov/content/pkg/FR-2026-10-02/html/2026-20321.htm), not at this record's whitehouse.gov link, so no retrieval date is written for it.

### `src-eu-ai-act`

NOT RETRIEVED. eur-lex.europa.eu is egress-blocked from this build environment (2026-09-27). The application date of 2 August 2026, the machine-readable marking duty and the Article 50(2) code of practice are corroborated by Anthropic's own page on how Claude marks content, which was opened; the Regulation's text was not, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Link points at the consolidated text as amended 27 July 2026; the original Official Journal text is eur-lex.europa.eu/eli/reg/2024/1689/oj/eng. Secondary sources report that the 2026 Digital Omnibus amendment kept the 2 August 2026 date for Article 50 and gave systems already on the market until 2 December 2026 for machine-readable marking; not read from the text. Audit 2026-11-29: eur-lex returned a bot-check (HTTP 202) to this build; search confirms 2026-07-27 is still the current consolidated version. Audit 2026-12-07: the Official Journal text was read by the registry pass from the Publications Office (publications.europa.eu/resource/celex/32024R1689 and /celex/32026R1744, HTML, English); EUR-Lex itself still answers a script challenge, so the link is unchanged and this date records the read of the same text on the other host. Article 113: "It shall apply from 2 August 2026." Article 50(2) as scoped. Regulation (EU) 2026/1744 (OJ 24.7.2026) adds Article 111(4): providers of systems "placed on the market before 2 August 2026 shall take the necessary steps in order to comply with Article 50(2) by 2 December 2026." M becomes H (FACTS eu-ai-act-article-50). Read again 2026-12-25: Regulation (EU) 2026/1744 from the Publications Office, Article 111(4) as quoted; the Session 4 bullet now carries the transition date.

### `src-finra2507`

Added 2026-12-08 by the semester overhaul (Pass E) from the Phase 2 regulation research, which read the notice on finra.org on 2026-12-07 (findings/P2-regulation.md item 3). Dated 14 April 2025. A request for comment, creating no obligation. It asks: "What are members' recordkeeping challenges regarding AI-generated communications and how do these challenges vary based on the type of AI-generated communication (e.g., AI-powered chatbot, AI-generated transcripts or summaries of meetings)?" and says these technologies have "raised novel questions about their ability to comply with the applicable SEC and FINRA recordkeeping rules and whether such rules need to be updated." The research file did not record the notice's full title, so the title field is a description; the number, date, link and quotations are as read.

### `src-finra2614`

Page fetched and read 2026-11-14. Published 9 July 2026; comment period expired 11 September 2026. A request for comment, not a rule: it proposes replacing the principal pre-use approval requirement for retail communications with risk-based supervision standards, and cites changes in social media use and advances in generative AI. Its Artificial Intelligence section says FINRA's rules and guidance are intended to be technologically neutral and that "Members are responsible for their communications, regardless of whether they are generated by a human or AI technology." Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) Notice 26-14 read on finra.org: "Comment Period Expires: September 11, 2026"; no final rule appears in the 2026 notices index through Notice 26-25 (30 November 2026).

### `src-gemini-workspace`

NOT RETRIEVED. support.google.com is egress-blocked from this build environment (2026-09-27). The substance in scope comes from search-engine summaries of the page, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): read in full for the first time on 2026-12-08 at its new host (findings/P5-batch-3.md; "Last updated: October 6, 2026"). The advertising clause is not on the page and is dropped from scope. Confidence left at M so chips match; the read supports H. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H. 2026-12-25: read again live; the quoted lines are unchanged.

### `src-gtig-ai`

NOT RETRIEVED. services.google.com and cloud.google.com are egress-blocked from this build environment (2026-09-27). The facts in scope come from search-engine summaries of the report and of the reporting on its release (The Hacker News, BleepingComputer, Infosecurity Magazine, 5 November 2025), which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Blog post address; outlets date it 4 or 5 November 2025; the every-hour wording should be verified before teaching. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).

### `src-i706`

Web page read 2026-12-28.

### `src-irc-2512`

Read 2026-12-28 in the 2023 edition of the Code (USCODE-2023-title26). Subsection (b): where property is transferred for less than an adequate and full consideration in money or money's worth, the amount by which the value of the property exceeded the value of the consideration is a gift. A sale made in the ordinary course of business is treated separately in 26 CFR 25.2512-8, not read.

### `src-irs-guidance-primer`

Existence and content (revenue rulings, revenue procedures, notices, announcements, and their place in the Internal Revenue Bulletin) verified 2026-10-13 from the IRS newsroom listing and two law-library guides found by web search; irs.gov is not reachable from the build container. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Read in full 2026-12-08 (findings/P5-batch-4.md): confirmed; the page says it was last reviewed 28 February 2026.

### `src-irs-roth-iras`

Page read 2026-12-28; the quoted sentence is on it.

### `src-irs-traditional-iras`

Page read 2026-12-28; the quoted sentence is on it.

### `src-iss-ai-policy`

planadviser.com is unreachable from the build container (FACTS adoption-iss-policy, 2026-10-11). The figures come from primary-domain search snippets; the ISS release itself is at insights.issgovernance.com, dated 2025-07-22. The survey is a self-report by advisers, fielded in June 2025. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): record repointed from the PLANADVISER summary to the survey producer's own write-up, which states n = 466, the June 2025 fielding and the 78 percent against 35 percent policy figures verbatim; the ISS STOXX release of 22 July 2025 (insights.issgovernance.com) carries the 48 percent and 87 percent headline figures. PLANADVISER's piece (planadviser.com/exclusives/advisers-using-ai-by-the-numbers/) is kept as the secondary. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.

### `src-joa-prompt`

NOT RETRIEVED. journalofaccountancy.com is egress-blocked from this build environment (2026-09-27). The syllabus lists this reading as "Writing an Effective AI Prompt for an Audit Trail"; the page's own title, as the search engine returns it, is the one recorded here, and the November 2025 date is from the same summary. The article was not read, so the lesson claims nothing about what it says: it names it as the assigned reading behind the record block and no more. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. An A&A Focus webcast recap (Durak, Supkis Cheek, the STAR framework); the Journal dates it 17 November 2025; the byline is not shown in search metadata. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B07): byline "By Dave Arman, CPA", 17 November 2025; a write-up of the 5 November A&A Focus webcast.

### `src-kitces-aisearch`

NOT RETRIEVED. kitces.com is egress-blocked from this build environment (2026-10-02, and again on 2026-10-04), both for the container's proxy and for the fetch tool. The syllabus lists the reading as "Ways Advisors Can Optimize for AI Search with a Marketing Strategy Refresh"; the title recorded here is the one the search engine returns for the URL. The one recommendation on the page is the one the search engine's summary of the article repeats; nothing else from the article is characterised. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. A guest post on Nerd's Eye View; the who-what-where recommendation is confirmed verbatim; the 17 November 2025 date is not shown in results. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) read on 2026-12-08 (findings/P5-batch-3.md): headline "Ways Advisors Can Optimize For AI Search With A Marketing Strategy Refresh", 17 November 2025, a guest post by Brent Carnduff; "We recommend advisors focus on consistently reinforcing their Who (their name and firm), What (their niche or specialty), and Where (their location or service area)." The article is not on the Session 5 reading list (docs/next-term/readings.json; P1-session-5 F12), so kind is evidence and the page cites it as a source. The article carries many recommendations; the page uses one. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.

### `src-livebench`

The site is unreachable from the build container (FACTS livebench-last-release, 2026-10-11). The release date is read from the homepage snippet and GitHub issue titles that reference the 2026-06-25 release; the GitHub README is stale and still says 2025-04-25. The description (23 objective tasks in 7 categories, refreshed about every six months) comes from the README, fetched in full. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): unreachable. livebench.ai was returned by search on 2026-10-27 as LiveBench 2.0 with the v1 board at livebench.ai/v1/ (latest release 2026-06-25); the task count and release name in scope are GAP until read from the site. Audit 2026-11-14 (page fetched and read): the site titles itself "LiveBench 2.0 - A challenging, contamination-free long-horizon AI benchmark" and describes models doing "real work (decks, research reports, bug fixes, apps that run for hours)". The 23-tasks-in-7-categories description belonged to the earlier board and left the Session 1 table; the new board's release name needs a browser. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) the site's script bundle and data files were read: the latest LiveBench 2.0 release is 2026-11-06, last updated 11 November 2026; 2026-06-25 was the last LiveBench 1.0 release (FACTS livebench-last-release). last_retrieved is not advanced because Session 1 still carries the earlier line. Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A13): "Last updated 11 November 2026"; release selector default "2026-11-06 · LiveBench 2.0"; rendered top of the board Gemini 4 Neon 87.4, Claude Fable 5.2 (xhigh) 84.9, GPT-6.2 Astra 84.9. The rendered board matches the order computed from the data files on 2026-12-07.

### `src-meta-feed`

NOT RETRIEVED. The article's own headline uses a dash where this record uses a colon, so that the injected footer adds no em dash to the lesson. The facts in scope come from search-engine summaries of this article and of the Mozilla Foundation's campaign page on the same feed (June 2025), which is why the confidence is M. A stronger citation (the original reporting) is a review-list item. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The page headline uses an em dash; the colon in the record is an editorial substitution. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.

### `src-ms-copilot-edp`

NOT RETRIEVED. learn.microsoft.com is egress-blocked from this build environment (2026-09-27). The substance in scope comes from search-engine summaries of the page, which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; search did not return this URL and returned "Microsoft Copilot Chat Privacy and Protections" (learn.microsoft.com/en-us/copilot/plan/privacy-and-protections) carrying the same enterprise data protection text, which suggests the page moved; unconfirmed, link left as is. Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): read in full for the first time on 2026-12-08 (findings/P5-batch-1.md); the address redirects to /copilot/plan/enterprise-data-protection and the title no longer says "Microsoft 365"; "Last updated on 2026-11-04". Link, title and scope corrected. Confidence left at M so chips match; the read supports H.

### `src-noy-zhang`

NOT RETRIEVED. science.org and the NBER conference copy are egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as was economics.mit.edu). The figures in scope are the ones every summary found repeats (Stanford SCALE's publication listing, Marginal Revolution, Gulf News, the IT-Daily report), which is why the confidence is M. The task and occupation lines added on 2026-10-04 come from the same consistent summaries. Volume and page numbers are not recorded because they were not read off the article. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. 14 July 2023, doi 10.1126/science.adh2586; 453 participants, 40 percent time, 18 percent quality and the narrowing of inequality confirmed by three or more sources. Could be raised to H; the chip is in session-5, which this pass does not touch. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27.

### `src-openai-prompt-guidance`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full as raw markdown (P2-practice-shifts F8, F9, F12, F17). The registry pass fetched the page the same day and found the quoted lines. The page title is "Using GPT-6.2"; the findings call it the prompt-guidance page after its URL. No page cites this record yet.

### `src-openai-provenance`

help.openai.com is unreachable from the build container (FACTS openai-provenance, 2026-10-11). The values come from primary-domain search snippets. The help article was retitled from "C2PA in ChatGPT images", and the date the EU text watermark began (about 5 October 2026) is inferred from search listings and not read on the page, so the lesson states no date for it. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The EU-only text watermark in scope was supported by no snippet; read the EU post before teaching it. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (semester overhaul, Phase 5 batch 3): the article read in full for the first time (HTTP 200 after a redirect to the retitled slug). Title, link and scope corrected to the page: the article does not name Codex, and "off by default" is not its wording. Pass F removed Codex from the two Session 4 sentences.

### `src-sec-withdraw`

NOT READ FROM THE SEC. The withdrawal on 12 June 2025 of fourteen proposals, the predictive data analytics proposal of August 2023 among them, is reported consistently by several law-firm client alerts reached through search on 2026-09-25; the SEC page itself was not loaded from this build. M until it is. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Release numbers added; raised M to H on the release and the Federal Register notice. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) the S7-12-23 page read through the fetch tool; release numbers and the 12 June 2025 date held (FACTS sec-pda-withdrawal).

### `src-sg-deepfake-2026`

NOT RETRIEVED. mothership.sg is egress-blocked from this build environment (2026-09-27). Cross-checked against search snippets from the South China Morning Post, The Star (Malaysia), Malay Mail, VnExpress International and Fintech News Singapore, all consistent on the amount and the dates; the Singapore Police Force released the deepfake footage on 16 May 2026. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. S$4.9 million (about US$3.8 million), deepfakes of the Prime Minister, President Tharman and Minister Indranee, realised 14 May 2026; the Singapore Police Force media release of 16 May 2026 and Malay Mail (17 May 2026) corroborate. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B08): article read; byline Russell Ang, 17 May 2026. The US dollar conversion, the corporate account and the 14 May date are not on the page and left the scope; Session 4 shows the Singapore dollar figure only.

### `src-uae-voice`

NOT RETRIEVED. forbes.com is egress-blocked from this build environment (2026-09-27). Cross-checked against search snippets from Dark Reading, Unite.AI, SingularityHub and Interesting Engineering (October 2021), all consistent on the amount, the year and the court filing Forbes reported. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Forbes' own text describes the victim as a branch manager of a Japanese company, not a UAE bank; the UAE is the investigating jurisdiction. Secondary outlets paraphrase it as a bank manager. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B38): article read in full; the figure is "as much as $35 million", so the page now says "up to".

### `src-0din-gemini`

NOT RETRIEVED. 0din.ai is egress-blocked from this build environment (2026-09-27). The mechanism is described consistently in search snippets of the disclosure's coverage and in Microsoft's Defender documentation on prompt-injection protection, which names white-on-white text and zero-size fonts among the techniques it scans for. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Audit 2026-11-29: host not reachable from this build; search returns the post at https://0din.ai/blog/phishing-for-gemini (no www), so the record now carries that URL; page not read. Audit 2026-12-08 (browser read B09): page read; the Session 4 use moved to core section 05 in Pass F.

### `src-3b1b-llm`

Title, date (companion post 2024-11-20, made for the Computer History Museum exhibit) and length (about 7:58) verified 2026-10-13 from the 3Blue1Brown newsletter and aggregators found by web search; the YouTube id itself was not resolved from this container, so Jared confirms the link on review. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Video id LPZh9BOjkQs confirmed via transcript and mirror pages; 20 November 2024, about 7:58; the Computer History Museum exhibit confirmed. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27.

### `src-aa`

PULL-002 (session-2) carries a PARTIAL DATE, "2026-08". A month cannot be ordered against a day, which is where this record's version incoherence hid. The ordering rule now reports every partial date as a precondition failure AND orders it at its earliest possible day, so the v4.1.1 -> v4.1 regression against PULL-003 still fires. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Index versions v4.1, v4.1.1, v4.2 and v4.3 each have a dated announcement article on artificialanalysis.ai; each pull should cite the matching article so the version divergence is anchored. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) leaderboard and /models read in full. None of the models in the July and August pulls is on the board; the index is v5.0.2 and cost per task is on a different scale. The December rows are FACTS aa-frontier-scatter-2026-12 and aa-cost-frontier-2026-12; the pulls below stay as the record of what the pages plot. 2026-12-09: Session 1 no longer cites this record; its Appendix A7 chart was rebuilt on the December leaderboard read (src-aa-leaderboard, FACTS aa-frontier-scatter-2026-12). Audit 2026-12-09 (overhaul Pass D): Session 2 Appendix B8 was rebuilt on the December 2026 leaderboard read (FACTS aa-cost-frontier-2026-12, chipped to src-aa-leaderboard), so the session-2 pull of this record (PULL-002, index v4.1.1, the August lineup) is retired from the page and its per-lesson lines are removed here.

### `src-aa-index`

Host unreachable from the build container (FACTS aa-index-definition, 2026-10-11); the description is read from primary-domain snippets. The evaluations-page FAQ still says 25% per category; the v4.3 announcement and the methodology page say 30/20/20/30, which is what the lesson states. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the methodology page (artificialanalysis.ai/methodology/intelligence-benchmarking) and the v4.3 announcement article. Audit 2026-11-14 (methodology page fetched and read): "Artificial Analysis Intelligence Index v5.0.1 incorporates 9 evaluations" and "a weighted average across four categories: Knowledge Work (25%), Coding (25%), Science (25%), and General (25%)". The record is repointed from the evaluations page (artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index), whose FAQ lagged the methodology in October, to the methodology page that was read. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) methodology page read in full. MOVED to v5.0.2, which replaced Terminal-Bench 4.0 with 4.1; nine evaluations and four 25% categories held (FACTS aa-index-definition). last_retrieved is not advanced because Session 1 still says v5.0.1. Read 2026-12-07 (P2-benchmarks, methodology page in full) and 2026-12-08 (findings/P5-batch-3.md): the index is v5.0.2. "Scaled 0 to 100" is not on the page, so Session 1 no longer says it.

### `src-advisers-206-4-7`

NOT RETRIEVED. ecfr.gov and law.cornell.edu are egress-blocked from this build environment (2026-09-27). The rule's citation is certain; the wording in scope is from the maintainer's knowledge and is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the SEC examinations staff's September 2026 observations on investment adviser annual compliance reviews (sec.gov/files/examinations-observations-regarding-investment-adviser-annual-compliance-review-091426.pdf). Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-12: (semester overhaul, Pass RJ; CO-18) the rule had been read in a browser on 2026-12-08 on the current eCFR, banner "Displaying title 17, up to date as of 12/07/2026. Title 17 was last amended 12/04/2026." (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A22 and B40): § 275.206(4)-7 "(a) Policies and procedures. Adopt and implement written policies and procedures reasonably designed to prevent violation, by you and your supervised persons, of the Act and the rules that the Commission has adopted under the Act; (b) Annual review. Review, no less frequently than annually, the adequacy of the policies and procedures ... (c) Chief compliance officer. Designate an individual (who is a supervised person) responsible for administering the policies and procedures"; source note "[68 FR 74730, Dec. 24, 2003, as amended at 88 FR 63386, Sept. 14, 2023; 89 FR 91253, Nov. 19, 2024]". B40: "The section says nothing about records"; the record duty is § 275.204-2(a)(17): "(i) A copy of the investment adviser's policies and procedures formulated pursuant to § 275.206(4)-7(a) of this chapter that are in effect, or at any time within the past five years were in effect; (ii) Any records documenting the investment adviser's annual review of those policies and procedures conducted pursuant to § 275.206(4)-7(b) of this chapter". "Neither section mentions AI." The scope's last clause now names Rule 204-2(a)(17) and the adviser's compliance policies, as B40 asks. The wording in scope no longer rests on the maintainer's knowledge, the reason this record was M: the rule was read at the primary source in the current build, so the confidence is H. last_verified stays empty for the instructor.

### `src-advisor360-2026`

NOT RETRIEVED. businesswire.com answered 403 to this build's fetch on 2026-11-14. A search result on the publisher's domain gives the release date, a survey of 300 advisors fielded in fall 2025, and the sentence "just 3% rely on AI-generated financial recommendations", which is why the confidence is M. Added 2026-11-14 at the instructor's instruction, to take the two Session 2 chips on the 3% figure off src-kitces-productivity, which never carried it. Audit 2026-11-29: confirmed by search, page not read; Advisor360 hosts the report itself at advisor360.com/connected-wealth-report-2026 (with the press release on Business Wire as linked). Audit 2026-12-07: (semester overhaul, Phase 2 research) the report PDF (advisor360.com/hubfs/Website/Connected%20Wealth%20Report/2026%20CWR/2026-CWR-Advisors-and-AI.pdf) answered the registry pass once the host was allowed: "Advisor360° surveyed 300 financial advisors" and "93% of Advisors Want Final Say on AI Outputs" are in its text; the 3% figure was not found in the text layer (the figures are charts), so it stays unconfirmed. Audit 2026-12-08 (browser reads A09 and B04): the Business Wire release was read. Dated "Jan 13, 2026"; "just 3% rely on AI-generated financial recommendations"; the body says 300 advisors and the About section 301; fielded "in the fall 2025 by FUSE Research Network". The 3% is a press-release figure, not in the report text.

### `src-anthropic-browser-access`

Opened directly on 2026-10-16. The docs page names the option and the risk; the header the option sends, anthropic-dangerous-direct-browser-access: true, is read from the SDK's own source (anthropic-sdk-typescript, src/client.ts, buildHeaders), which is why the chip is M rather than H: the page documents the switch, the code documents the wire. Audit 2026-10-27 (fetched in full): verified. Both page quotations exact; the header anthropic-dangerous-direct-browser-access confirmed in the SDK source (src/client.ts); the clause that the API answers a browser only when the header is present is an inference, stated as such. Raised M to H. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).

### `src-anthropic-fluency`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. anthropic.com/ai-fluency redirects (307) to the Skilljar course; the Skilljar host and the Coursera mirror (coursera.org/learn/ai-fluency-framework-foundations) are confirmed by domain-restricted search, not fetched. Built with Rick Dakan and Joseph Feller; the Delegation, Description, Discernment, Diligence framing is the course's spine. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B03): the Skilljar address now shows a "We’ve moved to Claude Academy" notice, so the link is repointed to academy.claude.com. Course title "AI Fluency: Framework and foundations"; "four interconnected competencies (Delegation, Description, Discernment, and Diligence)"; "Copyright 2025 Rick Dakan, Joseph Feller, and Anthropic." The module names and the 20-minute figure on the reading card were not read.

### `src-anthropic-injection`

Opened directly on 2026-09-27, with the Claude for Chrome pilot post on claude.com and the computer-use tool's security section in the platform docs. Audit 2026-10-27 (fetched in full): verified with corrections. Live title drops "the risk of". The 1 percent sentence is present; the platform docs now read "Claude follows commands found in content even when they conflict with your instructions"; the asks-before-publishing-purchasing wording is on claude.com/blog/claude-for-chrome. Audit 2026-11-29: the link redirected to https://www.anthropic.com/research/prompt-injection-defenses; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): read 2026-12-08 (findings/P5-batch-1.md); two scope quotations corrected to the current text.

### `src-anthropic-threat-aug25`

Opened directly on 2026-09-27. Cross-checked against Malwarebytes, Forrester and Halcyon, which report the demand range as $75,000 to $500,000. No payment figure is public. Audit 2026-10-27 (fetched in full): verified with corrections. The page's wording is "ransoms that sometimes exceeded $500,000"; the earlier scope quoted a sentence the page does not carry. Full PDF of the report is linked from the page. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record).

### `src-api-migration-2026-10-21`

Fetched in full 2026-10-27 by the bibliography audit, with the API versions page. The sampling-parameters section states the removal, the 400 on every model, and the fallback of keeping a request on 2023-06-01; the TypeScript SDK page states that SDKs from major version 1.0 send 2026-10-21 by default. Added by the audit because the Messages API reference and the Opus 5.5 migration guide no longer carry the temperature rule. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Read 2026-12-08 (findings/P5-batch-2.md): "a request that sends temperature, top_p, or top_k returns a 400 error, even at the parameter’s default value." The first SDK major versions to send 2026-10-21 differ by language: TypeScript and PHP 1.0.0; Python, Go, Ruby and the CLI 2.0.0; Java 3.0.0; C# 13.0.0. The "major version 1.0" sentence above holds for TypeScript and PHP only.

### `src-arena-rename`

arena.ai is unreachable from the build container (FACTS arena-rename, 2026-10-11); the date comes from the blog post's search metadata. A historical "formerly LMArena" is fine; a present-tense LMArena is not. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: the link redirected to https://arena.ai/blog/lmarena-is-now-arena; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-07: (semester overhaul, Phase 2 research) blog post read in full: "Published on 28 Jan 2026"; "LMArena is now Arena"; "Now available at: arena.ai." (FACTS arena-rename, now H). 2026-12-09: confidence raised to H to match FACTS arena-rename, whose 2026-12-07 note records the blog post read in full ("Published on 28 Jan 2026 ... LMArena is now Arena").

### `src-ascii-smuggling`

NOT RETRIEVED. embracethered.com is egress-blocked from this build environment (2026-09-27). The technique was first shown by Riley Goodside on 11 January 2024; cross-checked against The Hacker News, SC Media, Cisco and Keysight, and Microsoft's fix in August 2024. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Title corrected to the one the page carries. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B30): page read; the Session 4 use moved to core section 05 in Pass F.

### `src-charlotin`

PARTIAL DATE. The day was never recorded. The pull captured a count the source itself dates "as of 9 June 2026" (session-2:1669) and the text entered the repo on 2026-08-15, so the retrieval falls in 2026-06-09..2026-06-30. Not narrowed further, and no day is invented. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Database path reported by several search summaries; the HEC Paris affiliation was not confirmed by any result. Third-party counts: about 1,600 (mid-June 2026), 2,028 (9 September 2026), 2,202 (19 October 2026). Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-07: the database page was read by the registry pass once the host was allowed: "2417 cases identified so far", "Last updated: 7 December 2026". The Session 2 count is still the June 2026 one, so that pull is registered below and the footer keeps its date until the page is revised.

### `src-chatgpt-pricing`

Added 2026-12-09 from a browser read of 2026-12-08 (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A02). Individual plans as rendered on the cards: "Free $0 / month", "Go $8 / month", "Plus $20 / month", "Pro From $100 / month". Business view: Standard seat $20 a month billed annually or $25 monthly; Premium seat $100 or $125. The privacy row on all four individual plans reads "Content is used to train our models ... Opt-out available". The prices are filled in by script, so a plain fetch does not show them.

### `src-claude-code-host`

OPENED on 2026-10-04 (code.claude.com is reachable from this build). Updated in place; the retrieval date is the one to read. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check).

### `src-claude-projects-rag`

Fetched in full 2026-10-13: "RAG for projects is available on paid plans (Pro, Max, Team, and Enterprise)"; "RAG automatically activates when your project approaches or exceeds the context window limits". The companion article "What are projects?" (support.claude.com/en/articles/9517075) is the second half of the reading. Audit 2026-10-27 (fetched in full): verified with corrections. RAG article shows Updated September 10, 2026; the companion What are projects? is support.claude.com/en/articles/9517075. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) article read: dated October 30, 2026; "RAG for projects is available on paid plans (Pro, Max, Ultra, Team, and Enterprise)"; "expand your project's capacity by up to 10x". The companion article "What are projects?" now opens with a note that a new version of projects is in beta.

### `src-claude-web-search`

Fetched in full on 2026-10-13 (the page reads "Updated this week" and carries no publication date). The page lists the models that can search the web, says the new Claude experience has no web search toggle because Claude searches the web when it helps, and gives the + menu route for accounts that have the toggle. Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article read in full 2026-12-08 (findings/P5-batch-2.md): confirmed.

### `src-colorado-ag-ai`

Added 2026-12-09 by the Session 4 page pass. Read in a browser on 2026-12-08 (browser-read-results.md, line A17); the build container cannot reach coag.gov. The adopted rules (a docx linked from the page) were not opened.

### `src-deloitte`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The primary report; $12.3 billion to $40 billion by 2027, a 32 percent compound rate, stated as a forecast. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B36): page read; the $40 billion sentence quoted on the page is verbatim.

### `src-directory`

Audit 2026-10-27 (fetched in full): verified with corrections. Page shows Updated September 25, 2026. The earlier scope clause that organisation sharing is off by default is not on the page and is dropped. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) this record's page was not re-read. The changelog entry "One Plugins page in Claude" (20 November 2026, record src-claude-plugins-page) says one Plugins page replaces the separate Skills, Connectors and Plugins tabs and "Customize in the sidebar becomes Plugins", which makes the Session 0.1 click path wrong on personal plans. Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) page read in full by the source re-read (findings/P5-batch-2.md): confirmed, with one drift: "Click \"Customize\" or \"Plugins\" in the left sidebar." Session 0.1 now names both labels.

### `src-drift`

NOT RETRIEVED. finra.org is egress-blocked from this build environment (2026-09-27). The incident is described consistently by AppOmni, WTW, TechRadar and Paubox (August and September 2025), citing Google Threat Intelligence's count of more than 700 affected organisations. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Dated 10 September 2025; the MFA-bypass phrase in scope should be read off the alert before it is taught. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): read in full 2026-12-08 (findings/P5-batch-3.md). The 20 August 2025 revocation date is not on the alert and is dropped; the 2025-09-10 in `published` is not shown on the alert.

### `src-finra-4511`

NOT RETRIEVED. finra.org is egress-blocked from this build environment (2026-09-27). The rules' citations are certain; the periods in scope are from the maintainer's knowledge and are why the confidence is M. A broker-dealer's correspondence period differs from an adviser's, so the page never states one number for both. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Supplement: FINRA's SEA Rule 17a-4 and Related Interpretations page, which carries the retention periods the scope states. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (semester overhaul, Pass F, Session 4 rebuild): Rule 4511 read on finra.org and 17 CFR 240.17a-4(b)(4) on govinfo (annual edition revised 1 April 2025, https://www.govinfo.gov/content/pkg/CFR-2025-title17-vol4/xml/CFR-2025-title17-vol4-sec240-17a-4.xml) on 2026-12-08 (findings/P5-batch-2.md). The three-year period is 17a-4(b)(4), "not less than three years, the first two years in an easily accessible place"; Rule 4511 points to it. 17 CFR 240.17a-4(b)(4) READ 2026-12-25 on govinfo.gov: "for a period of not less than three years, the first two years in an easily accessible place", originals of all communications received and copies of all communications sent relating to the business. The three years come from the Exchange Act rule, not from FINRA Rule 4511, and both pages now say so (instructor decision 4.7).

### `src-finra2410`

Read 2026-12-25. Members may not record calls, meetings or conversations with FINRA staff in connection with exams, investigations or other oversight, "including use of any audio or video recording technologies that enable automated capture of the content". Added on instructor decision 3.5 (2026-12-12).

### `src-gemini-api-terms`

NOT RETRIEVED. ai.google.dev is egress-blocked from this build environment (2026-09-27). The wording in scope appears verbatim in search snippets of the page itself and in two independent mirrors of the terms (Simon Willison, October 2024; ScanCode LicenseDB, 2025). Read the page before class; Google changes it. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the archived text dated 20 November 2025 (ai.google.dev/gemini-api/terms-archive/terms_11_20_25) anchors the quoted sentence to a frozen version. Audit 2026-11-29: confirmed by publisher-domain search, page not read; the current version is shown as effective 2026-03-23.

### `src-gemini-models`

Added 2026-12-09 from a browser read of 2026-12-08 (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A05); the address lands on aistudio.google.com/docs/models. "gemini-4-argon is deprecated. Effective December 15, 2026, it will no longer be available to select in Google AI Studio. API requests to gemini-4-argon will automatically route to gemini-4-carbon at Gemini 4 Carbon rates." The page lists Gemini 4 Carbon, Neon and Hydrogen as the other Gemini 4 models.

### `src-gemini-plans`

A real retrieval on 2026-10-11, recorded in FACTS gemini-plans: the figures were read through primary-domain search listings of this page, because gemini.google was unreachable from the build container, so the page itself was not opened and the confidence is M (D-015). The Google One page also lists a $9.99 AI Plus (2 TB) variant and shows Pro at $199.99 per year, so "$199.99" is ambiguous without the period. Record added 2026-10-27 (DW-181) from the FACTS record without a fresh fetch; last_retrieved is copied from it. Prices move without notice. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-07: gemini.google/subscriptions read by the registry pass once the host was allowed: Google AI Plus "$4.99 per month", Google AI Pro "$19.99 per month", Google AI Ultra "$99.99 per month $199.99 per month 5x 20x". Unchanged, so the per-lesson pulls move too.

### `src-gemini-ratelimits`

NOT RETRIEVED. ai.google.dev is egress-blocked from this build environment (2026-09-27), and the secondary sources disagree (250 requests a day for an older flash model against about 20 for the newer ones, after Google cut free quotas in December 2025 and moved to per-project limits). No number is printed on the page. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.

### `src-ibm-breach-2026`

NOT RETRIEVED. newsroom.ibm.com is egress-blocked from this build environment (2026-09-27). Figures consistent across search snippets of the IBM release, Infosecurity Magazine, Security Boulevard, ASIS Security Management and Cybersecurity Dive. Supersedes the 2025 edition's $4.44 million and $10.22 million. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. 602 organisations, $4.99 million global, $11.5 million US, one in four AI-enabled at $6 million (up 56 percent) confirmed; the shadow-AI 43 percent figure was not seen (GAP, see register). Audit 2026-11-14 (release fetched and read in full): every figure now in scope is in the release. The US average of $11.5 million and the shadow-AI 43% figure the record carried are not in it, so both left the scope, and the Session 4 exfiltration row now gives the global average and the financial-services figure. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) release read: "One in four malicious breaches were AI-enabled", $6 million against a $4.99 million global average, financial services $6.3 million, 602 organizations, March 2025 to February 2026. Held.

### `src-ibm-rag-video`

Added 2027-01-02. Title and channel read from YouTube itself (its oEmbed record) the same day; the date and the length were read in a browser on 2027-01-01. The video was not watched in this build.

### `src-investmentnews-t3-2026`

NOT RETRIEVED. investmentnews.com is egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as was dwealth.news). The facts in scope are consistent across three reports found (InvestmentNews, a vendor's release about the same survey, the dwealth Advisor Tech Talk column of 17 March 2026), which is why the confidence is M. The survey's headline shares are held separately at H in src-t3-survey. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. The 42.86 percent and stack-supplement claims are confirmed; the fourteen-tools, fastest-curve line is in the T3 BusinessWire release. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.

### `src-irc-401a9`

Added 2027-01-02. Read at govinfo.gov the same day. Clause (v) sets 73 for an individual who attains 72 after 2022 and 73 before 2033, and 75 for one who attains 74 after 2032. It names no birth year. The instructor confirmed the wording on 2027-01-02.

### `src-irc-408a`

Read 2026-12-28 in the 2023 edition of the Code (USCODE-2023-title26). Subsection (d)(3)(A) puts a conversion in gross income for the year; subsection (d)(6)(B)(iii) says the recharacterization rule does not apply to a conversion.

### `src-irm-4-10-7`

Read 2026-12-25, section 4.10.7.2.7 (dated 1 January 2006): "Publications are nonbinding on the IRS and do not necessarily cover all positions for a given issue. While a good source of general information, publications should not be cited to sustain a position." Added on instructor decision 2.3 (2026-12-12).

### `src-irm-5-5-2`

Read 2026-12-28. The quoted subsection carries the date 02-01-2011. Confirmed by the instructor 2026-12-28.

### `src-irs-premium-credit`

Added 2027-01-02. Questions 7 and 8 read through a summarizing tool the same day, which is why this is M. The instructor confirmed the statement it supports on 2027-01-02.

### `src-karpathy-intro`

Title, date (posted 2023-11-23 per the summaries; the talk is dated 2023-11-22) and the security segment (jailbreaks, prompt injection, data poisoning) verified 2026-10-13 from three independent write-ups found by web search; the YouTube id was not resolved from this container. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Video id zjkBMFhNj_g confirmed; chapter list 45:43 Security intro, 46:14 Jailbreaks, 51:30 Prompt injection, 56:23 Data poisoning, 58:37 Conclusions matches the segment; an aggregator shows the upload as 23 November 2023. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27.

### `src-openai-hallucinate-post`

Added 2026-12-07. The Session 1 reading card links this post but was keyed to src-kalai, the arXiv paper, a different document at a different confidence (Phase 1, Session 0.1, F07). openai.com is not reachable from the build; the title and date are from search summaries (FACTS openai-hallucination-paper), so M. The paper itself is src-kalai. Read 2026-12-08 (findings/P5-batch-3.md, and in a browser, docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, A12): title and "September 5, 2025" on the page; "language models hallucinate because standard training and evaluation procedures reward guessing over acknowledging uncertainty."

### `src-pew-ai-summaries`

NOT RETRIEVED. pewresearch.org is egress-blocked from this build environment (2026-10-02; still blocked on 2026-10-04, as was theregister.com). The figures in scope are consistent across five reports found (The Register, TheWrap, PPC Land, AI Weekly, Gigazine), which is why the confidence is M. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Pew's own text quoted in results: 900 adults, March 2025, 68,879 searches, 8 against 15 percent, 1 percent, 26 against 16 percent. Could be raised to H; the chip is in session-5, which this pass does not touch. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) read in a browser on 2026-12-08 (browser-read-results.md, B23). The title is the page's own; the earlier title was the URL's wording. 900 adults, March 2025, 8% against 15%, 1% and 26% against 16% are on the page. The count of 68,879 searches is not in the short read's text and is dropped from the scope.

### `src-rohrer`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B01), publisher landing page from the DOI: "Compared with blocked practice, interleaved practice produced higher scores on both the immediate and delayed tests (Cohen’s ds = 0.42 and 0.79, respectively)"; 126 seventh-grade students over three months. Full text behind access; identity and the finding confirmed on the abstract.

### `src-rp-2022-32`

irs.gov is unreachable from the build container (FACTS portability-late-election, 2026-10-11). The terms come from irs.gov search snippets, and the Form 706 instructions (Rev. July 2026) still cite the revenue procedure as current. The relief is unavailable to an estate that must file under IRC 6018(a). Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Published in 2022-30 I.R.B. 101. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-07: rp-22-32.pdf downloaded and read by the registry pass once irs.gov was allowed: "on or before the fifth annual anniversary of the decedent's date of death"; supersedes Rev. Proc. 2017-34; effective July 8, 2022 (FACTS portability-late-election, now H). Confidence left at M here because the inline chip on Session 2 is M and page markup is a later pass.

### `src-sampling`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Repository last updated 9 July 2024; the nine-control count should be read off the page before class. Audit 2026-11-29: host not reachable from this build and the tool page was not returned by two web searches (one extended); liveness GAP, with the instructor (DW row). Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B16): nine controls with help markers (Temperature, Dynamic temperature, Smoothing factor, Top K, Top P, Min P, Top A, Tail Free Z, Typical P). The 2024-07 date is not shown on the page.

### `src-sec-34-107098`

Read 2026-12-25 on govinfo.gov. Proposes to except "automated written transcriptions or summaries of oral communications sent or otherwise made available solely to persons who were present for such oral communications"; sending one to someone not present, or annotating it, "would constitute a ... separate written communication". Comments close 2027-02-12. Added on instructor decision 3.1 (2026-12-12). A proposal, not a rule.

### `src-sec-recordkeeping-2026`

Added 2027-01-02. Title, type ("Proposed Rule"), publication date, citation and the comment deadline (2027-02-12) read from the Federal Register's own record of the document the same day. Section II.B.1.d was read in the planning work of 2027-01-01, not again here.

### `src-tools3`

Audit 2026-10-27 (fetched in full): verified with corrections. Dated June 2, 2026 on the page; the one-or-two against five-or-more tool-call wording is verbatim. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-08: (semester overhaul, pass B, Session 0.1 rebuild) last_retrieved.session-0.1 moved to 2026-12-08: article read in full 2026-12-08 (findings/P5-batch-2.md): confirmed; the step-count bands in Session 0.1 section 04 are its figures.

### `src-trailofbits-image`

NOT RETRIEVED. blog.trailofbits.com is egress-blocked from this build environment (2026-09-27). Cross-checked against BleepingComputer and SecurityWeek (August 2025) and Brave's October 2025 disclosure of faint text in screenshots read by AI browsers. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Authors Kikimora Morozova and a co-author not confirmed from snippets. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B39): page read; the Session 4 use moved to core section 05 in Pass F.

### `src-unit42-ipi`

NOT RETRIEVED. unit42.paloaltonetworks.com is egress-blocked from this build environment (2026-09-27). The counts in scope come from the Cloud Security Alliance's research note on the report and from search snippets of the report itself. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Supplement: the arXiv paper 2604.27202 anchors the 22-technique count. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B21): page read; the Session 4 use moved to core section 05 in Pass F.

### `src-anthropic-deprecation-commitments`

OPENED on 2026-10-02 (anthropic.com is reachable from this build). Audit 2026-10-27 (fetched in full): verified. Audit 2026-11-29: the link redirected to https://www.anthropic.com/news/deprecation-commitments; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the rebuilt §02 of Session 5 no longer carries the sentence on preserved weights, so the session-5 use is removed.

### `src-anthropic-fluency-index`

Read in full on 2026-12-29 for TRY-IT-OUT.md (docs/changes/2026-12-29-try-it-out-register/). The PDF version at www-cdn.anthropic.com redirects to a host the build could not reach and was not read. Correlational by the report's own account.

### `src-anthropic-models-overview`

OPENED on 2026-10-04 (platform.claude.com is reachable from this build). The page carries no publication date of its own; it is updated in place with each model release, so the year is recorded and the retrieval date is the one to read. RE-OPENED on 2026-10-12 (the old address redirects to platform.claude.com/docs/en/models/overview), after FACTS claude-model-ids-and-retirements read the same page on 2026-10-11. Audit 2026-10-27 (fetched in full): verified with corrections. Link updated to the address the old one redirected to. Same page as src-models; not merged in this pass (see that record). Audit 2026-11-14 (fetched in full): the four latest models are now Claude Fable 5.2, Opus 5.5, Sonnet 5.5 and Haiku 5.5; the Session 5 §02 calendar still shows Fable 5.1 in the lineup row and is a dated snapshot until its next re-pull (register). Later on 2026-11-14 the Session 5 §02 calendar was brought to the page as read that day: Fable 5.1 is a legacy row and Fable 5.2 (not sooner than 9 November 2027) is the fourth lineup row. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) models overview read in full; the four current ids and their not-sooner-than dates are unchanged (FACTS claude-model-ids-and-retirements). Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the rebuilt §02 of Session 5 draws its calendar from the deprecations page alone (FACTS claude-model-lifecycle-table-2026-12) and no longer names a set of four current models, so the session-5 use is removed.

### `src-anthropic-prompting-101`

Listed in the runbook's Appendix R (tentative); a web search on 2026-10-13 returned nothing that confirms the title, date or id, so the record stands at L until Jared confirms the link on review. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. YouTube search returns the exact id ysPbXH0LpIE titled Prompting 101; presented 22 May 2025 at Code w/ Claude, about 24:49; the 2025-07-31 upload date is not confirmed from YouTube. Left at L so the reading card (docs/next-term/readings.json carries the chip) and the footer agree; a raise to M once that file is revised. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Read 2026-12-08 in a browser (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B14): title "Prompting 101 | Code w/ Claude", channel Anthropic, upload date 2025-07-31 (confirmed), duration 24 minutes 53 seconds, recorded at Code w/ Claude on 22 May 2025, speakers Hannah Moran and Christian Ryan. The "unconfirmed" caveat above no longer applies.

### `src-anthropic-reduce-hallucinations`

Read in full on 2026-12-29 for TRY-IT-OUT.md. A vendor guide that is edited without notice; the list of techniques is as read that day.

### `src-bostrom-superintelligence`

The author's page fetched and read 2026-11-14: written 1997, revised 25 October 1998, with postscripts to 2008. Definition, verbatim: "By a 'superintelligence' we mean an intellect that is much smarter than the best human brains in practically every field, including scientific creativity, general wisdom and social skills." The page is cited for an early definition, not as the first use of the word: who coined it was not established, and I. J. Good's 1965 "ultraintelligent machine" is the usual earlier reference by secondary sources only. Audit 2026-11-29: the link redirected to https://nickbostrom.com/papers/how-long-before-superintelligence/; the record now carries the final URL, fetched by this build (HTTP 200, page title matches the record). Pass F (2026-12-09): no served page cites this record now; the Session 4 note on the SEC's "super intelligence (SI)" wording no longer names Bostrom.

### `src-bucinca-trust`

The abstract and the first pages were read on 2026-12-29 for TRY-IT-OUT.md; the full paper was not.

### `src-capitalone`

NOT RETRIEVED. capitalone.com is egress-blocked from this build environment (2026-09-27). Dates and figures consistent across search snippets of Capital One's page, CBS News and SiliconANGLE (August 2020, the $80 million OCC penalty), Banking Dive and the Department of Justice's case page. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Supplement: Capital One's Form 10-Q for the quarter ended 31 March 2020 (EDGAR) and contemporaneous wire coverage. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read.

### `src-clark-path`

The worked-example section was read on 2026-12-29 for TRY-IT-OUT.md; the rest was not. A review written by advocates of guided instruction.

### `src-claude-skills-what`

Read on 2026-12-29 for TRY-IT-OUT.md. A Help Center page that changes with the product; re-read before the setup page's skill step is rebuilt.

### `src-equifax`

NOT RETRIEVED. gao.gov is egress-blocked from this build environment (2026-09-27). The dates and figures in scope are consistent across search snippets of the GAO report, the FTC's July 2019 settlement release, the CFPB's release, the House Oversight Committee's December 2018 report and EPIC. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Supplement: the full report PDF (gao.gov/assets/700/694347.pdf) and the House Oversight minority report of December 2018. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27.

### `src-finra-agents-2026`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Read in full (P2-practice-shifts F26). The registry pass fetched the page the same day and confirmed the title and the 27 January 2026 date. No page cites this record yet.

### `src-idor-pub120`

Read 2026-12-12 in the research behind instructor decision 2.2, with the Department's FAQ answer 99 (tax.illinois.gov/questionsandanswers/answer.99.html): both list the federally taxed amount of a traditional IRA converted to a Roth IRA as subtracted. Neither names a conversion inside an employer plan; the log says so. Second read 2026-12-25, once the host was allowed: the publication page lists "converting a traditional IRA to a Roth IRA" and IRA amounts "including amounts rolled over to a Roth IRA" among the subtracted income, and FAQ answer 99 lists "a traditional IRA that has been converted to a Roth IRA". M becomes H.

### `src-il-pipa`

NOT RETRIEVED. ilga.gov is egress-blocked from this build environment (2026-09-27). The statutory wording in scope appears in search snippets of the statute and of Justia, the Illinois Attorney General's guidance page and a Hogan Lovells summary, all consistent. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-10 (semester overhaul, Pass F): findings/P5-batch-3.md could not reach ilga.gov, so no build has read the statute; confidence lowered from H to M until 815 ILCS 530/10 is read and the quoted phrase and the section carrying the Attorney General threshold are confirmed. Audit 2026-12-12: (semester overhaul, Pass RK; DW-245, D-251, P9-D-03) the statute had been read in a browser on 2026-12-08, before the lowering above (docs/changes/2026-12-07-semester-overhaul/browser-read-results.md, B31): 815 ILCS 530/10(a), “The disclosure notification shall be made in the most expedient time possible and without unreasonable delay, consistent with any measures necessary to determine the scope of the breach and restore the reasonable integrity, security, and confidentiality of the data system.”; (e)(2), “Any data collector required to issue notice pursuant to this Section to more than 500 Illinois residents as a result of a single breach of the security system shall provide notice to the Attorney General of the breach”. The quoted phrase and the 500-resident Attorney General trigger are confirmed verbatim on ilga.gov, so the confidence returns to H. B31 also notes the (e)(1) carve-out for HIPAA covered entities complying with Section 50.

### `src-il-retirement-subtraction`

Verified 2026-10-12 by web search from a tax-preparation guide (TaxSlayer, Form IL-1040 line 5) and Illinois Department of Revenue general information letters as summarised by a rulings aggregator (IT 10-0025-GIL, IT 15-0008-GIL on a rollover to a Roth IRA, IT 23-0005-GIL): the subtraction reaches amounts included in federal income under IRC 402(a), 402(c), 403(a), 403(b), 406(a), 407(a) and 408, so a conversion from a qualified plan or IRA is subtractable to the extent included in federal AGI; general information letters are not binding on the Department. ilga.gov is not reachable from the build container, so the statutory text itself was not fetched. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Newest Department guidance found: IT 26-0004-GIL (2026-04-23). Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (browser read B13): 35 ILCS 5/203(a)(2)(F) read on ilga.gov at the Documents URL now on this record: "(F) An amount equal to all amounts included in such total pursuant to the provisions of Sections 402(a), 402(c), 403(a), 403(b), 406(a), 407(a), and 408 of the Internal Revenue Code, or included in such total as distributions under the provisions of any retirement or disability plan for employees of any governmental agency or unit, or retirement payments to retired partners". The subparagraph names IRC 408 and not 408A; that the subtraction reaches Roth-conversion income rests on Illinois Department of Revenue guidance, which was not read.

### `src-irc-402a`

Read 2026-12-25. Paragraph (c)(4)(A)(i): "there shall be included in gross income any amount which would be includible were it not part of a qualified rollover contribution"; (c)(4)(E) covers transfers of amounts not otherwise distributable. Added on instructor decision 2.1 (2026-12-12).

### `src-irmaa-1395r`

Read 2026-12-25. Paragraph (4)(B)(i): modified adjusted gross income is that of the "last taxable year beginning in the second calendar year preceding the year involved". Added on instructor decision 1.6 (2026-12-12).

### `src-irs-590b`

Title verified 2026-10-12 from the IRS Form 8606 instructions (which cite it) found by web search; irs.gov is not reachable from the build container, so the current edition was not fetched. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Current edition is the 2025 publication. Audit 2026-11-29: confirmed by publisher-domain search, page not read; the evergreen page now serves the 2025 edition (posted 2026-01-22) and a 2026 draft exists. Read 2026-12-28 in full text: the 2025 edition, the sentence once quoted in a workshop input, since removed and the $100,000 example at age 75.

### `src-irs-8606`

Scope verified 2026-10-12 from the 2022 to 2025 instruction texts found by web search (nondeductible contributions, distributions with basis, conversions to Roth IRAs, Roth distributions); irs.gov is not reachable from the build container, so the current form was not fetched. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Current instructions are the 2025 revision. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (overhaul Phase 5, batch 1): the About page and the 2025 instructions were read. "Use Form 8606 to report: ... Conversions from traditional, SEP, or SIMPLE IRAs to Roth IRAs". The instructions contain no "in-plan" and no "designated Roth" text, so the form does not cover a conversion inside an employer plan. Audit 2026-12-09 (Pass D): Case 2 log row B no longer rests its Verified mark on this page; the row is shown as open.

### `src-kessler`

Retired from Session 2 on 2027-01-02, when the boarding gate scene took the place of the four-item triage. Kept so the name is never reused as a real case.

### `src-kitces-productivity`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Kitces states about two hours of prep plus follow-up per meeting, more than an hour per meeting hour, not one hour per two-hour meeting; dated 2025 on 2024 data, not August 2026; the Advisor360 reliance figure was not found (GAP, see register). Audit 2026-11-14: a search result on businesswire.com attributes "just 3% rely on AI-generated financial recommendations" to Advisor360's 2026 Connected Wealth Report (300 advisors, released 13 January 2026), not to Kitces; the release answered 403 and was not read. The two Session 2 chips on the 3% figure still point here (register). Later on 2026-11-14: the two Session 2 chips on the 3% figure moved to the new record src-advisor360-2026. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Audit 2026-12-09 (overhaul Pass D): the last Session 2 chip on this record, on the 3% figure in the seven-step key, moved to src-advisor360-2026, so used_for.session-2 is removed.

### `src-laplace`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. Project Gutenberg #58881; Chapter II, Concerning Probability, begins on p. 3. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (browser read B17): the Project Gutenberg page lists the translators as Frederick Wilson Truscott and Frederick Lincoln Emory, eBook 58881; the page itself does not print 1902.

### `src-metr-uplift-update`

Read on 2026-12-29 for TRY-IT-OUT.md. It revises src-metr-2025; Session 5 does not cite it yet, and a served page that does needs its own chip and used_for line.

### `src-morningstar`

Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Listed as November 2025 (2025-11-06 in one index); the earlier 2025-10-15 date is not supported. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-08 (browser read B35): the page was read at its final URL (the /client-engagement/ segment is gone): "AI for Advisors: Enhancing Client Conversations November 6, 2025 Danielle Labotka".

### `src-notice-2010-84`

Read 2026-12-25. Q&A-6 asks whether a participant can "later unwind the in-plan Roth rollover" and answers "No. The recharacterization rule in § 408A(d)(6) applies only to contributions to IRAs." Notice 2013-74, Q&A-1 (Internal Revenue Bulletin 2013-52), read the same day: "the rules in Notice 2010–84 apply to all in-plan Roth rollovers, including rollovers of otherwise nondistributable amounts". Added on instructor decision 2.1 (2026-12-12).

### `src-openai-pricing`

The GPT-5.6 Sol, Terra and Luna rates in session-2 Appendix B8 entered the repository with the 2026-08 pull and no retrieval was recorded for them. openai.com was egress-blocked on 2026-09-12 when this record was written, so the rates are carried at M until the DW-081 re-pull records a retrieval. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): unreachable. The pricing page now lives on developers.openai.com (returned by search 2026-10-27); the Sol, Terra and Luna rates have changed since the August pull; re-pull from the model pages before teaching. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) pricing page read in full. MOVED: GPT-5.6 Sol $5 / $30, Terra $2 / $12, Luna $0.20 / $1.20, now behind the All models toggle; the flagship rows are GPT-6.2 Astra $8 / $40, GPT-6.2 Sol $2 / $10, GPT-6.1 Terra $1 / $5 and GPT-6 Luna $0.10 / $0.50 (FACTS openai-api-rates-gpt-5-6 and openai-api-lineup-and-rates). last_retrieved is not written because Session 2 still carries the August rates. Audit 2026-12-09 (overhaul Pass D): the GPT-5.6 rates left Session 2 with the Appendix B8 rebuild; the OpenAI token prices now shown there are the ones Artificial Analysis records beside each row (FACTS aa-cost-frontier-2026-12).

### `src-openai-retire-4o`

NOT RETRIEVED. help.openai.com and openai.com are egress-blocked from this build environment (2026-10-02). The facts in scope come from the search engine's summary of the article and from three consistent reports (YourStory; Gigazine, 30 January 2026; letsdatascience), plus TechCrunch and Tom's Guide (April 2025) for the GPT-4 retirement, which is why the confidence is M. Still blocked on 2026-10-04. Open the article before saying a date aloud. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. A living help page; the headline GPT-4o date is confirmed; the other dates in scope should be read off the page before Session 5. Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) Session 5 no longer cites this record (P1-session-5 F38: no sentence used it); the second vendor calendar in §01 and §02 is OpenAI's API deprecations page, src-openai-deprecations. No served page cites this record now. findings/P5-batch-4.md read the article on 2026-12-08: the 13 February 2026 ChatGPT retirements are on it; the GPT-4 removal of 30 April 2025 and the published month are not.

### `src-owasp`

Fetch of the cited link ATTEMPTED 2026-08-25 and REFUSED before it reached the source: owasp.org and genai.owasp.org are both blocked by the build environment's egress policy (403 on CONNECT), so last_retrieved stays unresolved — the cited page itself was never loaded. A SURROGATE was reachable and was read: the GitHub repository backing that exact project page, fetched 2026-08-25. Reading a surrogate is not retrieving the source and no date is written for one. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): the record is repointed from the owasp.org project page, which OWASP describes as an archive, to the project's dated announcement of the 2026 edition; the Agentic Top 10 page is genai.owasp.org/resource/2025-12-09/owasp-top-10-for-agentic-applications-for-2026; the publication date is on the owasp.org project page and in the announcement. The old link (owasp.org/www-project-top-10-for-large-language-model-applications/) is kept here as the archive. Audit 2026-11-14: the OWASP resource page (genai.owasp.org/resource/owasp-genai-llm-top-10-2026/, fetched and read) dates the LLM Top 10 2026 3 August 2026, so published moves from 4 to 3 August; the cited announcement link was not re-fetched, and the incident count in scope (6,639 against 7,714 in other summaries) is still unread. Audit 2026-11-29: fetched by this build (HTTP 200, page title matches the record). Moving target: last_retrieved is not advanced, because the figures it supports were not re-read (that is the FACTS week-before check). Audit 2026-12-07: (semester overhaul, Phase 2 research) the announcement at the record link was read (dated "Sept. 2, 2026", posted September 1, 2026), with the resource page (dated "August 3, 2026") and the 2026 list: LLM01:2026 Prompt Injection is still first; Excessive Agency is third; "Hidden Context Exposure" replaces "System Prompt Leakage". The three pages say only "thousands of real-world AI security incidents": the 6,639 count and the quarter-weight are on none of them and stay unconfirmed (presumably in the PDF, not opened). Scope corrected from 4 to 3 August 2026 to agree with the published field. Pass F (2026-12-09): no served page cites this record now. The Session 4 inbox task was rebuilt on the vendor pages and FINRA, and the OWASP chips left with the old fix buttons; the record stays for the term-start read of the 2026 edition.

### `src-rao-2026`

Added 2026-12-07 at the request of the interaction designs, from the semester overhaul's Phase 2 research. Abstract page read, body not read (P2-practice-shifts F39). The registry pass fetched the abstract page the same day and took the title, the three authors and the submission date from its metadata. No page cites this record yet.

### `src-rightcapital-iris`

NOT RETRIEVED. accessnewswire.com and rightcapital.com are egress-blocked from this build environment (2026-10-02; unchanged on 2026-10-04). The facts in scope are consistent across four reports found (InvestmentNews, WealthManagement.com, Pulse 2.0, the Eagle-Tribune syndication of the release), which is why the confidence is M. A vendor's description of its own product; the page uses it as one example of a planning-software agent, not as an endorsement. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified. ACCESS Newswire release confirmed with the features named (Double Check, Cash Flow Reviews, Plan Builder); the 70 percent Smart Import claim is the vendor's; the Premium and Platinum no-cost detail was not seen (GAP). Supplement: InvestmentNews, RightCapital claims industry first with AI agent for financial planning (investmentnews.com, article 267144). Audit 2026-11-29: host not reachable from this build; existence and URL confirmed by publisher-domain web search the same day, page not read. Audit 2026-12-10: (semester overhaul, pass G, Session 5 and Case 5 rebuild) the planning-agent tool card was removed from Appendix E9 of Session 5 (the source was never read: findings/P5-batch-1.md, UNREADABLE), so no served page cites this record now.

### `src-rosenshine-principles`

Principles 2, 4, 5, 6 and 7 were read on 2026-12-29 for TRY-IT-OUT.md; the other principles were not.

### `src-secure2-107`

Citation and effect verified 2026-10-12 from three secondary summaries (Milliman, Foley, Kilpatrick Townsend) found by web search; congress.gov is not reachable from the build container, so the statutory text itself was not fetched. Applicable age 73 for those born 1951 to 1959 and 75 for 1960 and later; the 1959 cohort was clarified by the May 2023 chairs' letter and the July 2024 proposed regulations. Audit 2026-10-27 (existence and metadata confirmed by publisher-domain web search, page not fetched): verified with corrections. Audit 2026-11-29: host not reachable from this build and not re-searched, being a stable identifier (DOI, statute, regulation, government or archive publication, or a fixed video); last confirmed 2026-10-27. Audit 2026-12-08 (overhaul Phase 5, batch 2): the statute text was read at the Government Publishing Office, https://www.govinfo.gov/content/pkg/PLAW-117publ328/html/PLAW-117publ328.htm; section 107 reads "(I) In the case of an individual who attains age 72 after December 31, 2022, and age 73 before January 1, 2033, the applicable age is 73. (II) In the case of an individual who attains age 74 after December 31, 2032, the applicable age is 75." congress.gov was still behind a challenge page on the 2026-12-08 browser read. Audit 2026-12-09 (Pass D): the statement that 73 applies to births 1951 to 1959 in the note above is superseded; the birth-year cohorts on the pages (1951 through 1958 at 73, 1959 reserved, 1960 and later at 75) are those of the final regulations and are chipped to src-td10001, not to this record. Session 2 and Case 2 now agree. Confidence raised from M to H on 2026-12-25 by the instructor's ruling of 2026-12-12 (decision 6.1, DW-245): the full primary read logged above is what PEDAGOGY 1.2 asks of an H.

### `src-zamfirescu-johnny`

The authors' copy was read in full on 2026-12-29 for TRY-IT-OUT.md. The publisher's page (dl.acm.org) was not opened.



---

## Sources whose content CHANGED on the last fetch

**A fetch that found the source saying something different is a finding, not
an update.** Nothing below has been silently rewritten in the lessons. Each
entry names the delta and every lesson element that depends on it.

### `src-anthropic-deprecations` — 32 reference(s)

2026-10-12. The page lists Claude Haiku 5.5 (claude-haiku-5-5, not sooner than 7 October 2027), which the 2026-10-04 pull did not record; Claude Haiku 4.5 keeps its 15 October 2026 date but is no longer one of the four current models. DEPENDENT LESSON ELEMENTS, RESOLVED 2026-10-12: the session-5 §02 calendar gained a Haiku 5.5 row and moved Haiku 4.5 to the legacy rows, and the lineup bullet no longer counts the legacy models.

### `src-pricing` — 19 reference(s)

2026-08-25. The page now states that Sonnet 5's $2 / $10 introductory pricing "is now the standard price" and that "the previously scheduled increase to $3/$15 per million input/output tokens on September 1, 2026 will not occur". The 2026-07-28 pull recorded the increase as scheduled. DEPENDENT LESSON ELEMENTS, RESOLVED 2026-08-25 in Phase 3.6: session-1 Appendix A7's second Sonnet 5 table row and its "rises 50% tomorrow" note both carried the cancelled rise and are gone; the surviving row states $2 / $10 / $0.20 with no date on it. Three script arrays carried the same cancelled figure and were corrected with it — TIERS (Appendix A2 cost boxes), PATHS (Appendix A8 practice cost) and DPT (Appendix A8 document pass), the last two of which also printed the label "Sonnet 5 (from 1 Sep)" on screen. session-2 Appendix B8's "Sonnet 5 lists at $2 in / $10 out per million tokens" was UNAFFECTED and is the standing price. Phase 3.5 flagged rather than resolved; Phase 3.6 resolved on instruction.

### `src-claude-marks` — 18 reference(s)

2026-10-12. The help page no longer gives 2 December 2026 as the date by which earlier models are all covered; it keeps a per-model list and says the law gives models launched before 2 August 2026 a transition period while marking is added. DEPENDENT LESSON ELEMENTS, RESOLVED 2026-10-12 in next-term Phase 5: session-4 Appendix D7, the Which models bullet, now cites the 14 August 2026 announcement, the 2 August 2026 launch rule and the per-model list, and no longer states a completion date; the §02 sorter line and the D8 talk box say supported Claude models.

### `src-anthropic-models-overview` — 0 reference(s)

2026-10-12. The four current models are now Claude Fable 5.1, Claude Opus 5.5, Claude Sonnet 5.5 and Claude Haiku 5.5 (retirement not sooner than 7 October 2027); the 2026-10-04 pull recorded Claude Haiku 4.5 as the fourth. Haiku 4.5 now sits among the legacy models. DEPENDENT LESSON ELEMENTS, RESOLVED 2026-10-12: the session-5 §02 calendar rows for Haiku 4.5 and Haiku 5.5, and the lineup bullet.

### `src-owasp` — 0 reference(s)

2026-08-25. THE SOURCE HAS MOVED. Established from the project's own GitHub repository, which the blocked page is built from. OWASP's own words describe the cited project page as maintained as a historical archive; active development moved to github.com/GenAI-Security-Project/GenAI-LLM-Top10 and a new edition, OWASP GenAI LLM Top 10 2026, was published 2026-08-04. DEPENDENT LESSON ELEMENTS: session-4 Appendix D9's claim that prompt injection is LLM01 SURVIVES the move intact — it is LLM01:2026 Prompt Injection in the new edition, and is now anchorable to a dated edition instead of an undated page. The CITATION does not survive: the `link` field points at an archive. The 'six of ten agentic categories' half of the same sentence is separately UNCONFIRMED — an Agentic Top 10 2026 v1.0 exists (published 2025-12-01) but sits on no reachable host and its category count was not read. NOT silently updated.


---

## What this build could not reach

**3 source host(s) refused the connection before the request reached them.**
This build environment enforces an egress policy; on 2026-08-25 every source host
except `platform.claude.com` answered **403 to CONNECT**. That is a fact about
the environment and **not** about the sources: none of them is known to have
moved or gone. No `last_retrieved` date was written for any of them, because no
retrieval happened.

| Key | Refs | Host |
|---|---|---|
| `src-synthid` | 5 | deepmind.google |
| `src-kitces-advisortech` | 4 | www.kitces.com |
| `src-owasp` | 0 | genai.owasp.org |
