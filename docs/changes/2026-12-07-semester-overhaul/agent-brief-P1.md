# Phase 1 brief: defect audit of one served page (read-only)

Repo root: /home/user/BUS-ADM-X433.4-AI-Foundations-for-Financial-Advisors-8.31.26-
You audit ONE page (named in your prompt). You change NO file in the repository except to
create your one findings file. No git commands that write. No network research; this phase is
internal consistency only.

Read first: PEDAGOGY.md sections 1, 3, 4, 6, 8; CASE.md (the Cole household v5.0 facts);
the "Standing purge list" part of MAINTAINING.md. Then read the whole page, in chunks
(pages are 110 to 840 KB of single-file HTML with inline CSS and JS; skip the STYLE fence).

Audit rubric. For each finding give: id, severity, section id or anchor, the exact quoted
text or code (short), what is wrong, the evidence, and a proposed fix. Do not correct legal,
tax or regulatory statements from memory: list them under "To verify" with the claim quoted.

1. Rendered arithmetic: recompute every number the page shows or computes: minute tables,
   totals, percentages, chart data arrays, prices times tokens, case figures against
   scripts/case-facts.json and CASE.md. Show the arithmetic for every mismatch.
2. Interaction logic: use Playwright (require('playwright'), chromium.launch(), already
   installed; run with NODE_PATH=$(npm root -g)) on file:// to operate every element carrying
   data-task and every button, input, select and reveal on the page. Record console errors,
   controls that do nothing, reveals whose answer is wrong or refers to text no longer on the
   page, scoring that cannot reach the stated maximum, and any use of browser storage.
   Put your test script in /tmp/claude-0/s/941159040808/scratchpad/, never in the repo.
3. Cross-file consistency: compare the page with its companions (lesson N <-> cases/case-N.html
   <-> instructor-notes/session-N*.md). Figures, names, model names, step counts must agree.
4. Links and anchors: every in-page href="#...", gold link to the appendix, back-link,
   footnote key and chip (data-src, data-fact) resolves to an existing id / SOURCES.md key /
   facts/FACTS.json id.
5. Prose: technical or finance terms not defined at first use; count of new terms against
   the cap of about 12; stale tense or dated statements (anything describing a date now past,
   today is 2026-12-07); anything that names a model, price, plan or date without a data-fact chip.
6. Interaction inventory (feeds a later phase): one table row per section: section id, title,
   core or appendix (data-tier), each task in it, the component type, whether the learner
   must PRODUCE an answer before any reveal (yes/no), whether the reveal shows the gap between
   their answer and the correct one (yes/no), and an ICAP level (Passive, Active, Constructive,
   Interactive). Flag sections with zero commit-then-reveal tasks.
7. At 390 px viewport width: horizontal overflow, clipped controls, unreadable SVG text.

Severity: S1 a wrong fact or broken interaction a student would hit; S2 misleading, stale or
inconsistent; S3 polish.

Write findings to docs/changes/2026-12-07-semester-overhaul/findings/P1-<page-slug>.md with:
a 5-line summary (counts by severity), the findings table, the "To verify" list, the
interaction inventory table. Report only what you observed; mark anything you did not check.
Your final message: the path and the severity counts, plus the three worst findings in one line each.
