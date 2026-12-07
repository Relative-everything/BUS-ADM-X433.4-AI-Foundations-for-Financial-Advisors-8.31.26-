# P6 interaction design: Session 4 and Case 4

Written 2026-12-07. Design only; nothing here is built. Pages: `session-4/index.html`, `cases/case-4.html`.
Read for this file: PEDAGOGY sections 1 to 8, MAINTAINING "The outline and the earned checks", `strategy.md`,
`findings/P1-session-4.md`, `P1-case-4.md`, `P2-regulation.md`, `P2-practice-shifts.md` (2.3, 2.9), `P2-anthropic.md` (item 2),
`P2-other-vendors.md` (part C), both pages section by section, the page scripts' data arrays (`BRIDGE`, `Q`, `RULES`, `RED`,
`RED2`, `EV`, `REC`, `MAIL`, `DF`, `POL`, `VQ`, `STUCK`, `MX`, `CHK`), `facts/FACTS.json`, `SOURCES.md` keys, the component bank.

Two rules applied to every spec below:

- **Regulatory text is quoted, never characterised.** Every sentence about a rule in a prompt, key or feedback line is a
  quotation that `P2-regulation.md` read at the primary source. Where the existing page key rests on a reading of the rule
  (the `sRSP` "defensible" event), the spec says so and routes it to the instructor (PEDAGOGY 1.3).
- **No design sends a request from the live model console.** No spec touches the `LM`, `LMBOX-S4` or `LMSTYLE` fences. Every
  "run" below is a simulation computed on the page from the learner's own inputs and labelled simulated.

## 1. Counts

| Page | Tasks before | Tasks after | KEEP | REPAIR | REPLACE | ADD |
|---|---|---|---|---|---|---|
| `session-4/index.html` | 18 `data-task` roots in 18 sections | 18 roots in 18 sections | 6 | 7 | 5 | 0 |
| `cases/case-4.html` | 2 roots in 6 sections | 6 roots in 6 sections | 1 | 1 | 0 | 4 |
| Total | 20 | 24 | 7 | 8 | 5 | 4 |

Lesson: `s1` and `s2` merge into one section with one root (minus one); the deepfake call that cannot fit in the 6-minute
core `s5` becomes its own short appendix section `sDF` with its existing task (plus one). Net zero. Core has 8 tasks.
Case page: the brief's floor (every section produces) and the strategy's "one added per page" disagree; this file follows the
floor and says so in section 8.

Minutes after the moves. Core: `s0` 7, `sCase` 10, `s1` 6, `sRSP` 8, `s7` 5, `s5` 6, `sD` 15, `s9` 3 = **60**.
Appendix: `sAnon` 12, `s3` 6, `s4` 5, `sDF` 4, `s6` 5, `sWS` 13, `sAud` 7, `sW1` 14, `sW2` 12, `sCR` 10 = **88** (was 90).
Case page: 4 + 8 + 6 + 7 + 3 + 2 = **30** (was 26; PEDAGOGY 4 allows 20 to 30).

## 2. Component-type sequence (page order, appendix shown)

| # | Section | Tier | Type after | Changed? |
|---|---|---|---|---|
| 1 | `s0` | core | retrieval-bridge | items |
| 2 | `sCase` | core | prediction-commit | Q3 becomes numeric |
| 3 | `s1` (merged `s1` + `s2`) | core | multi-column-sorter, then the Prompt D builder as its second beat | replaced |
| 4 | `sAnon` D1 | apx | two-bucket-sorter | kept |
| 5 | `s3` D2 | apx | estimate-then-reveal | replaced |
| 6 | `s4` D3 | apx | builder-assembler | repaired |
| 7 | `sRSP` | core | commit-first-mcq | repaired |
| 8 | `s7` | core | two-bucket-sorter | kept |
| 9 | `s5` | core | pipeline-lab | replaced |
| 10 | `sDF` (new, from old `s5`) | apx | commit-first-mcq | repaired |
| 11 | `s6` D5 | apx | estimate-then-reveal | kept |
| 12 | `sWS` D6 | apx | commit-first-mcq | kept |
| 13 | `sAud` D7 | apx | builder-assembler | repaired |
| 14 | `sW1` D8 | apx | prediction-commit (place three pins) | replaced |
| 15 | `sW2` D9 | apx | two-bucket-sorter | kept |
| 16 | `sD` | core | sealed-vote-debate | kept |
| 17 | `s9` | core | prediction-commit, hotspot variant (flag the draft) | replaced |
| 18 | `sCR` D10 | apx | symptom-diagnoser | repaired |

No type repeats in consecutive sections, in the full page or in the core-only view (retrieval-bridge, prediction-commit,
multi-column-sorter, commit-first-mcq, two-bucket-sorter, pipeline-lab, sealed-vote-debate, hotspot). Ten distinct types on
the page, seven in core. One soft adjacency: `s1` (multi-column-sorter) is followed by `sAnon` (two-bucket-sorter) when the
appendix is open. They are different families with the same gesture; the same adjacency exists today.

Case page: `brief` commit-first-mcq with a reason step; `commit` prediction-commit with hotspot; `deliverable`
multi-column-sorter; `built` symptom-diagnoser; `check` commit-first-mcq; `next` estimate-then-reveal (typed recall). Five types, no consecutive repeat.

## 3. Retrieval bridge: four items

| # | Reaches | Item | Status |
|---|---|---|---|
| 1 | Session 3 | A grounded tool quotes a real passage: is the answer right? (existing item 2, the Dunmore memo) | kept |
| 2 | Session 2 | A citation exists and is formatted correctly: is that enough to send? (existing item 4) | kept, options reordered |
| 3 | Session 3 | A retrieved passage contains a sentence addressed to the tool: what is that sentence to the tool? | new; sets up `s5` |
| 4 | Session 2 | The delegation line for a tool that acts: which step waits for your approval? | new; sets up `s5` |

Both sessions are within the two-session reach PEDAGOGY 3.4 asks for. Items 3 and 4 depend on edits the strategy makes
elsewhere (Session 3 `s4`/`s6` gains "a retrieved document can carry instructions"; Session 2 `s9` redraws the line for a
tool that acts). If either edit does not land, keep the existing items 1 and 3 in those slots. Full text is in section 5, `s0`.

## 4. Spiral sentence, and terms

**Spiral sentence (goes in the `sD` lede, core):** "Session 1 showed why a model produces a wrong answer, Session 3 how
often a grounded one still does, and today prices what it costs you: the check, the record and the approval."
Today the sentence sits only in Appendix D5 (`s6` lede) and `s7` points to it there, so a core-only run never states the third rung.

**Core terms after the rewrite (12, each glossed in a clause at first use, each on the glossary card):**
NPI (nonpublic personal information); pseudonymized; anonymized; the key; covered institution; service provider;
incident response program; CCO (chief compliance officer); usage policy (the vendor's rules for permitted use, with its
"high-risk" category); prompt injection; approval setting (off, ask each time, always allow); record block (the four-part record).

Words that appear in core only inside a captured document are glossed beside the capture and not counted as taught terms:
tabletop, Data Processing Addendum, Customer Content.

**Moved to appendix glossary rows:** PII (core says NPI only; the `s9` clause drops "PII"); de-identified (one clause:
the everyday word, where this course says pseudonymized because a key exists); Data Processing Addendum (DPA); zero data
retention; SOC 2 Type II; ISO 27001 and ISO 42001; SSO; SCIM; statistical watermark; SynthID; C2PA and Content Credentials;
deepfake; least privilege; audit trail; context rot. The three-line watermark card leaves `s7` for the head of D8, with one
sentence and a gold link left behind; that alone removes three terms from core.

