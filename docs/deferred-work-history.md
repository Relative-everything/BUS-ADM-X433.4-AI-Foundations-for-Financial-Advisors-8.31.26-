# Deferred work: status history

The status blocks that stood above the tables in [deferred-work.md](deferred-work.md) until 2026-12-28, moved here word for word.
**This is history, not a to-do list.** Open work is in the register and nowhere else. "Below" and "above" in these blocks refer to the register as it stood when each was written. The hold list and the documents list are copied here as they read on that day; the current versions are in the register.

## Where things stand, 2026-12-25: the audit and deferred-work run

`docs/changes/2026-12-25-audit-and-deferred-work/` (branch `claude/relaxed-hopper-44mmze`, decisions D-384 to D-469). 80 rows closed, three opened (DW-319 to DW-321), 37 open. What is left needs a person (reading a source or a page by eye), the class API key (DW-206, DW-240, DW-248, DW-257), a date (DW-205, DW-252, DW-319) or the skill repository.

## Where things stand, 2026-11-16: the Meridian restyle

**Written 2026-11-16** (`docs/changes/2026-11-15-meridian-restyle/`, branch `claude/meridian-design-unification-6v4p7m`, decisions D-122 to D-134). The site was restyled to the Meridian design system in three steps with content frozen: page-local CSS consolidated into one shared source, the shared sheets replaced and page CSS converted to tokens, and an outline with earned checks added to the six lessons. DW-210 is closed. DW-209 stays open for the skill. Five rows opened: DW-212, text dimmed on purpose; DW-213, seven SVG texts to check by eye; DW-214, what the mechanical conversion left; DW-215, shared rules that stay local; DW-216, the commit map and the three content changes the design review asked for. DW-211 is unchanged. **Added 2026-11-19** by the pre-merge audit (`docs/changes/2026-11-15-meridian-restyle/audit-2026-11-19.md`, D-136, D-137): DW-214 gained two items and DW-217 opened, for what only a person with a device, a screen share and a printer can check. New in-repo items took DW-218 and DW-224 on 2026-12-07 (semester overhaul; DW-219 to DW-223 were taken by the declutter of 2026-11-29); DW-225 records the Session 2 dash-baseline lowering of 2026-12-09; DW-226 the same for Session 3; DW-227 the same for Session 1 (2026-12-10). DW-228 to DW-270 are the open items the Pass B to G hand-backs of the semester overhaul left (2026-12-10; `docs/changes/2026-12-07-semester-overhaul/pass-handbacks.md`). DW-271 records the second Session 1 dash-baseline lowering (2026-12-11). DW-272 to DW-287 are the open items and proposed rows of the Pass H and Pass S hand-backs (2026-12-11, records pass RD; `pass-handbacks.md`, "Pass H", and `passes/pass-S-handback.md` in the same folder), and DW-229 gained a note on what Pass S closed; the fix passes I to L were still running and had no rows then. DW-288 and DW-289 record the Session 2 and Session 3 dash-baseline lowerings after Passes I and J merged (2026-12-11). DW-290 to DW-304 are the open items and proposed rows of the Pass I, J, K, RH and RS hand-backs that no row held (2026-12-11, records pass RR1; `passes/pass-I-handback.md`, `pass-J-handback.md`, `pass-K-handback.md`, `pass-RH-handback.md` and `pass-RS-handback.md` in the same folder); DW-238, DW-244, DW-247, DW-277, DW-283 and DW-285 gained notes on what those passes did, and DW-229 and DW-286 closed with Pass RS merged. DW-305 and DW-306 register two open items the verifiers of records pass RD and of Pass RS found in no row: Session 0.1's opening-list sentence (RD-07) and the size of the generated Show detail button (2026-12-12, records pass RR1; `findings/P9-verify-RD.md` and `P9-verify-RS.md` in the same folder). Pass L and the residual passes RI, RK, RW1, RW2 and RX were still running and have no rows here then. DW-307 to DW-318 register the work left when the overhaul stopped at the usage limit on 2026-12-12 (wrap-up): the passes RJ, RW3, RL, RK2, RI2 and RX merged with their final checks or residuals undone, the verifiers that did not finish, the queued passes RN, RC and RR2, the full changelog entry and the instructor's answers. Every pass branch had merged into `claude/semester-repo-overhaul-o2jcxo` by `239a8b8` with the full gate green. The next id is DW-319.

## Where things stand, 2026-11-15: three rows from the token-block change

**Written 2026-11-15** (`docs/changes/2026-11-15-local-token-blocks/`, branch `claude/adoring-cannon-g71l1a`, decisions D-117 to D-119). A design review of the site found that the hub, Sessions 1 to 5 and the changelog page each declared the thirteen colour tokens a second time after the style fence, with identical values, so the shared style sheet could not change a colour on them. The copies are removed; no page looks different. Three rows are open: DW-209, the restyled shared style sheet, drafted and waiting on the skill; DW-210, the page-local rules that repeat a fence selector; DW-211, a false positive in `verify-migration` found while running the gate twice. The six rows of 2026-10-27 below are unchanged.

## Where things stand, 2026-11-14: the facts refresh

**Written 2026-11-14 by the facts and sources refresh audit** (`docs/changes/2026-11-14-facts-refresh/`, branch `claude/kind-heisenberg-k8wote`, decisions D-100 to D-106). **Where this block and anything below it differ, this block wins.** Every FACTS record and source record was re-checked: the Anthropic pages were fetched and read in full; the rest were checked by publisher-domain search, and, once a personal environment allowing 20 source hosts existed, nine of those hosts were read directly. Of 49 FACTS records, 28 held, 16 had gone stale, 2 were wrong in part and 3 were only partly confirmable.

**What changed on the tree.** Claude Fable 5.2 ($8 / $40, released 9 November 2026) replaced Fable 5.1 as the top tier on Sessions 0.1, 1 and 2; the $200 plan is Ultra and Max is the single $100 tier; the Session 1 document pass prices its 108,000-token prompt at Haiku 5.5's over-100K rate, which the page's own rule required ($0.08, not $0.02; ladder spread $1.22); Morningstar's 184; the Kitces article date; OWASP's 3 August. FACTS gained `claude-api-price-fable-5-2` (50 records) and eleven records were rewritten or re-dated from the fetched pages.

**Rows.** DW-198, DW-199 and DW-202 closed on primary reads. DW-200, DW-201 and DW-203 stay open, each narrowed. Five rows opened, DW-204 to DW-208. One date is hard: `claude-sonnet-4-5-20250929` retires 30 November 2026 (DW-206, checklist item 13).

**Counts, after the third pass the same day.** 208 ids: 5 open (DW-203, DW-205 to DW-208), 6 open-upstream, 140 closed, 57 superseded. DW-200, DW-201 and DW-204 closed on the instructor's answers and the FY2027 PDF he supplied (D-107 to D-111).

### Hold until just before the next term (address before February 2027)

The instructor's instruction of 2026-11-14: these are not to be refreshed now, because each will have moved again by the term; do them in one sitting in the weeks before the first session, with a browser. `verify-facts --as-of <date>` turns the FACTS half of this list red on its own.

| What | Where | Why it waits |
|---|---|---|
| The cost-frontier chart: index scores, per-task costs and the OpenAI rates behind it, and its three findings | `session-2` Appendix B8, the `MODELS` array; FACTS `aa-cost-frontier-2026-08`, `openai-api-rates-gpt-5-6` (DW-205) | labelled an August 2026 snapshot; the instructor supplies the data |
| The frontier scatter | `session-1` Appendix A7, the `MODELS` array; FACTS `aa-frontier-scatter-2026-07` | a July 2026 pull under an unrecorded index version |
| The three-leaderboard table: Artificial Analysis scores, LiveBench 2.0's release, the Arena top two | `session-1` Appendix A7; FACTS `leaderboard-snapshot-aa`, `leaderboard-snapshot-arena`, `livebench-last-release`, `aa-index-definition` | scores move weekly; Arena is still the 8 October secondary snapshot |
| Other assistants on the Figures on File: ChatGPT family and plan prices, Google AI plan prices | `session-1`; FACTS `openai-models-and-plans`, `gemini-plans` | vendor pages; the ChatGPT list lacks GPT-6.1 Terra today |
| **Claude Opus 5.6 and Sonnet 5.6** (DW-319): $4 / $20 and $2 / $10, 1M context, 128K output, not sooner than 21 December 2027; read 2026-12-25 | the tier tables and model lists of Sessions 0.1, 1, 2, 5 and the five case pages | the instructor chose one sweep before the term over a sweep now |
| Claude prices, plans, model lineup and retirement dates | Sessions 0.1, 1, 2, 5; the eleven `claude-*` FACTS records | read 2026-11-14; a release before the term moves them again |
| The Session 5 retirement calendar and Case 5's tense | `session-5` §02; `cases/case-5.html` "lists to retire on 30 November 2026" | Sonnet 4.5 will have retired; Opus 4.5 and Haiku 4.5 are past their not-sooner-than dates |
| Vendor privacy and training settings | `session-4` Appendix D2; `src-openai-data`, `src-ms-copilot`, `src-gemini-privacy`, `src-gemini-workspace` | setting names and retention periods change without notice |
| Watermarking and provenance | `session-4`; FACTS `claude-text-watermark`, `openai-provenance`, `google-synthid`, `eu-ai-act-article-50` | the EU transition for existing systems ended 2 December 2026 |
| Regulatory calendar | `session-3`, `session-4`; FACTS `finra-24-09-status`, `colorado-sb26-189` | FINRA's 2027 oversight report is due in December; Colorado's provisions start 1 January 2027 |
| The Charlotin hallucination-case count | `session-2` "stood at 1,598 as of 9 June 2026" | a running counter (2,293 by search result in November) |
| The live console's default model and token headroom | Sessions 1 and 4, the `LM` fences; checklist item 8 | probe on the class key; Opus 5.5 stays the default (D-104) |
| The 17 tentative readings and the 142 unattested sources | `docs/next-term/readings.json`; `docs/source-verification-queue.md` | checklist items 10 and 11, a human sitting |

### Documents the instructor will supply in the pre-term dump

Each is a source this build cannot open even with its host allowed (the site refuses automated requests) or whose host is not allowed. A PDF or a saved page dropped into the repository is enough; the row says what it settles.

| Document | Settles | Row |
|---|---|---|
| SEC press release 2026-109 | the 23 October 2026 release date of the FY2027 priorities, now from search results | `sec-exam-priorities-status` |
| Vanguard, *Putting a value on your value*, the 2022 PDF | the behavioural-coaching figure, should the page ever state a share again | `src-vanguard-alpha` |
| IBM, *Cost of a Data Breach Report 2026*, the full report | the US average and the shadow-AI share, which the release does not carry | `src-ibm-breach-2026` |
| Advisor360, *2026 Connected Wealth Report* release (Business Wire, 13 January 2026) | the 3% reliance figure, cited unread at M | `src-advisor360-2026` |
| Forbes, Brewster, 14 October 2021 | the headline wording and who the victim was | DW-208 |
| The Arup deepfake reporting (SCMP article 3263151, or the FT) | a link for `src-arup`, and the 15 transfers | DW-208 |
| Brynjolfsson, Li and Raymond, the QJE article | the published sample and percentage beside the NBER figures the page prints | `src-brynjolfsson` |
| Magesh et al. (JELS) and Dahl et al. (JLA), the journal versions | the figures were read in the arXiv preprints only | `src-magesh`, `src-dahl-fictions` |
| The Arena text leaderboard, LiveBench 2.0 and chatgpt.com/pricing, as saved pages | the three live rows on the Session 1 tables | DW-205 |
| OWASP GenAI LLM Top 10 2026, the document | the incident count in the record's scope (6,639 against 7,714 in summaries) | DW-208 |
| Wolfram, *What is ChatGPT doing … and why does it work?* | the quotations checklist item 11 names | checklist item 11 |


---

## Where things stood, 2026-10-27, night: six rows from the bibliography audit (history, kept as written)

**Written 2026-10-27 by the bibliography audit** (`docs/changes/2026-10-27-bibliography-audit/`, branch `ccr-ef57ff7a-gwm5uh`, decisions D-093 to D-099). Every SOURCES.md record except the locked Wolfram essay, the synthetic case and the two deliberately fabricated citations was checked against a live page or a publisher-domain search: 142 records, none hallucinated, none deleted for cause. The audit's six batch files are in the change folder. What changed on the tree: 135 records corrected or annotated, 42 `last_retrieved` dates advanced on Anthropic pages fetched in full, four records replaced (the temperature rule now cites the Model deprecations page and a new record for the 2026-10-21 API version; the ISS survey cites the producer; OWASP cites the 2026 editions), two duplicate records retired, a FACTS record for API retention, seven Session 4 sentences and one Session 1 sentence reworded to what their sources say. The six rows above the close-out's table are the figures the audit could not confirm and its method limit.


**Written 2026-10-27 by the register close-out** (`docs/changes/2026-10-27-register-closeout/`, branch `ccr-3f106263-7kokop`, decisions D-068 to D-092 in `docs/next-term/DECISIONS.md`). The instruction was to drive every open row to done or not needed and leave the branch merge-ready. **Where this block and anything below it differ, this block wins.** The morning's audit block is kept below as history.

**What closed on the tree.** Six workers and the orchestrator landed every mechanical row: tooling (DW-053, DW-081, DW-104, DW-136, DW-140, DW-159, DW-162, DW-166 to DW-169, DW-171, DW-179, DW-187, DW-188, DW-191, DW-196), pages (DW-020, DW-075, DW-110, DW-152, DW-161, DW-163, DW-164, DW-170, DW-185, DW-190), sources and facts (DW-173, DW-175, DW-176, DW-178, DW-181), and records (DW-010, DW-017, DW-056, DW-060, DW-082, DW-084, DW-142, DW-172, DW-182, DW-192 to DW-195). Each row's final note names the evidence.

**What is not needed**, each with its decision: DW-014, DW-024, DW-025, DW-028, DW-031, DW-094, DW-126, DW-130, DW-146, DW-189, DW-197. The six open-upstream rows stay in their own table as the history of what MAINTAINING's *What the skill validator says that this repository does not act on* table records; they are not work this repository owes.

**What moved off the register** into `instructor-notes/term-start-checklist.md`, because no change in this repository can close it: the seven tags (DW-096, DW-149; the cloud credential answers HTTP 403 to a tag push and accepts the dry-run), the off-site term tasks (DW-150), the week-before capture and FACTS rituals (DW-180, DW-187's dates), the readings (DW-183), the class-key probe (DW-186), and the source-attestation sitting (DW-018, DW-019, DW-069, DW-113; DW-024, DW-025 and DW-126 are the standing measurements it works through). That file is run-sheet material, the same kind as *Check before teaching*; MAINTAINING's *Known follow-ups* says so.

**The battery at the close-out's head**, every check sequential on the final tree: `build-case`, `inject-case --check`, `build-cardsort --check`, `build-appendix --check`, `build-readings --check`, `build-sources --check`, `build-unsourced --check`, `build-bibliography --check`, `case-inventory --report-check`, `facts/build-facts-md --check`, `verify-case` (layout and the new artwork pin), `verify-migration` 16 of 16, `verify-sources --check`, `verify-facts` (clean; 13 high-volatility records past their window, advisory between terms), `verify-editorial` 17 clean 0 hard 1 advisory (A12, `session-1`'s Wolfram quotation, a checklist item), `test-editorial-regions` 9 of 9, `test-case-viewer`, `verify-style`, `verify-stamps`, `test_live_console` 137, `docs/next-term/checks.mjs` (with the new section 7), `verify-browser` 0 failures (13b now tests eight pages; 14b's root cause fixed). The skill's `validate_lesson.py` reads red by design on the lines MAINTAINING's table lists.

**Counts.** 197 ids: 0 open, 6 open-upstream, 134 closed, 57 superseded. Closed and superseded rows are compacted to opening statement plus final note (DW-192, D-089; 316 KB to 259 KB, the long opening statements of the ratchet rows being most of what remains); the full history is `git show 675be0d:docs/deferred-work.md` and the change folders.

**Flagged for the instructor, not rows** (each is on the checklist or in a run sheet): the two session-4 sentences that asserted a consumer training default now state none, pending a read of the current consumer terms; `aa-cost-frontier-2026-08` is dated 2026-08-01 under the partial-date convention; the EU AI Act rule-key item lost its unsourced *by 2 Dec 2026* clause; `src-equifax` and `src-capitalone` are background records named only by the Session 4 teaching aid.

---

## Where things stood, 2026-10-27 (history, kept as written)

**Written 2026-10-27 by the full audit of this register** (branch `ccr-3f106263-7kokop`), which re-measured every open row against `main` at `233bb72` (the 2026-10-16 Claude-key merge, PR #46). **Where this block and anything below it differ, this block wins.** "Audit 2026-10-27" in a row's description means this pass. The 2026-10-11 block is kept below as history.

**The course has been rebuilt for the 2027 cohort since the last baseline.** The 2026-10-11 block was written against the Fall 2026 pages. Two days later the `next-term-2027` run (`docs/next-term/`, merged 2026-10-13 as `ed2029c`) replaced the case (CASE.md v5.0), restructured every lesson around a case-page opener with the core at about an hour, rebuilt the setup page, added `cases/case-1.html` to `case-5.html`, a FACTS registry with its validator, and rewrote every run sheet and poll. Most rows raised against Fall pages therefore describe markup that no longer exists. This audit read each one against the 2027 tree rather than carrying it forward.

**What the audit found.** The Open table carried 86 rows. On the tree, 10 were closed by the rebuild or by later commits and only the status column said otherwise (DW-050, DW-054, DW-092, DW-105, DW-108, DW-143, DW-160, DW-165, DW-184, plus DW-177, already marked closed but left in the Open table). 28 are superseded: their premise left with the Fall pages, or a later row owns the residue (the nine ratchet-ratification rows DW-044 to DW-047, DW-058, DW-059, DW-122, DW-124 and DW-125 together, since the 2026-10-13 re-baseline D-063 was the instructed re-record they waited for; DW-022 and DW-118 into DW-175; DW-120 dispersed; DW-137 to DW-139, DW-144, DW-145, DW-147, DW-148, DW-151, DW-157 and the rest by name). The six open-upstream rows (DW-029, DW-030, DW-051, DW-065, DW-112, DW-116) were re-measured for the first time with the skill installed, confirmed, and moved to their own table (D-20); DW-112 and DW-116 had their owner and status columns inverted and are repaired. Nine rows were re-owned from the instructor to Claude Code because the 2027 decisions removed the judgment they waited on (DW-020, DW-053, DW-060, DW-081, DW-082, DW-104, DW-136, DW-140, DW-152). Eleven new rows, DW-187 to DW-197, record what the battery found and what PEDAGOGY.md v2.0 §15 leaves for the term. After the pass: 67 open, 6 open-upstream, 78 closed, 46 superseded, 197 ids. Every row that stays open carries a dated note and a queue tier.

**Statements below that are no longer true.**

- *"Of the 85 rows the Open table carried as open..."* and every count in the 2026-10-11 block: superseded by the counts above.
- *"The interactive-lesson-builder skill was not installed... `validate_lesson.py`, `validate_dom.js` and `restyle_sweep.py` could not run."* It is installed here (the `jared-skills` plugin). `restyle_sweep.py` ran on 2026-10-16 (`07bfe8f`) and `verify-style` is green; `validate_lesson.py` ran on every served page on 2026-10-27 and DW-189 records what it says.
- *"On 2026-10-11 every in-repo verifier passes except `verify-style.mjs` and Session 5's `drags.mjs`."* On 2026-10-27 the battery reads: `verify-style` green; `verify-editorial` 17 clean, 0 hard, 1 advisory (A12 at `session-1:1712`); `test-editorial-regions` 9 of 9; `verify-migration` 16 of 16; `verify-case`, `verify-sources --check`, `inject-case --check`, `build-appendix --check`, `build-readings --check`, `build-unsourced --check`, `test-case-viewer`, `test_live_console` (133) and `docs/next-term/checks.mjs` all exit 0. Three reds: `verify-facts` (ten FACTS records past their window, by design between terms: DW-187), `case-inventory --report-check` (a stale generated report: DW-188), and `verify-browser` 14b on session-5 (the DW-170 flake's second occurrence, now a defect to investigate).
- *"Wave 4, the delivered tags, on a machine that can push them."* Still owed and now seven tags, not five: this container's credential accepts a tag dry-run and answers HTTP 403 to the real push (DW-096, DW-149).
- *"Wave 6, the decision message (D-01 to D-21)."* Most of D-01 to D-21 was overtaken: PEDAGOGY v2.0 (2026-10-11) and the rebuild decided D-03, D-04 (in part), D-11, D-12 (in part), D-13's premise and D-17's cadence for FACTS; D-02 was met by the 2026-10-13 re-baseline; D-01 landed as DW-041 on 2026-10-11. What is still a decision is in the queue's P1 and P2 instructor rows, each naming the D-number it inherits.

**Environment facts a maintainer needs**, measured 2026-10-27. Node 22, Python 3.13, Playwright with Chromium, jsdom at `$(npm root -g)`; the skill at `/root/.claude/plugins/synced/.../jared-skills/skills/interactive-lesson-builder` (set `LESSON_BUILDER_SKILL` and `RESTYLE_SWEEP` to it for `verify-style`). `validate_dom.js` runs static-only unless jsdom resolves from the skill's own directory. Egress: platform.claude.com, docs.claude.com and support.claude.com reachable; arxiv.org, irs.gov, artificialanalysis.ai, openai.com, writings.stephenwolfram.com, cfp.net, kitces.com, youtube.com and the Microsoft Research PDF blocked or 403, so Wave 5 (source attestation) still needs a browser and a terminal outside this container. Git: branch pushes accepted, tag pushes refused with 403.

---

## Where things stood, 2026-10-11 (history, kept as written)

**Written 2026-10-11 by the deferred-work catch-up** (`docs/changes/2026-10-11-deferred-work-catchup/plan.md`, branch `claude/magical-thompson-yhaivm`), which re-measured every open row against `main` at `ac94b6b`. **Where this block and anything below it differ, this block wins.** The header blocks of 2026-09-03 to 2026-09-14 are kept unedited under *Where things stood* as the record of how the queue was cut while the course was being taught.

**The course has been taught.**

| Session | Taught | Tree live in class (last merge to `main` before 6:00 PM Pacific) |
|---|---|---|
| 1 | 2026-08-31 | `8442160` (PR #18) |
| 2 | 2026-09-14 | `0955c7b` (PR #29) |
| 3 | 2026-09-21 | `9f81086` (PR #36) |
| 4 | 2026-09-28 | `c8b87b7` (PR #42) |
| 5 | 2026-10-05 | `ac94b6b` (PR #44) |

No delivered tag exists for any of them (DW-096, DW-149). The final-project deadline is not in this repository, by rule (D9). The site stays live across cohorts, so a defect on a served page is now a defect for every reader until it is fixed. Proximity to teaching, the tie-break the 2026-09-03 block used, is zero for every row. The queue is now cut by what a reader of the live site sees wrong, what the record loses if it is not written down while it can be, decisions whose own expiry has passed, and what the next cohort inherits. The plan's §5 states the rubric so it can be re-run.

**What the catch-up found.** Of the 85 rows the Open table carried as open, 9 were closed on the tree and only the status column said otherwise (DW-004, DW-005, DW-006, DW-012, DW-021, DW-049, DW-073, DW-111, DW-123; Wave 1 also closed DW-092 as delivered, which the catch-up's review showed was wrong, and it is open again); 5 were superseded by later instructor decisions (DW-055, DW-062, DW-066, DW-117, and DW-128 merged into DW-126); the only BLOCKING row, DW-041, has had its decision on record since 2026-09-08 and was never executed, so it is re-owned to Claude Code; DW-086 is folded. 28 rows were new in Wave 1 (DW-131 to DW-158): deferrals the Session 3, 4 and 5 passes recorded in their own folders and never brought here, two checks that are red today, and the register's own defects. Twelve more (DW-159 to DW-170) record defects Wave 2 and its two reviews found and did not fix. Every row the catch-up re-measured carries a dated note.

**Statements below that are no longer true.**

- *"Session 5 is a student presentation meeting, so no `session-5` lesson file is owed, now or later"* (the 2026-09-03 block). Superseded on 2026-10-02 by instruction (DW-127): `session-5/index.html` exists and was taught on 2026-10-05.
- *"Session 2 is taught on 2026-09-14. Sessions 3 and 4 follow on dates `README.md` still marks unverified."* All five were taught; README carries no dates (D8, D9).
- *"The gate exits 0 on every in-repo check."* On 2026-10-11 every in-repo verifier passes except `verify-style.mjs` (the lesson-builder skill was not installed in the catch-up's container: DW-080, DW-112) and Session 5's `drags.mjs` (3 of 36: DW-131). `verify-browser` rule 13 was red from 2026-09-25 to 2026-10-04 in every proxied container because fonts.googleapis.com failed its certificate check, and is green on 2026-10-11. The change-folder checks need jsdom (DW-132), and three older Session 3 folders pin states a later pass changed (DW-133).
- The *Do these next* lists of 2026-09-03 and 2026-09-07 and their six pull requests: every item landed, closed or lapsed. The queue is the plan's §7.
- DW-050's deferral expired before Session 3's pre-flight with no decision. It is D-03 in the plan's decision message.

**Instructor decisions after 2026-09-14 that were recorded only in change folders.** Each folder's `notes-verbatim.md` holds the words, except 2026-09-17, which has no verbatim record; `QUEUE.md` (*Two things you have now decided*, `:52-66`) records those two decisions in the builder's words. Two calls a builder made and put to the instructor are not decisions and are listed under the table.

| Date | Folder | Decision |
|---|---|---|
| 2026-09-17 | `2026-09-17-session-3-update-plan/QUEUE.md` | Session 4's cold open becomes choose-one-of-four; the Session 1 baseline stays unreconstructed and Session 4 leans on the calculator's 90-minute fallback. |
| 2026-09-19 | `2026-09-19-session-3-simplify/` | Every interactive activity achievable without having read the case study; no text on a learner's page addresses the instructor, the *Requires instructor verification* blocks included (the decision DW-056, DW-141 and D-04 turn on). |
| 2026-09-25 | `2026-09-25-session-4-rebuild/` | Session 4 rebuilt as a thesis line and short bullets per section, every exercise runnable without the case file, the page standing alone for a learner who never attended; the cuts executed, not proposed. |
| 2026-09-25 | `2026-09-25-session-4-polish/` | Session 4 simplified a bit per section, keeping the interactivity; sources read as a professional bibliography with the one invented citation set apart; no maintainer language on the page. |
| 2026-09-27 | `2026-09-27-session-4-syllabus/` | Session 4 measured against its syllabus row; keep the creativity and go beyond click-to-display text; nine Decide blocks returned for the instructor (DW-144). |
| 2026-09-28 | `2026-09-28-session-4-notes/` | Interactivity over text; the Meg Cole through-line; Claude first; a three-source rule for real-world incidents; the Gemini free API box on Session 4. |
| 2026-10-02 | `2026-10-02-session-5-build/` | Session 5 built as a full lesson, about a fifth shorter than Sessions 1 to 4, with Session 4 as the reference build. |
| 2026-10-04 | `2026-10-04-session-5-interactivity/` | A click that only reveals text is not interactivity; drag, drop and displays that change are. An enterprise skill-library section added. |

Builder calls awaiting the instructor, not decisions: the 2026-09-28 pass changed MAINTAINING's console rule to admit the Session 4 box (DW-143), and the 2026-10-04 pass put *scorecard* on the page where the instructor said *rubric*, because the course-policy word scan bans it (DW-130).

**The queue now** (the plan's §7). Waves 1 to 3 landed on 2026-10-11: Wave 1, this register (`cd5d93e`); Wave 3, DW-041 (`f89a2ce`); Wave 2, the live-page and tooling fixes that needed no decision (`1248efc`), which closed 20 rows and opened DW-159 to DW-161. A five-lens adversarial review of all three waves then reopened DW-092, corrected about twenty statements in this register by dated note, and opened DW-162 to DW-165; a final fact-check corrected the text the review added, and DW-166 to DW-170 record the reviews' remaining unfixed findings; `docs/changes/2026-10-11-deferred-work-catchup/ledger.md` lists each change and `handback.md` the review. Wave 4, the delivered tags, on a machine that can push them (DW-096, DW-149). Wave 5, source attestation at a browser and a terminal (DW-018, DW-019, DW-022, DW-024, DW-025, DW-069, DW-081, DW-109, DW-113, DW-118, DW-126, DW-137, DW-138, DW-139, DW-151). Wave 6, the decision message (the plan's §6, D-01 to D-20, with D-21 added in its §10), which names the instructor-owned rows outside Waves 5 and 7 under the decision that closes each. Wave 7, builds (DW-031, DW-070, DW-028, DW-100).

**Environment facts a maintainer needs**, measured 2026-10-11. The interactive-lesson-builder skill was not installed, so `validate_lesson.py`, `validate_dom.js` and `restyle_sweep.py` could not run, and `build-changelog.py` writes an empty style fence without it. jsdom is not a repository dependency (DW-132). arxiv.org, irs.gov, artificialanalysis.ai, openai.com, writings.stephenwolfram.com and ecfr.gov returned 403 through the egress proxy; platform.claude.com, docs.claude.com, support.claude.com and fonts.googleapis.com were reachable.

---

## Where things stood, 2026-09-03 to 2026-09-14 (history, kept as written)

Superseded by the block above wherever the two differ.

**Amended 2026-09-07 by `audit/AUDIT-2026-09-07.md`**, which measured the
Session 1 page against the room that met it (the Zoom transcript of
2026-08-31) and re-cut the queue for 2026-09-14. The 09-03 header below it is
kept as written; where the two differ, this block wins.

**What the room got.** The lesson page was on screen for 95.5 of 174 minutes;
its designed sections ran for about 42; 2 of 17 interactions fired; the cold
open was lectured, not run; §04, §06 and §10 did not run at all, and §10 holds
the baseline capture. Session 2's page assumes the baseline exists (DW-087) and
its bridge retrieves content never delivered (DW-088). One learner wrote that
the pace was too swift and asked how to test a prompt for a workflow she does
not run (DW-090). Sixteen rows opened, DW-087 to DW-102 (the last four on 2026-09-08 from the analysts' pass, §12 of the audit); DW-078 raised to MAJOR; DW-026 superseded into DW-094;
dated notes on DW-005, DW-021, DW-041, DW-050, DW-062, DW-064, DW-066, DW-072,
DW-073, DW-074, DW-075.

**Do these next, 2026-09-07 to 2026-09-14.** Six pull requests, in this order;
the full specification, the validators, the acceptance criteria and the
kickoff prompt for each are in the audit's §6, the calendar in §7, the eight
decisions in §8, and the model choice in §9.

1. **PR A, mechanical, by 09-08:** DW-064 + DW-085, DW-071, DW-072 (label it
   illustrative), DW-078 + DW-098, DW-096 (the delivered tag). No decision.
2. **PR B, the §6b fixture pack, by 09-08:** DW-090, DW-091. Needs D4.
3. **PR C, Session-2 pre-flight, by 09-10:** DW-087, DW-088, DW-089, DW-066 +
   DW-074, DW-021 + DW-073 + DW-075, DW-093. Needs D3, D4, D5.
4. **PR D, the run sheet, by 09-10:** DW-095, with DW-092's verified list.
5. **PR E, the record, last:** close what landed; fold in the verification pass.
6. **PR F, dry run and adversarial read, 09-11.**

**Decision taken 2026-09-08, instructor:** the repository stands alone from
any submission platform. No file names the LMS; the 2026-08-25 purge row in
`MAINTAINING.md` now reads "the LMS by name". Assignments are stated on the
site in one form (D4 becomes a page decision, not a reconciliation against an
external record). The no-calendar and no-grade rules of `95910ec` stand: dates
and grade weights remain the instructor's, off the site, unless D9 below says
otherwise.

**Decisions, one message answers all nine:** D1 the pages are worked in the
room, not watched (governs everything); D2 DW-041, record the engagement in
§A.5; D3 DW-088, replace bridge item 4; D4 DW-089, state the assignment on the
site in one form; D5 core-only with §08 async; D6 DW-003, lift the VALOPT
constraint (before Session 3, not before 09-14); D7 deliver the corrections
slot; D8 README's four unverified fields, delete the column; D9 whether the site now
carries dates and grade weights itself, now that no external record holds them
by reference (recommended: no; the syllabus carries them and the pages are
updated in place across cohorts). DW-050 is deliberately deferred past 09-14.

**Decisions 2026-09-08, instructor: defaults.** Every recommended default in
the audit's §8 is taken as written, so the paragraph above is answered and the
nine decisions are closed. In number order, with what each one releases. Where
§8 and §12 differ, the §12 refinement is folded in and marked.

| # | Scope | Decision taken | Releases |
|---|---|---|---|
| D1 | the pages themselves | **Work-along in the room, at core-only depth, with the instructor carrying the narration** (pedagogy s3.9). README's "How to use a lesson" stands and the visual-aid framing in the reply to Learner B yields for what happens in the room; the seventeen interactions per page are not dead weight and the final project keeps its baseline and template inputs. The written announcement of §7 (Saturday 09-12, outside this repository) says the site is worked in the room. | governs everything below; PR D is built for it; DW-102's fourth item resolves in README's favour |
| D2 | DW-041 | **Record the engagement** in `CASE.md` §A.5: one line naming the student's firm as the engaged planner, assets custodied elsewhere. Then regenerate. Four lessons are not rewritten and the drift surface does not grow. | DW-041 (BLOCKING); the full migration chain reruns after the §A.5 line |
| D3 | DW-088 | **Replace** bridge item 4 with an item on content Session 1 delivered. The text is the audit's §12.4 item 2, at `session-2:2796-2797`: *"Session 1 gave a rule for when to start a new chat instead of continuing a long one. State it and the reason."* Answer: *"After roughly ten to fifteen turns; everything already in the chat is re-sent with every turn, so a long chat costs more and remembers less."* Taught at 01:50 to 01:57 and 02:18 to 02:21, so the "no notes" framing stays honest. | PR C |
| D4 | DW-089 | **Three templates only**, matching what the room was told aloud on 2026-08-31. §6b drops the cited-techniques and discernment-statement clauses and scores the templates alone; `session-1:2095`, `session-2:1273` and §6b then say one thing. The site is the specification of its own assignments, per the standing-alone decision above. | PR B and PR C; the one-to-one with Learner B |
| D5 | the Session 2 cut | **Core-only, §08 async.** §08 becomes peer review between sessions; the full page is 150 planned minutes, which is 255 at the 1.7x multiplier and cannot be taught in a 180-minute block. | PR C item 7 (the "a partner's review of your work" reword) and PR D |
| D6 | DW-003 | **Lift the VALOPT constraint.** DW-001, DW-002 and DW-076 close in one commit before Session 3, and DW-003 with them, its own row having asked for all three together. Not before 2026-09-14 either way. | DW-001, DW-002, DW-003, DW-076, after 2026-09-14 |
| D7 | the corrections slot | **Yes.** The verified list is delivered at 6:03 PM on 2026-09-14. Per §12.4, the slot carries only the corrections that need no chart on screen (input one fifth of output, cache at 10%, the $10,000 §7872 threshold, the C corporation); the leaderboard and Fable-price corrections move into §02's opener at 6:34 PM where the chart is up. The §5.4 verdicts stay single-auditor: the refutation pass died to a usage limit twice and will not be relaunched. | DW-092, PR D |
| D8 | DW-079, DW-098 | **Delete the date column and the contact line** from `README.md`. All four `[UNVERIFIED]` fields go rather than being supplied; the site's no-calendar rule reaches README. | PR A, commit 4, with DW-078 |
| D9 | dates and grade weights on the site | **No.** The syllabus carries them and they stay off the site. A page is updated in place across cohorts, so a date on a page goes stale the day the next cohort starts; the reasoning of `95910ec` stands and is not disturbed by the repository standing alone. | closes the question §12.5 opened; README loses its date column under D8 rather than gaining one |

DW-050 (standalone or spiral) is still deliberately deferred: the audit's §3
gives the reason, the delivery being a data point of one, and §12.3 gives the
expiry, after 2026-09-14 and before Session 3's pre-flight.


**Decisions 2026-09-13, instructor (manual pass, batch 1; `docs/changes/2026-09-13-session-2-manual-pass/`).** Given as notes in chat and implemented the same day, one commit per item. (a) The Shift+U override is removed from `session-2`: nothing on the page is instructor-only, and pedagogy s4's override parameter is deviated from on this page (DW-116 carries the validator consequences). (b) §00 is reduced to the title, the lede, the depth control and the retrieval bridge; the case cards, the outcome cards, the glossary card and the before-we-start block leave the page, and with them the recurring question's card, the spine's visible open question on this page (noted on DW-050). (c) The retrieval bridge is three items on content delivered 2026-08-31: tokens, the context window and the new-chat rule with evidence; this supersedes D3's item-4 text and deviates from s4's four items by instruction. (d) The cold open is the heading, the box and the button (the DW-062 direction, matching session-1). (e) The pacing panel is the four depth buttons and the three timing cells; the parity DW-074 established with sessions 3 and 4 is broken by instruction (DW-117). (f) A9 for `session-2` may fall to whatever these edits produce, with a row per lowering (kickoff K1; DW-115).

**Decisions 2026-09-13, batch 2, instructor (same folder).** (g) The on-page verification gate in §04 and the verification panel in §02 leave the page; the §04 list lives in the run sheet's §07 slot, so pedagogy R3's purpose is kept and its shipping form is not (DW-056, DW-109 annotated). (h) D5 is superseded: §08 runs in the room as the instructor's live audit of one prompt, eight minutes from the reserve; nothing is shared between learners and nothing runs between sessions. (i) The §02 estimator is rebuilt as a personal task mix priced across a routine and a frontier tier, with constructed token assumptions labelled illustrative. (j) Two interactions are added, the reverse-prompting starters (t-s8b) and Three Cups (t-s2b), and §04's scorer becomes a step-through builder; the interaction count is 19 against the s4 band of 13 to 15, by instruction (DW-094, DW-101 annotated). (k) The figures the build environment could not re-verify keep their August dates and are listed for a browser re-check (DW-118). (l) Ultracode was on for the session; kickoff K4 and sdlc-loop rule 2 kept the pass single-threaded, as on 09-12.

**Decisions 2026-09-13 and 09-14, batch 3, instructor (same folder).** (m) The last verification gate on session-2, the shared case gate under the Case facts dialog, leaves the page under the batch-2 instruction to remove every on-page instructor check; its items join the §04 list in the run sheet (DW-056 annotated; the five other lessons keep their copy). The block the note quoted was the §04 one, already gone in JN-018. (n) §02 defines the benchmark task and shows six prompts written for the page in the shape of the index's question kinds, labelled illustrative in the page's existing form; the kinds are described in general terms at M because the index's methodology page is unreachable from the build environment (DW-118 annotated), and no component evaluation is named. (o) §07's six triage explanations are four or five bullets each, facts unchanged (JN-035).

**Decisions 2026-09-13 to 09-14, instructor (Session 3 manual pass; `docs/changes/2026-09-13-session-3-manual-pass/`).** Given as notes in chat on 09-13 and implemented on 09-13 and 09-14, one commit per item. (a) Session 3 is rebuilt after §03 for a room at a beginner's level: chunking, term weighting, hybrid search and the leaderboard material leave the page (C1, C5, the old §04 and §05), and the core teaches what a planner does with the tools (note-takers, Word, Excel and PowerPoint, consent, the basis record, a checklist). (b) The cold open is removed from session-3 whole; the bridge opens the session. Pedagogy s4's ritual parameter and s3.8 are deviated from on this page. (c) The pacing readout matches session-2 (the cells and the buttons); the Shift+U override stays on session-3 because the notes did not name it. (d) The Case facts button sits at the top-right on session-3 only. (e) No date or time of day is referred to on the page; "tonight" is gone from session-3. (f) A9 for session-3 may fall to whatever these edits produce, one line per lowering (kickoff K1 carried into the Session 3 kickoff; DW-122, renumbered from DW-120 at the 2026-09-17 merge). (g) The AI-usage-policy section's citation widget leaves the page; the assignment is stated on the site as the card in the close (a judgment call, flagged in the handback). (h) The Office add-ins are named on the instructor's word without a reachable source (DW-121). (i) Ultracode was on for the session; kickoff K4 and sdlc-loop rule 2 kept the pass single-threaded.

**Polish pass 2026-09-14 (`docs/changes/2026-09-14-session-2-polish/`).** No instructor decision was taken or reversed: eighteen FIX-class findings landed under the pass's pre-acceptance (seams, sentence craft, heading case, one literal entity, accessibility names), nine PROPOSE-class findings wait on DW-120, and every recorded decision above stands.
---


**Read this first if you have been away.** Written 2026-09-03 by
`audit/AUDIT-2026-09-03.md`, which re-measured every open row against `main` at
`8442160` (the merge of PR #18) and replaces the header of 2026-08-27. Branch
`claude/deferred-work-audit-reprioritize-kh0djg`.

**The calendar moved.** Session 1 was taught on 2026-08-31 and its page stays
live. Session 2 is taught on 2026-09-14. Sessions 3 and 4 follow on dates
`README.md` still marks unverified. Proximity to teaching is this register's
tie-break, so a row on `session-2` now outranks an equal row anywhere else, and a
`session-1` row is a live-site defect rather than a pre-class one.

**The gate exits 0** on every in-repo check. `verify-style.mjs` exits 1 only for
its hard-coded skill path, and the Wolfram verifier has no input in the tree;
both are DW-080.

**Three decisions are closed, do not re-open them:** `session-0.1` stays, stays
linked, and is permanently excluded from the ungraded-repo purge (DW-057); DW-048
is accepted as-is; Session 5 is a student presentation meeting, so no `session-5`
lesson file is owed, now or later.

**What the audit changed in this file.** One row had closed on the tree without
being amended (DW-009). Seven rows keep their substance with corrected figures,
locators or severity (DW-005, DW-022, DW-024, DW-043, DW-055, DW-056; DW-064 is
raised to MAJOR after the defect was reproduced in a browser). Nineteen rows'
line numbers had drifted; the quoted string is the locator. Sixteen rows are new
(DW-071 to DW-086). Every change is a dated note beside the original text.

**What is broken**, meaning a student sees it on a served page: DW-064 (typing a
capital U into any text box reveals every withheld panel, all five lessons);
DW-001/002/003 (the false retrieval score, three times in `session-3`); DW-071
(a hub sentence its own annotation calls wrong); DW-072 (a constructed chart
read as a measurement in `session-1`); DW-012, DW-004, DW-013, DW-008 (figures
in `session-4` and `session-3`); DW-077 (the Case facts control off-screen at
380px on `session-0.1` and `session-1`); and DW-041 (the case denies the
engagement four lessons assume).

**Do these next.** A live defect on the next-taught page outranks a
contradiction, which outranks a pending decision, which outranks a mechanical
fix; proximity to teaching breaks ties; shared constructs land together.

*Mechanical, no decision needed, before 2026-09-14:*

1. **DW-064 + DW-085** — guard the eight Shift+U handlers against text inputs and
   give the override one label in five files; add the reproduction to
   `verify-browser.mjs`.
2. **DW-071** — narrow the hub sentence as its own annotation says.
3. **DW-066 + DW-074** — propagate `COLD_CHECKS` and the reader-addressed pacing
   block from `session-1` to the four other lessons, one commit.
4. **DW-007, DW-008, DW-042, DW-052, DW-049, DW-032, DW-033** — seven
   minutes-each edits, one commit.
5. **DW-078 + DW-080** — README's grading sentence and term label; the
   verification surface's paths.

*Decisions, ordered by what each unblocks:*

1. **DW-041** — record the engagement in §A.5 or rewrite what four lessons
   assume. The only BLOCKING row on the next-taught page.
2. **DW-003** — lift the VALOPT constraint; unblocks DW-001, DW-002 and DW-076,
   one commit.
3. **DW-050** — standalone or spiral; settles DW-062 and DW-075 and how DW-066
   propagates.
4. **DW-056** — the verify gates, the two in `session-2` first.
5. **DW-072** — label the §02 chart illustrative, or replace it.
6. **DW-021 and DW-073** — the `session-2` items first: the PTCF source's chip
   and the `:1576` source.
7. **DW-082** — are Phases 5 to 7 still the plan?
8. **DW-044 to DW-047, DW-058, DW-059** — one ratification closes six rows.
9. **DW-084** — the two contested rulings.

The full ranking, the rubric behind it, and where judgement overrode the score
are in `audit/AUDIT-2026-09-03.md` §5 to §7.

---

## The queue of 2026-10-27 (history, kept as written)

Cut on 2026-10-27 by what the next cohort inherits. Tiers, not a column: a row's tier is also written in its latest note. Proximity to teaching is the tie-break again, because a term is coming; the first session's date is not in the repository (D9), so "before Session 1" is the deadline for every P1.

**P1: before Session 1 can be taught.** Every row is the instructor's.

| Row | What | Inherits |
|---|---|---|
| DW-150 | The off-site checklist, recast: Part 1 due date in syllabus and Canvas; paid account before Session 1; transcripts, chat and polls exported into `audit/`; the four Zoom polls built; the class API key funded | D9 |
| DW-187 | The week-before FACTS re-verify, which needs the session dates; `verify-facts` reads red until it runs | D-17 |
| DW-183 | Seventeen tentative reading rows: edit `readings.json`, run the two builders, set the confidences | R5 |
| DW-180 | Re-run the five case-page captures the week before each session (Sonnet 4.5 retires 2026-11-30, before the term) | |
| DW-186 | Probe Opus 5.5 headroom and ratify the console's default model on the class key | |
| DW-189 | Decide how the skill validator and PEDAGOGY v2.0 reconcile (V6 band, V5 timing, V8, cold open); until then the gate is red by design on every lesson | PEDAGOGY §15.2, §15.9 |

**P2: served-page correctness, record loss, and the two term decisions.**

| Row | What | Owner |
|---|---|---|
| DW-140 | Two stamps behind again; build the stamp check (D-05) | Claude Code |
| DW-170 | `verify-browser` 14b failed twice on session-5: investigate | Claude Code |
| DW-081 | Give `verify-sources` the FACTS-style age check for moving targets; 15 have no date | Claude Code |
| DW-096, DW-149 | Seven tags, one local clone | Claude Code, on a machine that can push tags |
| Wave 5, the browser day: DW-018, DW-019, DW-024, DW-025, DW-069, DW-113, DW-126, DW-175, DW-176 | Every figure and record this container cannot reach; one sitting at a browser and a terminal with `attest-verified.mjs` | instructor |
| DW-056, DW-017 | The hub's one surviving instructor-addressed gate: keep or move to the run sheets | instructor (D-04) |
| DW-010 | A 30-line `CLAUDE.md` pointer | instructor (D-10) |
| DW-193 | The Fall 2027 evidence-collection convention | instructor (PEDAGOGY §15.8) |
| DW-194 | Small-room calibration of §4 | instructor (PEDAGOGY §15.1) |

**P3: mechanical cleanups the next cohort sees or the next builder trips on.** Claude Code unless named: DW-020, DW-053, DW-060, DW-104, DW-136, DW-152, DW-159, DW-161, DW-171, DW-179, DW-181, DW-182 (the archive sweep, carrying DW-082 and DW-151), DW-185, DW-188, DW-190; instructor one-worders DW-023 (A15 to HARD), DW-031 (self-host fonts: yes or no), DW-075 (session-3's *tonight*), DW-094 (two V6 adjacencies), DW-142 (README's M wording), DW-173 (13 zero-reference records), DW-192 (compact this register), DW-195 (EDITORIAL's stale spec text), DW-197 (PEDAGOGY §15.3 and §15.10).

**P4: housekeeping, no reader affected.** DW-014, DW-028, DW-084, DW-110, DW-130, DW-146, DW-162, DW-163, DW-164, DW-166, DW-167, DW-168, DW-169, DW-172, DW-178, DW-191, DW-196.

**Out of the queue:** the six Upstream rows below, until the skill changes.

---

## The note above the Open table (history, kept as written)

**Five rows are open after the third pass of 2026-11-14** (DW-203, DW-205 to DW-208; DW-200, DW-201 and DW-204 closed that evening). The note that follows was written earlier the same day. **Eight rows are open as of 2026-11-14.** The facts refresh (`docs/changes/2026-11-14-facts-refresh/`, D-100 to D-106) closed DW-198, DW-199 and DW-202 on primary reads, narrowed DW-200, DW-201 and DW-203, and opened DW-204 to DW-208; a new in-repo item takes the next id, DW-209. What follows is the 2026-10-27 note, kept as written. **Six rows opened on the night of 2026-10-27 by the bibliography audit** (`docs/changes/2026-10-27-bibliography-audit/`, decisions D-093 to D-099): five figures the audit could not confirm from search results, left on the pages at the instructor's instruction with a row each, and one row for the audit's own method limit. **Empty from the close-out earlier that day until then.** Every row that was open on the morning of 2026-10-27 is closed or marked not needed below, each with the evidence or the decision (D-068 to D-092 in `docs/next-term/DECISIONS.md`). Tasks no repository change can close live in `instructor-notes/term-start-checklist.md`. A new in-repo item takes the next id, DW-198.
