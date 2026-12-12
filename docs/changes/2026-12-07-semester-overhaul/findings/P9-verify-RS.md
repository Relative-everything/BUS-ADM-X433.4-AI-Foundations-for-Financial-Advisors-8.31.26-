# P9 verify: Pass RS (residual fixes for the hub and shared files)

Verifier: independent, read-only. Worktree VT = /tmp/claude-0/s/941159040808/scratchpad/wt/verify-RS, detached at 482ac2c (overhaul/pass-RS head). Base 4476b2e. Started 2026-12-11.

Status: complete (2026-12-11). 0 residuals at severity 1, 0 at severity 2, 2 at severity 3 (RS-V01, RS-V02).

## Set-up

- `git worktree add --detach VT 482ac2c`: HEAD is now at 482ac2c "Pass RS: progress and hand-back records".
- `git diff --stat 4476b2e..HEAD`: 21 files, 393 insertions, 68 deletions. Commits 620bbfe, eb7865a, e546f3f, b412152, 09118a3, 37df04d, 482ac2c.

Resumed 2026-12-11 by a second verifier after the first stopped at a usage limit. Worktree removed with --force and re-created detached at 482ac2c ("HEAD is now at 482ac2c Pass RS: progress and hand-back records").
Re-check of the set-up lines above: `git diff --stat 4476b2e..HEAD` again gives 21 files, 393 insertions, 68 deletions; the seven commits are 620bbfe, eb7865a, e546f3f, b412152, 09118a3, 37df04d, 482ac2c (a linear chain, each the parent of the next). Confirmed.
Editor report read in full: /tmp/claude-0/s/941159040808/scratchpad/cached/RS.json. Work list: residuals S-01 to S-12 in P9-verify-S.md and H-V02 in P9-verify-H.md.

## Working log (evidence as gathered)

### Scope and permissions (the RS prompt in the workflow script, `scratchpad/wf/overhaul-residuals.js` rsPrompt)

- The prompt's edit permission: index.html, README.md, MAINTAINING.md (the --minutes line and anything S-05 or S-06 makes untrue), CLAUDE.md (line 21 only), CASE.md (Part L only), scripts/verify-facts.mjs, scripts/inject-case.mjs, generated outputs and fences. Files the pass changed: exactly those plus its two `passes/` records. CASE.md unchanged (`git diff --stat 4476b2e..HEAD -- CASE.md` empty).
- Every changed line on the eleven lesson and case pages lies inside `<!-- CASE:BEGIN` .. `<!-- CASE:END` (script over `git diff -U0`: 0 changed lines outside the fence on each of 11 pages). The same four hunks on each: the sha256 comment, the `.case-h` sentence, the stamp `2ec59bf` to `c7b2a79`, and eight lines added to `standalone()`. On the hub the changed lines outside the fence are 819 to 831 (page CSS, after `/* STYLE:END */` at 809, so outside the STYLE fence), 1347 (intro) and 1355 (setup card).
- `verify-case` reads the lesson-local window for `.case-*` rules only; the new rules (`html`, `#caseBtn.casefab~.wrap::before`, `#caseBtn.casefab`) name no `.case-*` class, and `verify-case` reports "the 20 lesson-local .case-* rules agree in all 12 lessons".

### Gate on VT (482ac2c), `gate-any.sh` full, verify-browser included

- Exit 0, no line printed before `gate-done` (2 min 18 s). `git status --porcelain --ignored` after: only `!! .verify-shots/`. build-case has no --check mode and the wrapper runs it bare; the tree stayed clean, so its outputs equal the committed ones.
- Log tails: inject-case "12 current, 0 stale ... stamp c7b2a79"; verify-case 20 rules agree in 12, 7 drawn $-figures equal case-facts.json; verify-facts `OK (d) every data-fact-date equals its record's retrieved date`, "clean; 2 high-volatility record(s) past their window, advisory"; verify-editorial "16 rule(s) clean, 0 hard failure(s), 2 advisory"; test-editorial-regions "9 passed, 0 failed" (T7 passes); checks.mjs "0 failure(s)"; test-outline 93 PASS, 0 FAIL, Session 5 block reached; test-case-viewer 0 failures; verify-browser 0 failures; verify-stamps 0 stale; test_live_console 137 passed; verify-migration 16 passed; case-inventory and build-unsourced current.
- So the editor's "gateAllGreen: true" holds at 482ac2c.

### Em dashes

- Added lines in `git diff 4476b2e..HEAD` (393): 0 carry U+2014, `&mdash;`, `&#8212;`, `&#x2014;` or `—`; 0 carry U+2013.
- Per file, U+2014 plus `&mdash;` plus `&#8212;`, 4476b2e against HEAD: unchanged in all 19 touched files (MAINTAINING 37/37, session-1 49/49, session-2 19/19, inject-case 2/2, verify-facts 1/1, the rest equal). My counting rule differs from the editor's (it counted the `—` escape and more forms, so its absolute figures are higher), but the claim that matters, no count moved, holds.

### H-V02, S-03 (Session 0.1 part), S-10

- Session 0.1 prints "takes about 80 minutes" at 4476b2e (1566), 482ac2c (1574), the merged main 0fdd345 (1576), and the current tips of overhaul/pass-RH 0237969, overhaul/pass-RW1 c6520c7 and overhaul/pass-RW2 5671d65 (1568 on each). (The editor cited RW1 457994d and RW2 cf5135b; both tips have since moved and still print 80.)
- Validator, skill's `validate_lesson.py` with the MAINTAINING flags on VT's session-0.1: `--minutes 57` gives `FAIL  V5   timing arithmetic: segments 80, allocated cell 80, target 57; all three must match exactly`; `--minutes 80` gives `PASS  V5   segments sum to 80 = allocated 80 = target 80`. Confirmed.
- index.html 1355 `Self-paced &middot; about 80 minutes`; 1347 "Do the setup page first: it takes about 80 minutes and has no appendix." (S-10's sentence word for word); README 98 "(self-paced, about 80 minutes)"; MAINTAINING 111 `--minutes 80 ...  # the setup page is 80, self-paced`. Fixed as the residuals asked.
- Left lines re-run: Session 5 `--minutes 125`: `FAIL V5 ... segments 128, allocated cell 128, target 125`; `--minutes 128`: PASS. Sessions 1 to 4 at the default 150: FAIL V5 with 102, 147, 121, 148. The editor's printedTotals rows for MAINTAINING 110 and 139 are true. The prompt told the pass to leave "every Session 2 to 5 and case minute figure" and "a core of about an hour", so leaving 110 is within the brief. (The report's "The brief leaves every Session 1 to 5 ... figure" misquotes it slightly: the brief says 2 to 5; no Session 1 figure is printed on the hub or README except inside "a core of about an hour".)

### S-12

- CLAUDE.md 21 now reads "... `docs/next-term/checks.mjs`, `verify-browser.mjs`, and `docs/design/meridian/test-outline.mjs`. MAINTAINING lists what is red by design." Spec A3 (designs/P6-hub-and-shared.md 150) gives the same words exactly. Only line 21 changed in CLAUDE.md. Fixed.

### S-05 (verify-facts check (d)), own harness

- Scratch copy `p9-RS/copy` (every tracked file of VT, no `.git`); the 4476b2e script saved beside the new one as `scripts/verify-facts-old.mjs`. Harness `p9-RS/h/s05.mjs`, results `p9-RS/h/s05-results.txt`; each case replaces `<span data-fact-date="claude-plans">7 December 2026</span>` at `session-0.1/index.html` 1611 and runs both scripts; the page is restored after (byte-equal, checked).
- Wrong date (8 December 2026), new exit 1 on all 15 forms: single quotes, `<SPAN>`, spaces round `=`, `<h2>`, `<x-d>`, unquoted, `DATA-FACT-DATE`, `</SPAN>` close, after a single-quoted attribute, nested `<span>8</span>`, newline and tab round `=`, `<time>`, a `>` inside an earlier attribute value (count guard: "2 in the file, 1 read"), the right date inside a comment, `<span .../>`. The old script passed nine of these silently (exit 0): single quotes, `<SPAN>`, spaces, `h2`, `x-d`, unquoted, upper-case attribute, newline round `=`, and the `>` case. (The editor's nine, in `rs/resume/s05-harness.mjs` and `s05-results.txt`, use `<Span ...></sPAN>` and a single-quoted value after a single-quoted attribute for two of them; its results show old exit 0 on both, which the old lower-case, double-quote-only regex explains. Its claim of nine silent passes holds.)
- Unreadable forms, new exit 1: no value, void `<input>` ("has no close tag"), the attribute twice, the name in a script, the name in a `<style>` selector; empty value and an unknown id fail under (c). Old: exit 0 on all but the attribute-twice case.
- Right date, new exit 0 on 15 forms (original, single quotes, `<SPAN>`, spaces, `h2`, `x-d`, unquoted, nested child, `&#160;`, ISO, month-day, `&nbsp;`, `&#xA0;`, a literal U+00A0, a `<b>` host with a class); the old script failed the nested child, `&#160;` and `&#xA0;`.
- One conservative false failure, not claimed by the editor: `7&#0160;December 2026` (a leading zero in the decimal reference) fails both scripts ("page shows "7&#0160;December 2026""). Safe direction; no page uses it. Not a residual.
- The new script (482ac2c's) run on whole-tree archives: 0fdd345 (main, Passes I, J, K, RH, RD, RS merged; 5 marked dates), pass-L e884aaa, pass-RW1 c6520c7, pass-RW2 5671d65, pass-I 299ae02, pass-J f65c0c9, pass-K cd09ab6: `OK (a)`, `OK (c)`, `OK (d)` on every one. The guard turns no current page red.
- MAINTAINING 189 to 197 and 1148 to 1151 (the two sentences on check (d)) stay true. S-05 fixed, and better than the residual's regular expression (unquoted values, nested tags, numeric spaces).

### S-06 (the Show detail sentences), all twelve pages

- Generator diff (`scripts/inject-case.mjs`): the `.case-h` line loses "Show detail opens the balance sheet by owner and the table of dates behind the bars."; `standalone()` gains a loop that, in the Blob copy only, splits any `<p>` whose text names "Show detail" at full stops, drops the parts that name it and writes the rest back as text. CASE.md unchanged; the hint (`CASE.md` 607, `.cf-hint`) still reads "On a narrow screen, scroll each sheet sideways. Show detail opens the figures behind each sheet as tables." In the generated block only that `<p>` names Show detail (index.html 979; 976 is the button, 1219 the toggle text), so the splitter touches one paragraph, which carries no inline markup.
- Own script `p9-RS/h/s06.js` (Chromium, file://, Case facts then Map, then the "Open in a new tab" link caught as a popup), 12 pages x 390 x 844 and 1280 x 800, results `p9-RS/shots/s06.json`: in the panel exactly 1 sentence names Show detail ("Show detail opens the figures behind each sheet as tables."), the hint 28 px below the button; the new tab has 0 mentions of Show or Hide detail, the hint "On a narrow screen, scroll each sheet sideways.", both `.case-detail` tables displayed, 0 scripts, no fixed or sticky element or pseudo-element, document width equal to the viewport (390/390, 1280/1280); 0 console or page errors and 0 requests beyond file, blob and the two Google Fonts hosts, on all 24 runs. Fixed as asked (the residual's second option, plus the duplicate in the panel).
- Not counted (pre-existing, generated, not this pass's): the `Show detail` button itself is 85 x 26 px at 390 on all twelve pages, under Decision 2's 40 px target for mini buttons.

### S-11 (the hub's button under 480 px), own measurements

- CSS (index.html 819 to 831): `@media screen and (max-width:480px){html{scroll-padding-top:60px} #caseBtn.casefab~.wrap::before{...position:fixed;top:0;height:52px;background:var(--page);border-bottom:1px solid var(--line);z-index:54} #caseBtn.casefab{top:6px;min-height:40px}}`. DOM: `<button id="caseBtn" class="casefab">` (887) and `<div class="wrap">` (1341) are both children of body, so the sibling selector matches; `.wrap` has no transform, filter or z-index, so the pseudo-element is fixed to the viewport.
- Scrolling method note: the hub sets `html{scroll-behavior:smooth}` (index.html 102). A sweep that calls `scrollTo(0, y)` reads positions mid-animation (my first run did: `scrollTo(0,660)` gave `scrollY` 0, then 2, 4, 6); every figure below uses `behavior:'instant'` and asserts `scrollY` equals the target.
- Sweep `p9-RS/h/sweep.js` (20 px steps; a position counts when a text box inside `.wrap` meets the part of the button below any fixed `.wrap::before`): 4476b2e at 390 x 844: 132 of 187; 482ac2c at 390 x 844: 0 of 189 (button 85 x 40 at top 6, strip 52); 480 x 844: 0 of 162; 481: 104 of 162; 520: 94 of 156; 560 x 900: 74 of 145; 600 x 960: 28 of 141; 667 x 375: 33 of 171; 768 x 1024: 22 of 137; 844 x 390: 26 of 170; 1024 x 768: 22 of 155; 1099 x 800: 0 of 154; 1100: 0 of 154; 1280: 0 of 154. These reproduce the editor's table (its 560 row says 146 positions, one more than mine).
- Hub check `p9-RS/h/hub.js` (results `p9-RS/shots/hub.json`), 390 x 844: strip `content ""`, fixed, top 0, 52 px, `rgb(246, 246, 243)`, `1px solid rgb(217, 220, 226)`, z-index 54; `scroll-padding-top` 60px; eyebrow top 94 at load (the strip covers nothing at load); text under the strip at 181 of 189 positions (the editor's figure); `elementFromPoint` at x 5, 100, 200, 280 and y 26 returns `.wrap` (the pseudo-element) at every one of the 189 positions, so nothing paints above the strip. 1280 x 800: no strip (`content: none`), button 85 x 25 at top 14.
- Keyboard `p9-RS/h/tab.js` (scroll settled after each key): 482ac2c at 390, 13 stops forward and 13 back, 0 partly under the strip or the button; 4476b2e at 390, Shift+Tab 5 of 13 under the button (the editor's 5); 482ac2c with `scroll-padding-top` forced to 0, Shift+Tab 6 of 13 under the strip (the editor says 5; one stop sits at 48 px, partly under the 52 px strip); 1024 x 768, Shift+Tab 5 of 13 under the button (the editor's 5); 1280, 0.
- Panel: Enter on the button opens it at top 0 (the generated script sets `m.style.top='0'` when the page has no `#topbar`), z-index 55, over the strip; focus on `caseTabFacts`; the button `display:none`, `aria-expanded="true"`; Escape closes it and focus returns to `caseBtn`. Print emulation: button `none`, panel `none`, strip `content: none`.
- The new tab after 37df04d: `fixed: []` at both widths (no fixed element or pseudo-element); `scroll-padding-top` 60px reaches it at 390 and draws nothing.
- Judgment call 3's button sizes, measured on all twelve pages (`p9-RS/h/btnall.js`): at 390, 85 x 40 on the hub (top 6), Session 0.1, Session 1 and Case 1; 85 x 25 on Session 2 and Cases 2 to 5; 85 x 25 at the bottom left on Session 3; 83 x 29 at the bottom on Sessions 4 and 5. At 1280 all twelve are 85 x 25. Exactly as written.
- S-11 fixed as the residual asked (40 px under 480 px, the opaque strip, the decision drafted with figures). The 481 to 1099 px range is left with a real reason: the RS prompt scoped the change to "under 480 px" ("give it a 40 px minimum height under 480 px; then decide between a narrow opaque top strip ... and keeping the floating position, measure how often it covers text while scrolling at 390").

### Hub learner check (1280 x 800 and 390 x 844, 482ac2c)

- No console error or warning, no page error; requests: 6, all file:// or fonts.googleapis.com / fonts.gstatic.com; storage: an init-script wrapper on `Storage.prototype`, `Document.prototype.cookie` and `IDBFactory.open` saw 0 calls through load, open, Map, Show detail and Escape, and `context.storageState()` holds 0 cookies and 0 origins (`p9-RS/h/st.js`).
- Document width = body width = viewport at both widths, no element outside the panel wider than the viewport.
- Twelve links outside the panel, each names an existing file (`test -f`), each of the eleven pages loaded in the S-06 run with 0 errors and 0 outside requests; `changelog/index.html` loads with 0 errors and its `a.back` (`../index.html`) returns to the hub.
- Wording (body `innerText`, grading, points, due, deadline, submit, upload, LMS names, assignment, homework, instructor, rubric, late): hits only "approval points", "still points to one household", "at any point", the Session 2 card's "run four checks on" (S-09, left) and the unchanged footer byline "Instructor: Jared Winkers". No sentence addresses the instructor.
- The hub has no task, so reveal timing and the show path do not apply; the only tap target the pass changed is the button (85 x 40 at 390).

### Records, ids and the figures in them (482ac2c)

- Ids: the pass assigned none. Its four DECISIONS entries are drafted as `D-?` (hand-back 110 to 113), its three register rows have blank ids (88 to 91), and its checklist amendments name existing items 28 and 31. Nothing reused, nothing skipped; judgment calls run 1 to 10 and open items 1 to 6 without gaps. `docs/next-term/DECISIONS.md`, `docs/deferred-work.md` and the checklist are not in the diff, so "decisionsAdded 0, registerRowsAdded 0, checklistItemsAdded 0" is true.
- Commits: each progress row names the commit that holds its change (`git show --stat`): 620bbfe hub, README, MAINTAINING; eb7865a CLAUDE.md; e546f3f verify-facts.mjs; b412152 inject-case.mjs, the twelve fences, the inventory and the unsourced register; 09118a3 hub CSS and the inventory; 37df04d hub CSS; 482ac2c the two records. All seven carry the attribution trailers.
- Drafted entry 1, re-derived on b412152's hub (scratch `p9-RS/var/`, sweep and Tab scripts as above): (a) 85 x 25 floating, 134 of 189 and Shift+Tab 5 of 13; (b) `min-height:40px` at the button's own top of 14 px, 148 of 189 and Shift+Tab 6; (c) the strip, 0 of 189 and 0. Exactly the entry's figures. (A 40 px float moved to top 6 gives 150 and 5; that is the variant I ran first, which explains the one-stop difference noted earlier.)
- Drafted entry 2: a 40 px button at every width (`hub-482-all40.html`) lies over text at 30 of 155 positions at 1024 x 768 against 22, and 0 of 154 at 1280. As written.
- Judgment call 4's table and proposed row 1: reproduced by my sweep (above) apart from the number of positions at 560 (146 against my 145; 74 under in both). Progress row 18's "at 480 ... 0 of 164 positions": mine 0 of 162 (positions only; none under in both).
- Keyboard without `scroll-padding-top`: the editor's probe (`rs/s11-probe2.js`) starts Shift+Tab from the document end after a blur and counts a stop as partly hidden when its top is above the strip's bottom; mine starts from the last link. Its 5 against my 6 is that method difference (one stop at 48 px), not an error; with the committed `scroll-padding-top:60px` both give 0.
- Open item 1's "At every width the page's top padding (46 px on the body, at least 48 px on the column) puts the eyebrow below a 52 px strip at load": measured at 320, 390, 481, 600, 667 x 375, 768, 844 x 390, 1024, 1099 and 1280 (`p9-RS/h/eyebrow.js`): body padding-top 46 px, column 48 to 88 px, eyebrow top 94 to 134 px. True. At 320 the document is 320 wide and the button 85 x 40 at top 6: no overflow.
- Printed minutes (hand-back 53 to 65): at the shas cited, Session 0.1 "This page takes about 80 minutes" (457994d, cf5135b), Session 1 "Core 60 + appendix 42; the core alone runs 60 minutes" (457994d, cf5135b), Session 5 "Core 45 + appendix 83" (d62a1a8); the same at today's tips RW1 bb4ac4c, RW2 b75e10c and L ea06101. `validate_lesson.py --minutes 80` on Session 0.1 at bb4ac4c and b75e10c: `PASS  V5   segments sum to 80 = allocated 80 = target 80`. Every cited sha exists and is an ancestor of its branch tip.
- Judgment call 6's counts of marked dates on the twelve served pages: 3 at 482ac2c (Session 0.1 two, Session 5 one), 5 at pass-I 299ae02, 3 at J f65c0c9, K cd09ab6, L e884aaa, RH 0237969, RW1 457994d, RW2 cf5135b. True.
- Progress notes against the rows on main 0fdd345: DW-229 (deferred-work 401) closes when both checks are "merged and listed in MAINTAINING's battery and CLAUDE.md's gate line", met with eb7865a; DW-277 (449): the setup figures done, the cores and MAINTAINING 110 left, as the note says; DW-285 (457) and DW-286 (458): as the notes say, DW-286's "a 40 px minimum height under 480 px, and either a hub top bar or opaque strip" met by 09118a3 and 37df04d; D-313 (DECISIONS 320) stands from 481 px. Each note true.
- S-09's evidence is the same at 858811d (the progress row's sha), 299ae02 (the hand-back's) and the merged 0fdd345: `CITES=[CITES[1],CITES[2],CITES[3],CITES[5]]`, "one per bucket", "Lock your estimate, classify all four citations, then read the four checks in order." and "Four citations an AI assistant returned on questions from the Coles' file". Open item 2's clause is true on all three; the verifier's S-09 wording is not (T.D. 10001 is keyed sound). Leaving it is the brief's condition, a real reason.
- The new tab's one remaining hint sentence, "On a narrow screen, scroll each sheet sideways.", is true there: at 390 each 720 px sheet sits in a `.cole-flow` scroller 350 px wide holding 752 px (hub, Session 3, Case 5; `p9-RS/h/ntsheets.js`); at 1280 nothing scrolls (832 of 832), and the sentence's condition does not apply.
- Changed sentences against their records: the hub intro's "has no appendix" (session-0.1 2332: "this page, which has no appendix"), "about 80 minutes" (session-0.1 1574), README 98, MAINTAINING 111 and CLAUDE.md 21 are each true. No task or answer key changed on any page (the eleven lesson and case pages change only inside the CASE fence; the hub has no task), so there was no key to re-derive. No anchor or link was added or changed.
- The stale worktrees (open item 5): `wf_57dc16ab-520-2` shows 21 staged files (the 4476b2e versions of every file this pass changed) and `wf_227638a4-c65-2` shows 3 (index.html and the progress file at 09118a3, the hand-back absent). As the hand-back says, a commit from either would revert the pass.
- Checks the wrapper does not run, on VT: `build-bibliography.mjs --check` exit 0 ("all three generated files are current"); `test-build-changelog.py` "4 passed, 0 failed", exit 0; tree clean after (`!! .verify-shots/` only). `verify-wolfram-quotes.py` needs the instructor's copy of the article and was not run.
- S-01 appears nowhere in the RS records. It was fixed in the integrator merge 4476b2e (merge message: "the hub-order check looks for the links the hub now prints, session-0.1/index.html and session-1/index.html (verifier S-01)"), and `checks.mjs` gives 0 failures at 482ac2c. Nothing to do.

## Summary

Pass RS holds. Every residual it lists as fixed is fixed as the residual asked, or better: H-V02 with S-03's Session 0.1 part and S-10 (80 minutes on the hub, README and MAINTAINING; V5 80 = 80 = 80), S-12 (spec A3's words), S-05 (every wrong-date form fails, nine of which the old script passed; no current page turns red), S-06 (the new tab names Show detail nowhere and the panel names it once, on all twelve pages at 390 and 1280) and S-11 (40 px in an opaque strip under 480 px: 0 of 189 scroll positions with text under the button, against 132 of 187 at the base; the new-tab defect of 09118a3 found and fixed by the pass itself). Each residual left has a real reason: S-09 because the verifier's wording is false on every pass-I commit, with a true clause proposed; S-03's cores and Session 5 flag and S-11 from 481 px because the brief scoped them out, each recorded with figures; S-02, S-04, S-07, S-08 and the Case 4 title belong to other passes; S-01 was already fixed at 4476b2e. The full gate is green at 482ac2c, with the two off-wrapper checks. No new em dash, no changed key, no broken link, no grading or LMS language, nothing addressed to the instructor, no storage, no request beyond Google Fonts. Two record sentences overstate (RS-V01, RS-V02), both severity 3, both in drafts not yet transcribed.

## Residuals

| id | severity | where | what | evidence | fix |
|---|---|---|---|---|---|
| RS-V01 | 3 | `passes/pass-RS-handback.md` 76 (open item 1, the instructor question); the same question in the report's instructorQuestions and openItems | "text passes under it at about one scroll position in five (22 of 155 at 1024 px, 26 of 170 on a phone held sideways)": the two figures it cites are about one in seven, not one in five. The instructor decides from this question. | 22 / 155 = 0.142 and 26 / 170 = 0.153, both reproduced by `p9-RS/h/sweep.js`; one in five holds only at 600 x 960 (28 of 141) and 667 x 375 (33 of 171). | When the question is transcribed (RR1, hand-back draft): "While the page scrolls, text passes under it at about one scroll position in seven (22 of 155 at 1024 px, 26 of 170 on a phone held sideways), one in five at 600 to 667 px, and about two in three just above phone width (104 of 162 at 481 px)." |
| RS-V02 | 3 | `passes/pass-RS-handback.md` 121 to 123 (the changelog paragraph); the report's changelogParagraph | A learner-facing sentence, "On a phone the Case facts button is easier to tap and sits in a band of page colour across the top of the screen, so text no longer slides under the button while you scroll", is false for a phone held sideways: the screen is then wider than 480 px, there is no band, and the button still floats at 85 x 25. | 844 x 390: text under the button at 26 of 170 positions, button 85 x 25 at top 14, `.wrap::before` `content: none`; 667 x 375: 33 of 171. | In the changelog draft (RR1, task e): "On a phone held upright (screens up to 480 px wide) the Case facts button is easier to tap and sits in a band of page colour across the top of the screen, so text no longer slides under it while you scroll; the band does not print." |

No residual at severity 1 or 2.

## Claims refuted

- Hand-back 76 and the report: "about one scroll position in five (22 of 155 at 1024 px, 26 of 170 ...)" (RS-V01).
- Hand-back 121 to 123 and the report: "On a phone ... text no longer slides under the button while you scroll", false held sideways (RS-V02).
- The report's reason for leaving S-03: "The brief leaves every Session 1 to 5 and case minute figure". The brief says "Leave "a core of about an hour" and every Session 2 to 5 and case minute figure as they are". Wording only: no Session 1 figure is printed on the hub or README outside the core sentence, so nothing the brief asked for was left.

## Cross-pass notes

- RR1 (records): transcribe the RS drafts with RS-V01 and RS-V02 applied; the four `D-?` entries and three rows take the next free ids.
- RX (hub, README, MAINTAINING): open item 2's Session 2 clause is true at 4476b2e, 858811d, 299ae02 and 0fdd345; "a core of about an hour" is still on the hub (1347) and README 78 against cores 60, 61, 60, 60, 45; MAINTAINING 110 wants `--minutes 128` and the V5 row at 139 omits Sessions 1 to 4; MAINTAINING 825 to 829 stays true and could name the strip. The strip's selector `#caseBtn.casefab~.wrap::before` needs the button to stay a preceding sibling of `.wrap` in the body.
- Instructor: the 481 to 1099 px question (proposed row 1), with RS-V01's figures.
- Integrator: the two stale worktrees still holding `overhaul/pass-RS` (21 and 3 staged files of older content).
- Not RS's, still open at 482ac2c: DW-287(b), the new-tab title's em dash (`scripts/inject-case.mjs` 388, `—`); the generated Show detail button is 85 x 26 at 390 on all twelve pages, under Decision 2's 40 px. Either can ride the next regeneration of the CASE fence.
- Main 0fdd345 (RS merged): `inject-case --check` current at stamp c7b2a79, `verify-case` 12 of 12.

## Not checked

- Safari, WebKit and Firefox; real phones and touch momentum scrolling (Chromium headless only, discrete 20 px positions).
- Whether Google Fonts responses arrived through this sandbox's proxy; layout figures may rest on fallback metrics (the editor's figures match mine, so both ran under the same conditions).
- Screen readers, forced-colors mode and 200 percent zoom on the strip.
- `verify-wolfram-quotes.py` (needs the instructor's copy of the article).
- The other passes' own diffs (I to L, RH, RW1, RW2, RD, RX, RR1); only 4476b2e..482ac2c was judged.

Worktree VT removed at the end with `git worktree remove --force`.
