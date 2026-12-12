# P9 verify: Pass D-docs (the overhaul records pass)

Verifier: independent, read-only. Checkout: detached worktree at e80b39c9d802c24c0e97fa1b376321882b53dbed
(base 959e338). Scratch: /tmp/claude-0/s/941159040808/scratchpad/p9-D/.

Files the pass changed (`git diff --stat 959e338..e80b39c`): docs/next-term/DECISIONS.md (+120),
docs/deferred-work.md (+45 -1), instructor-notes/term-start-checklist.md (+80),
docs/changes/2026-12-07-semester-overhaul/handback-draft.md (new, 481), .../changelog-draft.md (new, 191).

Severity: 1 false record; 2 wrong or misleading; 3 polish.

Status: complete; see the Verdict at the end. Findings were appended as they were confirmed.

## Working log

### Check 6, the gate

`gate-any.sh` from the verify checkout at e80b39c, 2026-12-11 04:43 to 04:45 UTC: no line printed but `gate-done` (every check exit 0),
logs in `/tmp/claude-0/s/941159040808/scratchpad/gate-logs/verify-D__/` (all timestamped this run). Tails: verify-browser
"0 failure(s)"; test-outline "outline and earned checks behave as checkpoint 3 asks"; checks.mjs "0 failure(s)"; verify-migration
"16 passed, 0 failed"; test-editorial-regions "9 passed, 0 failed"; verify-editorial "0 hard failure(s), 2 advisory".
`git status --porcelain` after the gate: 0 lines. The pass changed only five Markdown files under docs/ and instructor-notes/,
so the gate cannot be less green than at 959e338. CONFIRMED (gateAllGreen true, gateReds []).

### Check 1, DECISIONS.md D-166 to D-285 (mechanics)

- Ids: 285 rows, D-001 to D-285, no gap, no duplicate, in order (script over `^| D-`). The diff 959e338..e80b39c
  removes no line from DECISIONS.md (append only, as the file's header requires).
- No other live branch (claude/semester-repo-overhaul-o2jcxo at 3a8ba6d, overhaul/pass-I, -J, -K, -L, -S,
  worktree-wf_a7f28fd7-0f9-2) holds a D id above D-165 or a DW id above DW-227, so no id is reused across branches.
- Every commit hash cited in D-166 to D-285 resolves (63 distinct; `9517075` and `20250929` are an article number and a
  model-date suffix, not hashes).
- Format: the new rows have the six columns the table header names (id, phase, options, choice, reason, reversibility).
  The rows just before them (D-152, D-153, D-157 to D-165) have five cells (no reversibility), so the new rows are closer
  to the header than their neighbours. The "Record: ... ; applied in ..." tail inside the reason cell is new to the file.

### Check 1, DECISIONS.md D-166 to D-285 (content)

Read all 120 rows against progress.md, pass-handbacks.md (Pass B to G sections as at 959e338) and agent-brief-P8.md.
Mapping holds one to one: Pass A rows 1 to 5 = D-166 to D-170; Pass B calls 2 to 14 = D-171 to D-183 (call 1 is D-006);
Pass C calls 1 to 14 = D-184 to D-197; Pass D calls 1 to 22 = D-198 to D-219; D-220 the dash ratchet; Pass E calls 1 to 20 =
D-221 to D-240; Pass F calls 1 to 19 = D-241 to D-259; Decisions 1 and 2 = D-260, D-261; Pass G calls 1 to 19 = D-262 to
D-280; C5-09 = D-281; instructor answers 1 to 4 = D-282 to D-285. Wording of each choice matches its call.

Instructor attributions, each traced: D-220 to DW-225 ("Re-recorded on the instructor's instruction of 2026-12-09 (question
tool; standing for this overhaul only, one row per lowering)"); D-260, D-261 to agent-brief-P8.md:5 ("two instructor decisions
taken by question tool on 2026-12-10"); D-282 to D-285 to agent-brief-P8.md:100-124 ("Given by question tool on 2026-12-10").
D-283's premise ("Session 4's was the only multiple-choice bridge of the five") is P7-cohesion.md:245 S4-03 word for word.
D-281 matches the FACTS note on `claude-model-ids-and-retirements` ("EXCEPTION, noted 2026-12-10 ... C5-09") and says the
instructor has not ruled, which agent-brief-P8 bears out. No row attributes to the instructor what a record does not.

Spot checks of "applied in" (diff greps): D-175 182a3d1 removes "Help improve Claude off" (and 0f6921b, 6e9ea1b, ee92526 do
not); D-191 45f25e0 and 0fa14cb carry "scaled 0 to 100"; D-192 a9fa07f `index_version`; D-216 403177c "reserve"; D-218
aa10f33 FACTS session-2; D-248 e4b0805 removes "This is the step that caught the failure below" (2bbbc0f does not); D-251
2bbbc0f `src-il-pipa`; D-245 e4b0805 and 2bbbc0f "9 April 2027"; D-247 2bbbc0f "248.30(a)(3)"; D-183 6e9ea1b
`src-claude-projects-what`; D-279 b7ebc19 moves `src-anthropic-deprecations` last_retrieved 2026-11-14 to 2026-12-07;
D-220 bef0c4f (session-2 30 to 17), 1d1d36d (session-3 6 to 1), 959e338 (session-1 52 to 44). All CONFIRMED.

Record-commit precision: Pass D's hand-back was written in two commits. b0f2f9a holds calls 1 to 13 (11 and 13 in other
wording) and open items 1 to 10 in another numbering; d294b9a rewrote calls 5, 11, 13, added calls 14 to 22 and renumbered
the open items. D-198 to D-219 cite this correctly (calls 14 to 22 to d294b9a; 5 and 11 "revised in d294b9a"; D-210
call 13 to d294b9a).


### Check 2, register rows DW-228 to DW-270

Mechanics CONFIRMED: 43 rows, ids DW-228 to DW-270 with no gap and no reuse (highest id in the file 270); every row has
the seven columns of the Open table; deferred-work.md:17 "The next id is DW-271" is right. Severity uses S2/S3, the
scheme of DW-224 to DW-227, which "How to read a row" does not define (it defines BLOCKING, MAJOR, MINOR, HOUSEKEEPING);
not counted, the rows follow their nearest neighbours.

Every row traces to a Pass B to G open item or call, and each row's evidence checked true where read: DW-228 (SOURCES
src-claude-privacy-training title 10023580, scope 10023548), DW-229 (MAINTAINING battery lines 116 to 123 omit
test-outline.mjs), DW-230 (LMBOX "Nothing is graded on it", Session 4 "Prompt D from §03" lines 3825 and 12153, "Key
discarded" 5574), DW-231 (session-1 #s14c "Inside the definition" / "Outside it", 4756), DW-232 (case-1:1577 "so any
gap in Ruth's savings would fall on the household"; :1792 check 4), DW-234 (no data-case-terms card in case-1 markup),
DW-236 (session-1:4693 Skill row passes false), DW-241 (B13), DW-244, DW-246 (session-3:2320), DW-249 (session-3:2477),
DW-254 (S4-P7-09), DW-258 (A18), DW-261 and DW-262 (P7-S5-08; 14.6), DW-263 (A03), DW-265 (9.7), DW-269.
The skip list holds: src-agent-skills lists Ultra; no served page says "Upload to the course site"; claude-consumer-
retention and Session 4 are unconditional on the 30 days; fact cards regenerated on Sessions 1 to 5; DW-211 and DW-214
hold their items; A07, B10, B11, B31, B41 have result lines.

REFUTED, DW-238 (deferred-work.md:410): "Case 1 and Case 2 ... neither has Shift+U: Case 1's style comments say ...
and the page has no handler (C1-12)". At both 959e338 and e80b39c cases/case-1.html:1020 carries
`<span id="ovr">Shift+U: show every key</span>` and :2074 to :2080 the one-way handler
(`if(e.shiftKey&&(e.key==='U'||e.key==='u')){ if(document.body.classList.contains('reveal'))return; ...
o.textContent='Every key shown'}`), from 5e2cc3f, an ancestor of the pass's base. Pass H's hand-back (dbcbbe3, call 1)
says "Case 1 now carries Shift+U (P7-14, C1-12)". The #ptrack (case-1:1019, case-2:955) and #rail (case-1:1461,
case-2:1396) half is true; Case 2 has no handler (true at e80b39c; Pass I adds one on its branch).

REFUTED in part, DW-230 (deferred-work.md:402) re-opens a closed item. It lists LMBOX's "Nothing is graded on it and
nothing breaks without it." as wording to change ("What would close it: one paired change at the fences' source").
DW-048 is closed: "accepted as-is by the instructor, 2026-08-27 ... None of the three ways out was taken and none is
owed ... Do not re-open." MAINTAINING.md:1021 to 1028: "One Tier A string survives in session-1 and it is ACCEPTED, not
outstanding ... DW-048, closed. Do not re-open it." DW-230 names neither. (P1 F21 and Pass C open item 1 raised it
without the register; the records pass is the one that checks for duplicates.)

Overlaps (polish): DW-235 and DW-250 both carry Session 1's "watch before class" under P1 F45; DW-250's "tentative"
half is also the 2026-10-27 queue row DW-183 (deferred-work.md:349), which DW-250 does not name.

Citation precision (polish): Pass D's hand-back is two commits; b0f2f9a numbers its open items 1 to 10 (8 = break
length, 9 = src-secure2-107, 10 = Poll 3) and has calls 1 to 13; d294b9a renumbers to 1 to 12 (8 = F17 glossary, 9 =
seven FACTS records, 10 = src-secure2-107, 11 = Poll 3, 12 = C2-16) and adds calls 14 to 22, the C2-10 clause of item 2
and the B10 test cards and glossary rows of the tax list. The register cites b0f2f9a with d294b9a's numbers: DW-237
(item 11), DW-238 (item 12 and its quote "note only, as Case 1"), DW-240 (C2-10 clause), DW-242 ("call 16 and open item
8 (b0f2f9a)"), DW-243 ("call 21; open item 9, b0f2f9a"), DW-245 (item 10), DW-266 (items 6 and 7), DW-268 ("Pass D list
(b0f2f9a)"). The DECISIONS rows cite d294b9a correctly, so the error is confined to the register and the hand-back.

Illinois (see Check 4): DW-270 lists "Case 4's Illinois chip at M" among sentences awaiting the instructor's read. Browser
read B31 (committed 8c67f6a, 2026-12-09 01:55, before Pass F's 2bbbc0f at 2026-12-10 02:47) CONFIRMED 815 ILCS 530/10(a)
and (e)(2) verbatim, "Record H confirmed". src-il-pipa is now M with "NOT RETRIEVED" (SOURCES.md:1914 to 1930). DW-245,
the row for records whose reads support H, omits it, and DW-224 closes on "the corrections it calls for", and B31 called
for none at the time, so no row restores H.

deferred-work.md:17 says the fix passes H to L "have no rows here yet"; DW-227 (Pass H's Session 1 dash lowering) is
one. Polish.

### Check 3, term-start checklist items 15 to 24

All ten items true against the files they name, with two exceptions.
- 15: the four FACTS ids exist; session-5:4510 `var AS_OF='2026-12-07';` equals claude-model-lifecycle-table-2026-12
  retrieved; instructor-notes/session-5.md:230 heading exists; verify-facts takes --as-of and --session. CONFIRMED.
- 16: the quote is FACTS gemini-4-model-ids word for word. But "the Session 1 Appendix A7 rows that name the model (the
  three-board table and the sentence under it, the chart)": the A7 chart names no Argon point (its data, session-1:4219
  and :4270, plots Gemini 4 Hydrogen); Argon is named at session-1:2332 (table), :2335 (sentence), and in the generated
  footers :2737 (src-arena-board) and :2746 (src-gemini-models), and in FACTS leaderboard-snapshot-arena,
  leaderboard-snapshot-aa ("Gemini 4 Argon (High) 51") and aa-frontier-scatter-2026-12 ("Gemini 4 Argon (high) 51 at
  $7.06"). "The chart" comes from Pass C open item 9 ("A7 chart row"), which was already imprecise at a34a2c3.
- 17: MAINTAINING "Re-capturing a model output" (line 314) says to run outside the repository; DW-240, 248, 257, 206 and
  D-281 say what the item says. CONFIRMED.
- 18: case-5 #preTask carries `Address them as "you".`; sha256 a8d11455f8e1 matches answer 4. CONFIRMED.
- 19: lmSamplingOK exists on Sessions 1 and 4 and has not been run (queue Part D; P7-session-1); items 7 and 8 are the
  class key and the paired LM fence. CONFIRMED.
- 20: DW-247 and Pass E open item 2 say what the item says. CONFIRMED.
- 21: the four .md were rewritten in the overhaul and their .htm/.pdf were last touched before it (DW-244). CONFIRMED.
- 22: C01, C02, C04, C05 and A08 are STILL UNREADABLE in browser-read-results.md; the pre-term dump table is in
  deferred-work.md (A27 "Restore the missing table ... or drop the A27 pointer"). CONFIRMED. A26/B24 left out on the
  record's own words ("stays confirmed from govinfo").
- 23: scripts/attest-verified.mjs takes `--key <src-key> --date YYYY-MM-DD --evidence "..."` and refuses without a TTY;
  Pass E open item 12 is src-wiretap on govinfo. CONFIRMED. Item 11 still shows `attest-verified.mjs <key>` (the editor
  says so).
- 24: session-0.1 s6 "Skills" is the click-along that builds and uploads a skill; Pass B open item 4. CONFIRMED.
- The section header "Items 15 to 20 are week-before checks" is loose: item 18 runs "at Case 5's next capture" and item
  19 is a one-off console test with the class key. Polish.

### Check 4, handback-draft.md

Quotations: a quote checker over the whole draft (blocks joined, entities and curly quotes normalised, searched in the
pages, CASE.md, PEDAGOGY.md, SOURCES.md, FACTS, notes, overhaul records, register, DECISIONS, MAINTAINING) found 63
quotations verbatim; the ten misses are nested-quote and bold-marker artefacts plus the Part 2 strings, checked by hand
below. Evidence read for 1.1 to 1.6, 2.1 to 2.4, 3.3, 4.1, 4.3, 4.7, 5.1 to 5.4 and 6.1; all quoted as the records have
them.

Part 2 against PEDAGOGY.md v2.1 (line 3 "Version 2.1 · 2026-11-29 · Jared Winkers"): the §0 sentence is line 36 word for
word; the two break and allocation rows are lines 122 and 123 word for word; the interaction rows are lines 130 and 131
word for word; §13.1 has the 2026-08 parity entry "Amended 2026-10-11: at least 6 in core"; §14's 2.1 row is the form
the drafted 2.2 row follows; §15 item 4 is "Interaction count as the parity metric". The answers quoted from
agent-brief-P8.md:104 and :114 to 115 are word for word (bold markers dropped). The evidence chain holds: Pass D
"Break length" (pass-handbacks.md:114 to 117), Pass E open item 4 (:169), Pass F call 15 (:196), P7-S5-05 "Give the 5
minutes to the reserve (20)" (P7-session-5.md:103); 8b03e1f is an ancestor of the head and Sessions 1 to 5 print "Break |
Ten minutes, posted as a clock time | 10" and "Reserve | Transitions and overrun, inside the 180-minute block | 15";
scripts/build-appendix.mjs:306 "Break, plus transition and overrun reserve" 25 and :307 the 180 block, on no page. The
14 to 22 range is Session 0.1's 14 (P1) to Session 2's 22; MAINTAINING:135 records V6 red by design. Part 2 CONFIRMED.

Open, not answered: every question is outside agent-brief-P8's four answers. One is answered inside the draft itself:
4.7 asks the instructor to read "Case 4's Illinois chip at M", while the draft's own "Already answered" (lines 37 to 39)
says "the Illinois statute (browser read B31) [was] answered by the browser reads; applying them is DW-224's work, not a
question." D-251 (DECISIONS) records the lowering on "P5 batch 3 could not reach the statute, so no build has read it"
with no word that B31 had read and confirmed it a day earlier. Misleading as a set; no record restores H.

1.4 is hedged ("Pass H was handed the cohesion rows for Case 1; read its hand-back before asking"); Pass H's call 17
(dbcbbe3) applied a D-02 rewording, so the question changes at merge (cross-pass). 1.2's "Record: Pass C calls 4" is a
typo for "call 4". 2.3 and 2.4 cite b0f2f9a for d294b9a content (as the register).

### Check 5, changelog-draft.md

No em dash or en dash in any line the pass added (916 added lines; zero hits for U+2014, its named and numeric HTML
entities, and U+2013). The entry
under "## YYYY-MM-DD" has no grading, due-date, submission, LMS or instructor-addressed language ("points" occurs only as
"five approval points" and "flag twelve points"). The "Records in ...; decisions D-157 to D-285; register rows DW-218 and
DW-224 to DW-270" line is CHANGELOG.md's own form (its 2026-11-30 entry: "Records in `docs/changes/2026-11-30-repo-
cleanup/`; decisions D-154, D-155") and matches the overhaul's rows (D-157 to D-165 are the overhaul's Phase 0 rows;
DW-219 to DW-223 belong to the declutter and sources sweep, rightly left out). The preamble above the rule is for the
person who pastes it and says to reconcile with Passes H to L.

Claims checked against each page at its pass's head, all CONFIRMED: Session 0.1 (ee92526) Max "$100 a month ... five
times the usage of Pro", Ultra "$200 a month ... ten times the weekly usage of Pro", twelve-term matcher, "Four questions,
from memory", the organization-created-on-or-after-31-October default, "alongside your account memory", keys ignored in
INPUT/TEXTAREA/SELECT; Session 1 (a34a2c3) the deprecations quote and "The setting you do hold is effort", 13 glossary
terms, the Argon sentence word for word; Session 2 (aa10f33) "a call on each of five actions" and four slots plus WORKS
FROM, Form 8606 "? open", "in confidence"; Session 3 (2bac507) "tested legal research tools sold as hallucination-free",
"On 17% to 33% of questions the answer was incorrect or cited a source that did not support it", "Three Rules, Seven
Failures", ten statements; Case 4 (64dd94b) six-row sort by basis, "Three numbers from memory"; Session 5 (cee49d9)
"A firm lists the six places it uses an AI model", METR "out of date", "scroll sideways", "Every key shown"; Case 5
(cee49d9) days'-notice guess, "Getting from 1 of 8 to 8 of 8 took 24 drafts", seven show-without-answering controls.
d4f07d1 (WIP) to e80b39c: the final text corrects the WIP (records line, Argon routing, Stanford wording, Case 4 sort);
nothing from the WIP survives uncorrected in what was checked. CONFIRMED.

The editor's F35 doubt is right: progress.md ties the sampling text to F35, but P1-session-1 F35 is the token-join
defect; the changelog sentence rests on the page at a34a2c3, which says it.

## Residuals

| Id | Sev | File and place | What | Evidence | Fix |
|---|---|---|---|---|---|
| P9-D-01 | 2 | docs/deferred-work.md:410, DW-238 | Says Case 1 has no Shift+U and "the page has no handler (C1-12)". False against the pass's own tree. | case-1.html:1020 `Shift+U: show every key`; :2077 to :2080 one-way handler ending `o.textContent='Every key shown'`; present at 959e338 (from 5e2cc3f); Pass H hand-back (dbcbbe3) call 1 "Case 1 now carries Shift+U (P7-14, C1-12)". | Limit the Shift+U clause to Case 2 (C2-16; Pass I adds it on its branch) and say Case 1 gained it in 5e2cc3f; keep the `#ptrack` and `#rail` half for both pages; the close condition names Case 2 only for Shift+U. |
| P9-D-02 | 2 | docs/deferred-work.md:402, DW-230 | Lists LMBOX's "Nothing is graded on it and nothing breaks without it." as wording to change, re-opening a closed row. | DW-048: "accepted as-is by the instructor, 2026-08-27 ... none is owed ... Do not re-open."; MAINTAINING.md:1021 to 1028 "ACCEPTED, not outstanding ... DW-048, closed. Do not re-open it." | Drop that clause from DW-230, or mark it "accepted as-is by the instructor 2026-08-27 (DW-048); listed only if the instructor revisits it"; keep the model-id and Session 4 items. |
| P9-D-03 | 2 | DECISIONS.md:258 (D-251); deferred-work.md:442 (DW-270) and :417 (DW-245); handback-draft.md:283 to 299 (4.7) against :37 to 39 | src-il-pipa stays at M on "no build has read it", and 4.7 and DW-270 ask the instructor to read "Case 4's Illinois chip at M", while the draft says B31 answered the statute. No row restores H. | browser-read-results.md:67 B31 "CONFIRMED ... Record H confirmed" (8c67f6a, ancestor of 2bbbc0f); 2bbbc0f's SOURCES diff `confidence: H` to `confidence: M`; SOURCES.md:1914 to 1930 "NOT RETRIEVED", M. | Add src-il-pipa to DW-245 with B31 as the read (restore H, retrieval note from B31, Case 4 chip with it); add that note to D-251; in DW-270 and 4.7 replace "Case 4's Illinois chip at M" with the pointer, not a question. |
| P9-D-04 | 3 | deferred-work.md DW-237, DW-238, DW-240, DW-242, DW-243, DW-245, DW-266, DW-268; handback-draft.md:158, :164 | Pass D items cited to `b0f2f9a` with the numbering and content of `d294b9a`. | b0f2f9a open items: 8 break length, 9 src-secure2-107, 10 Poll 3 (10 items, calls 1 to 13). d294b9a: 8 F17 glossary, 9 seven FACTS records, 10 src-secure2-107, 11 Poll 3, 12 C2-16; calls 14 to 22; C2-10 clause; B10 cards. DECISIONS rows cite d294b9a correctly. | Cite `d294b9a` (or "b0f2f9a, renumbered in d294b9a") wherever the item number, quote or clause is d294b9a's. |
| P9-D-05 | 3 | term-start-checklist.md:103 to 108, item 16 | Names "the chart" among A7 places that name Gemini 4 Argon. The A7 chart plots no Argon point; places that do are missed. | session-1:4219, :4270 (chart data: Gemini 4 Hydrogen); Argon at :2332, :2335, footers :2737 (src-arena-board), :2746 (src-gemini-models); FACTS leaderboard-snapshot-arena, leaderboard-snapshot-aa "Gemini 4 Argon (High) 51", aa-frontier-scatter-2026-12 "Gemini 4 Argon (high) 51 at $7.06". | Replace "the chart" with "the source records src-arena-board and src-gemini-models (footers regenerate) and FACTS leaderboard-snapshot-arena, leaderboard-snapshot-aa and aa-frontier-scatter-2026-12". |
| P9-D-06 | 3 | deferred-work.md:407 (DW-235) and :422 (DW-250) | Two new rows hold Session 1's "watch before class" under P1 F45; DW-250's "tentative" half is DW-183 too. | DW-235 "F45 (stale or dated statements, among them "watch before class")"; DW-250 "(P1 F31 on Session 3; P1 F45 on Session 1)"; DW-183 (deferred-work.md:349) "Seventeen tentative reading rows". | Take "watch before class" out of DW-235's F45 (point to DW-250); name DW-183 beside checklist item 10 in DW-250. |
| P9-D-07 | 3 | DECISIONS.md:249, D-242 | Records the key as "0 of six texts set a new AI requirement", the shorthand the Phase 7 review calls false as written; DW-254 says so, D-242 does not. | P7-session-4.md:25 S4-P7-09: ""0 of six texts set a new AI requirement" (the handback's shorthand ...) is false as written". | Add to D-242: "the page keys 0 on its exact question, 'In how many is the SEC or FINRA setting a new requirement for AI?'; the shorthand is false as written (S4-P7-09, DW-254)". |
| P9-D-08 | 3 | handback-draft.md:426 to 428 (Part 2 A) | Frames the run sheets' and teaching aids' 15-minute break as following "if adopted"; answer 1 already requires 10 in every note. The Session 4 run sheet's "the page's minutes table adds a 15-minute break" has been false since 8b03e1f. | agent-brief-P8.md:104 "Break: 10 minutes on every page and every note"; instructor-notes/session-4.md:3 and :22, session-5.md:23, session-5-teaching-aid.md:14 print 15; session-4/index.html:5215 prints 10. | Say the notes move to 10 under answer 1 now (Passes K and L), and only the reserve figures wait on the adopted draft. |
| P9-D-09 | 3 | term-start-checklist.md:87 to 88 (section F header) | "Items 15 to 20 are week-before checks"; item 18 runs at Case 5's next capture and item 19 is a one-off test with the class key. | Items 18 and 19 as written. | "Items 15, 16 and 20 are week-before checks; 17 to 19 run when a key or a capture allows; 21 to 24 are one sitting before Session 1." |
| P9-D-10 | 3 | term-start-checklist.md:58 to 60, item 11 | Still shows `node scripts/attest-verified.mjs <key>`; item 23 gives the real form. (The editor flagged it.) | scripts/attest-verified.mjs usage `--key <src-key> --date YYYY-MM-DD --evidence "..."`. | Bring item 11 to item 23's form, or point it to item 23. |
| P9-D-11 | 3 | handback-draft.md:77; deferred-work.md:17 | "Record: Pass C calls 4" (one call); line 17 says passes H to L "have no rows here yet" right after naming DW-227, Pass H's row. | handback-draft.md:77; deferred-work.md:17. | "call 4"; "have no rows here beyond DW-227". |

No severity 1 residual: no row attributes a decision to the instructor without a record, and no id is reused.

## Cross-pass notes

- Pass H's records (dbcbbe3 on claude/semester-repo-overhaul-o2jcxo, after 959e338) change the Session 0.1, Session 1 and
  Case 1 parts of this pass: Case 1 Shift+U done (P9-D-01); D-02's 2.5% rewording applied (call 17), so 1.4 changes; new
  open items the draft lacks (A10 rule table P7-07; the NPI gloss; the Session 1 title; custom skills on Free, where
  src-agent-skills omits Free and src-claude-skills-use lists it, while this pass's skip list closed only the record's
  Ultra half; usage-credit clause on the next live read); and open item 6 re-asks D-165/DW-218, which the draft lists as
  "Already answered". Pass H's open item 11 cites DW-048 for "Nothing is graded", as P9-D-02 does.
- Pass I (overhaul/pass-I 6100e9a) gives Case 2 "Shift+U: show every key"; Pass J (75ea3d4) has no "Three cited sources
  minimum" on Session 3 (DW-249, 3.3); Passes J and K give Cases 3 and 4 the label. Those rows close at merge.
- Pass F lowered src-il-pipa after B31 had confirmed it; this pass recorded the lowering without the correction (P9-D-03).
- No branch holds a D id above D-165 or a DW id above DW-227 (rechecked at the end), so D-166 to D-285 and DW-228 to
  DW-270 are free at merge; Pass H proposes register rows and checklist items without ids.

## Not checked

- Every one of the 120 DECISIONS rows' "applied in" hashes by diff (13 spot-checked; all 63 hashes resolve).
- Every changelog sentence (about 25 sampled across all eleven paragraphs; Session 2's "six-line report" is built by
  script and was not counted).
- The browser-read result lines themselves against the live web pages (no browser here; read as records).
- Passes I to L's final hand-backs (not written when this check ran).

## Verdict

Gate green, unchanged from 959e338. DECISIONS D-166 to D-285 trace one to one with sound instructor attributions; the
register's mechanics, the checklist, Part 2's quotations of PEDAGOGY.md and the changelog draft hold. Three severity 2
residuals: DW-238 states Case 1 has no Shift+U handler when the tree has one; DW-230 re-opens DW-048, which the
instructor closed; the Illinois record is left at M, and a question is put to the instructor, although browser read B31
answered it. Eight severity 3 polish items. Pass with residuals: fix P9-D-01 to P9-D-03 before the records merge.

Status: complete (2026-12-11).
