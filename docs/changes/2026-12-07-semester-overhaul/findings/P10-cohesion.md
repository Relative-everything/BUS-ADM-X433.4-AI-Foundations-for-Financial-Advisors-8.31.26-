# P10 cohesion read: the whole site at 0fdd345 (hub, Sessions 0.1 to 5, Cases 1 to 5, instructor notes)

Read-only, 2026-12-11. Worktree at `0fdd345` ("Overhaul: merge Pass RS ... at 482ac2c"), detached, at
`/tmp/claude-0/s/941159040808/scratchpad/wt/cohesion`. Scripts and dumps in
`/tmp/claude-0/s/941159040808/scratchpad/cohesion/`. Line numbers are source lines at 0fdd345.

Status: complete 2026-12-12 (third reviewer). Rows CO-01 to CO-23; closing sections at the foot. Line numbers are source lines at 0fdd345.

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

### Re-check of CO-01 to CO-12 (third reviewer, own scripts, 2026-12-12)

Scripts: `js3/sweep.js` (control sweep, `out3/sweep-all.json`), `js3/gloss.js` (`out3/gloss.txt`), `js3/tips.js`,
`js3/ovrw.js`, `js3/apxorder.js`, `js3/selguard.js`; branch-tip pages copied with `git show <branch>:<path>` into
`/tmp/claude-0/s/941159040808/scratchpad/cohesion/tips/` (L 1ce99ca, RI 7ac7764, RJ 47a0f5a, RK d5fc2df, RW1 d9d85e9,
RW2 69103ee, RX 50d4002 when last read).

- CO-01: reproduces at 0fdd345 (2875 `var NAME=['Done','Staged action','Misgrounding','Currency next']`). It is
  **J-V09** of `P9-verify-J.md` (line 399), so it is kept here only because `P9-walk-B.md` cites CO-01, and it is
  left out of this read's result. Fixed on `overhaul/pass-RJ` (2882 to 2887: `TOPIC=['Fifth part','Where it stops',
  'Failure type','Next check']` until an item locks).
- CO-02: reproduces (`js3/ovrw.js`, label visible V or hidden h, before and after Shift+U): Sessions 0.1, 1, 2 "VV"
  down to 721, "hh" at 720; Sessions 3, 4, 5 "VV" down to 860, "hV" from 859 (hidden, then the bottom-right badge);
  Cases 1 to 5 "VV" down to 861, "hh" from 860. On the tips: Pass L moves Session 5 and Case 5 to "VV" down to 860
  and "hh" from 859, the reference rule; RI, RJ, RK, RW1 and RW2 keep their page's behaviour. Four behaviours if
  Pass L merges alone.
- CO-03: re-scoped. Session 3 `#grSl` (180x6) is **J-V04** (`P9-verify-J.md` 260), not repeated. At 0fdd345 at 390
  with every key shown: Session 5 eight ranges 6 px, Case 5 `#brDay` 304x6, Session 5 `#caseBtn.casefab` 84x29, Case
  5 `#caseBtn` 86x25, Session 5 E10 ports 129x36 and 182x36, Session 5 `#outlineToggle` 65x25 (65x40 on Sessions 1
  to 4). On the Pass L tip all are 40 px or more except `#outlineToggle`, still 65x25.
- CO-04: reproduces at 0fdd345 (`NAV.cf-tabs` scrollWidth 595 in a 350 box, no `tabindex`, no cue). **Fixed on the
  Pass L tip** (case-5.html 980 `.cf-tabs{flex-wrap:wrap;overflow-x:visible}`); open at 0fdd345 until L merges.
- CO-05: reproduces: "de-identif" 17 times on Session 5 at 0fdd345 and at the L tip. The second reviewer's extension
  holds: Session 1's card-sort feedback (2803) says "De-identification removes the combination, not the name", Session
  2's bridge item 3 (3840, 3863) and `session-2-polls.md` 44 quote it.
- CO-06: reproduces at 0fdd345 and on the RK tip ("De-identifying" 2, "anonymis" 3). Extension: `session-4-teaching-
  aid.md` 17, 69 ("Live work-along: de-identify a client transcript") and 126; and the page spells "compliance
  programme" twice (4606, 11083) beside the glossary's "Incident response program".
- CO-07, CO-08, CO-09: reproduce at 0fdd345 and at the L tip (Baseline row, "approval hold" 1 and "staged action" 0,
  Frontier row unchanged; Session 2 B8 "frontier tier" 1).
- CO-10: reproduces (`out3/gloss.txt`). Extension, owner K: Session 4's glossary counts **NPI** and **Pseudonymized**
  among "the twelve terms this session adds", though Session 1's core glossary defines NPI ("Client information that
  is not public. Regulation S-P is the rule that protects it (Session 4).") and Session 3's core glossary defines
  Pseudonymize; Session 4 has no "From earlier sessions" block, which Sessions 1 and 3 have.
- CO-11: reproduces on the pages at 0fdd345 and on the RK and L tips (Session 4's nine appendix terms untagged;
  Session 5 tags "(Appendix E7)"; Session 5 tabs Facts, Map, Sources). The MAINTAINING sentence is corrected on
  `overhaul/pass-RX` 50d4002 ("MAINTAINING's Terms tab sentence names Sessions 1 to 4 (CO-11)").
- CO-12: reproduces for Cases 2 to 4 (`claude-fable-5-2` 0 times at 0fdd345 and on the RI, RJ and RK tips); Case 5
  carries the Fable row on the L tip.

### CO-13 · severity 2 · Final Project post restates the course rule with "fully de-identified" · owner J
- Where: `instructor-notes/session-3-canvas-posts.md` line 42 (Post 3, the Part 1 announcement), last sentence.
- What: "No real client data or identifying information enters any AI tool at any point in this course: synthetic or
  fully de-identified facts only." This is P7 C-11's sentence, which Pass J removed from the page (Session 3 now says
  "Every exercise here runs on synthetic facts."); the post the instructor pastes to the class still carries it. It
  contradicts PEDAGOGY 1.4 ("a de-identified real household is still identifying in a narrow market") and Session 4's
  glossary, and it is the one place a learner reads the rule with a real-data route left open.
- Evidence: grep "fully de-identified" over pages and notes at 0fdd345: this line only; the same on `overhaul/pass-RJ`.
- Fix: end the post with the hub's sentence word for word: "No real client data or personally identifying
  information enters any AI tool at any point in this course, including the record of how you built your project."

### CO-14 · severity 3 · two closing pointers skip the next page's opening questions · owner RH (H)
- Where: `session-0.1/index.html` 2308 ("Open Case 1 first": "Case 1 is the first thing Session 1 starts from");
  `session-1/index.html` 2678 ("Handoff to Session 2": "Session 2 starts from one such answer in a client email").
- What: Session 1 opens with "Four questions from the setup page" and Session 2 with four questions on Session 1;
  the case comes second. Sessions 2 (2720), 3 (2549) and 4 (5203) say so in their pointers ("opens with four
  retrieval questions and then Case 3"; "opens with four questions on this session, then Case 4"; "opens with
  recall questions on the sessions so far, then Case 5"). P9-walk-B noted the Session 1 half in its continuity log
  (line 405) without a row; the Session 0.1 half is not noted anywhere.
- Evidence: the quoted lines; `out3/v_session-1_index.txt` (the bridge precedes sCase); unchanged on the RW1 and RW2 tips.
- Fix: 0.1: "Session 1 opens with four questions on this page, then Case 1: a finished intake summary and risk-profile
  letter, set up as a problem." Session 1: "Session 2 opens with four questions on this session, then one such answer
  in a client email: ..."

### CO-15 · severity 3 · the two course recaps name Sessions 1 and 2 differently · owner instructor, then J or L
- Where: `session-3/index.html` 1553 to 1554; `session-5/index.html` 4227 to 4228 (`#e5Back`).
- What: Session 3: "Session 1. The model predicts rather than knows." / "Session 2. It samples a plausible answer
  rather than computing the true one." Session 5: "Session 1, sampling. The same question can return a different
  answer on each run ..." / "Session 2, the prompt. Say who the tool is writing as, the task ...". P9-walk-B (line 179)
  judged Session 3's line a fair quote of Session 2's lede, and it is; the issue is that the course's two recaps put
  sampling in different sessions, and Session 1's glossary is where Sampling is defined.
- Evidence: the quoted lines at 0fdd345, unchanged on the RJ and L tips.
- Fix: pick one: Session 3's spiral line for Session 2 becomes "Session 2. A prompt that can be checked, and four
  checks on what comes back." (or Session 5's Session 1 line names prediction and sampling together).

### CO-16 · severity 3 · Session 1 appendix A6 switches are 26 px at 390 · owner RH (H)
- Where: `session-1/index.html` 495 to 496 (`.smod .sh{display:flex;...}`, `.smod .sh input{width:17px;height:17px}`);
  the nine switches built at 4051 in `#s8` (A6 "Sampler lab", advanced).
- What: Decision 2 sets 40 px tap targets at 390. Each switch is a 318x26 label around a 17x17 checkbox. The 640 px
  rule (1042) lists `.ci label` and other controls but not `.smod .sh`. P9-verify-H measured Session 1 at appendix
  level 2 only, so A6 (level 3) was not measured.
- Evidence: `js3/sweep.js` at 390 after "+ Advanced" and Shift+U: 9 x `INPUT:checkbox` h26 in s8; `js3/tips.js`
  `#s8 label.sh 318x26` at 0fdd345 and on the RW2 tip.
- Fix: add `.smod .sh{min-height:40px}` to the `@media (max-width:640px)` rule at 1042.

### CO-17 · severity 3 · Session 4's Shift+U fires with a menu focused · owner K
- Where: `session-4/index.html` 5901 (`if(tg==='TEXTAREA'||tg==='INPUT'||(ae&&ae.isContentEditable))return;`).
- What: every other page's guard also returns on `SELECT` (Session 5's lacks it at 0fdd345 but has no menu; the L tip
  adds it). Session 4's only menu is the live console's model menu `#lmModel`. With it focused, Shift+U shows every
  key, one way; on Session 1, which carries the same console, the same press does nothing. DW-064 (closed) fixed the
  text-input half of this in September.
- Evidence: `js3/selguard.js`: Session 4 at 0fdd345 and on the RK tip, focus `lmModel`, Shift+U: label "Every key
  shown", `body.reveal`, 10 keys open; Session 1: label unchanged, 0 keys.
- Fix: `if(tg==='TEXTAREA'||tg==='INPUT'||tg==='SELECT'||(ae&&ae.isContentEditable))return;` at 5901.

### CO-18 · severity 3 · Rule 206(4)-7's record entry against browser read B40 · owner K (SOURCES row), J (notes)
- Where: `SOURCES.md` `src-advisers-206-4-7` (2138 to 2153): `last_retrieved: [UNVERIFIED, needs source]`,
  "NOT RETRIEVED", confidence M, scope ending "the AI-use policy and the record of its annual review are themselves
  required records"; `instructor-notes/session-3.md` 48; Session 4 chip M at 11083.
- What: `browser-read-results.md` A22 and B40 (2026-12-08, eCFR "up to date as of 12/07/2026") read the rule:
  (a) written policies, (b) annual review, (c) a designated person; "The section says nothing about records"; the
  record duty is 204-2(a)(17); "M can rise to H". No pass has applied B40: the entry is unchanged at 0fdd345 and on
  every branch tip (L, RI, RJ, RK, RR1, RW1, RW2, RX), and the Session 3 note still asks the instructor to "Read ...
  Advisers Act Rule 206(4)-7 and record the text ... before teaching C9". The pages' own sentences (Session 3 C9,
  Session 4 5197 and 11083) agree with B40; the record behind them does not. DW-269 and DW-270 still list the
  206(4)-7 sentences as unverified.
- Fix: in SOURCES, the scope's last clause becomes "the compliance policies, including any AI-use policy adopted under
  them, and the record of their annual review are required records under Rule 204-2(a)(17)", with `retrieval_note`
  citing B40; confidence H if the instructor accepts the browser read (B40 says it can rise); regenerate the footers;
  Session 3 note 48 drops the 206(4)-7 half; DW-269 and DW-270 updated. `last_verified` stays for the instructor.

### CO-19 · severity 3 · the depth bar shows two pressed buttons on Sessions 4 and 5 · owner K, L, I
- Where: `#tierbar` (`session-2` 1623, `session-4` 3913, `session-5` 3160); reference `session-1` 1621 and `session-3`
  1543.
- What: at load (Core only) Session 1 fills one button ("Core only", teal), outlines the remembered depth ("+ Standard"
  class `mem`), sets `aria-pressed="true"` on Core only and prints "Core only: appendix hidden. 60 core minutes.";
  Session 3 fills one and sets `aria-pressed` (S3-P7-19, fixed by Pass J). Session 2 fills one and sets no
  `aria-pressed`. Sessions 4 and 5 fill two: "+ Standard" class `on` (amber, rgb(122,78,0)) and "Core only" class
  `core on` (teal), with no `aria-pressed`, so a learner reads both depths as selected. P9-verify-K (282) saw this
  and did not report it. Unchanged on the RI, RK and L tips.
- Evidence: `js3/tips.js` at 1280, class, `aria-pressed` and background of each button, base and tips.
- Fix: Session 1's state on every lesson: one `on` button, the remembered depth as `mem`, `aria-pressed` on all four,
  and the one-line status.

### CO-20 · severity 3 · appendix numbers out of page order on Sessions 4 and 5 · owner K, L
- Where: `session-4/index.html` 4997 (`sDF`, "D4 · Deepfake callers", `data-insert-after="s5"`); `session-5/index.html`
  3513 (E3), 3756 (E2), 3854 (E1), all `data-insert-after="s1"`.
- What: Sessions 1, 2 and 3 number their appendices in page order (A1 to A10, B1 to B10, C1 to C10). Session 4 reads
  D1, D2, D3, D5, D6, D7, D8, D9, D4, D10, in the page and in its "Appendix contents" list; Session 5 reads E3, E4,
  E7, E8, E9, E2, E6, E1, E10, E11. A learner looking for "Appendix E1" (the rehearsal) finds it eighth.
- Evidence: `js3/apxorder.js` at "+ Advanced": DOM order and the contents list, 0fdd345 and the RK and L tips (same).
- Fix: renumber in page order (Session 4: D4 becomes D9 and D5 to D9 become D4 to D8; Session 5 in the order shown),
  with the notes, polls, teaching aids and glossary tags that cite the numbers; or record in DECISIONS that the
  numbers are fixed labels.

### CO-21 · severity 3 · Session 2 puts two appendix sections before its case · owner I
- Where: `session-2/index.html` 1681 (`#s1`, "B1 · Next token", foundational) and 1734 (`#s2`, "B2 · Laplace",
  advanced), both `data-insert-after="s0"`.
- What: PEDAGOGY 3.12: "Each session begins on its case opener." With any appendix depth on, Session 2 reads bridge,
  B1, B2, then Case 2; on Sessions 1, 3, 4 and 5 every appendix section comes after the case opener and the
  appendix contents block. A learner who picks "Foundational" before starting meets a Session 1 deep dive before the
  case.
- Evidence: `js3/apxorder.js`: "[s0] B1 B2 [sCase] [apx] B3 ..."; same on the RI tip.
- Fix: `data-insert-after="apx"` for both (their back links, DW-284, still return to the bridge), or a DECISIONS line
  saying the bridge's deep dives sit beside it by design.

### CO-22 · severity 2 · Session 5 defines "cold run" so that the learner's own selfcheck is not one · owner L
- Where: `session-5/index.html` 3206 ("Why a stranger. The builder's memory fills every gap in the builder's own
  package. Only a cold run (a first run by someone who has only the written package) finds them."), glossary 3241
  to 3242 ("Handoff package", "Cold run: A first run by someone who has only the written package and none of the
  builder's memory.").
- What: everywhere else the selfcheck is the builder's own cold run. Session 2's core assignment card (2690, section
  07) and its checklist (3760: "selfcheck.txt records my own cold run"), Session 3's Part 1 card (2528: "two synthetic
  samples and your own cold run"), Session 4's package card (5217) and Session 5's own appendix E7 (3607) say "The
  selfcheck.txt is your own cold run: a fresh chat or project with memory off, following only readme.txt"; Session
  4's D10 (5256) says "What you know fills every gap in your own package, so only a cold run finds them. Your
  selfcheck.txt is that cold run, done before anyone else opens the package."; the Part 1 Canvas post
  (`session-3-canvas-posts.md` 42) says the same. Session 5's core makes D10's argument and concludes the opposite:
  only someone else's first run counts. A learner who finished selfcheck.txt the week before is told by the last
  core page that the builder cannot do one. Session 5 also lists Cold run and Handoff package among "the twelve
  terms this session adds", though Session 2's core section 07 introduced both and Sessions 3 and 4 use them.
- Evidence: the quoted lines; `out3/core_session-5_index.txt` 33, 52, 55 (core) against `out3/apx_session-5_index.txt`
  52 (E7); unchanged on the L tip (3233, 3269). Not in P7 or P9.
- Fix: Session 5 3206: "The builder's memory fills gaps the builder cannot see. A cold run, from the written package
  alone with memory off, finds some: yours first (selfcheck.txt), then a stranger's." Glossary: "Cold run (Session 2,
  section 07): a run from the written package alone, with memory off; selfcheck.txt is yours, the stranger's is the
  test." and tag "Handoff package (Session 2, section 07)".

### CO-23 · severity 3 · the AI-washing settlements: two attributions, two letters, no record · owner RH (Session 1), K (Session 4), instructor (the read)
- Where: `session-1/index.html` 2527 (appendix A10, foundational) and its source line 2547; `session-4/index.html`
  4219; FACTS `sec-ai-washing-enforcement` (confidence M); SOURCES `src-sec-ai` (confidence H); DW-270.
- What: Session 1 says both advisers were "censured and ordered to cease and desist, under Advisers Act §206(2),
  §206(4) and Rules 206(4)-1 and 206(4)-7", and the section's source line chips the proceedings H
  (`data-src="src-sec-ai" data-fact="sec-ai-washing-enforcement"`). Session 4 says "The SEC fined two advisers
  $225,000 and $175,000 for claiming AI they did not use, under the Marketing Rule" with an M chip on the same two
  keys. DW-270 (open) lists "the Marketing Rule attribution of the two AI-washing settlements" as unverified, and
  neither the FACTS value nor the SOURCES scope ("The two AI-washing settlements and their penalty amounts") records
  any provision. One fact reaches the learner at H with four provisions and at M with one, and no record holds
  either list. Not in P7 or P9.
- Evidence: the quoted lines; `js3/chipmix.js` (same keys: session-1:2547 H; session-4:4219 M and 4227 M; FACTS M);
  `browser-read-results.md` has no read of press release 2024-36 or the two orders.
- Fix: read the release and the two orders (a browser read, as B40 did for Rule 206(4)-7) and record the provisions
  in `src-sec-ai`'s scope; then one wording on both pages, taken from that read, and one letter for the same keys;
  close the DW-270 clause. Same pattern, not legal, noted only: two other Session 1 chips print H above their FACTS
  record's M (`openai-hallucination-paper` 2310; `aa-index-definition` 2350, 2351); no rule found that forbids it.

## Chain (check 1)

- Session 1's bridge (on Session 0.1): four items, four options, keys a, d, c, b, on 0.1 core sections 01, 03, 05 and 07. Holds.
- Session 2's bridge (on Session 1): keys a, d, a, b on Session 1 core s2, s9, s13 and s14b. Holds; item 3's feedback quotes Session 1's card-sort line "De-identification removes the combination, not the name" (CO-05 extension).
- Session 3's bridge (on Session 2): items on Session 2 core; item 2 is WB-14 and the key strip is CO-01 / J-V09, both known and fixed on RJ.
- Session 4's bridge (on Session 3): keys b, a, d, c on Session 3 core s10, s4, sOff and s16. Holds.
- Session 5's bridge: one item per session, each on the session it names (sampling; the four-part frame; a superseded source behind a grounded quote; the record); 3, 4, 3, 3 options and "4 minutes" in a 5-minute s0 at 0fdd345 (P7-S5-04, open; Pass L in flight makes it four by four, 7 minutes).
- Closing pointers: Sessions 2, 3 and 4 name the bridge, then the case, then the first core topic (holds); Session 0.1 and Session 1 name the case or the client email first (CO-14).
- Case files: the hub lists Cases 1 to 5 in order, each "Open before Session N"; each session links its own case (Session 2 also links Case 1 once); each case links back to `../session-N/index.html#sCase`, past the bridge (WB-12 / WC-01, known); no session links the next case page except 0.1 (walk-C question 2, known).
- Session 5 inside itself: the core says only a stranger's cold run counts; its own appendix E7 and Sessions 2 to 4 say the selfcheck is one (CO-22).
- Case promises against sessions: spot checks only (Case 4 72-hour framing, WC-03 known; Case 5 bridge order, known); not checked one by one.

## Vocabulary (check 2)

- V-01 NPI: meanings now agree (Session 1 "Client information that is not public. Regulation S-P is the rule that protects it"; Session 4 the rule's meaning). Session 4 still counts NPI as a term it adds (CO-10 extension).
- V-02 staged action / staged write: fixed ("staged write" 0 uses; Session 3 callback "Staged action (Session 2)"). Session 5 adds "Approval hold" for the same thing (CO-08).
- V-03 pseudonymize and the key: fixed (Session 3 "keep the key at the firm, out of anything you paste"; Session 4 "a key kept at the firm that can reverse the swap"). Session 5 and Session 4's D1 still say de-identify (CO-05, CO-06).
- V-04 incident response program: fixed in both glossaries (the rule's words; Session 3 "(C9; Session 4 teaches it)"). Session 4's prose spells "compliance programme" twice (CO-06 extension).
- V-05 embedding: fixed ("Embedding (Session 1, appendix A3)").
- V-06 superseded: fixed ("Superseded (Session 2, type 03)").
- V-07 standing instructions: fixed (Session 1 "Also called standing instructions"; Session 3 callback).
- V-08 duty of care: fixed (Session 1 glosses it).
- V-09 connector: meanings agree (Session 3 now says read and, if allowed, change); the wording is re-defined on Sessions 3 and 5 (CO-10).
- V-10 callback blocks: hold on Session 1 ("From the setup page · seven terms") and Session 3 ("From earlier sessions · five terms"); Sessions 2, 4 and 5 have none and re-define Context window, Temperature, Skill, NPI, Pseudonymized (CO-10).
- V-11 approval point / approval setting: fixed ("Approval setting: The product switch behind an approval point (Session 2)").
- V-12 appendix term tags: Session 2 "(B1)", Session 3 "(C1)", Session 5 "(Appendix E7)", Session 4 none (CO-11).
- V-13 Terms tab: Sessions 1 to 4 carry `data-case-terms`; Session 5 does not (CO-11).
- Sampler / selection step: Session 1 "the selection step (the sampler)" (7 and 4 uses), Session 2 one each; consistent.
- Context window: Session 0.1 and Session 1 identical; Session 3 C2 re-defines it as a new term (CO-10).
- Tier and model names: Session 1 and Case 1 four tiers ("upper tier" Opus, "top tier" Fable); Session 2 B8 "frontier tier" (CO-09); Cases 2 to 5 three tiers (CO-12).
- Baseline: Session 5's glossary meaning differs from its own core and from 0.1 / Session 2 (CO-07).
- Cold run and handoff package: Session 5 re-defines both as new, and its cold run excludes the builder (CO-22).

## Legal identity (check 3)

- Reg S-P customer notice: Session 3 2379 and Session 4 4447 quote "as soon as practicable, but not later than 30 days, after becoming aware that unauthorized access to or use of customer information has occurred or is reasonably likely to have occurred"; Session 4 4101 and Case 4 1660 paraphrase. Matches FACTS `reg-sp-compliance` (H).
- 72 hours: Session 3 2379 and Session 4 4432, 4482, 4491, 8110, 8287 put it in the firm's written policies as what the service provider must give; Case 4 1660, 1679, 1681 and Session 4 4101 frame it as the vendor's limit (WC-03, known, fixed on RK).
- Compliance dates 3 December 2025 / 3 June 2026: Session 3 2379; Session 4 4432, 4490; Case 4 1768. Consistent.
- Incident response program: the rule's words in both glossaries; "programme" in Session 4 prose (CO-06).
- Rule 204-2: Session 4 4606 "kept five years" and 11080 "(a)(7) ... five years, the first two in an appropriate office", chip M; Session 3's records sentence (2361) not re-read (DW-246).
- Rule 206(4)-7: the pages' sentences agree with browser read B40; the SOURCES record and the Session 3 note do not (CO-18).
- FINRA RN 24-09: Session 1 2515 "creates no new obligations, it confirms the existing ones" (paraphrase, with a dash); Session 4 4218 "does not create new legal or regulatory requirements or new interpretations of existing requirements" (H). Same meaning.
- FINRA RN 26-14: Session 3 2360 / 3042 and Session 4 4227 quote different sentences under the same title. Consistent.
- SEC marketing rule / AI-washing settlements: Session 1 four provisions, H; Session 4 "under the Marketing Rule", M; DW-270 open (CO-23).
- State statutes: Colorado SB 26-189 on Session 4 only; Illinois PIPA chip P9-D-03 (known, on RK); Session 3 C8's state consent is California Penal Code 632 while the Coles live in Illinois (instructor question).

## Controls (check 4): one sweep over eleven pages, 1280 and 390

`js3/sweep.js` (`out3/sweep-all.json`, `out3/sweep-all.log`): every task's lock and show buttons, an empty press on every lock,
Shift+U twice, the show path on every task, scroll boxes and tap targets at 390 after Shift+U at the deepest depth.

| Page | tasks / locks | empty press names what is missing | Shift+U label, 2nd press | earned by Shift+U / by show | scripted commit clicks | taps under 40 px at 390 | scrollers without tabindex or cue |
|---|---|---|---|---|---|---|---|
| 0.1 | 14 / 13 | yes | "Shift+U: show every key" to "Every key shown"; no change | 0 / 0 | 0 | 0 | 0 |
| S1 | 18 / 14 | yes (t-s10 locks an empty flag set: "You flagged 0") | same | 0 / 0 | 0 | 9 (A6 switches, CO-16) | 0 of 5 |
| S2 | 22 / 15 | yes (t-s3 locks "You found 0 of the 7", t-s6b "You matched 3 of 8") | same | 0 / 0 | 0 | 17 (checkboxes with 40 px labels, excused) | 0 of 5 |
| S3 | 20 / 12 | yes | same; badge at 390 (CO-02) | 0 / 0 | 0 | 19 (map terms and `#grSl`, J-V04) | 0 of 9 |
| S4 | 18 / 12 | yes | same; badge at 390; fires with the model menu focused (CO-17) | 0 / 0 | 0 | 4 (`g.s5arow`, excused in P9-verify-K) | 0 of 3 |
| S5 | 17 / 8 | yes (t-s1 asks for a tick or "None of them") | same; badge at 390 | 0 / 0 | 0 | 20 (CO-03) | 0 of 7 |
| Case 1 | 6 / 4 | yes | same; hidden at 390 | 0 / 0 | 0 | 0 | 0 |
| Case 2 | 6 / 4 | yes (t-built locks "You called 2 of 7") | same | 0 / 0 | 0 | 0 | 0 |
| Case 3 | 6 / 7 | yes | same | 0 / 0 | 0 | 0 | 0 of 3 |
| Case 4 | 6 / 5 | yes | same | 0 / 0 | 0 | 0 | 0 of 1 (cue "scroll this table sideways") |
| Case 5 | 6 / 5 | yes | same | 0 / 0 | 0 | 2 (CO-03) | 1 of 3 (`NAV.cf-tabs`, CO-04; cue "scroll this table sideways") |

- Lock wording: every lock reads "Lock my ...", "Lock both" or "Lock and compare". The sweep's other hits are steps,
  not locks: 0.1 "Compare" (hidden) and "Record it" (t-baseline stage 2), Session 4 "Check every answer" (D5 second
  stage), Case 3 "Check the task list against the six turns" and "Check the email".
- Show wording: "Show the key without answering" everywhere; other show-like buttons are demos (Session 2 "Show
  coin", Session 3 "Show what works") or P9-K-08 (Session 4 "Show what is left", known, on RK).
- No page errors, no request beyond Google Fonts, no horizontal page overflow, at either width, on any page.
- Depth bar at load: two filled buttons on Sessions 4 and 5, no `aria-pressed` on Sessions 2, 4, 5 (CO-19).
- Shift+U label by width: three behaviours (CO-02).

## Minutes (check 5)

| Page | header core | appendix | everything | bridge | break in run sheet / teaching aid |
|---|---|---|---|---|---|
| 0.1 | about 80 (51-minute short path) | | | | |
| S1 | 60 | 42 | 102 | 4 questions, about 1 minute | 10 |
| S2 | 61 | 59 | 120 | 7 | 10 |
| S3 | 60 | 71 | 131 | 7 | 10 |
| S4 | 60 | 104 | 164 | 7 | 10 (1:18); run sheet "60 + 104 + 10 + 15 = 189, nine more than the block" |
| S5 | 45 | 83 | 128 | 4 in a 5-minute s0 | 15 ("72 to 87 Break 15"; aid "Min 72 · break (15)", P7-S5-05 open; Pass L 10) |

- Chips sum to each header; each budget table gives break 10 and reserve 15.
- Cases: Case 1 "About 36 minutes"; Cases 2 to 5 32, 29, 39 and 33 minutes without "About" (polish, noted only).
- Known and in flight: hub card 7 and README 78 "core of about an hour" against Session 5's 45 (S-03, RX);
  MAINTAINING 110 `--minutes 125` against 128 (P9-verify-RS); PEDAGOGY 4 row "150 | 15 break" against break 10
  (handback-draft Part 2 A, instructor).

## Arc (check 6)

- Foundations to applied holds: prediction and tiers, prompting and checks, grounded reading, compliance and cost,
  handoff and maintenance. Each core builds on the previous core (Chain above).
- Spiral (PEDAGOGY 3.6) declared on 0.1, Sessions 1, 3 and 4. Session 4's core names the third rung and sends it to
  appendix D5 ("The third rung of the spiral, what it costs you to check, is Appendix D5 · What Checking Costs."), so
  a core-only learner hears the rung named, not taught (instructor question).
- Taught twice as new: Context window, Temperature, Skill, Connector (CO-10); NPI and Pseudonymized on Session 4
  (CO-10 extension); Cold run and Handoff package on Session 5 (CO-22).
- Used before taught: none found beyond V-07 (fixed). Session 2 B1 and B2 sit before the case opener (CO-21).
- Case and session disagreements about the Coles: none found in the parts read; Session 3 C8's California consent
  rule beside an Illinois household is an instructor question.
- Retyped figures: `verify-case.mjs` "12 of 12 lessons carry the current CASE.md v5.0 block"; `case-inventory.mjs
  --check` 197 quantitative strings outside a guard (Session 1 88, Session 5 47, Session 4 26, Session 2 23, Session 3
  13), which MAINTAINING tracks as "the number that has to fall"; known, no new row.
- Planner rationale: spot checks only.

## Hub, README and MAINTAINING (check 7)

- Hub card titles equal the page titles and run in course order; Case 4's card reads "Pseudonymized File, Vendor
  Decision and Breach Timeline", as its page title.
- README 102 still says "Case 4: de-identified file ..." and 61 "the de-identified Prompt D" (DW-283; fixed on RX).
- Page `<title>` separators differ: Session 1 "—", Session 2 "·", Session 3 ":", Sessions 4 and 5 "—" (P7 E-07,
  known; instructor question on one separator).
- MAINTAINING 141 and 213 to 220 say Session 2 "has no #ovr", stale at 0fdd345 (Session 2 carries it); RX 0daccf2
  rewrites it. MAINTAINING's Terms tab sentence: CO-11, fixed on RX 50d4002.
- Hub minutes: S-03 (RX).

## Questions for the instructor

1. PEDAGOGY 4's allocation row says "150 | 15 break, 15 reserve" while every page and answer 1 say break 10: amend the row (handback-draft Part 2 A)?
2. One Shift+U breakpoint for all eleven pages (CO-02): 860 px up, hidden below, as Pass L does?
3. One `<title>` separator for the five sessions?
4. Empty or partial tick sets: should they lock (Session 1 t-s10, Session 2 t-s3 and t-s6b, Case 2 t-built) or ask for "None of them", as Session 5 t-s1 does?
5. Session 3 C8: keep California Penal Code 632 as the state example, or use Illinois, where the Coles live?
6. Which recap names Sessions 1 and 2 (CO-15)?
7. Session 4's third rung of the spiral: stay in appendix D5, or one line of it in core s7?
8. Should closing pointers link the next case page (walk-C question 2)?
9. Rule 206(4)-7 and the AI-washing orders: accept browser read B40 and raise `src-advisers-206-4-7` to H (CO-18); commission the same read for press release 2024-36 (CO-23)?
10. Cold run (CO-22): is the selfcheck the builder's cold run (Sessions 2 to 4) or only a stranger's run (Session 5 core)?

## Not checked

- Planner rationale beyond spot checks; each case's promises to its session one by one; the case map tab content.
- Case facts panel tabs at 390 (33 px, generated `.case-tab`, noted by P9-verify-RW2), excluded from the tap count.
- EDITORIAL dash counts and the editorial ratchets; the polls files in full; the hub card task lists (RX is rewriting them).
- The full gate: only `verify-case`, `case-inventory --check`, `verify-facts` and `verify-sources` were run (all exit 0).
- The RW1 and RW2 tips for Session 0.1 and Case 1 beyond the Shift+U label, the closing pointers and the A6 switches.
- The hub was not in the control sweep (it has no tasks).

Status: complete (third reviewer, 2026-12-12). Rows CO-01 to CO-23; CO-01 is J-V09 and is kept only for the record.
