# Pass K progress: fix pass for Session 4 and Case 4

Rows in the shape of `progress.md`, for the integrator to copy under its own heading. Branch
`overhaul/pass-K`, from `959e338`. Nothing was pushed. The three commits marked WIP were made when
the editor stopped at a usage limit; each was reviewed and finished by the commit named after it.

## Pass K: fix pass for Session 4 and Case 4

| What | Where | Commit |
|---|---|---|
| Session 4 to the control standard on all 18 tasks: "Lock my ..." wording, locks that say what is missing, one "Show the key without answering" per task (added to D1 and D9), Shift+U one-way with the label "Shift+U: show every key" over the top bar from 860 px, every reveal run through `showing()` so a shown key earns no check and no cue (S4-P7-03, S4-P7-20, S4-02). A pick on the section 03 timeline pin earns the check as a pick in the list does (S4-P7-04). | `session-4/index.html`, `docs/design/meridian/outline-commits.json` | 47b0988 (finishes WIP 58aa67a) |
| 72-hour lines quote 17 CFR 248.30(a)(5)(i) word for word or paraphrase it without quotation marks, chipped to `src-regsp`; the compliance guide keeps the compliance dates (S4-P7-01, S4-P7-10). Section 02 text rows: the Regulation S-P hint and bullet (S4-P7-06), card 3 feedback (S4-P7-05), lane 1 cut to the two cards' quoted words (S4-P7-11), card 1 "about AI" (S4-P7-12), card 5's opening clause (S4-P7-17); `s9` clause 4 and clause 1 (S4-P7-13); D3 lock 4 key (S4-P7-14); zoom line and script header (S4-P7-21); "Upload to the course site" and "the assignment" gone (S4-P7-22). | `session-4/index.html`, `SOURCES.md`, generated registers | 47b0988 |
| Bridge: four multiple-choice items on Session 3's core (Extraction; the margin and the superseded passage; pseudonymizing with the key kept at the firm; the closing check's "Nothing it can see"), keys b, a, d, c, each wrong option naming its misconception and the Session 3 section (S4-01, instructor answer 2). Closing pointer to Session 5's bridge and Case 5 (S4-04). Glossary `data-case-terms` (S4-06, P6 D7); approval setting called back to Session 2 (V-11); footer links to the changelog and the hub (P6 D1); `#ladFig` 420 px and `#imgFig` 380 px scroll boxes (P6 D6); the section 02 strip wraps at 390 px (S4-P7-19). | `session-4/index.html` | 47b0988 |
| Appendix chips reprinted to the measured figure: 13, 12, 9, 7, 12, 8, 14, 11, 4, 14 = 104 (was 88); budget table and appendix panel regenerated (core 60 + appendix 104, break 10, reserve 15). Outline test: Session 4 steps for the label, one-way Shift+U, the empty lock and two show controls (S4-P7-02, S4-07). | `session-4/index.html`, `docs/design/meridian/test-outline.mjs` | 47b0988 |
| Case 4 to the control standard on its six tasks ("Lock both", "Lock my calls", "Lock my sort", "Lock both", one pick, "Lock my three"), one show control each, one-way Shift+U. Renamed "Pseudonymized File, Vendor Decision and Breach Timeline" on the page, Document 4A's header, Session 4's opener and the hub card line (S4-05, standing rule 8). Basis sort lane 2 feedback (S4-P7-07); 2b row 3 reworded to this task (S4-P7-08); the vendor clock stated as what the firm's policies secure (S4-P7-16); reveal tags kept off the phrase boxes (S4-P7-19). Task labels state their minutes as Case 5's do; chips 3, 10, 10, 12, 2, 2 and header 39 minutes (was 30). | `cases/case-4.html`, `index.html` (one card line), `session-4/index.html`, `SOURCES.md`, generated registers | 5e2a0ce |
| Session 4's two folded second beats labelled "Then, if there is time" with an "Optional" timer; closing pointer trimmed. Case 4 pack labels say pseudonymized, with a note that the packs as sent say de-identified. Instructor notes finished: run sheet, rule key and teaching aid at core 60, appendix 104, break 10; the "0 of these six" key states the page's exact question; Shift+U warning; polls file gains the optional bridge poll (keys b, a, d, c) with its decision rule (S4-P7-23). | `session-4/index.html`, `cases/case-4.html`, `instructor-notes/session-4*.md` | f24f1e2 (finishes WIP 2c981c4) |
| Worktree move: the branch was held by the stale worktree `wf_3a92f334-e94-1`; the pass resumed in `wf_e523d3cb-f9c-1` with `git checkout --ignore-other-worktrees overhaul/pass-K` at 9f3af39, tree clean. No other branch or worktree was touched. | `.claude/worktrees/wf_e523d3cb-f9c-1` | 9f3af39 (WIP, reviewed in e54f680) |
| WIP 9f3af39 reviewed and kept: 40 px targets under 640 px for phrase buttons, the D5 slider and D10 tick labels (Session 4) and phrase buttons, tabs and pick buttons (Case 4); D1's Start again after Shift+U, D9's spent sorter, D5's run cue only after a lock, D6's Shift+U; Case 4's checker names the pick; outline step for Shift+U spending D1, D6 and D9. Then D5's lock declines until the slider moves, as Session 5's does (S4-P7-20); D2's personal-plan line and D3's row B say pseudonymized and agree with Case 4 2b; notes for D5. | `session-4/index.html`, `docs/design/meridian/test-outline.mjs`, `instructor-notes/session-4.md`, `instructor-notes/session-4-teaching-aid.md` | e54f680 |
| Records: this progress file and the hand-back. | `passes/pass-K-progress.md`, `passes/pass-K-handback.md` | 4ce62fd |
| Session 4 says codes throughout, as Pass J's Session 3 now does (V-03; Pass J's hand-back asks for it): the glossary drops "(Session 3 calls them labels)", and bridge item 3's stem, its option (c) feedback and the bridge poll say codes. | `session-4/index.html`, `instructor-notes/session-4-polls.md` | bd2005a |
| Records brought up to date for bd2005a: judgment calls 6 and 10, the cross-pass reading of Pass J's branch, the learner run. | `passes/pass-K-progress.md`, `passes/pass-K-handback.md` | the commit after bd2005a |

Minutes at the Decision 1 measure (visible words outside closed details at load, at 200 words a
minute, plus each task's stated minutes; headless Chromium at 1280 px), before at `959e338` and
after at `e54f680`:

| Session 4 section | Words before | Words after | Task minutes before | Task minutes after | Measured before | Measured after | Chip before | Chip after |
|---|---|---|---|---|---|---|---|---|
| s0 Bridge and frame | 987 | 534 | 3+2 | 3+2 | 9.9 | 7.7 | 7 | 7 |
| sCase Case 4 opener | 389 | 371 | 0 | 3 | 1.9 | 4.9 | 10 | 10 |
| s1 Rules and client data | 1280 | 744 | 3+2 | 3 | 11.4 | 6.7 | 6 | 6 |
| sRSP The 30-day clock | 684 | 577 | 5+3 | 5 | 11.4 | 7.9 | 8 | 8 |
| s7 The record | 786 | 377 | 3 | 3 | 6.9 | 4.9 | 5 | 5 |
| s5 Hidden instructions | 683 | 561 | 4 | 4 | 7.4 | 6.8 | 6 | 6 |
| sD Discussion | 327 | 291 | 15 | 15 | 16.6 | 16.5 | 15 | 15 |
| s9 Your firm's policy | 481 | 495 | 2+1 | 2+1 | 5.4 | 5.5 | 3 | 3 |
| Core | 5617 | 3950 | | | 71.1 | 60.8 | 60 | 60 |
| D1 sAnon | 530 | 535 | 2+8 | 2+8 | 12.7 | 12.7 | 12 | 13 |
| D2 s3 | 1115 | 1114 | 1+2+3 | 1+2+3 | 11.6 | 11.6 | 6 | 12 |
| D3 s4 | 717 | 724 | 2+2+1 | 2+2+1 | 8.6 | 8.6 | 5 | 9 |
| D5 s6 | 422 | 423 | 3+2 | 3+2 | 7.1 | 7.1 | 5 | 7 |
| D6 sWS | 754 | 753 | 5+3 | 5+3 | 11.8 | 11.8 | 13 | 12 |
| D7 sAud | 529 | 526 | 5 | 5 | 7.6 | 7.6 | 7 | 8 |
| D8 sW1 | 909 | 908 | 3+4+2 | 3+4+2 | 13.5 | 13.5 | 14 | 14 |
| D9 sW2 | 565 | 570 | 5+3 | 5+3 | 10.8 | 10.8 | 12 | 11 |
| D4 sDF | 528 | 528 | 1 | 1 | 3.6 | 3.6 | 4 | 4 |
| D10 sCR | 695 | 699 | 8+2 | 8+2 | 13.5 | 13.5 | 10 | 14 |
| Appendix | | | | | 100.8 | 100.9 | 88 | 104 |

The two folds in `s1` and `sRSP` ("Then, if there is time", 2 and 3 minutes) are closed at load and
outside the core's 60, as the notes say.

| Case 4 section | Words before | Words after | Task minutes before | Task minutes after | Measured before | Measured after | Chip before | Chip after |
|---|---|---|---|---|---|---|---|---|
| 1 Case brief | 446 | 461 | none stated | 1 | 2.2 | 3.3 | 4 | 3 |
| 2 Your call first | 936 | 945 | none stated | 5 | 4.7 | 9.7 | 8 | 10 |
| 3 The finished deliverable | 1598 | 1622 | none stated | 2 | 8.0 | 10.1 | 6 | 10 |
| 4 How it was built | 2078 | 2097 | none stated | 2 | 10.4 | 12.5 | 7 | 12 |
| 5 Check yourself | 154 | 160 | none stated | 1 | 0.8 | 1.8 | 3 | 2 |
| 6 Continue to the lesson | 168 | 179 | none stated | 1 | 0.8 | 1.9 | 2 | 2 |
| Case total (header) | | | | | 26.9 | 39.3 | 30 | 39 |
