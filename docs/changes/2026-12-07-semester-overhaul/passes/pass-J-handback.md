## Pass J: fix pass for Session 3 and Case 3 (head 9b8d73c plus the closing commit; gate green except `test-editorial-regions` T7, red by ratchet: session-3 classifier 0/0 against baseline 1/0)

Branch `overhaul/pass-J`, worktree `.claude/worktrees/wf_80c49797-9ee-2` (moved there on 2026-12-11 at
e310ff4). The branch is also checked out, idle, in `wf_75ac64d2-002-2`, `wf_393195a2-454-2` and
`wf_bf64b24f-714-2`, the pass's earlier worktrees, where nobody commits. Pages in scope:
`session-3/index.html`, `cases/case-3.html`, `instructor-notes/session-3*.md`. The commit list and what
each holds are in `pass-J-progress.md`; this file holds what the integrator, the coordinator and the
instructor need from the pass.

Gate on the final tree: every check green except `test-editorial-regions` T7, "session-3: classifier gives
0/0, baseline records 1/0". The one em dash on the page was in the `<title>` and became a colon
(S3-P7-29), so the recorded figure is now one too high; the coordinator re-records it. No em dash was added
on any page or note in the pass. `verify-browser`: 0 failures. `test-outline`: "outline and earned checks
behave as checkpoint 3 asks", with named Session 3 steps.

### Minutes (Decision 1), before and after

Measure: words visible at load outside closed details, divided by 200, plus the task minutes the page
states, read in Chromium at 1280 px. Before is 959e338; after is this branch, re-measured on the final tree.

Session 3 core (eight sections):

| Section | Before: words | Before: measured | Before: chip | After: words | After: measured | After: chip |
|---|---|---|---|---|---|---|
| `s1` Bridge | 766 | 10.8 | 7 | 557 | 6.8 | 7 |
| `sCase` Case 3 | 698 | 6.5 | 10 | 722 | 7.6 | 10 |
| `s4` Retrieval | 468 | 6.3 | 6 | 394 | 6.0 | 6 |
| `s6` Grounding limits | 472 | 4.4 | 6 | 126 | 2.6 | 4 |
| `s10` Note-taker | 1,200 | 9.0 | 7 | 689 | 6.4 | 7 |
| `sOff` Client review | 1,159 | 10.8 | 6 | 458 | 4.3 | 6 |
| `s15` Discussion | 284 | 16.4 | 15 | 108 | 15.5 | 15 |
| `s16` Close | 649 | 6.2 | 4 | 412 | 5.1 | 5 |
| Core | | 70.5 | 61 | | 54.3 | 60 |

The core chips stay at the allocation (Decision 1: about 60; a chip is not raised to match the work). The
cut moved prose into reveals first, then into closed folds named by what they hold. The minute that took
the core from 61 to 60: `s6` 6 to 4 and `s16` 4 to 5 (the closing check, the course rule, the reading card
and the handoff alone measure 4.8).

Session 3 appendix (ten sections, at "+ Standard"), chips reprinted to the measured minutes:

| Section | Before: measured | Before: chip | After: measured | After: chip |
|---|---|---|---|---|
| C1 `s2` | 9.5 | 7 | 9.7 | 10 |
| C2 `sRag` | 7.9 | 8 | 7.9 | 8 |
| C3 `sPrep` | 7.1 | 8 | 7.1 | 7 |
| C4 `s7` | 5.0 | 5 | 5.0 | 5 |
| C5 `s9` | 5.9 | 6 | 5.9 | 6 |
| C6 `sChk` | 6.8 | 6 | 6.8 | 7 |
| C7 `s11` | 4.3 | 5 | 4.3 | 4 |
| C8 `s12` | 5.6 | 4 | 5.8 | 6 |
| C9 `sPol` | 9.0 | 5 | 10.2 | 10 |
| C10 `s13` | 7.5 | 6 | 7.5 | 8 |
| Appendix | 68.7 | 60 | 70.2 | 71 |

Case 3 (case pages are not cut; chips and the header total follow the measure):

| Section | Before: measured | Before: chip | After: measured | After: chip |
|---|---|---|---|---|
| Brief | 3.4 | 4 | 3.4 | 3 |
| Commit | 5.8 | 7 | 5.8 | 6 |
| Deliverable | 4.3 | 6 | 5.4 | 5 |
| As built | 12.0 | 6 | 12.0 | 12 |
| Check | 1.0 | 3 | 2.0 | 2 |
| Next | 1.1 | 1 | 1.1 | 1 |
| Total | 27.7 | 27 | 29.7 | 29 |

The email and the check now state "about a minute", as the other four Case 3 tasks state theirs; that
minute each is the whole of the rise from 27.7 to 29.7.

Printed totals after the pass. Session 3: "The 8 sections ... about 60 minutes" and `__coreMins=60`;
APXBUDGET "Core 60 + appendix 71", 131 allocated, Break "Ten minutes" 10, Reserve 15 inside the 180-minute
block (156 of 180). Case 3 header: "29 minutes, then Session 3" (was 27). The hub prints no Session 3 or
Case 3 total.

### Learner run

Run on the final tree in headless Chromium (file URLs), at 1280 by 800 and 390 by 844.

Session 3, every task (twenty task panels, eighteen cues, eighteen outline rows) on the right, wrong and
show paths, at "+ Standard" so every panel is on screen: right and wrong paths earn 18 of 18 cues and every
outline row; the show path earns 0 of 18 and no row; no key is marked before an answer, though two are
printed before one (see the correction below); each reveal shows
the learner's answer beside the key; focus lands on the result after each keyboard lock (`c3Reveal`,
`pairOut`, `qRes`, `grKey`, `ppKey`, `chTally`, `siOut`, `chkOut`, `adKey`, `prepOut`, `polQOut`, `clOut`);
no console or page error, no storage or cookie, no request beyond Google Fonts, no page-level overflow,
no unmarked scroll box, no pick-row or mini button under 40 px at 390; Tab reaches all 260 controls with visible focus (320
stops at 1280, 327 at 390). Shift+U: typed in a text field it does nothing; pressed on the page the label
goes from "Shift+U: show every key" to "Every key shown", every task's show button and every lock is
disabled, and a second press changes nothing; no cue, no outline row, no storage. The press-in-holder
tasks (the bridge, C4, C8, the vote and the two sorters) earn their row only from a real answer: a sorter
bucket pressed with nothing in hand earns nothing, and after the show or Shift+U no control in any of the
six can be pressed. Before this pass's last fix the two sorters failed that check (see the progress file).

Corrected in place on 2026-12-12 by Pass RJ, as `findings/P9-verify-J.md` J-V09, J-V01 and J-V04
record: the bridge strip printed the four keys at load (J-V09); C9 question 1's key was stated in the lede,
in question 2's stem and in the paragraph under the task, above the lock (J-V01); and the 18 C1 map terms
(`role="button"`) were 12 to 22 px tall and the `#s6` slider's box 6 px, where this paragraph said no
target under 40 px (J-V04). Pass RJ fixed the three in 2393e1c, in 47a0f5a with 434c680, and in 834cd07.

Case 3, every task on the same three paths at both sizes: right "Caught 3 of 3, marked 0", "4 of 4",
"5 of 5 right"; wrong "Caught 0 of 3, marked 1", "0 of 4", "0 of 5 right"; show earns no cue and prints no
learner answer; each declined press names the other button (three in their own words: see below); Shift+U label "Shift+U: show every key", then
"Every key shown", hidden at 390, ignored in text fields, one-way; focus after each lock or show press
lands on its result; 0 overflow, storage, unmarked boxes, small targets, errors and requests; Tab reaches
every control (121 and 124 stops, 70 controls) with visible focus.

Corrected in place on 2026-12-12 by Pass RJ, as `findings/P9-verify-J.md` J-V02 records: the order, email and
C1 locks' decline lines named the other button in their own words, one by an old label ("without
marking"), not the standard "or use the other button to see the key without answering."; Pass RJ fixed
them in 743e10f.

### Judgment calls

1. `sOff`'s silent run is kept in a closed fold, optional and unchipped; the notes say to run it only if
   there is time.
2. `s6` chip 6 to 4 and `s16` 4 to 5, so the core is 60 and `s16` holds its closing check, the course rule,
   the reading card and the handoff.
3. The Session 4 reading card stays visible in `s16`, not folded (PEDAGOGY 7).
4. "Codes" for the swapped names (V-03), as Sessions 1 and 4 said at 959e338; Pass K's Session 4 now says
   "labels" (see Cross-pass).
5. The embedding callback in the glossary uses Session 1's wording (V-05).
6. Case 3's email key is sentences 6, 7 and 8 (S3-P7-23): sentence 8 carries the advisor's insertion marks,
   so it is changed text; the feedback explains it.
7. The deliverable legend is worded to read true on both pages ("the email's flags open once its draft has
   been marked, in section 3 of the Case 3 page"), because the fence prints on both (S3-P7-25).
8. The handoff to Session 4 is two sentences naming what Session 4 opens with (B-05): "It opens with four
   questions on this session, then Case 4". That is instructor answer 2 as Pass K implements it (its bridge
   is now headed "Session 3 Recall: Four Questions"); at 959e338 Session 4's bridge named Sessions 2 and 3.
9. Case 3's email and check state "about a minute", so the header total is the sum of stated work (29).
10. Case 3's section tabs wrap at every width (they overflowed up to about 700 px); Case 1 wraps them only at
    640 px and below. Proposed below for the STYLE fence.
11. The inline "open turn N" links on Case 3 stay at text size (17 px tall): they are links in a sentence,
    not controls, and enlarging them breaks the line.
12. Strip cells wrap on phones on both pages instead of abbreviating (S3-P7-18).
13. The lesson's case lock needs only a written line; a missing pick is reported in the reveal as "No pick
    given." rather than declined. (Corrected on 2026-12-12 by Pass RJ, as `findings/P9-verify-J.md` J-V03
    records: the verifiers held the half answer against the control standard. The lock is now "Lock both"
    and declines a list with no pick, a pick with no list, and both missing, in 743e10f, so this call no
    longer stands.)
14. The bridge poll is a "## Bridge poll (optional)" heading after the four numbered polls, as Pass K did, so
    `checks.mjs` still counts four polls.
15. C9's lock earns no cue on its own: the cue is opening the six documents, which is the section's work.
16. `s6` chart labels sit on the figure's background over the band and the learner's line, so the line shows
    in each bar and breaks at each label; neither runs through text.
17. The six-documents figure scrolls at its full 720 px on phones, as P6 D6 item 4 did for three others, and
    the funnel's turn numbers rise from 8.5 to 10 px (D6 item 4's second option), so no Session 3 label is
    under 9 px at 390. The 12 px floor S3-P7-18 asks for is left (open item 8).
18. The teaching aid's Regulation S-P answer line quotes the fact record word for word instead of shortening
    it to "30 days ... 72 hours from the service provider".
19. The C9 Regulation S-P card's frame around the 72-hour quotation takes FACTS `reg-sp-compliance`'s words
    exactly ("The firm's policies and procedures must be reasonably designed to ensure its service providers
    notify it"), not the rule's longer "take appropriate measures to ... Provide notification to the covered
    institution", because the work list asks every Session 3 line to follow the record word for word. The
    Attorney General sentence keeps "delayed", the word `findings/P2-regulation.md` and the FACTS notes use
    ("the Attorney General delay mechanism", "found only the Attorney General delay").
20. The C9 retention card's sentence on the 2027 oversight report is limited to its AI and books-and-records
    topics, which is what the record says was read; nothing records a reading of the whole report for
    note-takers.
21. The before-session list sends the instructor to the teaching aid's `.md` until the `.htm` and PDF are
    re-exported. The export stays on the re-export list (S3-P7-30, open item 6) rather than being redone in
    this pass, as the work list placed it.
22. Canvas Post 2 (`session-3-canvas-posts.md`) keeps Fable 5.1 at $10 / $50 (FACTS
    `claude-api-price-fable-5-1`, H, applies to Session 3), although Session 1 now prints Fable 5.2 at
    $8 / $40 (`claude-api-price-fable-5-2`, not applied to Session 3). Both records are current and the post
    is sent only for values said differently in the room, so nothing in it is wrong; open item 9 asks which
    model the instructor quoted.
23. The work list's "F-04, C1 restarts Session 1's mechanism" is row F-03 in `findings/P7-cohesion.md` (S3 C1
    against S1 A3). F-04 is Session 1 A7 against Session 2 B8 and is on no Session 3 page. Fixed as F-03: C1
    opens "Session 1, appendix A3, placed words in a space; here whole passages are placed."
24. The verify brief and the run sheet's C8 check now say the federal sentence quotes the statute inside the
    page's own frame. The brief had quoted the frame ("does not make it unlawful for a private person to
    intercept (record) a communication") as if it were the statute's text.
25. The two Session 3 sorters take Session 5's closed-after-show behaviour (P7-S5-01 and P7-S5-34 as Pass L
    fixed them), though no S3-P7 row names it: the Session 3 reviewer's task table shows them passing the
    show path, but nobody pressed a bucket afterwards. Items placed before a show press keep the outline
    check they earned (each placement is the commit), the cue still needs a finished sort, and the score
    counts only what the learner placed ("1 of 2 placed by you"; "Key shown without an answer." when
    nothing was). Drag-and-drop, which Session 5's sorter also has, is not added.
26. Canvas Post 2's item 6 (the three leaderboards) now follows FACTS `aa-index-definition` as Session 1
    prints it: Intelligence Index v5.0.2, "a weighted average of 9 evaluations in four categories",
    LiveBench 2.0's long-horizon work "in seven suites", Arena's human pairwise votes "converted to a
    Bradley-Terry (Elo-style) score". It said "10 evaluations" and "23 objective tasks in 7 categories",
    the values before the record moved. Not a legal sentence; the post's other items match their records.

### Legal, tax and regulatory sentences changed

Each with the text relied on and its record. Items 1 to 9 are from 65a5247 (an earlier editor of this
pass, reviewed in this pass and kept, item 1 with its frame aligned in defa6f7); item 10 is from c83128f;
items 11 to 13 are from defa6f7.

1. C9 `#sPol`, the 72-hour sentence. At 959e338: "The firm's own policies must be reasonably designed to
   ensure that its service providers tell it "as soon as possible, but no later than 72 hours after
   becoming aware of a breach in security" that reaches a customer information system the provider
   maintains." Now: "The firm's policies and procedures must be reasonably designed to ensure its service
   providers notify it "as soon as possible, but no later than 72 hours after becoming aware that a breach
   in security has occurred resulting in unauthorized access to a customer information system maintained
   by the service provider"". Relied on: FACTS `reg-sp-compliance` (corrected by the coordinator at
   959e338): "the firm's policies and procedures must be reasonably designed to ensure its service
   providers notify it "as soon as possible, but no later than 72 hours after becoming aware that a breach
   in security has occurred resulting in unauthorized access to a customer information system maintained
   by the service provider" (17 CFR 248.30(a)(5)(i))"; SOURCES `src-regsp`; `findings/P2-regulation.md`
   item 3, 248.30(a)(5)(i): "The policies and procedures must be reasonably designed to ensure service
   providers take appropriate measures to: ... (B) Provide notification to the covered institution as soon
   as possible, but no later than 72 hours after becoming aware that a breach in security has occurred
   resulting in unauthorized access to a customer information system maintained by the service provider"
   (S3-P7-01).
2. C9, the 30-day sentence, now carries the condition: "Unless, after a reasonable investigation, the firm
   determines that the sensitive customer information "has not been, and is not reasonably likely to be,
   used in a manner that would result in substantial harm or inconvenience", an affected customer must be
   told "as soon as practicable, but not later than 30 days, after becoming aware that unauthorized access
   to or use of customer information has occurred or is reasonably likely to have occurred"". Relied on:
   both quotations in FACTS `reg-sp-compliance` (value and notes) and `findings/P2-regulation.md`; the
   condition is credited to the SEC's small entity compliance guide (SOURCES `src-regsp-guide`) (S3-P7-04).
3. C9, new: "The 30-day notice can also be delayed where the United States Attorney General determines that
   it "poses a substantial risk to national security or public safety" and tells the Commission in
   writing". Relied on: 248.30(a)(4)(iii) as quoted in `findings/P2-regulation.md`, "unless the United
   States Attorney General determines that the notice required under this rule poses a substantial risk to
   national security or public safety, and notifies the Commission of such determination in writing"
   (S3-P7-04).
4. Glossary, "Incident response program", now: "The written program Regulation S-P requires, "reasonably
   designed to detect, respond to, and recover from unauthorized access to or use of customer
   information"". Relied on: 248.30(a)(3) as quoted in `findings/P5-batch-4.md` ("must include a program
   reasonably designed to detect, respond to, and recover from unauthorized access to or use of customer
   information") (V-04).
5. C9, FINRA's two notices, each in its own words: Notice 25-07 "What are members' recordkeeping challenges
   regarding AI-generated communications and how do these challenges vary based on the type of
   AI-generated communication (e.g., AI-powered chatbot, AI-generated transcripts or summaries of
   meetings)?"; Notice 26-14 "supervising and recordkeeping communications that are primarily factual in
   nature and automatically generated without human intervention"; then "This lesson reads the second
   question as one that would cover an AI meeting summary." Replaces "FINRA has asked twice". Relied on:
   FACTS `finra-ai-records-open` notes, SOURCES `src-finra2507` and `src-finra2614`,
   `findings/P2-regulation.md` item 3 (S3-P7-02). The FACTS statement is reworded to match: "FINRA asked
   about recordkeeping for AI-generated meeting transcripts and summaries (Notice 25-07) and for
   communications automatically generated without human intervention (Notice 26-14); no rule or guidance
   answering either appears in its notices through Notice 26-25".
6. C9, question 1, narrowed and re-dated: "In April 2025 FINRA asked its member firms about their
   recordkeeping challenges with "AI-generated transcripts or summaries of meetings". As of 7 December
   2026, has it published a rule or notice that says how long an AI meeting summary must be kept?" Key d
   ("No period for AI summaries; FINRA says its rules apply to AI use"); the feedback separates a rule
   written for summaries, a request for comment taken as a rule, and silence read as permission. Relied on:
   the records in item 5 and the 2027 report record in item 7 (S3-P7-03). (Corrected on 2026-12-12 by Pass
   RJ, as `findings/P9-verify-J.md` J-V01 records: key d was also stated above the lock, in the lede ("no FINRA
   notice through 30 November 2026 answers it"), in question 2's stem ("If no rule decides it, your firm
   does.") and in the paragraph under the task. The lede and question 2 now ask without answering, and the
   paragraph opens with the key, in 47a0f5a and 434c680.)
7. C9, new: "FINRA's 2027 oversight report, published on 7 December 2026, names no note-taker or meeting
   transcript in its AI and books-and-records topics; it says FINRA rules "apply when firms use AI just as
   they would with any other technology", and among its privacy practices it lists "Data Retention
   Controls": "Understanding how and where the AI tool retains prompts and responses and determining what
   data may need to be retained"". Relied on: FACTS `finra-2027-oversight-report` notes ("The report does
   not name notetakers or meeting transcripts in its AI or Books and Records topics"), SOURCES
   `src-finra2027`, `findings/P2-regulation.md` (S3-P7-03). (Corrected on 2026-12-12 by Pass RJ, as
   `findings/P9-verify-J.md` J-V07 records: the record then applied to Sessions 1 and 4 only, so the
   week-before re-check for Session 3 did not reach it, and the two `src-finra2027` chips carried no
   `data-fact`. Session 3 is now in its `applies_to` with a dated note, both chips carry it and the notes'
   Verified facts card lists it, in 47a0f5a and 434c680.)
8. C8 `#s12`, federal: "The federal wiretap chapter does not make it unlawful for a private person to
   intercept (record) a communication "where such person is a party to the communication or where one of
   the parties to the communication has given prior consent", unless it is intercepted "for the purpose of
   committing any criminal or tortious act in violation of the Constitution or laws of the United States or
   of any State" (18 U.S.C. § 2511(2)(d)). The common name for this is one-party consent." Relied on: 18
   U.S.C. 2511(2)(d) as quoted in `findings/P5-batch-4.md` ("It shall not be unlawful under this chapter for
   a person not acting under color of law to intercept a wire, oral, or electronic communication where such
   person is a party to the communication or where one of the parties to the communication has given prior
   consent to such interception unless such communication is intercepted for the purpose of committing any
   criminal or tortious act in violation of the Constitution or laws of the United States or of any
   State") (S3-P7-05).
9. C8, state: "California asks more. Its Penal Code section 632 penalises intentionally recording "without
   the consent of all parties to a confidential communication", and its definition of a confidential
   communication leaves out one where the parties may reasonably expect to be overheard or recorded."
   Relied on: browser read A20, § 632(a) "A person who, intentionally and without the consent of all parties
   to a confidential communication, uses an electronic amplifying or recording device to eavesdrop upon or
   record the confidential communication" and § 632(c), in `browser-read-results.md`; SOURCES `src-wiretap`
   (S3-P7-06).
10. `instructor-notes/session-3-teaching-aid.md`, answers line. Was "Reg S-P: 30 days to the customer, 72
    hours from the service provider"; now quotes FACTS `reg-sp-compliance` word for word: customer notice
    "as soon as practicable, but not later than 30 days, after becoming aware that unauthorized access to or
    use of customer information has occurred or is reasonably likely to have occurred"; the firm's policies
    and procedures must be reasonably designed to ensure its service providers notify it "as soon as
    possible, but no later than 72 hours after becoming aware that a breach in security has occurred
    resulting in unauthorized access to a customer information system maintained by the service provider".
11. C9 retention card (the six documents' "Retention" page). Was (65a5247): "no FINRA notice through 30
    November 2026 answers it, and its 2027 oversight report names no note-taker." Now: "... and its 2027
    oversight report names no note-taker in its AI and books-and-records topics." Relied on: FACTS
    `finra-2027-oversight-report` notes, "The report does not name notetakers or meeting transcripts in its
    AI or Books and Records topics."
12. `instructor-notes/session-3.md`, corrections register. The Regulation S-P line's frame was "the firm's own
    policies and procedures must be reasonably designed to ensure a service provider notifies it"; now
    "the firm's policies and procedures must be reasonably designed to ensure its service providers notify
    it", as FACTS `reg-sp-compliance` reads (item 1). The note-taker line's "FINRA's 2027 oversight report
    names no note-taker" now ends "in its AI and books-and-records topics" (item 11).
13. `instructor-notes/session-3-verify-brief.md`, item 1, what the page claims: was "the statute's own
    frame: the federal wiretap chapter "does not make it unlawful for a private person to intercept (record)
    a communication" where that person is a party or one party has given prior consent, unless it is
    intercepted for a criminal or tortious purpose"; now gives the page's frame unquoted and quotes the
    statute's two fragments as the page does (item 8), and says the frame is a paraphrase to check against
    (2)(d). The run sheet's C8 check says the same ("the federal sentence quotes the statute's words, inside
    the page's own frame").

Unchanged and still without a primary text on record (S3-P7-07): "The same regulation requires the privacy
notice, which Session 4 covers." and "the compliance policies that Advisers Act Rule 206(4)-7 requires". The
notes list both under "Check before teaching". The SEC books-and-records sentence stays
"[UNVERIFIED, needs source]".

### Fixed in this pass

S3-P7-01 to 06 (legal, above), 08 to 29 (S3-P7-07 and 30 are open items; S3-P7-18 is fixed except the
12 px figure floor), F34 (break 10 everywhere), V-02, V-03, V-04, V-05, V-06, V-07, V-09, V-13
(`data-case-terms`, D7), B-05, B-09, F-03 (the work list's "F-04"), C-11 (D5), C-12 (the assignment card),
D1 (footer hub and changelog links), D5 (the data rule), D6 item 4, D7, standing rule 7 (the AI-policy card
describes good practice, no requirement), instructor answers 1 (break 10), 2 (four multiple-choice bridge
items on Session 2's core, poll line and rule in the notes) and 3 (one task per section), and every e.3
control-standard change on both pages (Shift+U one-way with its standard label, the standard lock and show
strings, show controls on `t-s2`, `t-sPol` and `t-s15`), and the two sorters closed after the show press
or Shift+U, with no outline check from an empty bucket press (as P7-S5-01 and P7-S5-34 on Session 5).

Corrected on 2026-12-12 by Pass RJ, as the third and fourth verifiers' check 1 in
`findings/P9-verify-J.md` records: S3-P7-03 was fixed in substance, but its key stayed printed above the lock
(J-V01); S3-P7-09 and S3-P7-18 in part (J-V06; J-V04, the C1 map terms and the `#s6` slider under 40 px);
V-13 and D7 as asked, but the glossary card left the flow with no pointer (J-V08); instructor answer 2 in
part, the strip printing the four keys (J-V09); and the e.3 strings held except three Case 3 decline lines
(J-V02) and the `#sCase` lock, which took a list without its pick (J-V03). Pass RJ fixed each; the commits
are in `pass-RJ-progress.md`.

### Open items, each with the question for the instructor

1. S3-P7-07, C9. "Will you read the Regulation S-P text on the privacy notice and Advisers Act Rule
   206(4)-7 and record the sentences C9 relies on in SOURCES.md, or should C9's two sentences ('The same
   regulation requires the privacy notice, which Session 4 covers.' and the clause naming 'the compliance
   policies that Advisers Act Rule 206(4)-7 requires') be cut?"
2. SEC books-and-records, C9 (known open, not resolved). "Does SEC Rule 204-2 under the Advisers Act (17 CFR
   275.204-2), or any SEC staff statement, say whether an AI note-taker's transcript or summary of a client
   meeting is a record a registered investment adviser must keep, and for how long? C9 prints this side as
   '[UNVERIFIED, needs source]' and tells the learner to treat it as undecided."
3. FINRA, C9 (known open beyond what is recorded). "Do you accept the lesson's reading that Notice 26-14's
   'communications that are primarily factual in nature and automatically generated without human
   intervention' would cover an AI meeting summary? If not, C9 quotes 26-14 without the reading."
4. Captures (known open; needs an API key). "Will you re-run the `sOff` example outputs and the Case 3
   drafts (claude-sonnet-5-5, captured 2026-10-12, on the file copy and the earlier prompt 1) with
   `scripts/recapture.mjs` on the prepared copy at the week-before check?"
5. Readings fence (known open; F31). "The READINGS fence prints '(watch before class)' on the Session 4
   video card and the card is still 'tentative' in `docs/next-term/readings.json`: is that wording
   acceptable on a served page, and is the card assigned?"
6. S3-P7-30. "Will you re-export `instructor-notes/session-3-teaching-aid.htm` and its PDF from the `.md`
   before Session 3, and `session-3-notetaker-pipeline.htm` with them? All three still describe the page
   before this term's rebuild; the before-session list now says to print the `.md` until then."
7. F06, footer dates (human-only field). "Four Session 3 footer entries read 'Retrieved 2026, October 11'
   (Anthropic Context windows, Models overview and Model deprecations; the SEC Regulation S-P compliance
   guide), and the Model deprecations entry is dated 23 November 2026, after its retrieval. Will you re-read
   them and set their dates at a terminal?"
8. S3-P7-18 remainder, figure text. "Session 3's figure labels are 9 to 10 px at their smallest on a phone
   (inside marked scroll boxes) and 10.8 to 13.2 px at 1280; the finding asks for 12 px. Should the six
   figures be re-drawn to a 12 px floor (and the design system's 11 px chart label raised in the Meridian
   restyle), or is the present size accepted?"
9. Canvas Post 2. "In Session 1, did you quote Fable 5.1 ($10 / $50) or Fable 5.2 ($8 / $40, as Session 1's
   page now prints)? Post 2 item 1 quotes Fable 5.1, 'two and a half times Opus 5.5 per token'; if you
   quoted 5.2, should the line become Fable 5.2 $8 / $40, twice Opus 5.5, with the cache read 'a fortieth on
   Fable 5.2' (FACTS `claude-api-price-fable-5-2`, `claude-cache-and-batch-pricing`)?"
10. C8, confidentiality (verify brief item 2). "Will you read the CFP Board Standard on confidentiality and
    privacy and sign or strike the C8 confidentiality bullet? It is still unread, and the brief names it
    from memory."

### Cross-pass

- Bridge anchors (Session 3's bridge, keys b, d, a, c), each on Pass I's Session 2 core as it stood at
  959e338 and none on an S2-04 cut candidate (the `s12` handoff paragraph and checklist, the `s6b`
  own-rewrite): item 1 "Done", the fifth part of a prompt (S2 `s6b` "Building Prompts Against P.T.C.F" and
  the glossary); item 2 the staged action (S2 `sDel` and the glossary "Staged action"); item 3 misgrounding
  (S2 `s10`, "Four failure types", and the glossary); item 4 currency after existence and text (S2 `s10`,
  "The verification order", "Correct when issued, changed since").
- Impact on Pass K: Session 4's bridge item 3 says the names are "swapped for labels" and "the key to the
  labels", and its glossary says "(Session 3 calls them labels)", also in its bridge poll. Session 3 says
  "codes" (V-03), as Session 4 itself said at 959e338. Session 4 should say "codes" and drop the
  parenthesis. Session 4's other bridge anchors on Session 3's core all hold on this branch: Extraction
  (`s10` lede, glossary), Margin (`s4` rank, glossary "A wide margin measures shared wording, not
  correctness"), Pseudonymize (`sOff`, glossary), `s16` step 3 "Nothing it can see".
- Opening changed: the `s1` lede no longer prints the 17 to 33 key and says "Session 4 puts a price on one
  wrong answer"; the bridge is four multiple-choice items on Session 2's core, headed "Four Questions From
  Session 2, No Notes" (instructor answer 2), replacing the typed seven-step bridge.
- Closing pointer: "Session 4, Compliance, Security and Responsible Use, puts a price on one wrong answer.
  It opens with four questions on this session, then Case 4: the Coles' file and the breach clock."

### Proposed register rows

- Session 3 figures, 12 px label floor (S3-P7-18 remainder, P1 F08): smallest labels 9 to 10 px at 390 in
  marked scroll boxes, 10.8 to 13.2 px at 1280; the STYLE fence's `.chartlab` is 11 px. Re-draw the six
  figures' labels at 12 px or add a text list beside each; decide with the Meridian restyle.
- STYLE fence: case pages' section tabs (`.cf-tabs`) wrap rather than scroll on every case page; Case 3
  overrides it locally (the strip overflowed up to about 700 px), Case 1 only at 640 px and below.
- Session 3 C9, two sentences with no primary text on record (S3-P7-07): the privacy notice and Advisers Act
  Rule 206(4)-7. The instructor records both texts or the sentences go.
- Session 3 C9, the SEC books-and-records treatment of a note-taker's transcript or summary is
  "[UNVERIFIED, needs source]".
- Session 3 C9 reads FINRA Notice 26-14 as covering an AI meeting summary; re-check at each FINRA notice and
  oversight report (FACTS `finra-ai-records-open`).
- Session 3 footer: four entries "Retrieved 2026, October 11", one of them (Model deprecations) dated after
  its retrieval (P1 F06); human re-read at a terminal.
- Session 3 READINGS fence: "(watch before class)" and the card's "tentative" status (P1 F31), in
  `docs/next-term/readings.json`.
- Session 3 teaching aid `.htm` and PDF, and `session-3-notetaker-pipeline.htm`, not re-exported
  (S3-P7-30); the before-session list points at the `.md` until they are.
- `scripts/editorial-baseline.json` A9 for `session-3`: 1/0 to 0/0 after the title's em dash became a colon
  (test-editorial-regions T7); coordinator re-records.
- Session 4 bridge item 3, glossary and bridge poll say "labels"; Session 3 says "codes" (V-03).
- Session 3 canvas Post 2 quotes Fable 5.1 while Session 1 prints Fable 5.2; both FACTS records are current
  (open item 9).

### Proposed term-start checklist items

- Week before Session 3: open FINRA's notices index past Notice 26-25 and the latest oversight report; if
  anything answers Notice 25-07 or 26-14 or sets how long an AI meeting summary must be kept, C9 question
  1's key changes before it is taught (FACTS `finra-ai-records-open`).
- Week before Session 3: re-run the `sOff` example outputs and the Case 3 drafts with `scripts/recapture.mjs`
  on the prepared copy and relabel the model id and date (the checklist's capture item names Case 5 only).
- Week before Session 3: re-export `instructor-notes/session-3-teaching-aid.htm` and its PDF from the `.md`
  (MAINTAINING, "Re-rendering the instructor-note PDFs"), and `session-3-notetaker-pipeline.htm`.
- Before Session 3: read Regulation S-P's privacy-notice text and Advisers Act Rule 206(4)-7, record what
  C9 relies on, or cut the two sentences; settle the SEC books-and-records sentence or leave it marked
  unverified; read the CFP Board confidentiality standard for C8.
- Before posting Session 3's canvas Post 2: match item 1's Fable model and price to what Session 1 quoted.
- Readings: settle the Session 4 video card's "(watch before class)" wording with its status.
