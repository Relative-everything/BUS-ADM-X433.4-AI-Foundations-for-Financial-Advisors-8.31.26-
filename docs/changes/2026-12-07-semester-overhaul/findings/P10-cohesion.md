# P10 cohesion read: the whole site at 0fdd345 (hub, Sessions 0.1 to 5, Cases 1 to 5, instructor notes)

Read-only, 2026-12-11. Worktree at `0fdd345` ("Overhaul: merge Pass RS ... at 482ac2c"), detached, at
`/tmp/claude-0/s/941159040808/scratchpad/wt/cohesion`. Scripts and dumps in
`/tmp/claude-0/s/941159040808/scratchpad/cohesion/`. Line numbers are source lines at 0fdd345.

Status: in progress (written as the review goes; sections are filled in order).

Resumed 2026-12-12 by a second reviewer after the first stopped at a usage limit. The worktree was removed
with `--force` and re-created detached at 0fdd345 ("HEAD is now at 0fdd345 Overhaul: merge Pass RS ...").
Every row CO-01 to CO-12 below is re-checked against the source and in Chromium by the second reviewer's own
scripts (`/tmp/claude-0/s/941159040808/scratchpad/cohesion/js2/`, outputs in `out2/`); where a re-check
changed a row, the row says so. New rows start at CO-13.

## State of the pages at 0fdd345 (which passes are still in flight)

`git -C VT log --oneline -1 -- <page>` names the merge commit 0fdd345 for every page but Session 5 and
Case 5 (b412152, Pass RS's regeneration), so the branches were read too (`git rev-list --count 0fdd345..overhaul/<pass>`,
`git diff --stat 0fdd345...overhaul/<pass>`, re-read 2026-12-12):

- Merged at 0fdd345: Passes H, RH (0.1, S1, C1), I (S2, C2), J (S3, C3), K (S4, C4), S, RS (hub, README, MAINTAINING), RD and D (records).
- **Unmerged, still changing pages** (judged as they stand and flagged):
  - Pass L (`overhaul/pass-L` 0bd0dad, a WIP commit, 14 commits from 959e338): `session-5/index.html` (580 lines changed), `cases/case-5.html`, the three Session 5 notes and the teaching aid. At 0fdd345 Session 5 and Case 5 are at their Pass G state plus RS's case-fence regeneration (b412152). Pass L's bridge, Shift+U, break and tap-target fixes are not at 0fdd345.
  - Pass RW1 (74c6a8d, WIP: Case 1, Session 0.1, their notes, SOURCES) and RW2 (4a1b930: Session 1, its notes, `build-cardsort.mjs`): walk-A fixes not merged.
  - Pass RI (78365f8, WIP: Session 2, Case 2), RK (708ed4b, WIP: Session 4, Case 4, two Session 4 notes), RX (8ffbebd, WIP: hub, README, MAINTAINING); RR1 (records only).
  - Session 3 and Case 3 are the only pages no unmerged pass touches.

## Findings (appended as confirmed)

### CO-01 · severity 2 · Session 3 retrieval bridge · owner J
- Where: `session-3/index.html` script line 2873 (`var NAME=['Done','Staged action','Misgrounding','Currency next']`), painted into `#bridgeStrip` by `paint()` at load (line 2898).
- What: the strip under the four bridge items prints every key at load, before any pick: "1 Done · 2 Staged action · 3 Misgrounding · 4 Currency next". Item 1's key is (b) "What must be true before the model stops" (Done), item 2's is (d) "A staged action", item 3's is (a) "Misgrounding", item 4's is (c) "Currency". A learner reads question 2 ("What does Session 2 call the saved draft?") with "2 Staged action" in a box 70 px below it. The retrieval bridge exists to make the learner commit before seeing (PEDAGOGY 3.2, 3.4); the other four bridges label their strip by section ("1 · Not yet · used in §05" on Sessions 1 and 2), not by answer.
- Evidence: `js/s3strip.js`, Chromium at load: 1280 `#bridgeStrip` display block, opacity 1, text "1 Done | not yet | 2 Staged action | not yet | 3 Misgrounding | not yet | 4 Currency next | not yet", top 2160 px, 69 px under the quiz (bottom 2091); 390 the same text at 3504 px. Screenshot `out/s3-bridge-strip-1280.png`.
- Fix: label the strip by item, not by key, until each item settles: `NAME` becomes `['Item 1','Item 2','Item 3','Item 4']` (or the section it comes from, as Sessions 1 and 2 do), and `paint()` writes the key name only when `bm[k]` is set: `(k+1)+' '+(m?KEYNAME[k]:'')`.

### CO-02 · severity 3 · Shift+U label on all eleven pages · owner S (shared rule; I-R5 asked the coordinator for one breakpoint)
- Where: `session-0.1/index.html` 826, `session-1/index.html` 858, `session-2/index.html` 1113 (`@media (max-width:720px){#ovr{display:none}}`); `session-3/index.html` 1052, `session-4/index.html` 3328, `session-5/index.html` (`@media (min-width:860px){... #ovr{display:block ...}}`, otherwise `body:not(.reveal) #ovr` hidden and a bottom-right badge after the press); `cases/case-1.html` 987 to `case-5.html` 979 (`@media (max-width:860px){#topbar #ovr{display:none}}`).
- What: one control, three behaviours between 721 and 860 px, the tablet-with-keyboard band. The label is visible on every page at 1280 and hidden on every page at 390, as e.3 allows. In between: Sessions 0.1, 1 and 2 show it down to 721 px; Sessions 3, 4 and 5 hide it below 860 before the press and show "Every key shown" as a bottom-right badge after it; the five case pages hide it at 860 and below, before and after. The reference (P8 standing rule 2, Pass G's Session 5) is "from 860 px up, hidden below". I-R5 corrected a hand-back's figure and left the one-breakpoint question to the coordinator; this is the measurement across all eleven pages.
- Evidence: `js/ovrwidths.js` (viewport 1280, 1024, 900, 861, 860, 820, 768, 721, 720, 641, 640, 390): 0.1, 1, 2 "vis" to 721, "hid" from 720; 3, 4, 5 "vis" to 860, "hid" from 820; Cases 1 to 5 "vis" to 861, "hid" from 860.
- Fix: one rule in the shared style source: label shown from 860 px up (`min-width:860px`), hidden below before and after the press, on all eleven pages; or record in DECISIONS that the band differs by design.

### CO-03 · severity 3 · range inputs at 390 · owner J (Session 3); L (Session 5, Case 5, fixed on the unmerged branch)
- Where: `session-3/index.html` 1943 `#grSl` (core section 03, "Your number, out of 100"); `session-5/index.html` eight ranges (s1, s5 and appendix); `cases/case-5.html` 1483 `#brDay`.
- What: Decision 2 sets 40 px tap targets at 390. Sessions 0.1 (1085), 1 (1046), 2 (1140), 4 (3343 group rule) and Case 1 (997) carry `input[type=range]{min-height:40px}`; Session 3, Session 5 and Case 5 do not, so their sliders are 6 px tall at 390. Session 3's is in core. `overhaul/pass-L` adds the rule to Session 5 and Case 5 (one match each); nothing adds it to Session 3.
- Evidence: `js/controls.js` at 390 after Shift+U: `INPUT:range h6` on s6 (Session 3, 1), s1 and s5 (Session 5, 8), brief (Case 5, 1); none on the other eight pages.
- Fix: add `input[type=range]{min-height:40px;margin:2px 0}` to Session 3's narrow-screen rule (and merge Pass L for the other two).

### CO-04 · severity 3 · Case 5 section tabs at 390 · owner L (not on the unmerged branch either)
- Where: `cases/case-5.html` 729 `.cf-tabs{...overflow-x:auto}`; Cases 1 to 4 add `.cf-tabs{flex-wrap:wrap;overflow-x:visible}` for narrow screens (case-1 998, case-2 963, case-3 1093, case-4 1023); Case 5 has no such rule, and `overhaul/pass-L:cases/case-5.html` has none either.
- What: at 390 the six section tabs of Cases 1 to 4 wrap onto two rows; on Case 5 they stay on one row inside a 350 px strip that scrolls sideways with no cue and no `tabindex`, so "4 How it was built", "5 Check" and "6 Continue" sit off screen (x 298 to 615).
- Evidence: `js/tabs.js` at 390: cases 1 to 4 `sw 350 / cw 350`, tab 4 at x 20 on the second row; case 5 `sw 595 / cw 350`, tab 4 at 298 to 434, tab 6 at 520 to 615.
- Fix: copy the narrow-screen rule from Case 4 line 1023 into Case 5 (`.cf-tabs a{min-height:40px}` and `.cf-tabs{flex-wrap:wrap;overflow-x:visible}` under 640 px).


### CO-05 · severity 2 · "de-identified" and the Final Project sample on Session 5 · owner L (not changed on the unmerged branch)
- Where: `session-5/index.html` core s1 3478 (`description: a one-page brief from a de-identified case note`); appendix E7 `#s2` 3619 (`samples/sample-input.txt, de-identified`) and its sort data 6135 (`sample data (client xyz).xlsx`, tag "de-identify first"); E10 `#s6` tool card 7771 ("Only de-identified text (Session 4)."); E11 `#sLib` skill 7984 (`de-identify`: "Replaces names and identifiers with placeholders before any client text goes further"). `overhaul/pass-L` e884aaa carries all of them unchanged (3503, 3644, 6212, 7868).
- What: two pages give one word two meanings, and Session 5 contradicts the package rule printed on its own page.
  - Session 4's glossary: "De-identified is the everyday word for a file with names and details replaced; this course says pseudonymized where a key exists", and "Pseudonymized: ... The copy is still about a real person." PEDAGOGY 1.13: "Teach pseudonymize, not anonymize: a key is retained, and student-facing materials say so explicitly."
  - Session 5 uses "de-identified" as the course's own term and as a state in which client data may leave: E7's sort says a client's file is "Fine in the zip once nothing in it points to a client", the readme "says it is de-identified", "One de-identified sample". E10 cites Session 4 for a word Session 4 replaced.
  - The generated package text on Sessions 2, 4 and 5 (and Session 3's close: "two synthetic samples") says "The samples/ folder holds synthetic inputs for at least two different clients", and Case 1's readme tells the builder to "Remove or pseudonymize before real use". Session 5's model package holds one de-identified client sample. PEDAGOGY 1.4: "Construction, not redaction, is the standard: a de-identified real household is still identifying in a narrow market."
- Evidence: grep at 0fdd345: "de-identif" 17 times on Session 5, 0 "pseudonym" in its prose apart from the generated package text; the E7 sort row quoted above; Session 4 glossary row "PII; de-identified" (3952).
- Fix: E7 row becomes a synthetic sample: `tag:'build a synthetic sample'`, why "A client's file does not go in a package for a stranger, even with the names swapped: while the key exists it is still client data (Session 4). Build a synthetic input with the same columns, two clients' worth." and the two wrong-zone lines "The readme.txt names the file and says it is synthetic." / "A stranger needs an input to run. Two synthetic samples, named for what they are."; 3619 `samples/sample-input.txt, synthetic`; 3478 "from a synthetic case note"; E10 "Only pseudonymized text, with the key kept at the firm (Session 4)."; E11 skill renamed `pseudonymize` with "Replaces names and identifiers with codes before any client text goes further; the key stays at the firm."

### CO-06 · severity 3 · Session 4's own appendix D1 against its glossary · owner K
- Where: `session-4/index.html` `#sAnon` (appendix D1, foundational) eyebrow and stub "Appendix D1 · De-identifying" (4235, 5282); "Asking the AI to anonymise it has already sent the original" (4293) and the card "anonymise this for me" (7448).
- What: the page's glossary says "this course says pseudonymized where a key exists" and spells the term "Anonymized"; its appendix on the same act is titled "De-identifying" and spells "anonymise". One term, one spelling: every other use on the site (Sessions 3 and 4, Case 4, 37 uses) is "-ized".
- Evidence: grep "anonymis" 2 (both D1), "anonymiz" 7 on Session 4; "De-identifying" in the D1 eyebrow and appendix list.
- Fix: eyebrow "Appendix D1 · Pseudonymizing" (the nav label "Replace, don't delete" can stay); "anonymize" in both strings.

### CO-07 · severity 3 · "Baseline" on Session 5 · owner L (same on the unmerged branch, 3263)
- Where: `session-5/index.html` glossary 3238 against core s5 3905 and 3978; Session 0.1 s9 and Session 2 `#s12` ("Your baseline minutes"); the readme heading BASELINE VS AI TIME (Sessions 2, 4, 5).
- What: Session 5's glossary defines Baseline as "What the workflow produced before a change, measured and written down, so there is something to compare with" (the maintenance-log meaning). Its own core section 05 says "A baseline is the time the task took you before" and "The baseline is the denominator. Without the minutes it took you before, every saving is a feeling", which is the setup page's and Session 2's meaning. A learner who opens the Terms list gets the other one.
- Evidence: the three quoted lines; the glossary row is one of "the twelve terms this session adds".
- Fix: glossary row: "Baseline: the time the task took you before any tool, written down (setup page, section 09; Session 2, section 07). A model change gets its own before-and-after: the maintenance log's re-test." Or split into "Baseline (time)" and "Re-test result".

### CO-08 · severity 3 · "Approval hold" on Session 5 against "staged action" · owner L (same on the unmerged branch)
- Where: `session-5/index.html` glossary 3251; core s7 4028 ("drafts notes, emails and updates to the client-records system, and holds each until you approve it"); Session 2 glossary and `#s9`, `#sDel` (core); Session 3 glossary "Staged action (Session 2)".
- What: Session 2 names the thing "staged action" ("Something the tool has prepared and is holding for your approval; nothing has left yet"), Session 3 calls it back under that name and extends it to records, and Session 5 lists a new term for it, "Approval hold", tagged Appendix E10. The phrase "approval hold" appears nowhere else on Session 5: its body says "holds each until you approve it". Session 3's own bridge (item 2) tests exactly this name.
- Evidence: grep "approval hold" 1 (glossary only) on Session 5; "staged action" 0 on Session 5.
- Fix: glossary row "Staged action (Session 2): something the tool has prepared and holds for your approval; the adviser plugin's notes, emails and record updates are staged actions." and use the term once in s7 4028 ("... holds each as a staged action until you approve it").

### CO-09 · severity 3 · "Frontier" has two meanings · owner L (glossary), I (Session 2 appendix B8 wording)
- Where: `session-1/index.html` 2320 (appendix A8 term line: "Frontier: the models nothing dominates"); `session-2/index.html` B8 3233 ("The other five form the frontier") and 2411, 3261 ("a routine tier and a frontier tier"); `session-5/index.html` glossary 3243 and core s5 3925 ("The frontier is the edge of what the model does well").
- What: Sessions 1 and 2 use "frontier" for the cost frontier (no cheaper model scores as high) and for the top price tier; Session 5 defines it, as a core term it "adds", as the jagged capability frontier. A learner who did the appendices meets the same word with two meanings and no note.
- Evidence: the quoted lines.
- Fix: Session 5 row: "Frontier (here): the uneven edge of what a model does well ... Not the cost frontier of Session 1, appendix A8." Session 2 B8 "frontier tier" becomes "top tier" (Session 1's word in section 05).

### CO-10 · severity 3 · terms called back with new wording · owner J (Session 3), I (Session 2), L (Session 5)
- Where: `session-3/index.html` glossary: "Connector (setup page)" and "Context window ... (C2)"; `session-2/index.html` glossary appendix rows "Temperature ... (B4)" and "Greedy; sampling ... (B1)"; `session-5/index.html` glossary appendix rows "Connector; plugin", "Skill; skill description", "Memory entry".
- What: the setup page defines Connector, Context window, Skill and Memory, and Session 1 defines Sampling and Temperature in core; later pages re-define them in their own words, some as terms the session "adds".
  - Context window: setup page and Session 1 "All the text Claude can reference when it writes a reply, the reply included." Session 3 (as a new appendix term, C2): "All the text the model can refer to when it writes a response, the response included."
  - Connector: setup page "A link that lets Claude reach an app or service you already use, with your own permissions in it." Session 3 "(setup page)": "A link that lets an assistant reach a system such as the CRM, to read it and, if allowed, to change it." Session 5: "A connector lets an assistant read or act in another system."
  - Temperature: Session 1 core "The setting that decides how often sampling picks below the top-ranked candidate. Current flagship models no longer let you set it." Session 2 appendix (B4, listed as new): "The dial that decides how often the model picks a lower-ranked next word instead of the top one. At 0 it takes the top word every time."
  - Skill: setup page and Session 1 "A saved set of instructions, in a folder with a SKILL.md file, that Claude loads when a task calls for it." Session 5 (E11, listed as new): "A skill is a folder holding a file named SKILL.md that teaches an assistant one task."
  No pair contradicts; each is a second definition where Session 1 and Session 3 have a "From the setup page" / "From earlier sessions" block that repeats the first one word for word (V-10's rule).
- Evidence: `js/gloss.js`, rows read in Chromium (`out/gloss.txt`).
- Fix: move these rows into each page's callback block with the first page's wording and a source tag ("Context window (setup page)", "Temperature (Session 1)", "Skill (setup page)", "Memory (setup page)"); keep only the new part as an added sentence, as Session 3 does for staged action.

### CO-11 · severity 3 · glossary devices differ on Sessions 4 and 5 · owner K (tags), L (Terms tab), S (MAINTAINING sentence)
- Where: `session-4/index.html` glossary 3933 ("Appendix terms", nine rows, no section tags); `session-5/index.html` 3229 (`<details class="fold" id="gloss">` without `data-case-terms`); `MAINTAINING.md` 763.
- What: V-12's one device (each appendix term tagged with its section) holds on Session 2 ("(B1)"), Session 3 ("(C1)") and Session 5 ("(Appendix E7)", a third tag format); Session 4's nine appendix terms carry no tag, so a learner cannot tell which section uses "Zero data retention" or "SynthID". V-13's Terms tab holds on Sessions 1 to 4; Session 5's glossary has no `data-case-terms`, so its Case facts panel has three tabs (Facts, Map, Sources) and the glossary stays a fold at the page foot. `overhaul/pass-L` does not add the attribute. MAINTAINING still says "(Session 1 today)".
- Evidence: tab lists read in Chromium (`out/gloss.txt`): Sessions 1 to 4 "Facts, Map, Terms, Sources"; Session 5 "Facts, Map, Sources".
- Fix: tag Session 4's appendix rows ("(D1)", "(D2)" ...); one tag format, "(B1)" style, on Session 5; `data-case-terms` on Session 5's glossary card; MAINTAINING 763 "(Sessions 1 to 5)".

### CO-12 · severity 3 · tier tables on the case pages · owner I (Case 2), J (Case 3), K (Case 4), L (Case 5); S if the generator writes the table
- Where: `cases/case-1.html` 1788 to 1795 (four tiers, Fable 5.2 at $8 / $40); `case-2.html` 1714 to 1720, `case-3.html`, `case-4.html`, `case-5.html` 1747 to 1755 (three tiers).
- What: P7 C-02 ("the tier table on Cases 1 to 5 lists three tiers ... and never names Fable, while S1 #s14b calls Opus 'the upper tier' and Fable 'the top tier'") was fixed on Case 1 only (D-301). The five case pages now disagree with one another: Case 1 says "this page makes no claim about what Haiku 5.5, Opus 5.5 or Fable 5.2 would have written"; Cases 2 to 5 name three models and leave the top tier out of the table and the clause. Not a regression; not registered for Cases 2 to 5 either.
- Evidence: model-name tally per page (`claude-fable-5-2` once on Case 1, 0 on Cases 2 to 5).
- Fix: the Fable 5.2 row and the "makes no claim" clause on Cases 2 to 5 from FACTS `claude-api-price-fable-5-2`, as D-301 did for Case 1.

## Third reviewer (resumed 2026-12-12)

The second reviewer also stopped at a usage limit, after the re-check note above and before writing any row
from CO-13: its drafts were left in `/tmp/claude-0/s/941159040808/scratchpad/cohesion/write/` (`recheck.json`,
`newrows.md`) and were never appended here. A third reviewer re-created the worktree (removed with `--force`,
re-added detached: "HEAD is now at 0fdd345 Overhaul: merge Pass RS ... at 482ac2c") and re-checks every row
above and every draft row with its own scripts (`/tmp/claude-0/s/941159040808/scratchpad/cohesion/js3/`,
outputs in `out3/`) before anything is written below. A draft row is written here only once it reproduces;
the third reviewer's own rows follow. Branch tips read 2026-12-12: L 1ce99ca, RI 7ac7764, RJ 47a0f5a,
RK d5fc2df, RR1 747f28f, RW1 d9d85e9, RW2 69103ee, RX 2b4860a (L, RI, RJ and RX are WIP commits).
