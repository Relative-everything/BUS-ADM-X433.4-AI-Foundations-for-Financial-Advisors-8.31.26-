# P1 findings: hub (`index.html`) and `changelog/index.html` link checks

Audited 2026-12-07, read-only. Companions read: `README.md`, the title, top bar, minute table and section list of every `session-*/index.html`, the `<title>` and `<h1>` of every case page.

## Summary

- S1: 0. No wrong case figure, no console error, no browser storage, no broken link on the served site.
- S2: 13. Six on the hub itself (H-01 to H-06), three in the generated case block the hub carries (H-07 to H-09), three in `README.md` (H-10 to H-12), one in `CLAUDE.md` (H-13).
- S3: 12 (H-14 to H-25). Polish and stale comments.
- To verify: 4 groups of tax or benefit statements, listed and not corrected.
- The hub has zero `data-task` roots, zero chips and zero commit-then-reveal tasks. Its only interactive element is the Case facts panel.

## Meridian: applied or not

**Applied.** `CLAUDE.md` ("prepared and not applied") is the stale statement; the register and `MIGRATION.md` are right.

Evidence: the STYLE fence of all 13 fenced pages (hub, changelog, six lessons, five case pages) is the same 53,165 characters with the same header `payload-sha256:75020d7e973e`, opens with "Meridian tokens", and contains `docs/design/meridian/assets/tokens.css`, `typography.css` and `components.css` verbatim. The pre-Meridian palette legend line ("instructor notes") is in none of them. `MIGRATION.md` line 3 says "Status on 2026-11-16: applied in this repository"; `docs/deferred-work.md` DW-209 says the same; `CHANGELOG.md` has the 2026-11-16 entry. Not checked: `scripts/verify-style.mjs` could not run here (it needs `restyle_sweep.py` from the lesson-builder skill, which is not installed), so the fence was compared to the asset files directly rather than through the sweep.

## Findings

| ID | Sev | Where | Quoted text or code | What is wrong | Evidence | Proposed fix |
|---|---|---|---|---|---|---|
| H-01 | S2 | Sessions list, Session 4 card | `<span class="dt">Date to be confirmed</span>` | Stale and inconsistent. The other cards read "First meeting", "Second meeting", "Third meeting", "Final meeting". | Today is 2026-12-07 and the term has run. The same defect was fixed for the Session 2 card (CHANGELOG, "Hub Session 2 card read 'Date to be confirmed'"). | "Fourth meeting". |
| H-02 | S2 | Session 1 card | "Build next-token prediction by hand, then price it against a real planning practice. Sampling, embeddings, the counting failure, and the nine sampler controls." | Every item named is appendix material, hidden by default. None of the eight core rows is mentioned. | Session 1 opens with 9 of 19 sections visible. By-hand fitting is A5 (advanced), n-grams A1, embeddings A3, counting failure A4, nine controls A6 (advanced), pricing A8. Core is the case opener, candidate rankings, the same question three times, the data line, own account and skill, disclosure, closing check. | Rewrite the card from the core rows; mention the appendix in a clause. Session 1's own lede repeats the same sentence. |
| H-03 | S2 | Session 5 card | "Explain a stranger's workflow, break it, improve it, measure it, see how a firm runs fifteen of them from one repository" | Four of the six items are appendix: explain (E7), break (E8), improve (E9), the fifteen-skill repository (E11, advanced). Only "measure it" and "what stays human" are core. | Session 5 minute table: core is case opener, model retirement, Felt Faster, Eight Moments, discussion. "Fifteen" does match E11 ("its fifteen skills and agents"). | Rewrite from the core rows. |
| H-04 | S2 | Sessions list and footer | `href="session-0.1/"` ... `href="session-5/"`, `href="changelog/"` | Directory links. Opened from a folder or thumb drive (`file://`) they show a directory listing, not the page. PEDAGOGY §1.8 requires the artifact to work that way. | Lessons and case pages already use explicit files (`../session-1/index.html`, `../index.html`). Playwright: the changelog's `../` back link lands on the directory URL on `file://`. Works on the served site. | `session-N/index.html`, `changelog/index.html`; `../index.html` in the changelog builder. |
| H-05 | S2 | All six lessons, against the hub | (no `href="../"` or `href="../index.html"` in any `session-*/index.html`) | No lesson links back to the hub. A student who lands on a lesson cannot reach the session list or another session's case file except through the browser's Back button. | grep count of hub links: 0 in each lesson, 1 in each case page, 1 in the changelog. Lessons link only to their case page, the changelog, and in three cases a neighbouring session. | Add a hub link to the lesson top bar or footer. |
| H-06 | S2 | Case panel, note under the generated block | "The four figures labelled [L] are the weakest in the case file." | Refers to labels that are not on this page or any served page. | `[L]` appears on the hub only in this sentence. The four `[L]` rows are in `CASE.md` (HSA catch-up, AOTC, Illinois exemption, DuPage property tax), which no served page links. The sentence is on the hub only. | Delete the sentence, or name the four figures. |
| H-07 | S2 | Case panel, Map tab, Sheet 1 (generated; fix in `scripts/build-case.mjs`) | "Arrows = who the account passes to." | The sheet has no arrows, only plain lines, and the lines do not show succession. One runs from David's rollover IRA down to Ruth Alder's box; Ruth is Meg's mother and has no claim on David's accounts. Another runs from Meg's Roth IRA to Emma only, a third from the house to the edge of Ryan's box. | SVG paths `M585 288 L585 330` (lands on Ruth, x 420 to 680), `M135 226 L135 330` (Emma, x 40 to 190), `M360 288 L360 330` (Ryan's right edge). No `marker` element exists. | Draw real beneficiary arrows or change the legend to "Lines group the accounts by owner". The same block is in all 12 pages. |
| H-08 | S2 | Case panel, Map tab at 390 px | both SVG sheets | Unreadable on a phone. The sheets scale to 294 px wide, so the 10.5-unit labels render at 4.3 px and the 12-unit labels at 4.9 px. | Playwright at 390 px: scale 0.41. The container has `overflow-x:auto` but the SVG is `width:100%`, so it shrinks instead of scrolling. | Give the SVG a `min-width` (about 640 px) so the container scrolls. |
| H-09 | S2 | Case panel, Facts tab, cash-flow row and the spine note (generated) | "the 24% bracket has $162,680 of room in 2026" | Two bases in one calculation. The case places the household in the bracket by ordinary income ($236,770) but measures the room from taxable income ($240,870). | 403,550 − 240,870 = 162,680 (as printed). 403,550 − 236,770 = 166,780 (by the method `CASE.md` §E.3 uses for the tax itself: "$236,770 of ordinary income lands $25,370 inside it"). Difference 4,100, the qualified dividends. | Tax characterisation: listed under To verify. Do not change from memory. |
| H-10 | S2 | `README.md`, "How to use a lesson" | "The lesson opens on the same case, and the Case link in its top bar takes you back to the file." | Sessions 1 to 5 have no Case link in the top bar. | Top bar controls: Session 1 and 2 "Outline, Case facts"; Sessions 3 to 5 "Outline" only; only the setup page has "Case 1". CHANGELOG 2026-11-29: "The 'Case N' button in the top bar ... are gone." | "One link to the case page follows the deliverable in the case opener." |
| H-11 | S2 | `README.md`, "How claims are evidenced" | "Each chip resolves to a numbered entry in that lesson's footer." | Sources moved out of the footer on 2026-11-29. | Every lesson now has a Sources tab in the Case facts panel; CHANGELOG 2026-11-29 "It is no longer at the bottom of the page." | "in that lesson's Sources tab". |
| H-12 | S2 | `README.md`, "The Cole household" against the hub's data rule | README: "using your own synthetic or de-identified data". Hub: "No real client data or personally identifying information enters any AI tool at any point in this course". | De-identified real data is real client data. The two pages give different rules. | PEDAGOGY §1.4: "Construction, not redaction, is the standard: a de-identified real household is still identifying". `CASE.md`: "their own synthetic data". | Drop "or de-identified" from the README. Instructor's call. |
| H-13 | S2 | `CLAUDE.md`, file table | "The Meridian restyle, prepared and not applied" | False since 2026-11-16. See the Meridian section above. | Fence comparison above. | "applied 2026-11-16; the skill not yet brought into line (DW-209)". |
| H-14 | S3 | Setup card | `<h3>Start here: setup</h3>` | Title differs from the page and the README. | Page `<title>` and `<h1>`: "Start here: setup and click-along". README row 0 the same. | Use the full title. |
| H-15 | S3 | Intro paragraph | "Each lesson has a core of about an hour and an optional appendix. A control at the top of each lesson sets how much of the appendix shows." | Not true of two of six pages. | Core minutes from the minute tables: S1 60, S2 63, S3 61, S4 60, S5 45. The setup page has no appendix and no depth control (57 minutes, 12 core sections). | "Each session has a core of 45 to 60 minutes..."; exclude the setup page. README repeats "about an hour". |
| H-16 | S3 | Session 1 card | "price it against a real planning practice" | The pricing exercise uses sliders for a hypothetical firm and the synthetic Cole file. Nothing in it is a real practice. | Session 1 A8: "Advisors 5 ... Meetings per advisor per week 8"; source line "Tokens per meeting is an instructor-set assumption". | "against a planning practice the size of yours". |
| H-17 | S3 | Setup card | "Set up your own paid Claude account" | Names a vendor plan with no `data-fact` chip. The hub carries no chips at all. | 0 `data-src`, 0 `data-fact` on the page. | Leave tier-generic, or accept: the hub states no price or model name. |
| H-18 | S3 | Data rule | "including the build transcript" | "Build transcript" is not defined on the hub. | First use on the page; no gloss. | "including the record of how you built your project". |
| H-19 | S3 | Map tab, Sheet 1 (generated) | `401(k) · $1,150,000 · pre-tax` | $60,000 of the 401(k) is Roth. The amber box and label say pre-tax; the sheet's own description says "mostly pre-tax" and the detail table splits it. | Detail row: "pre-tax $1,090,000 and Roth $60,000". | "mostly pre-tax" in the label. |
| H-20 | S3 | Map tab, Sheet 1 and 2 (generated) | "Rollover IRA · $210,000 · pre-tax"; "Illinois does not tax retirement income, conversions included. ..." | Text runs past its box: 5 units on Sheet 1 (through the right border of the red box), 7 to 9 units on Sheet 2. | Measured with `getBBox()` in headless Chromium, which substitutes a metric-compatible sans for Helvetica; visible in the screenshot. Not checked on a Mac. | Widen the box or shorten the line. |
| H-21 | S3 | Map tab, proportion bar (generated) | widths 434, 49, 133 of 616 | One unit off at two ends. | 70.32% × 616 = 433.2; 7.97% = 49.1; 21.71% = 133.7. Drawn 434 and 133. | Round 433, 49, 134. Not visible. |
| H-22 | S3 | Case facts button | `#caseBtn.casefab{position:fixed;right:14px;bottom:56px;z-index:60}` | The button floats over content: over the setup card's text at 390 px and 1024 px, and over the open panel's right edge (panel z-index 55). It also prints. | Playwright: overlaps the first card at load at 1024 and 390; `display:block` under print media, while the README says print gives "a clean copy without the navigation". | Hide in print; hide or move while the panel is open. |
| H-23 | S3 | "Open in a new tab" view at 390 px | standalone Blob page | Horizontal overflow: 440 px wide in a 390 px viewport. | Playwright: `scrollWidth` 440, `clientWidth` 390. No error, no request. | Reduce the standalone padding under 480 px. |
| H-24 | S3 | HTML comment after the case block | "focus trapped while open, returned on close, the page behind it hidden from a screen reader" | Describes the old dialog. The generated script says the opposite: "THE PANEL IS NOT A DIALOG ... focus is not trapped". | Both strings are in `index.html`. Also: two Close buttons in one panel, and the panel's `<h2>` precedes the page `<h1>` in the DOM. | Update or delete the comment. |
| H-25 | S3 | Hub and changelog | `<title>BUS ADM X433.4 — AI ...`, lede `&mdash;` (2), data rule `&mdash;`, footer `&mdash;`; `.sx.soon`, `.tag.soon` CSS; six "Published" tags; changelog footer "Regenerate and commit both files whenever the changelog changes." | Four em dashes in visible text (EDITORIAL D1 bars new ones; these are baseline). Dead CSS for a "soon" state no card uses. "Published" on every card carries no information. The changelog footer is addressed to a maintainer on a served page. | grep. | Cosmetic; take in the next hub edit. |

Also observed, not a hub defect: `README.md` and Sessions 1 and 4 name two console endpoints (`generativelanguage.googleapis.com` and `api.anthropic.com`); PEDAGOGY §1.8(b) ratifies only the first. One of the two needs amending.

## Checked and found correct

- **Case arithmetic** (every figure in the hub's case block, against `scripts/case-facts.json` and `CASE.md`): the page's `COLE` constant equals `case-facts.json` on all 269 keys. Investable 420 + 65 + 1,150 + 70 + 210 + 360 + 48 + 85 + 38 = 2,446 (thousand). Pre-tax 420 + 1,090 + 210 = 1,720; 1,720 / 2,446 = 70.3%. Roth 65 + 60 + 70 = 195, 8.0%. Taxable 360 + 85 = 445, 18.2%; with HSA and 529, 21.7%. Net worth 2,446,000 + 640,000 − 165,200 = 2,920,800. Mortgage: 131 payments of $1,488 at 3.10% discount to about $165,200. Federal tax 2,480 + 9,120 + 24,332 + 6,089 + 615 = 42,636. Illinois 4.95% × 255,370 = 12,641. Social Security: 2,910 × 0.70 = 2,037, × 1.24 = 3,608; 3,480 × 0.70 = 2,436, × 1.24 = 4,315. Ages, 59½ months, full-retirement and age-70 months, Medicare months, first-RMD years and both window ranges follow from the birth dates. Timeline bars: 35.5 units a year; Meg's window 166 to 664, David's 202 to 629, both right.
- **Session titles**: the five session titles and five case titles on the hub match each page's `<h1>` and the README table exactly (the setup card excepted, H-14).
- **Section counts**: the hub states no section count. The numbers it does state check out: "five sessions" (5), "twelve-term vocabulary card" (12 terms listed), "nine sampler controls" (A6 title), "fifteen" (E11), the eight setup menus (sections 01 to 08), "about an hour" for setup (57 minutes).
- **Minute tables** (companions): S1 core 60 + appendix 90 = 150; S2 63 + 87 = 150; S3 core rows sum to 61, appendix rows to 89; S4 60 + 90; S5 45 + 80 = 125; setup 57. All match their stated totals where the total was read (S3's total row was not read).
- **Links**: hub 12 links, all resolve to existing files. Changelog 2 links: `../` resolves; the GitHub commits URL was not fetched (no network in this phase). No in-page anchors, no duplicate ids, no chips on either page.
- **Changelog page**: `scripts/build-changelog.py --check` reports the page matches `CHANGELOG.md` (59 entries each). No console error, no overflow at 390 px, no controls. Newest entry 2026-11-30 changed no served page, so the hub stamp "Last updated 2026-11-29" is consistent.
- **Interaction** (Playwright, 1366, 1024 and 390 px): Case facts button opens and closes the panel; both Close buttons work; Facts and Map tabs switch by click and arrow key; Show detail opens and closes both detail layers; Escape closes from inside the panel only; Shift+U does not reveal the hidden tab; the new-tab view opens with both panels and details shown, no requests. No console errors. No storage use. External requests: Google Fonts only.
- **Purge list**: no retired name, v4 fact, LMS name, "instructor note", Tier A or Tier B string on the hub outside the fence.
- **390 px**: no horizontal overflow on the hub or the changelog; smallest text 12.5 px outside the SVG sheets.

## To verify (not corrected)

1. "the 24% bracket has $162,680 of room in 2026" (see H-09): whether room for a conversion is measured from taxable income or from ordinary income when qualified dividends are present.
2. "Social Security from 62 (David September 2029; Meg May 2030)": first month of eligibility for a 9 August and a 2 May birth date.
3. "First required minimum distributions at 75: David 2042, Meg 2043", and "Medicare at 65 ... with premiums set on income two years earlier".
4. "Illinois taxes none of it" / "Illinois does not tax retirement income, conversions included"; "By the custodian's default it would pay to his estate"; "It also blocks a clean backdoor Roth contribution for David (the aggregation rule)"; "ten-year rule on her death".

## Interaction inventory

The hub has no `<section>` elements, no `data-tier` and no `data-task`. Rows are its headed blocks.

| Block | Title | Tier | Tasks | Component | Produce before reveal | Reveal shows gap | ICAP |
|---|---|---|---|---|---|---|---|
| header | AI Foundations for Financial Advisors | n/a | none | prose | no | no | Passive |
| Sessions | Sessions | n/a | none | six link cards | no | no | Passive |
| Case files | Case files | n/a | none | five link cards | no | no | Passive |
| rule | Course rule on client data | n/a | none | note | no | no | Passive |
| footer | footer | n/a | none | stamp, changelog link | no | no | Passive |
| `#caseModal` | The Cole Household | n/a | none | side panel: 2 tabs, detail toggle, new-tab link | no | no | Active (navigation only) |

Every block has zero commit-then-reveal tasks. The hub is an index page, so the per-section floor in PEDAGOGY §4 may not be meant to apply; that is a call for the instructor.

`changelog/index.html`: no controls, one back link, Passive.

## Not checked

- `scripts/verify-style.mjs` and the rest of the gate (skill not installed here).
- The GitHub commits link and the Google Fonts response (no network research in this phase).
- Rendering in Safari or on a real phone; SVG text overflow with real Helvetica.
- Lesson and case page bodies beyond titles, top bars, minute tables and section lists.
- `instructor-notes/` (the hub has no notes file).
